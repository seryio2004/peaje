/**
 * Pure game recommender for the home page. Same input → same output, with a
 * stable order (catalog order breaks ties). Each recommendation explains why.
 */
import { GAMES, GAME_DURATIONS, GAME_TONES, DURATION_LABELS, formatMinutes, type GameDuration, type GameMeta, type GameTone } from "./games";

/** 12 means «12 or more». */
export const MIN_PLAYERS = 1;
export const MAX_PLAYERS = 12;

export type RecommendCriteria = {
  players: number;
  tone?: GameTone | null;
  time?: GameDuration | null;
  /** true: the group knows each other · false: strangers · null/undefined: does not matter. */
  seConocen?: boolean | null;
};
export type Mismatch = "players" | "tone" | "time" | "acquaintance";
export type Recommendation = {
  game: GameMeta;
  score: number;
  /** Fits every criterion given. */
  exact: boolean;
  mismatches: Mismatch[];
  /** One sentence in Spanish, ready to show. */
  reason: string;
};

export const DEFAULT_CRITERIA: RecommendCriteria = { players: 6, tone: null, time: null, seConocen: null };

const TONE_TEXT: Record<GameTone, string> = { tranquilo: "tranquilo", risas: "de risas", atrevido: "atrevido" };
const TIME_TEXT: Record<GameDuration, string> = { rapido: "rápido", normal: "de duración media", largo: "largo" };

export function clampPlayers(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_CRITERIA.players;
  return Math.min(MAX_PLAYERS, Math.max(MIN_PLAYERS, Math.round(value)));
}
export function fitsPlayers(game: GameMeta, players: number): boolean {
  const count = clampPlayers(players);
  return count >= game.players.min && (game.players.max === null || count <= game.players.max);
}
function playerDistance(game: GameMeta, players: number): number {
  if (players < game.players.min) return game.players.min - players;
  if (game.players.max !== null && players > game.players.max) return players - game.players.max;
  return 0;
}
function inIdeal(game: GameMeta, players: number): boolean {
  const [low, high] = game.players.ideal;
  return players >= low && (players <= high || (high >= MAX_PLAYERS && game.players.max === null));
}
function timeDistance(game: GameMeta, time: GameDuration): number {
  const wanted = GAME_DURATIONS.indexOf(time);
  return Math.min(...game.durations.map(duration => Math.abs(GAME_DURATIONS.indexOf(duration) - wanted)));
}
function playersLabel(players: number): string {
  return players >= MAX_PLAYERS ? "12 o más personas" : players === 1 ? "una persona" : `${players} personas`;
}
function rangeLabel(game: GameMeta): string {
  const { min, max } = game.players;
  if (max === null) return `${min} o más`;
  return min === max ? String(min) : `${min} a ${max}`;
}

function evaluate(game: GameMeta, criteria: RecommendCriteria): Omit<Recommendation, "game"> {
  const players = clampPlayers(criteria.players);
  const mismatches: Mismatch[] = [];
  const good: string[] = [];
  const bad: string[] = [];
  let score = 0;

  const distance = playerDistance(game, players);
  if (distance === 0) {
    const ideal = inIdeal(game, players);
    score += ideal ? 50 : 40;
    good.push(ideal ? `ideal para ${playersLabel(players)}` : `admite ${playersLabel(players)}`);
  } else {
    score -= 12 * distance;
    mismatches.push("players");
    bad.push(`está pensado para ${rangeLabel(game)} jugadores`);
  }

  if (criteria.tone) {
    if (game.tones.includes(criteria.tone)) { score += 30; good.push(`tono ${TONE_TEXT[criteria.tone]}`); }
    else { mismatches.push("tone"); bad.push(`su tono es ${game.tones.map(tone => TONE_TEXT[tone]).join(" o ")}`); }
  }

  if (criteria.time) {
    const gap = timeDistance(game, criteria.time);
    if (gap === 0) { score += 20; good.push(`partidas de ${formatMinutes(game)}`); }
    else {
      score += gap === 1 ? 6 : 0;
      mismatches.push("time");
      bad.push(`dura ${formatMinutes(game)}, no es ${TIME_TEXT[criteria.time]}`);
    }
  }

  if (criteria.seConocen === false) {
    if (game.needsAcquaintance) { score -= 15; mismatches.push("acquaintance"); bad.push("funciona mejor cuando el grupo se conoce"); }
    else { score += 5; good.push("no hace falta conoceros"); }
  } else if (criteria.seConocen === true && game.needsAcquaintance) {
    score += 5; good.push("saca partido a que os conocéis");
  }

  if (game.status === "playable") score += 3;

  const exact = mismatches.length === 0;
  const positives = capitalize(good.join(", "));
  // Unasked criteria still help to choose: mention them as facts.
  const facts = [
    ...(criteria.tone ? [] : [`ambiente ${game.tones.map(tone => TONE_TEXT[tone]).join(" o ")}`]),
    ...(criteria.time ? [] : [`partidas de ${formatMinutes(game)}`]),
  ];
  const reason = exact
    ? positives + (facts.length ? "; " + facts.join(" y ") : "") + "."
    : (good.length ? positives + ", aunque " : "Alternativa más cercana, aunque ") + bad.join(" y ") + ".";
  return { score, exact, mismatches, reason };
}
function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Every game of the catalog, best first: exact matches, then by score, then
 * by catalog order. When nothing fits exactly, the first items are the best
 * alternatives and their `reason` says what differs.
 */
export function recommend(criteria: RecommendCriteria, games: readonly GameMeta[] = GAMES): Recommendation[] {
  return games
    .map((game, index) => ({ game, index, ...evaluate(game, criteria) }))
    .sort((a, b) => Number(b.exact) - Number(a.exact) || b.score - a.score || a.index - b.index)
    .map(({ game, score, exact, mismatches, reason }) => ({ game, score, exact, mismatches, reason }));
}

/** Reads `?j=6&tono=risas&tiempo=rapido&conocen=si`. Unknown or invalid values fall back to defaults. */
export function criteriaFromSearch(search: string | URLSearchParams): RecommendCriteria {
  const params = typeof search === "string" ? new URLSearchParams(search) : search;
  // "12+" arrives as "12 " because "+" decodes to a space in query strings.
  const rawPlayers = params.get("j")?.trim();
  const players = rawPlayers && /^\d{1,3}\+?$/.test(rawPlayers) ? clampPlayers(parseInt(rawPlayers, 10)) : DEFAULT_CRITERIA.players;
  const tone = params.get("tono");
  const time = params.get("tiempo");
  const known = params.get("conocen");
  return {
    players,
    tone: GAME_TONES.includes(tone as GameTone) ? tone as GameTone : null,
    time: GAME_DURATIONS.includes(time as GameDuration) ? time as GameDuration : null,
    seConocen: known === "si" ? true : known === "no" ? false : null,
  };
}
/** Inverse of criteriaFromSearch; omits unset criteria. Returns "" or "?…". */
export function criteriaToSearch(criteria: RecommendCriteria): string {
  const params = new URLSearchParams();
  params.set("j", String(clampPlayers(criteria.players)));
  if (criteria.tone) params.set("tono", criteria.tone);
  if (criteria.time) params.set("tiempo", criteria.time);
  if (criteria.seConocen === true) params.set("conocen", "si");
  if (criteria.seConocen === false) params.set("conocen", "no");
  return "?" + params.toString();
}
export const TIME_OPTIONS = GAME_DURATIONS.map(value => ({ value, label: DURATION_LABELS[value] }));
