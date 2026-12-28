import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { METRICS_SCRIPT } from "../lib/metrics-client";
import { ENGLISH_GAME_SLUGS } from "../lib/english-catalog-routes";
import { GAMES, giftDraw } from "../lib/games";
import { DAY_MS, createMetricsWorker, utcDay } from "../worker/metrics";
import { Metrics } from "../worker/metrics-store";

// Runtime SQLite comes with Node 22. The project still uses Node 20 type declarations.
type TestDatabase = {
  exec(sql: string): void;
  prepare(sql: string): { all(...args: (string | number | Uint8Array)[]): Record<string, unknown>[] };
  close(): void;
};
const { DatabaseSync } = createRequire(import.meta.url)("node:sqlite") as {
  DatabaseSync: new (path: string) => TestDatabase;
};

const base = "https://elpejae.com";
const key = "a".repeat(64);
const view = {
  path: "/juegos/la-bomba/",
  referrer: "google.com",
  utm_source: "buscador",
  utm_medium: "organico",
  utm_campaign: "navidad",
  language: "es",
  device: "mobile",
};
const browser = {
  origin: base,
  "sec-fetch-site": "same-origin",
  "user-agent": "Mozilla/5.0 (Android 13) Chrome/131.0 Mobile Safari/537.36",
  "cf-connecting-ip": "192.0.2.1",
  "content-type": "application/json",
};

function fixture() {
  const db = new DatabaseSync(":memory:");
  let alarm: number | null = null;
  const store = new Metrics({
    storage: {
      sql: {
        exec(query, ...args) {
          if (!args.length && query.trimStart().startsWith("CREATE TABLE")) {
            db.exec(query);
            return [];
          }
          return db.prepare(query).all(...args);
        },
      },
      transactionSync(callback) {
        db.exec("BEGIN");
        try {
          const result = callback();
          db.exec("COMMIT");
          return result;
        } catch (error) {
          db.exec("ROLLBACK");
          throw error;
        }
      },
      getAlarm: async () => alarm,
      setAlarm: async time => { alarm = time; },
    },
  });
  const worker = createMetricsWorker();
  const env = {
    METRICS: { idFromName: () => "site", get: () => store },
    ASSETS: { fetch: async () => new Response("asset") },
    STATS_KEY_SHA256: createHash("sha256").update(key).digest("hex"),
  };
  return {
    db, store, alarm: () => alarm,
    post(data: unknown, headers: Record<string, string> = {}, cf: Record<string, string> = { country: "ES" }) {
      const req = new Request(base + "/api/v", {
        method: "POST",
        headers: { ...browser, ...headers },
        body: typeof data === "string" ? data : JSON.stringify(data),
      });
      return worker.fetch(Object.assign(req, { cf }), env);
    },
    get(path: string, authorization?: string) {
      return worker.fetch(new Request(base + path, { headers: authorization ? { authorization } : {} }), env);
    },
  };
}

const day = () => utcDay(Date.now());
const query = (from = day(), to = day()) => "/api/s?desde=" + from + "&hasta=" + to;
const bearer = "Bearer " + key;

test("groups views and games by day, deduplicates concurrent hits and rotates the digest", async t => {
  const firstDay = Date.parse("2026-12-03T11:00:00Z");
  const clock = t.mock.method(Date, "now", () => firstDay);
  const { db, post, get, store, alarm } = fixture();
  t.after(() => db.close());
  const first = day();
  const responses = await Promise.all([
    post(view), post(view), post(view, { "user-agent": browser["user-agent"] + " Other" }),
    post(view, { "cf-connecting-ip": "192.0.2.2" }),
    post({ event: "game_start", game_slug: "la-bomba" }),
    post({ event: "game_end", game_slug: "la-bomba" }),
    post({ event: "game_share", game_slug: "la-bomba" }),
    post({ event: "game_next_click", game_slug: "la-bomba" }),
  ]);
  assert.ok(responses.every(result => result.status === 204));
  assert.equal(alarm(), Date.parse("2026-12-04T00:00:00Z"));
  const { days, counts } = await (await get(query(), bearer)).json();
  assert.deepEqual(days, [{ day: first, views: 4, visitors: 3 }]);
  assert.deepEqual(Object.fromEntries(counts.map((row: { dimension: string; value: string; count: number }) =>
    [row.dimension, [row.value, row.count]])), {
    country: ["ES", 4], device: ["mobile", 4], game_end: ["la-bomba", 1], game_start: ["la-bomba", 1],
    game_share: ["la-bomba", 1], game_next_click: ["la-bomba", 1],
    language: ["es", 4], page: ["/juegos/la-bomba", 4], referrer: ["google.com", 4],
    utm_source: ["buscador", 4], utm_medium: ["organico", 4], utm_campaign: ["navidad", 4],
  });

  clock.mock.mockImplementation(() => firstDay + DAY_MS);
  await store.alarm();
  assert.equal(db.prepare("SELECT * FROM seen").all().length, 0);
  assert.equal(db.prepare("SELECT * FROM daily_salt").all().length, 0);
  assert.equal((await post(view)).status, 204);
  const result = await (await get(query(first, day()), bearer)).json();
  assert.deepEqual(result.days, [{ day: first, views: 4, visitors: 3 }, { day: day(), views: 1, visitors: 1 }]);

  clock.mock.mockImplementation(() => firstDay + 90 * DAY_MS);
  await store.alarm();
  assert.equal(db.prepare("SELECT * FROM totals").all().length, 1);
  assert.equal(db.prepare("SELECT * FROM counts WHERE day = ?").all(first).length, 0);
});

test("stats aggregate starts and ends for every catalog game", async t => {
  const { db, post, get } = fixture();
  t.after(() => db.close());
  const events = ["game_start", "game_end"];
  const expected = new Map<string, number>();
  for (const slug of [...GAMES.map(game => game.slug), ...ENGLISH_GAME_SLUGS]) {
    for (const event of events) {
      assert.equal((await post({ event, game_slug: slug })).status, 204, slug);
      expected.set(event + ":" + slug, 1);
    }
  }
  assert.equal((await post({ event: "game_start", game_slug: giftDraw.slug })).status, 400);
  const stats = await (await get(query(), bearer)).json() as {
    counts: { dimension: string; value: string; count: number }[];
  };
  assert.deepEqual(new Map(stats.counts.map(({ dimension, value, count }) =>
    [dimension + ":" + value, count])), expected);
});

test("rejects malformed, oversized, foreign, prerender and bot traffic", async t => {
  const { db, post, get } = fixture();
  t.after(() => db.close());
  for (const bad of [
    null, [], "bad json", { ...view, path: "/inventado/" }, { ...view, path: "/?id=private" },
    { ...view, referrer: "https://google.com/?email=x" }, { ...view, utm_source: "someone@example.com" },
    { ...view, device: "tablet" }, { ...view, session_id: "extra" }, { ...view, country: "FR" },
    { event: "game_abandon", game_slug: "la-bomba" }, { event: "game_start", game_slug: "inventado" },
    { event: "game_start", game_slug: "la-bomba", session_id: "extra" },
  ]) assert.equal((await post(bad)).status, 400);
  assert.equal((await post("x".repeat(1025))).status, 413);
  assert.equal((await post(view, { "content-length": "1025" })).status, 413);
  assert.equal((await post(view, { "content-type": "text/plain" })).status, 415);
  assert.equal((await post(view, { origin: "https://otra.test" })).status, 403);
  const ignored: Record<string, string>[] = [
    { "user-agent": "Googlebot/2.1" }, { "sec-purpose": "prefetch;prerender" },
    { "sec-gpc": "1" }, { dnt: "1" },
  ];
  for (const headers of ignored) assert.equal((await post(view, headers)).status, 204);
  assert.deepEqual((await (await get(query(), bearer)).json()).days, []);
  assert.equal((await post({ ...view, path: "/en/play/" }, { origin: "null" })).status, 204);
  assert.equal((await post({ ...view, path: "/en/games/imposter/words/" })).status, 204);
  assert.equal((await post({ ...view, path: "/fr/games/imposter/words/" })).status, 400);
});

test("limits IP traffic and high-cardinality referrers per day", async t => {
  const clock = t.mock.method(Date, "now", () => Date.parse("2026-12-03T11:00:00Z"));
  const { db, post, get } = fixture();
  t.after(() => db.close());
  for (let i = 0; i < 120; i++) {
    assert.equal((await post({ ...view, referrer: "ref-" + i + ".example" })).status, 204);
  }
  assert.equal((await post(view)).status, 429);
  assert.equal((await post(view, { "cf-connecting-ip": "192.0.2.2" })).status, 204);
  const result = await (await get(query(), bearer)).json();
  assert.equal(result.counts.filter((row: { dimension: string }) => row.dimension === "referrer").length, 101);
  assert.ok(result.counts.some((row: { value: string; count: number }) => row.value === "(otros)" && row.count === 21));
  clock.mock.mockImplementation(() => Date.parse("2026-12-03T11:01:00Z"));
  assert.equal((await post(view)).status, 204);
});

test("requires the key and a valid UTC range and leaves static assets to Cloudflare", async t => {
  const { db, get } = fixture();
  t.after(() => db.close());
  assert.equal((await get(query())).status, 401);
  assert.equal((await get(query(), "Bearer " + "b".repeat(64))).status, 401);
  assert.equal((await get(query("2026-02-30"), bearer)).status, 400);
  assert.equal((await get(query(day(), utcDay(Date.now() - DAY_MS)), bearer)).status, 400);
  assert.equal((await get(query(day(), utcDay(Date.now() + DAY_MS)), bearer)).status, 400);
  assert.equal((await get(query(utcDay(Date.now() - 90 * DAY_MS)), bearer)).status, 400);
  assert.equal((await get(query(), bearer)).headers.get("cache-control"), "no-store");
  assert.equal((await get("/api/no-existe", bearer)).status, 404);
  assert.equal((await get("/api/v")).status, 405);
  assert.equal(await (await get("/modos/")).text(), "asset");
});

test("browser bootstrap counts activation and SPA paths without sending query URLs or IDs", () => {
  const hits: { path: string; init: RequestInit }[] = [];
  const doc = Object.assign(new EventTarget(), {
    prerendering: true,
    referrer: "https://buscador.example/secreto?email=irrelevante",
  });
  const window = new EventTarget() as EventTarget & { peajeMetrics?: Window["peajeMetrics"] };
  const location = { href: base + "/?utm_source=Red&utm_medium=share&utm_campaign=x%40y.example&email=x@y.example" };
  const context = {
    window, document: doc, location, URL,
    navigator: { language: "es-ES", webdriver: false },
    matchMedia: () => ({ matches: true }),
    fetch: async (path: string, init: RequestInit) => { hits.push({ path, init }); },
  };
  const run = () => runInNewContext(METRICS_SCRIPT, context);
  context.navigator.webdriver = true;
  run();
  assert.equal(window.peajeMetrics, undefined);
  context.navigator.webdriver = false;
  run();
  window.peajeMetrics!.page();
  assert.equal(hits.length, 0);
  doc.prerendering = false;
  doc.dispatchEvent(new Event("prerenderingchange"));
  window.peajeMetrics!.page();
  location.href = base + "/juegos/";
  window.peajeMetrics!.page();
  window.peajeMetrics!.send({ event: "game_start", game_slug: "el-peaje" });
  assert.equal(hits.length, 3);
  assert.deepEqual(hits.map(hit => [hit.path, hit.init.credentials, hit.init.referrerPolicy, JSON.parse(hit.init.body as string)]), [
    ["/api/v", "omit", "no-referrer", { path: "/", device: "mobile", language: "es", referrer: "buscador.example", utm_source: "red", utm_medium: "share" }],
    ["/api/v", "omit", "no-referrer", { path: "/juegos/", device: "mobile", language: "es", referrer: "elpejae.com" }],
    ["/api/v", "omit", "no-referrer", { event: "game_start", game_slug: "el-peaje" }],
  ]);
});

test("engaged views count apart and hosting networks are filtered out", async t => {
  const { db, post, get } = fixture();
  t.after(() => db.close());
  assert.equal((await post(view)).status, 204);
  assert.equal((await post({ ...view, engaged: true })).status, 204);
  assert.equal((await post({ ...view, engaged: false })).status, 400);
  assert.equal((await post({ ...view, engaged: "yes" })).status, 400);
  // A crawler on a cloud server, then its fake engagement.
  const cloud = { country: "BR", asOrganization: "Amazon.com, Inc." };
  assert.equal((await post(view, {}, cloud)).status, 204);
  assert.equal((await post({ ...view, engaged: true }, {}, cloud)).status, 204);
  // iCloud Private Relay goes through Akamai or Cloudflare: those are people.
  assert.equal((await post(view, { "cf-connecting-ip": "192.0.2.9" }, { country: "ES", asOrganization: "Akamai Technologies, Inc." })).status, 204);
  const stats = await (await get(query(), bearer)).json();
  assert.deepEqual(stats.days.map((row: { views: number; visitors: number }) => [row.views, row.visitors]), [[2, 2]]);
  const counts = new Map(stats.counts.map(({ dimension, value, count }: { dimension: string; value: string; count: number }) => [dimension + ":" + value, count]));
  assert.equal(counts.get("interaccion_dia:" + day()), 1);
  assert.equal(counts.get("h_page:/juegos/la-bomba"), 1);
  assert.equal(counts.get("h_country:ES"), 1);
  assert.equal(counts.get("h_utm_campaign:navidad"), 1);
  assert.equal(counts.get("filtrado:centro-de-datos"), 1);
  assert.equal(counts.get("page:/juegos/la-bomba"), 2);
  assert.equal(counts.get("country:BR"), undefined);
});

test("the browser reports engagement once per page and only for trusted input", () => {
  const hits: Record<string, unknown>[] = [];
  const doc = Object.assign(new EventTarget(), { prerendering: false, referrer: "" });
  const handlers = new Map<string, (event: { isTrusted: boolean }) => void>();
  // Real input events cannot be built with isTrusted: keep the handlers and call them directly.
  const window = Object.assign(new EventTarget(), {
    addEventListener: (type: string, handler: (event: { isTrusted: boolean }) => void) => { handlers.set(type, handler); },
  }) as unknown as EventTarget & { peajeMetrics?: Window["peajeMetrics"] };
  const location = { href: base + "/juegos/" };
  runInNewContext(METRICS_SCRIPT, {
    window, document: doc, location, URL,
    navigator: { language: "es-ES", webdriver: false },
    matchMedia: () => ({ matches: false }),
    fetch: async (_path: string, init: RequestInit) => { hits.push(JSON.parse(init.body as string)); },
  });
  const input = (type: string, isTrusted = true) => handlers.get(type)!({ isTrusted });
  input("pointerdown", false);
  assert.equal(hits.length, 1);
  input("pointerdown");
  input("keydown");
  input("touchstart");
  location.href = base + "/juegos/la-bomba/";
  window.peajeMetrics!.page();
  input("wheel");
  assert.deepEqual(hits, [
    { path: "/juegos/", device: "desktop", language: "es" },
    { path: "/juegos/", device: "desktop", language: "es", engaged: true },
    { path: "/juegos/la-bomba/", device: "desktop", language: "es", referrer: "elpejae.com" },
    { path: "/juegos/la-bomba/", device: "desktop", language: "es", referrer: "elpejae.com", engaged: true },
  ]);
});
