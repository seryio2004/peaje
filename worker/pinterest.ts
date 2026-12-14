import { PINTEREST_ORIGIN, PINS } from "../lib/pins";

const DAY_MS = 86_400_000;
const PINS_PER_DAY = 2;

// Last intake days for the 2026 holidays, allowing Pinterest a day to import.
const SEASONAL_DEADLINES = new Map([
  ["juegos-para-navidad", "2026-12-23"],
  ["juegos--amigo-invisible", "2026-12-23"],
  ["juegos-para-nochevieja", "2026-12-30"],
]);

export const PIN_ROBOTS = "noindex, noimageindex";

export function scheduledPins(start: string | undefined, now: number) {
  const midnight = Date.parse(`${start}T00:00:00Z`);
  if (!start || !Number.isFinite(midnight) || new Date(midnight).toISOString().slice(0, 10) !== start) return [];

  const entries: { pin: (typeof PINS)[number]; date: Date }[] = [];
  for (const pin of PINS) {
    const date = new Date(midnight + Math.floor(entries.length / PINS_PER_DAY) * DAY_MS);
    if (date.getTime() > now) break;

    const deadline = SEASONAL_DEADLINES.get(pin.slug);
    if (deadline && date.toISOString().slice(0, 10) > deadline) continue;
    entries.push({ pin, date });
  }
  return entries;
}

function xml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

export function pinterestFeed(request: Request, start: string | undefined, now = Date.now()) {
  const headers = {
    "Content-Type": "application/rss+xml; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Robots-Tag": PIN_ROBOTS,
  };
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response(null, { status: 405, headers: { ...headers, Allow: "GET, HEAD" } });
  }
  if (request.method === "HEAD") return new Response(null, { headers });

  const items = scheduledPins(start, now).map(({ pin, date }) => `
    <item xml:lang="${pin.language}">
      <title>${xml(pin.title)}</title>
      <description>${xml(pin.description)}</description>
      <link>${xml(pin.url)}</link>
      <guid isPermaLink="true">${xml(pin.guid)}</guid>
      <pubDate>${date.toUTCString()}</pubDate>
      <media:content url="${xml(PINTEREST_ORIGIN + pin.image)}" type="image/png" medium="image" width="1000" height="1500" />
    </item>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>El Peaje</title>
    <link>${PINTEREST_ORIGIN}/</link>
    <description>Juegos para previas con un solo móvil / Party games on one phone</description>${items}
  </channel>
</rss>`, { headers });
}
