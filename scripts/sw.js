const { version, urls } = "__PEAJE_PRECACHE__";
const cachePrefix = "peaje-pwa-";
const cacheName = cachePrefix + version;
const precached = new Set(urls);

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(urls.map(url => new Request(new URL(url, self.location.origin), {
      cache: "reload",
      redirect: "error",
    })));
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(cachePrefix) && name !== cacheName)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

function fromCache(path) {
  return caches.match(new URL(path, self.location.origin), { cacheName }).catch(() => undefined);
}

function offlinePage() {
  return new Response(`<!doctype html>
<html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sin conexión | El Peaje</title>
<h1>Estás sin conexión</h1>
<p>Esta página necesita conexión. Prueba uno de los juegos que guardamos en tu dispositivo.</p>
<p><a href="/juegos/">Abrir los juegos</a></p></html>`, {
    status: 503,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
      "Cache-Control": "no-store",
    },
  });
}

async function networkFirst(request, path, isNavigation) {
  try {
    const response = await fetch(request);
    if (response.status < 500) return response;
    return await fromCache(path) ?? response;
  } catch {
    return await fromCache(path) ?? (isNavigation ? offlinePage() : Response.error());
  }
}

async function serveAudioRange(response, range) {
  const body = await response.arrayBuffer();
  const [, first, last] = range;
  const start = first ? Number(first) : Math.max(0, body.byteLength - Number(last));
  const end = first && last ? Math.min(Number(last), body.byteLength - 1) : body.byteLength - 1;
  if (start > end) {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${body.byteLength}` } });
  }
  return new Response(body.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": response.headers.get("Content-Type") || "audio/mpeg",
      "Content-Range": `bytes ${start}-${end}/${body.byteLength}`,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes",
    },
  });
}

async function cacheFirst(request, path) {
  const response = await fromCache(path);
  if (!response) return fetch(request);

  // Browsers can ask for part of a game sound even when the whole file is cached.
  const range = path.startsWith("/audio/") && /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("Range") ?? "");
  if (range && (range[1] || range[2])) return serveAudioRange(response, range);
  return response;
}

self.addEventListener("fetch", event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  const path = url.pathname;
  if (request.mode === "navigate") {
    const canonical = path.endsWith("/") ? path : path + "/";
    event.respondWith(networkFirst(request, canonical, true));
  } else if (precached.has(path)) {
    if (path.endsWith("/") || path.endsWith(".txt")) {
      // Next's client-side navigation fetches the exported Flight payloads.
      event.respondWith(networkFirst(request, path, false));
    } else {
      event.respondWith(cacheFirst(request, path));
    }
  }
});
