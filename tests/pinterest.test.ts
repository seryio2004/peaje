import assert from "node:assert/strict";
import { test } from "node:test";
import { generateStaticParams, GET } from "../app/pinterest/images/[image]/route";
import { GAMES, giftDraw } from "../lib/games";
import { QUE_PREFIERES } from "../lib/games/que-prefieres/data/dilemas";
import { pinArt } from "../lib/og/pin-content";
import { pinTexts } from "../lib/og/pinterest-card";
import { assertCovered } from "../lib/og/share-card";
import { PIN_FEED_PATH, PINTEREST_ORIGIN, PINS } from "../lib/pins";
import { SITE_PATHS } from "../lib/site-routes";
import { SITUATIONS } from "../lib/situations";
import worker from "../worker/index";
import { pinterestFeed, scheduledPins } from "../worker/pinterest";

test("Spanish games, lists and situations each get a trackable pin and a static image", () => {
  const games = [...GAMES, giftDraw];
  assert.equal(PINS.length, games.length + games.flatMap(game => game.contentPages ?? []).length + SITUATIONS.length);
  assert.equal(new Set(PINS.map(pin => pin.guid)).size, PINS.length);
  assert.equal(new Set(PINS.map(pin => pin.image)).size, PINS.length);
  assert.deepEqual(generateStaticParams().map(params => params.image), PINS.map(pin => pin.image.split("/").pop()));
  const sitePaths = new Set<string>(SITE_PATHS);
  assert.ok(!sitePaths.has(PIN_FEED_PATH));
  for (const pin of PINS) {
    const url = new URL(pin.url);
    assert.equal(url.origin, PINTEREST_ORIGIN);
    assert.ok(sitePaths.has(url.pathname.slice(0, -1)));
    assert.deepEqual([...url.searchParams], [
      ["utm_source", "pinterest"], ["utm_medium", "social"], ["utm_campaign", pin.slug],
    ]);
    assert.ok(!sitePaths.has(pin.image));
  }
  assert.equal(PINS.find(pin => pin.guid.endsWith("/que-prefieres/preguntas/"))?.title,
    `${QUE_PREFIERES.length} preguntas de ¿Qué prefieres?`);
});

test("every pin draws published content with the bundled fonts", () => {
  for (const pin of PINS) {
    const art = pinArt(pin);
    for (const text of pinTexts(art)) assert.doesNotThrow(() => assertCovered(text, pin.slug));
    const path = new URL(pin.guid).pathname;
    assert.equal(art.kind, !path.startsWith("/juegos/") ? "situation" : path.split("/").length > 4 ? "list" : "game", pin.slug);
    if (art.kind === "list" && art.count) assert.equal(`${art.count} ${art.title}`, pin.title);
    if (art.kind === "situation") assert.equal(art.games.length, 4, pin.slug);
  }
});

test("releases two pins per UTC day and preserves earlier feed entries", () => {
  const start = "2026-12-07";
  assert.deepEqual(scheduledPins(start, Date.parse("2026-12-06T23:59:59Z")), []);
  assert.deepEqual(scheduledPins(undefined, Date.parse(start)), []);
  assert.deepEqual(scheduledPins("2026-02-31", Date.parse(start)), []);
  const first = scheduledPins(start, Date.parse(start));
  assert.deepEqual(first.map(entry => entry.pin.slug), ["juegos-para-navidad", "juegos-para-nochevieja"]);
  const second = scheduledPins(start, Date.parse("2026-12-08"));
  assert.equal(second.length, 4);
  assert.deepEqual(second.slice(0, 2), first);
  assert.equal(second[2].date.toISOString(), "2026-12-08T00:00:00.000Z");
  assert.deepEqual(scheduledPins(start, Date.parse("2027-01-10")).slice(0, 2), first);
});

test("expired seasonal pins yield their slots without dropping any published pin", () => {
  const now = Date.parse("2027-01-01");
  const next = scheduledPins("2026-12-24", now);
  assert.equal(next[0].pin.slug, "juegos-para-nochevieja");
  assert.equal(next[1].pin.slug, "juegos--el-peaje");
  assert.deepEqual(scheduledPins("2026-12-31", now).map(entry => entry.pin), PINS.slice(3, 7));
});

test("RSS 2.0 includes escaped item links, dates, GUIDs and PNG media", async () => {
  const request = new Request(PINTEREST_ORIGIN + PIN_FEED_PATH);
  const response = pinterestFeed(request, "2026-12-07", Date.parse("2026-12-07"));
  assert.equal(response.headers.get("content-type"), "application/rss+xml; charset=utf-8");
  assert.match(response.headers.get("x-robots-tag") ?? "", /noindex/);
  const xml = await response.text();
  assert.match(xml, /<rss version="2.0"/);
  assert.equal((xml.match(/<item>/g) ?? []).length, 2);
  assert.match(xml, /utm_source=pinterest&amp;utm_medium=social&amp;utm_campaign=juegos-para-navidad/);
  assert.match(xml, /<guid isPermaLink="true">https:\/\/elpejae.com\/juegos-para-navidad\/<\/guid>/);
  assert.match(xml, /<pubDate>Mon, 07 Dec 2026 00:00:00 GMT<\/pubDate>/);
  assert.match(xml, /<media:content url="https:\/\/elpejae.com\/pinterest\/images\/juegos-para-navidad.png"/);
  assert.equal(pinterestFeed(new Request(request, { method: "HEAD" }), undefined).body, null);
  assert.equal(pinterestFeed(new Request(request, { method: "POST" }), undefined).status, 405);
});

test("image route produces the vertical PNG and Worker preserves asset status", async () => {
  const request = new Request(PINTEREST_ORIGIN + PINS[0].image);
  const [params] = generateStaticParams();
  const png = await GET(request, { params: Promise.resolve(params) });
  const image = new DataView(await png.arrayBuffer());
  assert.equal(image.getUint32(0), 0x89504e47);
  assert.equal(image.getUint32(16), 1000);
  assert.equal(image.getUint32(20), 1500);
  const env = {
    ASSETS: { fetch: async () => new Response("404", { status: 404 }) },
    METRICS: { idFromName: () => "", get: () => ({ fetch: async () => new Response(null) }) },
    STATS_KEY_SHA256: "",
  };
  const missingImage = await worker.fetch(new Request(PINTEREST_ORIGIN + "/pinterest/images/missing.png"), env);
  assert.equal(missingImage.status, 404);
  assert.equal(missingImage.headers.get("x-robots-tag"), "noindex, noimageindex");
  const other = await worker.fetch(new Request(PINTEREST_ORIGIN + "/missing"), env);
  assert.equal(other.status, 404);
  assert.equal(other.headers.get("x-robots-tag"), null);
});
