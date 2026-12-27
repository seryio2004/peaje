/**
 * 3 en 5: pure logic for turns, bounces and scoring.
 *
 * Every attempt moves the turn to the next player. A «vale» gives one point to
 * whoever had the turn and draws a new category. A «no vale» either bounces the
 * same category to the next player (who cannot repeat answers) or draws a new
 * one, depending on the settings. A category bounces at most once around the
 * table: when every player has failed it, a new one comes out.
 */
import type { GameTone } from "../types";
import { nextTurn } from "../shared/turns";
import { normalizePlayers, playerCountError } from "../shared/players";
import { createContentPacks } from "../yo-nunca/packs";
import { CATEGORIAS_TRES } from "./data/categorias";
import { CATEGORIAS_TRES_NAVIDAD } from "./data/navidad";
import { CATEGORIAS_TRES_CARNAVAL } from "./data/carnaval";

export type TresCategory = { readonly tono: GameTone; readonly texto: string; readonly ejemplos: readonly string[] };
export const TRES_PACKS = createContentPacks(CATEGORIAS_TRES, CATEGORIAS_TRES_NAVIDAD, CATEGORIAS_TRES_CARNAVAL);

export const MIN_PLAYERS = 2;
export const SECONDS_OPTIONS = [5, 7, 10] as const;
export type Seconds = (typeof SECONDS_OPTIONS)[number];
export const SECONDS_LABELS: Record<Seconds, string> = { 5: "5 s · clásico", 7: "7 s", 10: "10 s · para empezar" };
export type FailMode = "rebote" | "pasar";
export const FAIL_MODE_LABELS: Record<FailMode, string> = {
  rebote: "Rebota a la siguiente persona",
  pasar: "Sale otra categoría",
};
/** `null` = no target: play until someone presses «Terminar». */
export const POINT_GOALS = [5, 10, 15, null] as const;
export type PointGoal = (typeof POINT_GOALS)[number];

export type Settings = { tones: readonly GameTone[]; seconds: Seconds; failMode: FailMode; goal: PointGoal };
export const DEFAULT_SETTINGS: Settings = { tones: ["tranquilo", "risas"], seconds: 5, failMode: "rebote", goal: 10 };

export type Match = {
  players: readonly string[];
  scores: readonly number[];
  settings: Settings;
  /** Index of the player who has the turn. */
  turn: number;
  /** How many players have already failed the current category (0 = fresh category). */
  bounces: number;
  /** Attempts played so far. */
  attempts: number;
  finished: boolean;
  winners: readonly number[];
};

export type AttemptResult = {
  match: Match;
  /** True when the next attempt needs a new category; false when the same one bounces. */
  newCategory: boolean;
  /** Index of the player who scored, if any. */
  scorer: number | null;
};

/** Categories of the chosen tones; every category if no tone is chosen. */
export function categoryPool<T extends { readonly tono: GameTone }>(categories: readonly T[], tones: readonly GameTone[]): T[] {
  const filtered = categories.filter(category => tones.includes(category.tono));
  return filtered.length ? filtered : categories.slice();
}

export function playersError(players: readonly string[]): string | null {
  return playerCountError(normalizePlayers(players).length, MIN_PLAYERS, null);
}

export function createMatch(players: readonly string[], settings: Settings): Match {
  const clean = normalizePlayers(players);
  const error = playerCountError(clean.length, MIN_PLAYERS, null);
  if (error) throw new RangeError(error);
  return { players: clean, scores: clean.map(() => 0), settings, turn: 0, bounces: 0, attempts: 0, finished: false, winners: [] };
}

function leaders(scores: readonly number[]): number[] {
  const best = Math.max(...scores);
  return scores.flatMap((score, index) => score === best ? [index] : []);
}

/** Records the group's verdict for the player who has the turn. */
export function resolveAttempt(match: Match, valid: boolean): AttemptResult {
  if (match.finished) return { match, newCategory: false, scorer: null };
  const count = match.players.length;
  const turn = nextTurn(match.turn, count);
  const attempts = match.attempts + 1;
  if (valid) {
    const scores = match.scores.map((score, index) => index === match.turn ? score + 1 : score);
    const goal = match.settings.goal;
    const finished = goal !== null && scores[match.turn] >= goal;
    return {
      match: { ...match, scores, turn, bounces: 0, attempts, finished, winners: finished ? [match.turn] : [] },
      newCategory: true,
      scorer: match.turn,
    };
  }
  const bounces = match.settings.failMode === "rebote" && match.bounces + 1 < count ? match.bounces + 1 : 0;
  return { match: { ...match, turn, bounces, attempts }, newCategory: bounces === 0, scorer: null };
}

/** True when the current category has already been failed by someone (so everybody knows it). */
export function isBounce(match: Match): boolean {
  return match.bounces > 0;
}

/** Ends the match now: the leaders win, ties allowed. */
export function stopMatch(match: Match): Match {
  return match.finished ? match : { ...match, finished: true, winners: leaders(match.scores) };
}

export type Standing = { name: string; score: number; position: number };

export function standings(match: Pick<Match, "players" | "scores">): Standing[] {
  const rows = match.players.map((name, index) => ({ name, score: match.scores[index], index })).sort((a, b) => b.score - a.score || a.index - b.index);
  return rows.map(row => ({ name: row.name, score: row.score, position: rows.findIndex(other => other.score === row.score) + 1 }));
}

export function goalLabel(goal: PointGoal): string {
  return goal === null ? "Sin límite" : `Hasta ${goal} puntos`;
}

/** Fraction of time left, clamped to [0, 1], for the progress bar. */
export function timeFraction(remainingMs: number, totalMs: number): number {
  if (totalMs <= 0) return 0;
  return Math.min(1, Math.max(0, remainingMs / totalMs));
}
