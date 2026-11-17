import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { FOREIGN_LOCALES, LOCAL_PAGES, OG_LOCALES, localPath, languageAlternates } from "../lib/i18n";
import { SITE_PAGES, SITE_PATHS } from "../lib/site-routes";
import { GAMES, gamePath } from "../lib/games";
import { breadcrumbTrail } from "../lib/seo";
import { inlineScriptHashes } from "./security.mjs";

const decode = (text: string) => text.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'");
const read = (path: string) => readFileSync(path, "utf8");
const home = read("out/index.html");
const attribute = (html: string, tag: string, selector: string, field: string) => {
 const matches = [...html.matchAll(new RegExp("<" + tag + "\\b[^>]*>", "g"))].filter(match => match[0].includes(selector));
 assert.equal(matches.length, 1, "Expected one " + selector);
 const value = matches[0][0].match(new RegExp(field + '="([^"]*)"'));
 assert.ok(value, selector + " missing " + field);
 return decode(value[1]);
};
const canonicalRoot = attribute(home, "link", 'rel="canonical"', "href");
if (process.env.NEXT_PUBLIC_SITE_URL) assert.equal(canonicalRoot, process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "") + "/");
const production = !/<meta name="robots" content="[^"]*noindex/.test(home);
if (production) assert.equal(canonicalRoot, "https://elpejae.com/");
const titles = new Set<string>();
const pages = SITE_PATHS;
const descriptions = new Set<string>();
const pathUrl = (path: string) => canonicalRoot + (path === "/" ? "" : path.slice(1) + "/");
for (const path of pages) {
 const file = "out" + (path === "/" ? "" : path) + "/index.html";
 assert.ok(existsSync(file), "Missing export for " + path);
 const html = read(file);
 const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
 assert.ok(title); assert.ok(!titles.has(title), "Repeated title: " + title); titles.add(title);
 assert.ok(decode(title).length <= 60, path + " title exceeds the editorial 60-character guideline");
 assert.equal((html.match(/<h1\b/g) || []).length, 1, path + " must contain one primary heading");
 for (const image of html.matchAll(/<img\b[^>]*>/g)) assert.ok(/\balt="[^"]*"/.test(image[0]), path + " image needs an alt attribute");
 const description = attribute(html, "meta", 'name="description"', "content");
 assert.ok(description.length > 0);
 assert.ok(!descriptions.has(description), "Repeated description on " + path); descriptions.add(description);
 assert.equal(attribute(html, "meta", 'name="robots"', "content"), production ? "index, follow" : "noindex, nofollow");
 if (production && process.env.GOOGLE_SITE_VERIFICATION) {
   assert.equal(attribute(html, "meta", 'name="google-site-verification"', "content"), process.env.GOOGLE_SITE_VERIFICATION);
 }
 const expected = canonicalRoot + (path === "/" ? "" : path.slice(1) + "/");
 assert.equal(attribute(html, "link", 'rel="canonical"', "href"), expected);
 assert.equal(attribute(html, "meta", 'property="og:url"', "content"), expected);
 assert.equal(attribute(html, "meta", 'property="og:image"', "content"), canonicalRoot + "share-image.png");
 assert.equal(attribute(html, "meta", 'name="twitter:image"', "content"), canonicalRoot + "share-image.png");
 assert.equal(attribute(html, "meta", 'name="twitter:card"', "content"), "summary_large_image");
 if (production) assert.ok(!/https?:\/\/(?:www\.)?(?:elpeaje\.com|seryio2004\.github\.io)/i.test(html), path + " contains a legacy domain");
 const policy = attribute(html, "meta", 'data-peaje-csp="true"', "content");
 for (const hash of inlineScriptHashes(html)) assert.ok(policy.includes(hash), "Inline script hash missing on " + path);
 assert.ok(!/script-src [^;]*'unsafe-(inline|eval)'/.test(policy));
 assert.ok(html.indexOf('data-peaje-csp="true"') < html.indexOf("<script"));
 let breadcrumbFound = false;
 for (const script of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
   const structuredData = JSON.parse(script[1]);
   for (const node of structuredData["@graph"] || []) if (node["@type"] === "BreadcrumbList") {
     assert.equal(node.url, expected);
     const trail = path === "/" ? [] : breadcrumbTrail(path, "").map((item, index) => [index + 1, pathUrl(item.path)]);
     assert.deepEqual(node.itemListElement.map((item: { position: number; item: string }) => [item.position, item.item]), trail, path + " breadcrumb must follow the route registry");
     breadcrumbFound = true;
   }
   if (production) for (const node of structuredData["@graph"] || []) {
     assert.ok(node["@id"]?.startsWith(canonicalRoot), path + " has an off-domain structured-data ID");
     assert.ok(node.url?.startsWith(canonicalRoot), path + " has an off-domain structured-data URL");
   }
 }
 const faq = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1])).find(node => node["@type"] === "FAQPage");
 if (path === "/preguntas-frecuentes" || /^\/juegos\/[^/]+$/.test(path)) assert.ok(faq, path + " needs FAQPage structured data");
 if (faq) assert.equal(faq.mainEntity?.length, (html.match(/<summary\b(?![^>]*site-menu-toggle)/g) || []).length, path + ": FAQPage must mirror the visible questions");
 if (path !== "/" && path !== "/jugar") assert.ok(breadcrumbFound, path + " needs its visible breadcrumb structured data");
 for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
   const href = decode(match[1]);
   if (!href.startsWith("/") || href.startsWith("//")) continue;
   const base = new URL(canonicalRoot).pathname.replace(/\/$/, "");
   const target = href.split(/[?#]/)[0].replace(new RegExp("^" + base + "(?=/|$)"), "").replace(/\/$/, "") || "/";
   assert.ok(target in SITE_PAGES || existsSync("out" + target), path + " broken link: " + href);
 }
}
// The home page and /juegos/ link to every game in the static HTML (no JavaScript needed).
for (const source of ["out/index.html", "out/juegos/index.html"]) {
 const main = read(source).match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] || "";
 for (const game of GAMES) assert.ok(main.includes(`href="${gamePath(game.slug)}/"`), source + " must link to " + game.slug + " without JavaScript");
}
// Every page.tsx under app/(es), at any depth, must be a registered route (games register through meta.ts).
const pageDirs = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).filter(entry => entry.isDirectory()).flatMap(entry => {
 const child = dir + "/" + entry.name;
 return [...(existsSync(child + "/page.tsx") ? [child] : []), ...pageDirs(child)];
});
for (const dir of pageDirs("app/(es)")) {
 const route = dir.slice("app/(es)".length);
 assert.ok(route in SITE_PAGES, "Register new route: " + route + " (lib/site-routes.ts or the game's meta.ts contentPages)");
}
for (const lang of FOREIGN_LOCALES) for (const page of LOCAL_PAGES) {
 const path = localPath(lang, page);
 const html = read("out" + path + "index.html");
 assert.ok(html.includes(`<html lang="${lang}"`), path + " has wrong HTML language");
 const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
 assert.ok(title && !titles.has(title), path + " has repeated or missing title"); titles.add(title);
 const url = canonicalRoot.replace(/\/$/, "") + path;
 assert.equal(attribute(html, "link", 'rel="canonical"', "href"), url);
 assert.equal(attribute(html, "meta", 'property="og:url"', "content"), url);
 assert.equal(attribute(html, "meta", 'name="robots"', "content"), production ? "index, follow" : "noindex, nofollow");
 assert.equal((html.match(/<h1\b/g) || []).length, 1, path + " needs one H1");
 assert.ok(attribute(html, "meta", 'name="description"', "content").length > 0);
 assert.equal(attribute(html, "meta", 'property="og:locale"', "content"), OG_LOCALES[lang], path + " needs a regional og:locale");
 const graphs = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
 const webPage = graphs.flatMap(graph => graph["@graph"] || [graph]).find(node => node["@type"] === "WebPage");
 assert.equal(webPage?.url, url, path + " needs WebPage structured data for its canonical URL");
 assert.equal(webPage?.inLanguage, lang, path + " structured data has the wrong language");
 for (const [language, url] of Object.entries(languageAlternates(page))) {
   assert.ok(html.includes(`hrefLang="${language}"`), path + " missing hreflang " + language);
   assert.ok(html.includes(url), path + " missing alternate URL " + url);
 }
 const policy = attribute(html, "meta", 'data-peaje-csp="true"', "content");
 for (const hash of inlineScriptHashes(html)) assert.ok(policy.includes(hash), "Inline script hash missing on " + path);
 for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
   const href = decode(match[1]);
   if (!href.startsWith("/") || href.startsWith("//")) continue;
   const target = href.split(/[?#]/)[0].replace(/\/$/, "") || "/";
   assert.ok(target in SITE_PAGES || existsSync("out" + target), path + " broken link: " + href);
 }
}
// Banned topic: no mention anywhere in the published export. public/_redirects is the one
// exception: its source paths are retired URLs that must keep redirecting.
const BANNED = /alcohol|\bbeber\b|bebida|\btragos?\b|chupito|cerveza|borrach|drink|trinkspiel|getränk|\bboire\b|boisson|álcool|alkohol|\balcool\b|\balcol\b|bevand/i;
const exportFiles = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? exportFiles(dir + "/" + entry.name) : /\.(html|txt|xml|json)$/.test(entry.name) ? [dir + "/" + entry.name] : []);
for (const file of exportFiles("out")) {
 const match = read(file).match(BANNED);
 assert.ok(!match, file + " mentions a banned topic: " + match?.[0]);
}
const sitemap = read("out/sitemap.xml");
assert.equal((sitemap.match(/<loc>/g) || []).length, production ? pages.length + FOREIGN_LOCALES.length * LOCAL_PAGES.length : 0);
for (const path of pages) if (production) assert.ok(sitemap.includes(canonicalRoot + (path === "/" ? "" : path.slice(1) + "/")));
if (production) {
 for (const [, url] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) assert.equal(new URL(url).origin, "https://elpejae.com");
 assert.ok(read("out/robots.txt").includes("Sitemap: https://elpejae.com/sitemap.xml"));
 assert.ok(read("out/compartir/index.html").includes("https://elpejae.com/"));
}
const headers = read("out/_headers");
assert.ok(headers.includes("frame-ancestors 'none'"));
assert.equal(headers.includes("X-Robots-Tag: noindex"), !production);
assert.ok(read("out/404.html").includes("noindex"));
const robots = read("out/robots.txt");
assert.ok(robots.includes("User-Agent: *\nAllow: /"));
assert.ok(robots.includes("User-Agent: OAI-SearchBot\nAllow: /"));
assert.ok(existsSync("out/share-image.png"));
console.log("SEO/security: " + (pages.length + FOREIGN_LOCALES.length * LOCAL_PAGES.length) + " routes, canonical URLs, links, sitemap, metadata and CSP verified.");
