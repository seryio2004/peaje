/**
 * El impostor: pure game rules. No React, no browser APIs.
 * Randomness always comes from a seeded Rng (lib/games/shared/random.ts) so
 * every rule can be tested deterministically.
 */
import { IMPOSTOR_PACKS } from "./data/palabras";
import { IMPOSTOR_PACK_NAVIDAD } from "./data/navidad";
import { IMPOSTOR_PACK_CARNAVAL } from "./data/carnaval";
import { createRng, shuffle, type Rng } from "../shared/random";
import { roundStarter, turnOrder } from "../shared/turns";

export const IMPOSTOR_MIN_PLAYERS = 3;
export const IMPOSTOR_MAX_PLAYERS = 12;
/** From this many players a second impostor is allowed. */
export const TWO_IMPOSTORS_FROM = 7;
/** Seconds per clue; 0 = no timer. */
export const CLUE_SECONDS = [0, 20, 30, 45] as const;
export type ClueSeconds = (typeof CLUE_SECONDS)[number];

/** Points: every innocent player when the group wins, every impostor when they win. */
export const POINTS_GROUP_WIN = 1;
export const POINTS_IMPOSTOR_WIN = 2;

export type ImpostorWord = { key: string; category: string; categoryName: string; word: string; hint: string };
export type ImpostorCategory = { id: string; name: string; words: readonly ImpostorWord[] };

export const IMPOSTOR_CATEGORIES: readonly ImpostorCategory[] = [...IMPOSTOR_PACKS, IMPOSTOR_PACK_NAVIDAD, IMPOSTOR_PACK_CARNAVAL].map(pack => ({
  id: pack.id,
  name: pack.nombre,
  words: pack.palabras.map(entry => ({ key: wordKey(pack.id, entry.palabra), category: pack.id, categoryName: pack.nombre, word: entry.palabra, hint: entry.pista })),
}));
export const CATEGORY_IDS: readonly string[] = IMPOSTOR_CATEGORIES.map(category => category.id);
export const CHRISTMAS_CATEGORY_ID = IMPOSTOR_PACK_NAVIDAD.id;
export const CARNIVAL_CATEGORY_ID = IMPOSTOR_PACK_CARNAVAL.id;
const DEFAULT_CATEGORY_IDS = CATEGORY_IDS.filter(id => id !== CHRISTMAS_CATEGORY_ID && id !== CARNIVAL_CATEGORY_ID);

export function wordKey(categoryId: string, word: string): string {
  return categoryId + "/" + word;
}

export type ImpostorSettings = {
  /** Selected category ids. Empty or unknown ids fall back to the regular categories. */
  categories: string[];
  /** Requested impostors; clamped by maxImpostors(). */
  impostors: 1 | 2;
  /** Easy mode: the impostor sees the hint of the secret word. */
  easy: boolean;
  /** Seconds per clue, 0 = no timer. */
  clueSeconds: ClueSeconds;
};
export const DEFAULT_SETTINGS: ImpostorSettings = { categories: [...DEFAULT_CATEGORY_IDS], impostors: 1, easy: false, clueSeconds: 0 };

/** Keeps known ids in catalog order. An empty selection uses the regular categories. */
export function normalizeCategories(ids: readonly string[]): string[] {
  const valid = CATEGORY_IDS.filter(id => ids.includes(id));
  return valid.length ? valid : [...DEFAULT_CATEGORY_IDS];
}
/** Every word of the selected categories. */
export function wordPool(categoryIds: readonly string[]): ImpostorWord[] {
  const selected = normalizeCategories(categoryIds);
  return IMPOSTOR_CATEGORIES.filter(category => selected.includes(category.id)).flatMap(category => [...category.words]);
}

/**
 * Picks a word that has not been used yet in this session. When every word of
 * the pool has been used, starts over (never repeating the last word if the
 * pool has more than one). Returns the updated list of used keys.
 */
export function pickWord(pool: readonly ImpostorWord[], used: readonly string[], rng: Rng): { word: ImpostorWord; used: string[] } {
  if (!pool.length) throw new RangeError("The word pool is empty");
  const usedSet = new Set(used);
  let candidates = pool.filter(word => !usedSet.has(word.key));
  let history = used.slice();
  if (!candidates.length) {
    const last = used[used.length - 1];
    candidates = pool.length > 1 ? pool.filter(word => word.key !== last) : pool.slice();
    const poolKeys = new Set(pool.map(word => word.key));
    history = history.filter(key => !poolKeys.has(key));
  }
  const word = candidates[Math.floor(rng() * candidates.length)];
  return { word, used: [...history, word.key] };
}

export function maxImpostors(playerCount: number): 1 | 2 {
  return playerCount >= TWO_IMPOSTORS_FROM ? 2 : 1;
}
export function impostorCount(requested: number, playerCount: number): 1 | 2 {
  return requested >= 2 && maxImpostors(playerCount) === 2 ? 2 : 1;
}
/** Random distinct player indexes, sorted. */
export function assignImpostors(playerCount: number, count: number, rng: Rng): number[] {
  if (playerCount < IMPOSTOR_MIN_PLAYERS) throw new RangeError(`El impostor needs at least ${IMPOSTOR_MIN_PLAYERS} players`);
  const safe = Math.max(1, Math.min(count, playerCount - 2));
  return shuffle(Array.from({ length: playerCount }, (_, index) => index), rng).slice(0, safe).sort((a, b) => a - b);
}
/** Clue order for a round: seating order, starting one seat later each round. */
export function clueOrder(playerCount: number, roundIndex: number): number[] {
  return turnOrder(playerCount, roundStarter(roundIndex, playerCount));
}

export type ImpostorRound = {
  /** 0-based index of the round in this session. */
  index: number;
  seed: number;
  word: ImpostorWord;
  impostors: number[];
  order: number[];
};

/** Builds a round from a seed: word without repetition, impostors and clue order. */
export function createRound({ playerCount, settings, roundIndex, used, seed }: {
  playerCount: number; settings: ImpostorSettings; roundIndex: number; used: readonly string[]; seed: number;
}): { round: ImpostorRound; used: string[] } {
  const rng = createRng(seed);
  const picked = pickWord(wordPool(settings.categories), used, rng);
  const impostors = assignImpostors(playerCount, impostorCount(settings.impostors, playerCount), rng);
  return { round: { index: roundIndex, seed, word: picked.word, impostors, order: clueOrder(playerCount, roundIndex) }, used: picked.used };
}

export type VoteResult =
  | { kind: "accused"; accused: number; votes: number }
  | { kind: "tie"; tied: number[]; votes: number }
  | { kind: "empty" };

/**
 * Counts the votes each player received (`votes[i]` = votes against player i).
 * Only `eligible` players count (a tie-break vote is restricted to the tied
 * players); everyone is eligible by default.
 */
export function tallyVotes(votes: readonly number[], eligible?: readonly number[]): VoteResult {
  const candidates = (eligible ?? votes.map((_, index) => index)).filter(index => index >= 0 && index < votes.length);
  let best = 0;
  for (const index of candidates) best = Math.max(best, Math.max(0, Math.floor(votes[index] || 0)));
  if (best === 0) return { kind: "empty" };
  const top = candidates.filter(index => Math.floor(votes[index] || 0) === best).sort((a, b) => a - b);
  return top.length === 1 ? { kind: "accused", accused: top[0], votes: best } : { kind: "tie", tied: top, votes: best };
}
export function totalVotes(votes: readonly number[]): number {
  return votes.reduce((sum, value) => sum + Math.max(0, Math.floor(value || 0)), 0);
}

/**
 * caught: the group accused an impostor and they could not guess the word.
 * stolen: the accused impostor guessed the word, so the impostors win anyway.
 * escaped: the group accused an innocent player or could not agree.
 */
export type RoundOutcome = "caught" | "stolen" | "escaped";
export function roundOutcome(round: Pick<ImpostorRound, "impostors">, accused: number | null, guessedWord: boolean): RoundOutcome {
  if (accused === null || !round.impostors.includes(accused)) return "escaped";
  return guessedWord ? "stolen" : "caught";
}
export function isImpostor(round: Pick<ImpostorRound, "impostors">, player: number | null): boolean {
  return player !== null && round.impostors.includes(player);
}
/** Points won by each player index in a round. */
export function roundPoints(round: Pick<ImpostorRound, "impostors">, outcome: RoundOutcome, playerCount: number): number[] {
  return Array.from({ length: playerCount }, (_, index) => {
    const impostor = round.impostors.includes(index);
    if (outcome === "caught") return impostor ? 0 : POINTS_GROUP_WIN;
    return impostor ? POINTS_IMPOSTOR_WIN : 0;
  });
}
/** Adds round points to a scoreboard keyed by player name (it survives list changes). */
export function addPoints(scores: Readonly<Record<string, number>>, players: readonly string[], points: readonly number[]): Record<string, number> {
  const next = { ...scores };
  players.forEach((name, index) => { next[name] = (next[name] ?? 0) + (points[index] ?? 0); });
  return next;
}
export type Standing = { name: string; points: number; position: number };
/** Current players by points (desc), ties share position and keep seating order. */
export function standings(scores: Readonly<Record<string, number>>, players: readonly string[]): Standing[] {
  const rows = players.map((name, index) => ({ name, index, points: scores[name] ?? 0 })).sort((a, b) => b.points - a.points || a.index - b.index);
  return rows.map(row => ({ name: row.name, points: row.points, position: rows.findIndex(other => other.points === row.points) + 1 }));
}
