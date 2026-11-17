/**
 * Paranoia: pure game logic (no React, no browser APIs).
 *
 * One person reads a secret question and says a name aloud. A seeded coin
 * decides whether the question is revealed (cara) or stays secret (cruz). The
 * named person can spend a wildcard to force the reveal after a cruz.
 * The match never stores the text of secret questions: only counters.
 */
import type { GameTone } from "../types";
import { nextTurn } from "../shared/turns";
import type { Rng } from "../shared/random";

export type Coin = "cara" | "cruz";
export type Question = { readonly tono: GameTone; readonly texto: string };
export const WILDCARD_OPTIONS = [0, 1, 2] as const;
export const DEFAULT_WILDCARDS = 1;
export const PARANOIA_MIN_PLAYERS = 3;
/** Coin animation length; the result is decided before it starts. */
export const COIN_FLIP_MS = 1400;

/** Fair coin with a seeded RNG: the same seed gives the same sequence. */
export function flipCoin(rng: Rng): Coin {
  return rng() < 0.5 ? "cara" : "cruz";
}
/** Questions of the chosen tones; every question when none is chosen. */
export function questionPool<T extends Question>(questions: readonly T[], tones: readonly GameTone[]): T[] {
  const pool = questions.filter(question => tones.includes(question.tono));
  return pool.length ? pool : questions.slice();
}

export type ParanoiaMatch = {
  players: readonly string[];
  /** Wildcards left per player, same order as players. */
  wildcards: readonly number[];
  /** Index of the player who reads the question this turn. */
  reader: number;
  turnsPlayed: number;
  revealed: number;
  secret: number;
  /** Times each player has been named, same order as players. */
  named: readonly number[];
};

export function createParanoiaMatch(players: readonly string[], wildcardsEach = DEFAULT_WILDCARDS, firstReader = 0): ParanoiaMatch {
  if (players.length < PARANOIA_MIN_PLAYERS) throw new RangeError(`Hacen falta al menos ${PARANOIA_MIN_PLAYERS} jugadores.`);
  const each = Math.max(0, Math.floor(wildcardsEach));
  return {
    players: players.slice(),
    wildcards: players.map(() => each),
    reader: ((firstReader % players.length) + players.length) % players.length,
    turnsPlayed: 0,
    revealed: 0,
    secret: 0,
    named: players.map(() => 0),
  };
}
/** Who can be named: everyone except the reader. */
export function nameOptions(match: ParanoiaMatch): number[] {
  return match.players.map((_, index) => index).filter(index => index !== match.reader);
}
export function canUseWildcard(match: ParanoiaMatch, coin: Coin, named: number): boolean {
  return coin === "cruz" && named !== match.reader && (match.wildcards[named] ?? 0) > 0;
}
/** Spends one wildcard of the named player. Throws if not allowed. */
export function spendWildcard(match: ParanoiaMatch, coin: Coin, named: number): ParanoiaMatch {
  if (!canUseWildcard(match, coin, named)) throw new RangeError("No wildcard available");
  return { ...match, wildcards: match.wildcards.map((left, index) => index === named ? left - 1 : left) };
}
/** Whether the question is shown to the group. */
export function isRevealed(coin: Coin, wildcardUsed: boolean): boolean {
  return coin === "cara" || wildcardUsed;
}
/**
 * Closes the turn: counts the outcome and passes the phone to the next reader.
 * `named` may be null when the reader passed without answering.
 */
export function finishTurn(match: ParanoiaMatch, outcome: { named: number | null; revealed: boolean }): ParanoiaMatch {
  const named = outcome.named;
  if (named !== null && (named === match.reader || named < 0 || named >= match.players.length)) throw new RangeError("Invalid named player");
  return {
    ...match,
    reader: nextTurn(match.reader, match.players.length),
    turnsPlayed: match.turnsPlayed + 1,
    revealed: match.revealed + (named !== null && outcome.revealed ? 1 : 0),
    secret: match.secret + (named !== null && !outcome.revealed ? 1 : 0),
    named: named === null ? match.named : match.named.map((count, index) => index === named ? count + 1 : count),
  };
}
/** Players named most often (ties included). Empty if nobody has been named. */
export function mostNamed(match: ParanoiaMatch): string[] {
  const top = Math.max(0, ...match.named);
  if (top === 0) return [];
  return match.players.filter((_, index) => match.named[index] === top);
}
export function coinLabel(coin: Coin): string {
  return coin === "cara" ? "Cara: se revela la pregunta" : "Cruz: la pregunta se queda en secreto";
}
