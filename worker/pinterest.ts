import { PIN_FEED_PATH_EN, PINTEREST_ORIGIN, PINS } from "../lib/pins";
import { PIN_QUEUE_RESTARTS } from "../lib/pinterest-order";

const DAY_MS = 86_400_000;
const PINS_PER_DAY = 2;

// Last intake days for the 2026 holidays, allowing Pinterest a day to import.
const SEASONAL_DEADLINES = new Map([
  ["juegos-para-navidad", "2026-12-23"],
  ["juegos--amigo-invisible", "2026-12-23"],
  ["juegos-para-nochevieja", "2026-12-30"],
  ["juegos-para-nochevieja--2", "2026-12-30"],
  // Many groups do the draw for Reyes, on 6 January.
  ["juegos--amigo-invisible--2", "2027-01-03"],
]);

export const PIN_ROBOTS = "noindex, noimageindex";

export function scheduledPins(start: string | undefined, now: number, language: "es" | "en" = "es") {
  const midnight = Date.parse(`${start}T00:00:00Z`);
  if (!start || !Number.isFinite(midnight) || new Date(midnight).toISOString().slice(0, 10) !== start) return [];

  const restarts = PIN_QUEUE_RESTARTS[language];
  const entries: { pin: (typeof PINS)[number]; date: Date }[] = [];
  // Days count from `base`; `released` is how many pins have used its slots.
  let base = midnight, released = 0;
  for (const [position, pin] of PINS.filter(candidate => candidate.language === language).entries()) {
    const restart = Date.parse(`${restarts[position]}T00:00:00Z`);
    if (restart > base + Math.floor(released / PINS_PER_DAY) * DAY_MS) {
      base = restart;
      released = 0;
    }
    const date = new Date(base + Math.floor(released / PINS_PER_DAY) * DAY_MS);
    if (date.getTime() > now) break;

    const deadline = SEASONAL_DEADLINES.get(pin.slug);
    if (deadline && date.toISOString().slice(0, 10) > deadline) continue;
    entries.push({ pin, date });
    released += 1;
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

  const english = new URL(request.url).pathname === PIN_FEED_PATH_EN;
  const language = english ? "en" : "es";
  const description = english
    ? "Free party games, questions and icebreakers for adults to play on one phone."
    : "Juegos para previas con un solo móvil";
  const items = scheduledPins(start, now, language).map(({ pin, date }) => `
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
    <link>${PINTEREST_ORIGIN}${english ? "/en/" : "/"}</link>
    <language>${language}</language>
    <description>${description}</description>${items}
  </channel>
</rss>`, { headers });
}
