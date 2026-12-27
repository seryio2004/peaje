import { PIN_FEED_PATH_EN, PIN_TOPIC_FEEDS, PINTEREST_ORIGIN, PINS } from "../lib/pins";
import { PIN_QUEUE_RESTARTS, PIN_TOPIC_START_INDEX, type PinTopic } from "../lib/pinterest-order";

const DAY_MS = 86_400_000;
const PINS_PER_DAY_INITIAL = 2;
const PINS_PER_DAY_STEADY = 1;
// From 22 December 2026 onward, pace drops to 1 pin/day per language without shifting earlier pubDates.
const STEADY_CADENCE_FROM = Date.parse("2026-12-22T00:00:00Z");

function pinsPerDay(dayMs: number) {
  return dayMs >= STEADY_CADENCE_FROM ? PINS_PER_DAY_STEADY : PINS_PER_DAY_INITIAL;
}

// Last intake days for seasonal pins, allowing Pinterest a day to import.
const SEASONAL_DEADLINES = new Map([
  ["juegos-para-navidad", "2026-12-23"],
  ["juegos--amigo-invisible", "2026-12-23"],
  ["juegos-para-nochevieja", "2026-12-30"],
  ["juegos-para-nochevieja--2", "2026-12-30"],
  // Many groups do the draw for Reyes, on 6 January.
  ["juegos--amigo-invisible--2", "2027-01-03"],
  // Carnaval 2027 ends on Ash Wednesday, 10 February.
  ["juegos-para-fiestas-en-casa--carnaval", "2027-02-08"],
  ["juegos--en-la-frente--palabras--carnaval", "2027-02-08"],
  ["juegos--el-impostor--carnaval", "2027-02-08"],
  ["juegos--la-bomba--carnaval", "2027-02-08"],
  ["juegos--tres-en-cinco--carnaval", "2027-02-08"],
  ["juegos--yo-nunca--carnaval", "2027-02-08"],
  ["juegos--que-prefieres--carnaval", "2027-02-08"],
  ["juegos--en-la-frente--carnaval", "2027-02-08"],
  // Valentine's Day, 14 February 2027.
  ["juegos-para-parejas-en-casa--san-valentin", "2027-02-12"],
  ["juegos--que-prefieres--preguntas-para-parejas--san-valentin", "2027-02-12"],
  ["juegos--conversaciones-a-dos--preguntas--san-valentin", "2027-02-12"],
  ["en--couples-games-at-home--valentines", "2027-02-12"],
  ["en--games--would-you-rather--questions--valentines", "2027-02-12"],
]);

export const PIN_ROBOTS = "noindex, noimageindex";

export function scheduledPins(start: string | undefined, now: number, language: "es" | "en" = "es", topic?: PinTopic) {
  const midnight = Date.parse(`${start}T00:00:00Z`);
  if (!start || !Number.isFinite(midnight) || new Date(midnight).toISOString().slice(0, 10) !== start) return [];

  const restarts = PIN_QUEUE_RESTARTS[language];
  const entries: { pin: (typeof PINS)[number]; date: Date }[] = [];
  let day = midnight, usedToday = 0;
  for (const [position, pin] of PINS.filter(candidate => candidate.language === language).entries()) {
    if (usedToday >= pinsPerDay(day)) {
      day += DAY_MS;
      usedToday = 0;
    }
    const restart = Date.parse(`${restarts[position]}T00:00:00Z`);
    if (restart > day) {
      day = restart;
      usedToday = 0;
    }
    if (day > now) break;

    const date = new Date(day);
    const deadline = SEASONAL_DEADLINES.get(pin.slug);
    if (deadline && date.toISOString().slice(0, 10) > deadline) continue;
    if (!topic || (position >= PIN_TOPIC_START_INDEX && pin.topic === topic)) {
      entries.push({ pin, date });
    }
    usedToday += 1;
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

  const { pathname } = new URL(request.url);
  const topicFeed = PIN_TOPIC_FEEDS[pathname];
  const english = pathname === PIN_FEED_PATH_EN;
  const language = english ? "en" : "es";
  const channelTitle = topicFeed?.title ?? "El Peaje";
  const channelLink = PINTEREST_ORIGIN + (topicFeed?.link ?? (english ? "/en/" : "/"));
  const description = topicFeed?.description ?? (english
    ? "Free party games, questions and icebreakers for adults to play on one phone."
    : "Juegos para previas con un solo móvil");
  const items = scheduledPins(start, now, language, topicFeed?.topic).map(({ pin, date }) => `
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
    <title>${xml(channelTitle)}</title>
    <link>${xml(channelLink)}</link>
    <language>${language}</language>
    <description>${xml(description)}</description>${items}
  </channel>
</rss>`, { headers });
}
