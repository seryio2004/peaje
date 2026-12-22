import assert from "node:assert/strict";
import test from "node:test";
import { createHash } from "node:crypto";
import { METRICS_SCRIPT } from "../lib/metrics-client";
import { documentPolicy, inlineScriptHashes, isAdEligibleExportPath, securityHeaders } from "../scripts/security.mjs";
import { validateSiteUrl } from "../scripts/site-environment.mjs";
import { serializeJsonLd, englishCatalogMetadata, siteUrl, pageMetadata, pageStructuredData, siteStructuredData, localizedPageStructuredData, faqStructuredData, breadcrumbTrail, gamePageStructuredData, gameListStructuredData } from "../lib/seo";
import { GAMES, getGame } from "../lib/games";
import { localizedMetadata } from "../lib/i18n";
import { FAQS } from "../lib/site-content";
import { ENGLISH_CATALOG_PAGES } from "../lib/english-catalog-routes";
import { ENGLISH_CATALOG_PATHS, SITE_PAGES, SITE_PATHS } from "../lib/site-routes";

test("CSP permits only the exact inline metrics script, Cloudflare Web Analytics and same-origin requests", () => {
 const script = METRICS_SCRIPT;
 const html = '<head><script src="/app.js"></script><script>' + script + '</script></head>';
 const expected = "'sha256-" + createHash("sha256").update(script).digest("base64") + "'";
 assert.deepEqual(inlineScriptHashes(html), [expected]);
 assert.notDeepEqual(inlineScriptHashes(html.replace("/api/v", "/tampered")), [expected]);
 const policy = documentPolicy(html);
 assert.ok(policy.includes(expected)); 
 assert.match(policy, /script-src [^;]* https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js\/;/);
 assert.equal(policy.split("cloudflareinsights").length, 2);
 assert.ok(!/script-src [^;]*unsafe-inline/.test(policy)); assert.ok(!policy.includes("unsafe-eval"));
 assert.ok(policy.includes("connect-src 'self';"));
 assert.ok(policy.includes("frame-src 'none';"));
 const adPolicy = documentPolicy(html, { adsEnabled: true });
 assert.ok(adPolicy.includes("https://pagead2.googlesyndication.com"));
 assert.ok(adPolicy.includes("https://fundingchoicesmessages.google.com"));
 assert.ok(!/script-src [^;]*unsafe-inline/.test(adPolicy)); assert.ok(!adPolicy.includes("unsafe-eval"));
 assert.equal(isAdEligibleExportPath("index.html"), true);
 assert.equal(isAdEligibleExportPath("juegos-para-fiestas-en-casa/index.html"), true);
 assert.equal(isAdEligibleExportPath("juegos/yo-nunca/frases/index.html"), true);
 assert.equal(isAdEligibleExportPath("jugar/index.html"), false);
 assert.equal(isAdEligibleExportPath("juegos/el-impostor/index.html"), false);
 assert.equal(isAdEligibleExportPath("en/games/imposter/index.html"), false);
 assert.equal(isAdEligibleExportPath("aviso-legal/index.html"), false);
 assert.ok(securityHeaders("staging").includes("noindex")); assert.ok(!securityHeaders("production").includes("noindex"));
});
test("production URLs use the one canonical domain", () => {
 for (const url of ["javascript:alert(1)", "https://user:pass@elpejae.com", "https://elpejae.com?x=1", "https://elpejae.com/#a", "http://elpejae.com", "https://localhost", "https://elpeaje.com", "https://www.elpejae.com", "https://elpejae.com:8443", "https://elpejae.com/wrong"]) assert.throws(()=>validateSiteUrl(url,"production",""));
 assert.equal(validateSiteUrl("https://elpejae.com/","production",""),"https://elpejae.com");
 assert.throws(()=>validateSiteUrl("https://elpejae.com/peaje/","production","/peaje"));
 assert.equal(validateSiteUrl("http://localhost:3000","development",""),"http://localhost:3000");
});
test("JSON-LD cannot escape its script element and each route has its own canonical", () => {
 const serialized = serializeJsonLd({name:'</script><script>alert(1)</script>'});
 assert.ok(!serialized.includes("<")); assert.equal(JSON.parse(serialized).name,'</script><script>alert(1)</script>');
 const canonicals = SITE_PATHS.map(path => pageMetadata(path).alternates?.canonical);
 assert.equal(new Set(canonicals).size, Object.keys(SITE_PAGES).length);
});
test("page breadcrumbs match canonical navigation and the game advertises its real free web offer", () => {
 const graph = pageStructuredData("/castigos-para-previas", "Castigos y retos para previas")["@graph"] as { url?: string; "@id"?: string; breadcrumb?: { "@id": string }; itemListElement?: { item: string }[] }[];
 const page = graph[0], breadcrumb = graph[1];
 assert.equal(page.url, pageMetadata("/castigos-para-previas").alternates?.canonical);
 assert.equal(page.breadcrumb?.["@id"], breadcrumb["@id"]);
 assert.deepEqual(breadcrumb.itemListElement?.map(item => item.item), ["https://elpejae.com/", page.url]);
 const game = siteStructuredData()["@graph"].find(node => Array.isArray(node["@type"]) && node["@type"].includes("VideoGame"));
 assert.equal(game?.offers?.price, 0);
 assert.equal(game?.offers?.priceCurrency, "EUR");
 assert.ok((pageMetadata("/jugar").title as { absolute: string }).absolute.endsWith("online gratis"));
});
test("game pages and El Peaje guides build nested breadcrumbs from the route registry", () => {
 assert.deepEqual(breadcrumbTrail("/juegos/el-impostor", "El impostor").map(item => item.path), ["/", "/juegos", "/juegos/el-impostor"]);
 assert.deepEqual(breadcrumbTrail("/como-jugar", "Cómo jugar").map(item => item.path), ["/", "/juegos", "/juegos/el-peaje", "/como-jugar"]);
 const graph = gamePageStructuredData(getGame("el-impostor"))["@graph"] as { "@type": string | string[]; "@id"?: string; itemListElement?: { item: string }[]; about?: { "@id": string } }[];
 assert.deepEqual(graph[1].itemListElement?.map(item => item.item), ["https://elpejae.com/", "https://elpejae.com/juegos/", "https://elpejae.com/juegos/el-impostor/"]);
 assert.equal(graph[0].about?.["@id"], "https://elpejae.com/juegos/el-impostor/#game");
 assert.deepEqual(graph[2]["@type"], ["Game", "WebApplication"], "Playable games are also web applications");
 const peaje = gamePageStructuredData(getGame("el-peaje"))["@graph"] as { about?: { "@id": string } }[];
 assert.equal(peaje.length, 2, "El Peaje reuses the site-wide game node");
 assert.equal(peaje[0].about?.["@id"], "https://elpejae.com/#game");
 assert.equal(gameListStructuredData("/").itemListElement.length, GAMES.length);
 const meta = pageMetadata("/juegos/el-peaje");
 assert.equal(meta.alternates?.languages && (meta.alternates.languages as Record<string, string>).en, "https://elpejae.com/en/games/el-peaje/");

});
test("translated pages describe themselves in their language and link to the shared site", () => {
 const [page, breadcrumb] = localizedPageStructuredData("de", "rules", "Spielregeln", "Beschreibung", "Start")["@graph"] as unknown as [{ url: string; inLanguage: string; isPartOf: { "@id": string } }, { itemListElement: { item: string }[] }];
 assert.equal(page.url, "https://elpejae.com/de/spielregeln/");
 assert.equal(page.inLanguage, "de");
 assert.equal(page.isPartOf["@id"], siteStructuredData()["@graph"][0]["@id"]);
 assert.deepEqual(breadcrumb.itemListElement.map(item => item.item), ["https://elpejae.com/de/", "https://elpejae.com/de/spielregeln/"]);
 assert.equal(localizedPageStructuredData("en", "play", "Play", "d", "Home")["@graph"].length, 1);
 const og = localizedMetadata("pt", "home", "t", "d").openGraph as { locale: string; alternateLocale: string[] };
 assert.equal(og.locale, "pt_PT"); assert.ok(og.alternateLocale.includes("es_ES")); assert.ok(!og.alternateLocale.includes("pt_PT"));
 assert.equal(faqStructuredData("/preguntas-frecuentes", FAQS).mainEntity.length, FAQS.length);
});

test("English catalog pages pair only with their exact Spanish equivalents", async () => {
 const sitemap = (await import("../app/sitemap")).default();
 assert.equal(ENGLISH_CATALOG_PATHS.length, 20);
 for (const { es, en } of ENGLISH_CATALOG_PAGES) {
   assert.ok(es in SITE_PAGES, es);
   const languages = { es: siteUrl(es), en: siteUrl(en) };
   assert.deepEqual(pageMetadata(es as (typeof SITE_PATHS)[number]).alternates, { canonical: languages.es, languages });
   assert.deepEqual(englishCatalogMetadata(en).alternates, { canonical: languages.en, languages });
   for (const url of Object.values(languages)) {
     const entry = sitemap.find(page => page.url === url);
     assert.deepEqual(entry?.alternates?.languages, languages);
   }
 }
 assert.equal(pageMetadata("/juegos/que-prefieres/preguntas-dificiles").alternates?.languages, undefined);
});

test("sitemap emits recorded lastModified dates without fabricating missing ones", async () => {
 const sitemap = (await import("../app/sitemap")).default();
 const home = sitemap.find(page => page.url === siteUrl("/"));
 const privacy = sitemap.find(page => page.url === siteUrl("/privacidad"));
 assert.match(String(home?.lastModified ?? ""), /^\d{4}-\d{2}-\d{2}$/);
 assert.equal(privacy?.lastModified, undefined);
});
