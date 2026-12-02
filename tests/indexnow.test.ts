import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { buildRequests, changedRoutes, sitemapUrls } from "../scripts/indexnow.mjs";

const origin = "https://elpejae.com";

test("IndexNow arma lotes oficiales con la clave publicada", () => {
  const urls = Array.from({ length: 10_001 }, (_, index) => origin + "/pagina-" + index + "/");
  const [first, second] = buildRequests(urls);

  assert.equal(first.host, "elpejae.com");
  assert.match(first.key, /^[0-9a-f]{32}$/);
  assert.equal(first.keyLocation, origin + "/" + first.key + ".txt");
  assert.equal(readFileSync(new URL("../public/" + first.key + ".txt", import.meta.url), "utf8"), first.key);
  assert.deepEqual(first.urlList, urls.slice(0, 10_000));
  assert.deepEqual(second, { ...first, urlList: urls.slice(10_000) });
});

test("IndexNow extrae loc y filtra por origen, ruta y duplicados", () => {
  const xml = `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url><loc>${origin}/juegos/?a=1&amp;b=2</loc>
      <xhtml:link rel="alternate" href="${origin}/en/" />
    </url>
    <url><loc>${origin}/juegos/?a=1&amp;b=2#seccion</loc></url>
    <url><loc>${origin}/compartir/</loc></url>
    <url><loc>https://www.elpejae.com/juegos/</loc></url>
    <url><loc>http://elpejae.com/juegos/</loc></url>
    <url><loc>blob:https://elpejae.com/juegos/</loc></url>
    <url><loc>https://elpejae.com.ejemplo.com/juegos/</loc></url>
    <url><loc>/juegos/</loc></url>
  </urlset>`;

  const urls = sitemapUrls(xml);
  assert.deepEqual(buildRequests(urls, new Set(["/juegos"]))[0].urlList, [origin + "/juegos/?a=1&b=2"]);
  assert.deepEqual(buildRequests(urls, new Set()), []);
  assert.throws(() => sitemapUrls("<sitemapindex></sitemapindex>"), /urlset/);
});

test("IndexNow usa el registro para acotar cambios y avisa de todo si son compartidos", () => {
  const spanish = ["/", "/juegos", "/juegos/yo-nunca", "/juegos/yo-nunca/preguntas", "/juegos/paranoia"];
  const localized = [{ language: "en", path: "/en" }, { language: "pt", path: "/pt" }];
  assert.deepEqual(
    changedRoutes(["lib/games/yo-nunca/data/preguntas.ts", "lib/translations/pt.ts"], spanish, localized),
    new Set(["/juegos/yo-nunca", "/juegos/yo-nunca/preguntas", "/pt"]),
  );
  assert.equal(changedRoutes(["app/layout.tsx"], spanish, localized), undefined);
  assert.deepEqual(changedRoutes([], spanish, localized), new Set());
});
