/**
 * La bomba: pure logic. The fuse is drawn with a seeded RNG and never shown;
 * the ticking speed depends only on the time already elapsed and the maximum
 * of the chosen range, so it gives no clue about the real fuse.
 */
import type { GameTone } from "../types";
import { randomInt, type Rng } from "../shared/random";
import { nextActiveTurn } from "../shared/turns";
import { createContentPacks } from "../yo-nunca/packs";
import { CATEGORIAS_BOMBA } from "./data/categorias";
import { CATEGORIAS_BOMBA_NAVIDAD } from "./data/navidad";
import { CATEGORIAS_BOMBA_CARNAVAL } from "./data/carnaval";

export type BombCategory = { readonly tono: GameTone; readonly texto: string };
export const BOMB_PACKS = createContentPacks(CATEGORIAS_BOMBA, CATEGORIAS_BOMBA_NAVIDAD, CATEGORIAS_BOMBA_CARNAVAL);

export type FuseRange = { id: string; label: string; min: number; max: number };
/** Seconds. */
export const FUSE_RANGES: readonly FuseRange[] = [
  { id: "corta", label: "Corta (10–30 s)", min: 10, max: 30 },
  { id: "normal", label: "Normal (20–60 s)", min: 20, max: 60 },
  { id: "larga", label: "Larga (40–90 s)", min: 40, max: 90 },
];
export const DEFAULT_FUSE = FUSE_RANGES[1];

/** Hidden fuse length in milliseconds, uniform in [min, max] seconds. */
export function drawFuseMs(range: Pick<FuseRange, "min" | "max">, rng: Rng): number {
  if (range.min <= 0 || range.max < range.min) throw new RangeError("Invalid fuse range");
  return randomInt(range.min * 1000, range.max * 1000, rng);
}

export const TICK_SLOWEST_MS = 900;
export const TICK_FASTEST_MS = 200;

/**
 * Milliseconds until the next tick. Speeds up with elapsed time relative to
 * the range maximum (public), never relative to the real fuse (secret).
 */
export function tickInterval(elapsedMs: number, rangeMaxMs: number): number {
  const progress = Math.min(1, Math.max(0, elapsedMs / rangeMaxMs));
  return Math.round(TICK_SLOWEST_MS - (TICK_SLOWEST_MS - TICK_FASTEST_MS) * progress ** 1.4);
}

/** Categories of the chosen tones; all of them if none is chosen. */
export function categoryPool<T extends BombCategory>(categories: readonly T[], tones: readonly GameTone[]): T[] {
  const pool = categories.filter(category => tones.includes(category.tono));
  return pool.length ? pool : categories.slice();
}

/* ---------- Match ---------- */

export type PenaltyMode = "vidas" | "puntos";
export const LIFE_OPTIONS = [1, 2, 3] as const;
export const ROUND_OPTIONS = [5, 8, 12] as const;

export type BombMatch = {
  players: readonly string[];
  mode: PenaltyMode;
  /** Lives per player (vidas) or number of rounds (puntos). */
  amount: number;
  /** Lives left (vidas) or explosions suffered (puntos), by player index. */
  counts: readonly number[];
  /** Rounds already played. */
  round: number;
  /** Who starts the next round. */
  starter: number;
  finished: boolean;
  winners: readonly number[];
  /** Who exploded last round, if anyone. */
  lastLoser: number | null;
};

export function createBombMatch(players: readonly string[], mode: PenaltyMode, amount: number): BombMatch {
  if (players.length < 2) throw new RangeError("At least two players are needed");
  const value = Math.max(1, Math.floor(amount));
  return { players: players.slice(), mode, amount: value, counts: players.map(() => (mode === "vidas" ? value : 0)), round: 0, starter: 0, finished: false, winners: [], lastLoser: null };
}

/** Players still in the game (in «puntos» mode, everyone). */
export function isActive(match: BombMatch, index: number): boolean {
  return match.mode === "puntos" || match.counts[index] > 0;
}

export function activePlayers(match: BombMatch): number[] {
  return match.players.flatMap((_, index) => (isActive(match, index) ? [index] : []));
}

/**
 * The bomb exploded in `loser`'s hands. Lives mode: loses a life, out at 0,
 * last one standing wins. Points mode: +1 explosion, after `amount` rounds the
 * fewest explosions win (ties share the win). The loser starts the next round,
 * or the next active player if the loser is out.
 */
export function explode(match: BombMatch, loser: number): BombMatch {
  if (match.finished || !isActive(match, loser)) return match;
  const counts = match.counts.map((count, index) => (index === loser ? count + (match.mode === "vidas" ? -1 : 1) : count));
  const next: BombMatch = { ...match, counts, round: match.round + 1, lastLoser: loser };
  if (match.mode === "vidas") {
    const alive = counts.flatMap((count, index) => (count > 0 ? [index] : []));
    if (alive.length <= 1) return { ...next, finished: true, winners: alive };
    const out = new Set(counts.flatMap((count, index) => (count > 0 ? [] : [index])));
    return { ...next, starter: counts[loser] > 0 ? loser : (nextActiveTurn(loser, counts.length, out) ?? 0) };
  }
  if (next.round >= match.amount) {
    const fewest = Math.min(...counts);
    return { ...next, finished: true, winners: counts.flatMap((count, index) => (count === fewest ? [index] : [])) };
  }
  return { ...next, starter: loser };
}

export type BombStanding = { name: string; count: number; active: boolean };

/** Lives: most lives first. Points: fewest explosions first. Stable by player order. */
export function bombStandings(match: BombMatch): BombStanding[] {
  return match.players
    .map((name, index) => ({ name, count: match.counts[index], active: isActive(match, index), index }))
    .sort((a, b) => (match.mode === "vidas" ? b.count - a.count : a.count - b.count) || a.index - b.index)
    .map(({ name, count, active }) => ({ name, count, active }));
}
