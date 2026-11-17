/**
 * Mayor o menor exprés: pure streak logic. Reuses the 52-card deck of El Peaje
 * (`lib/game.ts`) without touching its engine. Same card values as El Peaje:
 * 2 lowest, A = 14 highest, and a card of the same value counts as a miss.
 */
import { createDeck, rankLabel, SUIT_NAMES, type Card } from "../../game";
import { shuffle, type Rng } from "../shared/random";

export type Guess = "mayor" | "menor";

export type LastDraw = { reference: Card; card: Card; guess: Guess; correct: boolean };

export type StreakState = {
  /** Cards still face down, drawn from the front. */
  deck: readonly Card[];
  /** Face-up reference card. */
  current: Card;
  /** Correct guesses in a row in the current streak. */
  streak: number;
  /** True after a miss until `continueAfterMiss` starts a new streak. */
  failed: boolean;
  last: LastDraw | null;
  /** How many times the deck has been reshuffled in this game. */
  reshuffles: number;
};

/** True when the guess is right. Equal values are always a miss. */
export function isGuessCorrect(reference: Card, card: Card, guess: Guess): boolean {
  return guess === "mayor" ? card.rank > reference.rank : card.rank < reference.rank;
}

/** A full shuffled deck, optionally without one card (the face-up reference). */
export function freshDeck(rng: Rng, without?: Card): Card[] {
  return shuffle(createDeck().filter(card => card.id !== without?.id), rng);
}

export function startStreak(rng: Rng): StreakState {
  const [current, ...deck] = freshDeck(rng);
  return { deck, current, streak: 0, failed: false, last: null, reshuffles: 0 };
}

/** Reveals the next card. When the deck runs out, a new one is shuffled (without the face-up card). */
export function guessNext(state: StreakState, guess: Guess, rng: Rng): StreakState {
  if (state.failed) return state;
  let deck = state.deck;
  let reshuffles = state.reshuffles;
  if (!deck.length) { deck = freshDeck(rng, state.current); reshuffles += 1; }
  const [card, ...rest] = deck;
  const correct = isGuessCorrect(state.current, card, guess);
  return {
    deck: rest,
    current: card,
    streak: correct ? state.streak + 1 : state.streak,
    failed: !correct,
    last: { reference: state.current, card, guess, correct },
    reshuffles,
  };
}

/** After a miss, the card that broke the streak becomes the new reference and the streak restarts at 0. */
export function continueAfterMiss(state: StreakState): StreakState {
  return state.failed ? { ...state, streak: 0, failed: false } : state;
}

/** Remaining cards that would win with «mayor», with «menor» and that would tie. */
export function cardOdds(reference: Card, remaining: readonly Card[]) {
  let higher = 0, lower = 0, equal = 0;
  for (const card of remaining) {
    if (card.rank > reference.rank) higher++;
    else if (card.rank < reference.rank) lower++;
    else equal++;
  }
  return { higher, lower, equal, total: remaining.length };
}

/** «9 de picas», «A de corazones». */
export function cardName(card: Card): string {
  return `${rankLabel(card.rank)} de ${SUIT_NAMES[card.suit]}`;
}

/* ---------- Turns mode ---------- */

export type TurnMatch = {
  players: readonly string[];
  /** Laps: every player plays one streak per lap. */
  laps: number;
  lap: number;
  turn: number;
  /** Best streak of each player, by index. */
  best: readonly number[];
  finished: boolean;
};

export const LAP_OPTIONS = [1, 2, 3] as const;

export function startTurnMatch(players: readonly string[], laps: number): TurnMatch {
  if (!players.length) throw new RangeError("At least one player is needed");
  return { players: players.slice(), laps: Math.max(1, Math.floor(laps)), lap: 0, turn: 0, best: players.map(() => 0), finished: false };
}

/** Saves the streak of the player in turn and moves to the next one (or ends the match). */
export function endTurn(match: TurnMatch, streak: number): TurnMatch {
  if (match.finished) return match;
  const best = match.best.map((value, index) => index === match.turn ? Math.max(value, streak) : value);
  const lastPlayer = match.turn === match.players.length - 1;
  const lap = lastPlayer ? match.lap + 1 : match.lap;
  return { ...match, best, turn: lastPlayer ? 0 : match.turn + 1, lap, finished: lastPlayer && lap >= match.laps };
}

export type RankingRow = { name: string; best: number; position: number };

/** Sorted by best streak; ties share position and keep the turn order. */
export function ranking(players: readonly string[], best: readonly number[]): RankingRow[] {
  const rows = players.map((name, index) => ({ name, best: best[index] ?? 0, index }))
    .sort((a, b) => b.best - a.best || a.index - b.index);
  return rows.map((row, index) => ({
    name: row.name,
    best: row.best,
    position: index > 0 && rows[index - 1].best === row.best ? rows.findIndex(other => other.best === row.best) + 1 : index + 1,
  }));
}

/* ---------- Personal record ---------- */

export const RECORD_STORAGE_KEY = "peaje.mayor-o-menor.record.v1";

export function isRecord(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 10_000;
}

export function shareRecordText(record: number, url: string): string {
  const cards = record === 1 ? "1 carta seguida" : `${record} cartas seguidas`;
  return `Mi récord en Mayor o menor exprés: ${cards} sin fallar. ¿Lo superas? ${url}`;
}
