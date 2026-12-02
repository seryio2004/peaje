import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test, type TestContext } from "node:test";
import { runInNewContext } from "node:vm";
import { createPrecache, renderServiceWorker } from "../scripts/pwa.mjs";

const origin = "https://elpejae.test";
const asset = "/_next/static/chunks/game-a1b2c3.js";
const flight = "/juegos/nuevo/__next._full.txt";
const fixture = {
  "/": "index.html",
  "/index.txt": "index.txt",
  "/juegos/": "juegos/index.html",
  "/juegos/nuevo/": "juegos/nuevo/index.html",
  "/juegos/nuevo/lista/": "juegos/nuevo/lista/index.html",
  [flight]: flight.slice(1),
  "/jugar/": "jugar/index.html",
  [asset]: asset.slice(1),
  "/_next/static/css/style-a1b2c3.css": "_next/static/css/style-a1b2c3.css",
  "/_next/static/media/font-a1b2c3.woff2": "_next/static/media/font-a1b2c3.woff2",
  "/manifest.webmanifest": "manifest.webmanifest",
  "/peaje-192.png": "peaje-192.png",
  "/images/card.png": "images/card.png",
  "/audio/sound.mp3": "audio/sound.mp3",
};

function makeExport(t: TestContext) {
  const directory = mkdtempSync(join(tmpdir(), "peaje-pwa-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  for (const file of [...Object.values(fixture), "cookies/index.html", "404.html", "ads.txt", "_redirects"]) {
    const path = join(directory, file);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, file);
  }
  return directory;
}

test("the precache discovers exported games and Flight payloads and excludes unrelated pages", t => {
  assert.deepEqual(createPrecache(makeExport(t)), fixture);
});

test("the worker version changes when a precached file changes", t => {
  const directory = makeExport(t);
  const original = renderServiceWorker(directory);
  writeFileSync(join(directory, "cookies/index.html"), "unrelated");
  assert.equal(renderServiceWorker(directory), original);
  writeFileSync(join(directory, "juegos/nuevo/index.html"), "updated game");
  assert.notEqual(renderServiceWorker(directory), original);
});

type WorkerEvent = {
  request?: { url: string; method: string; mode: string; headers: Headers };
  waitUntil?: (promise: Promise<void>) => void;
  respondWith?: (promise: Promise<Response>) => void;
};

function startWorker(t: TestContext) {
  const handlers = new Map<string, (event: WorkerEvent) => void>();
  const stored = new Map<string, Map<string, string>>([
    ["peaje-pwa-previous", new Map()],
    ["unrelated-cache", new Map()],
  ]);
  let fetchCount = 0;
  let networkStatus: number | null = 200;
  let claimed = false;
  runInNewContext(renderServiceWorker(makeExport(t)), {
    URL, Request, Response,
    self: {
      location: { origin },
      addEventListener: (name: string, handler: (event: WorkerEvent) => void) => handlers.set(name, handler),
      clients: { claim: async () => { claimed = true; } },
    },
    caches: {
      open: async (name: string) => {
        const entries = new Map<string, string>();
        stored.set(name, entries);
        return {
          addAll: async (requests: Request[]) => {
            for (const request of requests) {
              assert.equal(new URL(request.url).origin, origin);
              assert.equal(request.cache, "reload");
              assert.equal(request.redirect, "error");
              entries.set(request.url, "precached " + new URL(request.url).pathname);
            }
          },
        };
      },
      keys: async () => [...stored.keys()],
      delete: async (name: string) => stored.delete(name),
      match: async (url: URL, { cacheName }: { cacheName: string }) => {
        const body = stored.get(cacheName)?.get(url.href);
        return body ? new Response(body) : undefined;
      },
    },
    fetch: async () => {
      fetchCount++;
      if (networkStatus === null) throw new TypeError("Offline");
      return new Response("network", { status: networkStatus });
    },
  });

  function lifecycle(name: "install" | "activate") {
    let task: Promise<void> | undefined;
    handlers.get(name)?.({ waitUntil: promise => { task = promise; } });
    return task;
  }

  return {
    stored,
    lifecycle,
    get claimed() { return claimed; },
    get fetchCount() { return fetchCount; },
    setNetwork(status: number | null) { networkStatus = status; },
    request(path: string, mode = "navigate", method = "GET", headers?: HeadersInit) {
      let response: Promise<Response> | undefined;
      handlers.get("fetch")?.({
        request: { url: new URL(path, origin).href, mode, method, headers: new Headers(headers) },
        respondWith: promise => { response = promise; },
      });
      return response;
    },
  };
}

test("activation keeps the new precache and removes previous El Peaje caches only", async t => {
  const worker = startWorker(t);
  await worker.lifecycle("install");
  await worker.lifecycle("activate");
  assert.equal(worker.claimed, true);
  assert.equal(worker.stored.has("peaje-pwa-previous"), false);
  assert.equal(worker.stored.has("unrelated-cache"), true);
  const current = [...worker.stored.values()].find(entries => entries.has(origin + "/"));
  assert.equal(current?.size, Object.keys(fixture).length);
});

test("HTML and Flight prefer the network and fall back to the installed version", async t => {
  const worker = startWorker(t);
  await worker.lifecycle("install");
  assert.equal(await (await worker.request("/juegos/nuevo/"))?.text(), "network");
  assert.equal(await (await worker.request(flight, "cors"))?.text(), "network");
  worker.setNetwork(null);
  assert.equal(await (await worker.request("/juegos/nuevo?modo=normal"))?.text(), "precached /juegos/nuevo/");
  assert.equal(await (await worker.request(flight + "?_rsc=abc", "cors"))?.text(), "precached " + flight);
  const offline = await worker.request("/cookies/");
  assert.equal(offline?.status, 503);
  const html = await offline!.text();
  assert.ok(html.includes("Estás sin conexión") && html.includes('href="/juegos/"'));
  worker.setNetwork(503);
  assert.equal(await (await worker.request("/juegos/nuevo/"))?.text(), "precached /juegos/nuevo/");
});

test("assets use the precache first and external, non-GET and unrelated subresource requests pass through", async t => {
  const worker = startWorker(t);
  await worker.lifecycle("install");
  assert.equal(await (await worker.request(asset + "?dpl=version", "cors"))?.text(), "precached " + asset);
  assert.equal(worker.fetchCount, 0);
  assert.equal(worker.request("https://analytics.test" + asset, "cors"), undefined);
  assert.equal(worker.request("/juegos/nuevo/", "navigate", "POST"), undefined);
  assert.equal(worker.request("/ads.txt", "cors"), undefined);
});

test("cached game audio supports byte ranges without a network request", async t => {
  const worker = startWorker(t);
  await worker.lifecycle("install");
  worker.setNetwork(null);
  const path = "/audio/sound.mp3";
  const response = await worker.request(path, "cors", "GET", { Range: "bytes=0-8" });
  assert.equal(response?.status, 206);
  assert.equal(response.headers.get("Content-Range"), "bytes 0-8/26");
  assert.equal(await response.text(), "precached");
  assert.equal(worker.fetchCount, 0);
});
