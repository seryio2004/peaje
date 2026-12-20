import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { FOREIGN_LOCALES, LOCAL_PAGES, OG_LOCALES, localPath, languageAlternates } from "../lib/i18n";
import { ENGLISH_CATALOG_PAGES, ENGLISH_GAME_SLUGS, englishGamePath } from "../lib/english-catalog-routes";
import { SITE_PAGES, SITE_PATHS } from "../lib/site-routes";
import { GAMES, gamePath } from "../lib/games";
import { breadcrumbTrail, gameShareImagePath, shareImage } from "../lib/seo";
import { inlineScriptHashes, isAdEligibleExportPath } from "./security.mjs";
import { createPrecache, renderServiceWorker } from "./pwa.mjs";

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
const manifestPath = "/manifest.webmanifest";
function verifyInstallMetadata(html: string, policy: string) {
 const directives = policy.split("; ");
 assert.ok(directives.includes("manifest-src 'self'"));
 assert.ok(directives.includes("worker-src 'self'"));
 assert.equal(attribute(html, "link", 'rel="manifest"', "href"), manifestPath);
 assert.equal(attribute(html, "link", 'rel="apple-touch-icon"', "href"), "/peaje-192.png");
}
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
 const shareImageUrl = canonicalRoot + new URL(shareImage(path).url).pathname.slice(1);
 assert.equal(attribute(html, "meta", 'property="og:image"', "content"), shareImageUrl, path + " og:image");
 assert.equal(attribute(html, "meta", 'name="twitter:image"', "content"), shareImageUrl, path + " twitter:image");
 assert.equal(attribute(html, "meta", 'name="twitter:card"', "content"), "summary_large_image");
 if (production) assert.ok(!/https?:\/\/(?:www\.)?(?:elpeaje\.com|seryio2004\.github\.io)/i.test(html), path + " contains a legacy domain");
 const policy = attribute(html, "meta", 'data-peaje-csp="true"', "content");
 verifyInstallMetadata(html, policy);
 for (const hash of inlineScriptHashes(html)) assert.ok(policy.includes(hash), "Inline script hash missing on " + path);
 assert.ok(!/script-src [^;]*'unsafe-(inline|eval)'/.test(policy));
 const expectAdsCsp = process.env.NEXT_PUBLIC_ADS_ENABLED === "true" && isAdEligibleExportPath(path === "/" ? "index.html" : path.slice(1) + "/index.html");
 if (expectAdsCsp) {
   assert.ok(policy.includes("https://pagead2.googlesyndication.com"), path + " missing AdSense origin in CSP");
   assert.ok(policy.includes("https://fundingchoicesmessages.google.com"), path + " missing Google CMP origin in CSP");
 } else {
   assert.ok(policy.includes("frame-src 'none'"), path + " must keep frame-src 'none'");
   assert.ok(!policy.includes("googlesyndication"), path + " must not allow ad origins in CSP");
 }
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
 verifyInstallMetadata(html, policy);
 for (const hash of inlineScriptHashes(html)) assert.ok(policy.includes(hash), "Inline script hash missing on " + path);
 for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
   const href = decode(match[1]);
   if (!href.startsWith("/") || href.startsWith("//")) continue;
   const target = href.split(/[?#]/)[0].replace(/\/$/, "") || "/";
   assert.ok(target in SITE_PAGES || existsSync("out" + target), path + " broken link: " + href);
 }
}
for (const { es, en } of ENGLISH_CATALOG_PAGES) {
 const enHtml = read("out" + en + "index.html");
 assert.ok(enHtml.includes('<html lang="en"'));
 assert.equal((enHtml.match(/<h1\b/g) || []).length, 1, en);
 assert.equal(attribute(enHtml, "link", 'rel="canonical"', "href"), pathUrl(en.slice(0, -1)));
 verifyInstallMetadata(enHtml, attribute(enHtml, "meta", 'data-peaje-csp="true"', "content"));
 for (const [html, path] of [[enHtml, en], [read("out" + (es === "/" ? "" : es) + "/index.html"), es]]) {
   const alternate = [...html.matchAll(/<link\b[^>]*rel="alternate"[^>]*>/g)].map(match => match[0]);
   assert.equal(alternate.length, 2, path);
   for (const [lang, url] of [["es", pathUrl(es)], ["en", pathUrl(en.slice(0, -1))]]) {
     assert.ok(alternate.some(link => link.includes(`hrefLang="${lang}"`) && link.includes(`href="${url}"`)), path + " missing " + url);
   }
 }
 if (en === "/en/" || en === "/en/games/") {
   const main = enHtml.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] || "";
   for (const slug of ENGLISH_GAME_SLUGS) assert.ok(main.includes(`href="${englishGamePath(slug)}"`), en + " missing link to " + slug);
 }
}
// Banned topic: no mention anywhere in the published export. Exceptions: public/_redirects
// (retired URLs that must keep redirecting) and, since 20 December 2026, the single page
// /juegos-de-beber/ (docs/juegos-de-beber.md). Other pages may link to it, but its path is
// the only place where the word can appear on them.
const BANNED = /alcohol|\bbeber\b|bebida|\btragos?\b|chupito|cerveza|borrach|drink|trinkspiel|getränk|\bboire\b|boisson|álcool|alkohol|\balcool\b|\balcol\b|bevand/i;
const exportFiles = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? exportFiles(dir + "/" + entry.name) : /\.(html|txt|xml|json|webmanifest)$/.test(entry.name) ? [dir + "/" + entry.name] : []);
const DRINKING_PAGE = "/juegos-de-beber";
for (const file of exportFiles("out")) {
 if (file.startsWith("out" + DRINKING_PAGE + "/")) continue;
 // Next lists route segments without the slash in its RSC payloads.
 const match = read(file).replaceAll(DRINKING_PAGE.slice(1), "").match(BANNED);
 assert.ok(!match, file + " mentions a banned topic: " + match?.[0]);
}
const sitemap = read("out/sitemap.xml");
assert.equal((sitemap.match(/<loc>/g) || []).length, production ? pages.length + FOREIGN_LOCALES.length * LOCAL_PAGES.length + ENGLISH_CATALOG_PAGES.length : 0);
for (const path of pages) if (production) assert.ok(sitemap.includes(canonicalRoot + (path === "/" ? "" : path.slice(1) + "/")));
if (production) {
 for (const [, url] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) assert.equal(new URL(url).origin, "https://elpejae.com");
 assert.ok(read("out/robots.txt").includes("Sitemap: https://elpejae.com/sitemap.xml"));
 assert.ok(read("out/compartir/index.html").includes("https://elpejae.com/"));
}
const headers = read("out/_headers");
assert.ok(headers.includes("frame-ancestors 'none'"));
assert.equal(headers.includes("X-Robots-Tag: noindex"), !production);
assert.ok(production ? /\n\/sw\.js\n  Cache-Control: no-store\n/.test(headers) : headers.includes("Cache-Control: no-store"));
const manifest = JSON.parse(read("out" + manifestPath));
assert.equal(manifest.id, "/");
assert.equal(manifest.name, "El Peaje");
assert.equal(manifest.start_url, "/");
assert.equal(manifest.scope, "/");
assert.equal(manifest.display, "standalone");
const precache = createPrecache("out");
assert.ok(precache[manifestPath], "Missing offline manifest");
for (const [size, purpose] of [[192, "any"], [512, "any"], [512, "maskable"]] as const) {
 const icon = (manifest.icons as { src: string; sizes: string; purpose: string; type: string }[])
   .find(entry => entry.sizes === `${size}x${size}` && entry.purpose === purpose);
 assert.ok(icon && icon.type === "image/png" && precache[icon.src], "Missing install icon: " + size + " " + purpose);
 const png = readFileSync("out" + icon.src);
 assert.equal(png.toString("hex", 0, 8), "89504e470d0a1a0a");
 assert.equal(png.readUInt32BE(16), size);
 assert.equal(png.readUInt32BE(20), size);
}
for (const path of ["/", "/juegos/", "/jugar/", ...GAMES.map(game => gamePath(game.slug) + "/")]) {
 assert.ok(precache[path], "Missing offline HTML for " + path);
 for (const payload of ["index.txt", "__next._full.txt"]) {
   assert.ok(precache[path + payload], "Missing offline Flight payload: " + path + payload);
 }
}
for (const [url, file] of Object.entries(precache)) {
 if (!url.endsWith("/")) continue;
 for (const [, asset] of read("out/" + file).matchAll(/(?:src|href)="(\/_next\/static\/[^"?#]+)/g)) {
   assert.ok(precache[new URL(asset, canonicalRoot).pathname], url + " references a Next asset missing from the offline cache: " + asset);
 }
}
assert.equal(read("out/sw.js"), renderServiceWorker("out"), "Service worker must match the final export");
assert.ok(read("out/404.html").includes("noindex"));
const robots = read("out/robots.txt");
assert.ok(robots.includes("User-Agent: *\nAllow: /"));
assert.ok(robots.includes("User-Agent: OAI-SearchBot\nAllow: /"));
assert.ok(existsSync("out/share-image.png"));
// One share image per game (app/og/[image]/route.tsx): a real 1200×630 PNG under 80 KB.
for (const game of GAMES) {
 const file = "out" + gameShareImagePath(game.slug);
 assert.ok(existsSync(file), "Missing share image " + file);
 const png = readFileSync(file);
 assert.equal(png.toString("hex", 0, 8), "89504e470d0a1a0a", file + " is not a PNG");
 assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], file + " must be 1200×630");
 assert.ok(png.length < 80 * 1024, file + " weighs " + Math.round(png.length / 1024) + " KB (max 80)");
}
console.log("SEO/security: " + (pages.length + FOREIGN_LOCALES.length * LOCAL_PAGES.length + ENGLISH_CATALOG_PAGES.length) + " routes, canonical URLs, links, sitemap, metadata and CSP verified.");
