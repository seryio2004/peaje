import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { generateStaticParams, GET } from "../app/pinterest/images/[image]/route";
import { QUE_PREFIERES } from "../lib/games/que-prefieres/data/dilemas";
import { pinArt } from "../lib/og/pin-content";
import { pinTexts } from "../lib/og/pinterest-card";
import { assertCovered } from "../lib/og/share-card";
import { PIN_FEED_PATH, PIN_FEED_PATH_EN, PIN_FEED_PATHS, PIN_TOPIC_FEEDS, PINTEREST_ORIGIN, PINS } from "../lib/pins";
import { PIN_TOPIC_START_INDEX } from "../lib/pinterest-order";
import { ENGLISH_GAME_SLUGS, englishGameRoute } from "../lib/english-catalog-routes";
import { getGame } from "../lib/games";
import { recommend, type RecommendCriteria } from "../lib/recommender";
import { ENGLISH_CATALOG_PATHS, SITE_PATHS } from "../lib/site-routes";
import { SITUATIONS } from "../lib/situations";
import { englishGame } from "../lib/translations/catalog-en/content";
import worker from "../worker/index";
import { pinterestFeed, scheduledPins } from "../worker/pinterest";

// Date and GUID of every pin in the feeds on 21 December 2026, hashed from main before the batch of that day.
const PUBLISHED_ES_HASH = "8af6d9cd2e768391269244ffb0bc60254366568460a1721efa1ef1ec089fbb64";
const PUBLISHED_EN_HASH = "800ea490b3605cadee273f7fef425718d49ed1af2b537c6a627be45a2b3e9fcf";
// The same for the 30 English pins queued up to 9 January, hashed before the batch of 26 December.
const QUEUED_EN_HASH = "66ed2bf799ebbeec65be94badbb968ce03ed604b765b10ce87215eb802817d8f";

test("Games, guides and lists in both languages each get a trackable pin and a static image", () => {
  assert.equal(PINS.length, 157);
  // Freeze the 24 Spanish pins that were already in the feed on 20 December 2026.
  const published = PINS.slice(0, 24).map(pin => pin.path).join(",");
  assert.equal(createHash("sha256").update(published).digest("hex"),
    "32bcce79e1fa2c1c5b12aeda69dcde98fa28f906bb3657f52e86d422640339d9");
  assert.equal(new Set(PINS.map(pin => pin.guid)).size, PINS.length);
  assert.equal(new Set(PINS.map(pin => pin.image)).size, PINS.length);
  assert.deepEqual(generateStaticParams().map(params => params.image), PINS.map(pin => pin.image.split("/").pop()));
  const sitePaths = new Set<string>([...SITE_PATHS, ...ENGLISH_CATALOG_PATHS.map(path => path.slice(0, -1))]);
  assert.ok(!sitePaths.has(PIN_FEED_PATH));
  assert.ok(!sitePaths.has(PIN_FEED_PATH_EN));
  for (const pin of PINS) {
    const url = new URL(pin.url);
    assert.equal(url.origin, PINTEREST_ORIGIN);
    assert.ok(sitePaths.has(url.pathname.slice(0, -1)));
    const params: [string, string][] = [
      ["utm_source", "pinterest"], ["utm_medium", "social"], ["utm_campaign", pin.slug],
    ];
    if (["/juegos/el-impostor", "/juegos/la-bomba", "/juegos/tres-en-cinco", "/juegos/yo-nunca", "/juegos/que-prefieres", "/juegos/en-la-frente"].includes(pin.path) && pin.variant === "carnaval") {
      params.push(["pack", "carnaval"]);
    }
    assert.deepEqual([...url.searchParams], params);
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
    const situation = SITUATIONS.some(entry => path === "/" + entry.slug + "/") || /^\/en\/[^/]+\/$/.test(path);
    const game = /^\/(juegos|en\/games)\/[^/]+\/$/.test(path);
    // Second pins of a page always show entries of a list, whatever the page is.
    assert.equal(art.kind, pin.variant ? "list" : situation ? "situation" : game ? "game" : "list", pin.slug);
    assert.doesNotMatch([pin.title, pin.description, ...pinTexts(art)].join(" "), /alcohol|cerveza|borracho|beer|drunk|drinking game/i);
    if (pin.variant) assert.notEqual(pin.title, PINS.find(first => first.path === pin.path && !first.variant)?.title);
    if (art.kind === "list" && art.count) assert.equal(`${art.count} ${art.title}`, pin.title);
    if (art.kind === "situation" && pin.language === "es") assert.equal(art.games.length, 4, pin.slug);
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
  assert.deepEqual(scheduledPins("2026-12-31", now).map(entry => entry.pin), PINS.slice(3, 5));
});

test("RSS 2.0 includes escaped item links, dates, GUIDs and PNG media", async () => {
  const request = new Request(PINTEREST_ORIGIN + PIN_FEED_PATH);
  const response = pinterestFeed(request, "2026-12-07", Date.parse("2026-12-07"));
  assert.equal(response.headers.get("content-type"), "application/rss+xml; charset=utf-8");
  assert.match(response.headers.get("x-robots-tag") ?? "", /noindex/);
  const xml = await response.text();
  assert.match(xml, /<rss version="2.0"/);
  assert.equal((xml.match(/<item xml:lang="es">/g) ?? []).length, 2);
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
  for (const path of PIN_FEED_PATHS) {
    const feed = await worker.fetch(new Request(PINTEREST_ORIGIN + path), env);
    assert.equal(feed.status, 200);
    assert.match(feed.headers.get("content-type") ?? "", /application\/rss/);
  }
  const missingImage = await worker.fetch(new Request(PINTEREST_ORIGIN + "/pinterest/images/missing.png"), env);
  assert.equal(missingImage.status, 404);
  assert.equal(missingImage.headers.get("x-robots-tag"), "noindex, noimageindex");
  const other = await worker.fetch(new Request(PINTEREST_ORIGIN + "/missing"), env);
  assert.equal(other.status, 404);
  assert.equal(other.headers.get("x-robots-tag"), null);
});

test("each board releases two pins/day through 21 Dec and slows to one pin/day from 22 Dec", async () => {
  const start = "2026-12-09";
  assert.equal(scheduledPins(start, Date.parse("2026-12-20")).length, 24);
  assert.deepEqual(scheduledPins(start, Date.parse("2026-12-21")).slice(24).map(entry => entry.pin.slug),
    ["juegos-para-nochevieja--2", "juegos--amigo-invisible--2"]);
  assert.equal(scheduledPins(start, Date.parse("2026-12-20"), "en").length, 9);
  assert.equal(scheduledPins(start, Date.parse("2026-12-21"), "en").length, 11);
  assert.equal(scheduledPins(start, Date.parse("2026-12-22"), "en").length, 12);
  for (const [language, path, count] of [["es", PIN_FEED_PATH, 86], ["en", PIN_FEED_PATH_EN, 71]] as const) {
    const request = new Request(PINTEREST_ORIGIN + path);
    const xml = await pinterestFeed(request, start, Date.parse("2027-02-20")).text();
    assert.ok(xml.includes(`<language>${language}</language>`));
    assert.ok(xml.includes(`<link>${PINTEREST_ORIGIN}${language === "en" ? "/en/" : "/"}</link>`));
    if (language === "es") assert.ok(!xml.includes("/en/"));
    const items = xml.split("<item ").slice(1);
    assert.equal(items.length, count);
    const pins = PINS.filter(pin => pin.language === language);
    assert.equal(pins.length, count);
    items.forEach((item, index) => {
      const pin = pins[index];
      // Two pins/day through 21 Dec (26 ES, 11 EN with restart on 21 Dec); 1 pin/day from 22 Dec.
      let day: number;
      if (language === "en") {
        day = index < 9 ? 9 + Math.floor(index / 2) : index < 11 ? 21 : 22 + (index - 11);
      } else {
        day = index < 26 ? 9 + Math.floor(index / 2) : 22 + (index - 26);
      }
      const date = new Date(Date.UTC(2026, 11, day));
      assert.ok(item.startsWith(`xml:lang="${language}">`));
      assert.ok(item.includes(`<pubDate>${date.toUTCString()}</pubDate>`), pin.slug);
      assert.ok(item.includes(`<link>${pin.url.replaceAll("&", "&amp;")}</link>`));
      assert.ok(item.includes(`<guid isPermaLink="true">${pin.guid}</guid>`));
      assert.ok(item.includes(`<media:content url="${PINTEREST_ORIGIN}${pin.image}"`));
    });
  }
});

test("a restart never moves pins back in time or past a later start", () => {
  // Started after 22 Dec, the English queue releases one pin/day continuously.
  const late = scheduledPins("2026-12-25", Date.parse("2027-03-10"), "en");
  late.forEach((entry, index) => assert.equal(entry.date.getTime(), Date.UTC(2026, 11, 25 + index)));
  assert.equal(late.length, 71);
  // Nothing of the second batch appears before 21 December.
  assert.equal(scheduledPins("2026-12-09", Date.parse("2026-12-20T23:59:59Z"), "en").length, 9);
});

test("the Reyes pin of the gift draw is not imported after 3 January", () => {
  const slugs = (start: string) => scheduledPins(start, Date.parse("2027-02-01")).map(entry => entry.pin.slug);
  assert.ok(slugs("2026-12-09").includes("juegos--amigo-invisible--2"));
  assert.ok(!slugs("2026-12-24").includes("juegos--amigo-invisible--2"));
});

test("Carnival pack pins open the game with its Carnival deck and keep earlier slots", () => {
  const esPins = PINS.filter(pin => pin.language === "es");
  const slugs = [
    "juegos--el-impostor--carnaval",
    "juegos--la-bomba--carnaval",
    "juegos--tres-en-cinco--carnaval",
    "juegos--yo-nunca--carnaval",
    "juegos--que-prefieres--carnaval",
  ];
  assert.deepEqual(esPins.slice(32, 37).map(pin => pin.slug), slugs);
  for (const pin of esPins.slice(32, 37)) {
    const url = new URL(pin.url);
    assert.equal(url.searchParams.get("pack"), "carnaval", pin.slug);
    assert.equal(url.hash, "");
    assert.equal(pin.topic, "fiestas");
    assert.ok(pin.title.length <= 100 && pin.description.length <= 500, pin.slug);
  }
  const days = scheduledPins("2026-12-09", Date.parse("2027-03-01")).slice(32, 37).map(({ pin, date }) => `${date.toISOString().slice(0, 10)} ${pin.slug}`);
  assert.deepEqual(days, [
    "2026-12-28 juegos--el-impostor--carnaval",
    "2026-12-29 juegos--la-bomba--carnaval",
    "2026-12-30 juegos--tres-en-cinco--carnaval",
    "2026-12-31 juegos--yo-nunca--carnaval",
    "2027-01-01 juegos--que-prefieres--carnaval",
  ]);
});

test("San Valentín and Carnaval pins jump to their page section and expire after the holiday", () => {
  const sanValentin = PINS.find(pin => pin.slug === "juegos-para-parejas-en-casa--san-valentin");
  const carnaval = PINS.find(pin => pin.slug === "juegos-para-fiestas-en-casa--carnaval");
  assert.equal(new URL(sanValentin!.url).hash, "#san-valentin");
  assert.equal(new URL(carnaval!.url).hash, "#carnaval");
  // Released at 1/day on 22 and 23 December 2026 (6–8 weeks ahead).
  const dec23 = scheduledPins("2026-12-09", Date.parse("2026-12-23")).slice(-2).map(entry => entry.pin.slug);
  assert.deepEqual(dec23, [
    "juegos-para-parejas-en-casa--san-valentin",
    "juegos--que-prefieres--preguntas-para-parejas--san-valentin",
  ]);
  // Expired after their holidays.
  const late = scheduledPins("2027-02-03", Date.parse("2027-03-01")).map(entry => entry.pin.slug);
  assert.ok(!late.includes("juegos-para-fiestas-en-casa--carnaval"));
  assert.ok(!late.includes("juegos-para-parejas-en-casa--san-valentin"));
});

test("topic feeds partition upcoming Spanish pins without duplicating already-published ones", async () => {
  const start = "2026-12-09";
  const allEs = PINS.filter(pin => pin.language === "es");
  const publishedGuids = new Set(allEs.slice(0, PIN_TOPIC_START_INDEX).map(pin => pin.guid));
  const seenInTopics = new Set<string>();

  for (const [path, meta] of Object.entries(PIN_TOPIC_FEEDS)) {
    // Nothing in topic feeds before 21 December.
    assert.equal(scheduledPins(start, Date.parse("2026-12-20"), "es", meta.topic).length, 0);
    const entries = scheduledPins(start, Date.parse("2027-02-20"), "es", meta.topic);
    assert.ok(entries.length > 0, path);
    for (const { pin } of entries) {
      assert.ok(!publishedGuids.has(pin.guid), `${pin.slug} already published`);
      assert.ok(!seenInTopics.has(pin.guid), `${pin.slug} duplicated across topic feeds`);
      seenInTopics.add(pin.guid);
    }
    const xml = await pinterestFeed(new Request(PINTEREST_ORIGIN + path), start, Date.parse("2027-02-20")).text();
    assert.ok(xml.includes(`<title>${meta.title}</title>`));
    assert.equal((xml.match(/<item /g) ?? []).length, entries.length);
  }
  assert.equal(seenInTopics.size, allEs.length - PIN_TOPIC_START_INDEX);
});

test("the 21 December batch adds second pins and Adivina el dibujo in each queue", () => {
  const esPins = PINS.filter(pin => pin.language === "es");
  // The third English batch comes after these 30.
  const enPins = PINS.filter(pin => pin.language === "en").slice(0, 30);
  assert.deepEqual(esPins.slice(-7).map(pin => pin.slug), [
    "recomendador-de-juegos--2",
    "juegos--conversaciones-a-dos--2",
    "juegos--en-la-onda--2",
    "juegos-para-despedidas-de-soltera-y-soltero--2",
    "juegos-para-grupos-grandes--2",
    "juegos--adivina-el-dibujo",
    "juegos--adivina-el-dibujo--palabras",
  ]);
  assert.deepEqual(enPins.slice(-9, -4).map(pin => pin.slug), [
    "en--party-games-for-adults--2",
    "en--house-party-games--2",
    "en--couples-games-at-home--2",
    "en--icebreaker-games--2",
    "en--games--2",
  ]);
  for (const pin of [...esPins.slice(-7, -2), ...enPins.slice(-9, -4)]) {
    assert.equal(pin.variant, "2");
    if (pin.language === "es") assert.ok(pin.topic, pin.slug);
    assert.ok(pin.title.length <= 100 && pin.description.length <= 500, pin.slug);
  }
  // One a day from 22 December: the seven Carnival pins push the last Spanish pin to 19 February.
  const last = scheduledPins("2026-12-09", Date.parse("2027-03-01")).at(-1)!;
  assert.equal(last.pin.slug, "juegos--adivina-el-dibujo--palabras");
  assert.equal(last.date.toISOString(), "2027-02-19T00:00:00.000Z");
});

test("Couples Questions and Name 3 in 5 Seconds close the second English batch with a game pin and a list pin each", () => {
  const enPins = PINS.filter(pin => pin.language === "en").slice(0, 30);
  assert.deepEqual(enPins.slice(-4).map(pin => pin.slug), [
    "en--games--couples-questions",
    "en--games--couples-questions--questions",
    "en--games--five-second-rule",
    "en--games--five-second-rule--categories",
  ]);
  const schedule = scheduledPins("2026-12-09", Date.parse("2027-01-09"), "en").slice(-4);
  assert.deepEqual(schedule.map(entry => entry.date.toISOString().slice(0, 10)), ["2027-01-06", "2027-01-07", "2027-01-08", "2027-01-09"]);
  for (const pin of enPins.slice(-4)) {
    assert.equal(pin.variant, undefined);
    assert.equal(pin.topic, undefined);
    assert.ok(pin.title.length <= 100 && pin.description.length <= 500, pin.slug);
    assert.equal(pinArt(pin).kind, pin.path.split("/").length === 4 ? "game" : "list", pin.slug);
  }
});

test("the third English batch releases 34 pins, one a day from 10 January to 12 February", () => {
  const schedule = scheduledPins("2026-12-09", Date.parse("2027-03-01"), "en");
  assert.equal(schedule.length, 71);
  // The 30 pins queued before this batch keep their slot, date and GUID.
  const queued = schedule.slice(0, 30).map(({ pin, date }) => `${date.toISOString().slice(0, 10)} ${pin.guid}`);
  assert.equal(createHash("sha256").update(queued.join("\n")).digest("hex"), QUEUED_EN_HASH);

  const additions = schedule.slice(64, 68);
  assert.deepEqual(additions.map(({ pin }) => pin.path), [
    "/en/games/forbidden-words", "/en/games/forbidden-words/cards", "/en/games/heads-up", "/en/games/heads-up/words",
  ]);
  additions.forEach(({ date }, index) => assert.equal(date.getTime(), Date.UTC(2027, 1, 13 + index)));
  const batch = schedule.slice(30, 64);
  assert.equal(batch.length, 34);
  batch.forEach(({ pin, date }, index) => {
    assert.equal(date.getTime(), Date.UTC(2027, 0, 10 + index), pin.slug);
    assert.ok(pin.title.length <= 100 && pin.description.length <= 500, pin.slug);
    if (index > 0) assert.notEqual(pin.path, batch[index - 1].pin.path, `${pin.slug} follows a pin of the same page`);
  });
  assert.equal(batch.at(-1)!.date.toISOString(), "2027-02-12T00:00:00.000Z");
  const english = PINS.filter(pin => pin.language === "en");
  assert.equal(new Set(english.map(pin => pin.title)).size, english.length);
  assert.equal(new Set(english.map(pin => pin.description)).size, english.length);
  // Every page of the English catalogue has at least one pin.
  assert.deepEqual(ENGLISH_CATALOG_PATHS.filter(path => !english.some(pin => pin.path + "/" === path)), []);
});

test("Two Truths and a Lie, Draw and Guess and its list follow Forbidden Words and Heads Up", () => {
  const added = scheduledPins("2026-12-09", Date.parse("2027-03-01"), "en").slice(68);
  assert.deepEqual(added.map(({ pin }) => pin.path), [
    "/en/games/two-truths-and-a-lie", "/en/games/draw-and-guess", "/en/games/draw-and-guess/words",
  ]);
  assert.deepEqual(added.map(({ pin }) => pinArt(pin).kind), ["game", "game", "list"]);
  assert.deepEqual(added.map(({ date }) => date.toISOString().slice(0, 10)), ["2027-02-17", "2027-02-18", "2027-02-19"]);
});

test("the English home pin quotes what its picker recommends", () => {
  const games = ENGLISH_GAME_SLUGS.map(slug => englishGame(slug, getGame(englishGameRoute(slug)!.spanish), ""));
  const names = (criteria: RecommendCriteria) => recommend(criteria, games).slice(0, 3).map(entry => entry.game.name);
  assert.ok(names({ players: 2 }).includes("Couples Questions"));
  assert.deepEqual(names({ players: 6, seConocen: false }), ["Would You Rather", "Never Have I Ever", "Imposter"]);
  assert.ok(names({ players: 10, time: "rapido" }).includes("Most Likely To"));
});

test("pins already in the feed on 21 December keep their slot, date and GUID", () => {
  const start = "2026-12-09";
  const guids = (language: "es" | "en") => scheduledPins(start, Date.parse("2026-12-21"), language)
    .map(({ pin, date }) => `${date.toISOString().slice(0, 10)} ${pin.guid}`);
  assert.equal(guids("es").length, 26);
  assert.equal(guids("en").length, 11);
  assert.equal(createHash("sha256").update(guids("es").join("\n")).digest("hex"), PUBLISHED_ES_HASH);
  assert.equal(createHash("sha256").update(guids("en").join("\n")).digest("hex"), PUBLISHED_EN_HASH);
});
