/**
 * Turn logic for Verdad o reto: who plays (drawn without repeating until
 * everyone has had a turn) and the score of each turn. Pure.
 */
import { createDrawPile, draw, type DrawPile, type Rng } from "../shared/random";
import { addPoints, type Tally } from "../yo-nunca/engine/tally";

export type Choice = "verdad" | "reto";
export type Outcome = "hecho" | "paso";

/** A dare is worth more than a truth; passing is free and scores nothing. */
export const CHOICE_POINTS: Record<Choice, number> = { verdad: 1, reto: 2 };

export function turnPoints(choice: Choice, outcome: Outcome): number {
  return outcome === "hecho" ? CHOICE_POINTS[choice] : 0;
}

export type TurnStats = { points: Tally; passes: Tally; done: Tally };
export const EMPTY_STATS: TurnStats = { points: {}, passes: {}, done: {} };

export function recordTurn(stats: TurnStats, player: string, choice: Choice, outcome: Outcome): TurnStats {
  if (outcome === "paso") return { ...stats, passes: addPoints(stats.passes, player) };
  return { ...stats, points: addPoints(stats.points, player, turnPoints(choice, outcome)), done: addPoints(stats.done, player) };
}

/** Draw order for players: everybody plays once per lap, in random order, never twice in a row across laps. */
export type PlayerDraw = { pile: DrawPile<string>; player: string; lap: number; turnInLap: number };

export function firstPlayer(players: readonly string[], rng: Rng): PlayerDraw {
  const { item, pile } = draw(createDrawPile(players, rng), rng);
  return { pile, player: item, lap: 1, turnInLap: 1 };
}

export function nextPlayer(current: PlayerDraw, rng: Rng): PlayerDraw {
  const newLap = current.pile.cursor >= current.pile.order.length;
  const { item, pile } = draw(current.pile, rng);
  return { pile, player: item, lap: current.lap + (newLap ? 1 : 0), turnInLap: newLap ? 1 : current.turnInLap + 1 };
}
