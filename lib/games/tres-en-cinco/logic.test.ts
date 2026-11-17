import assert from "node:assert/strict";
import test from "node:test";
import { createDrawPile, createRng, draw } from "../shared/random";
import { CATEGORIAS_TRES } from "./data/categorias";
import {
  categoryPool, createMatch, DEFAULT_SETTINGS, goalLabel, isBounce, playersError, resolveAttempt, standings, stopMatch, timeFraction,
  type Match, type Settings,
} from "./logic";

const settings = (overrides: Partial<Settings> = {}): Settings => ({ ...DEFAULT_SETTINGS, ...overrides });
const play = (match: Match, verdicts: readonly boolean[]) => verdicts.reduce((current, valid) => resolveAttempt(current, valid).match, match);

test("a match needs two players and cleans their names", () => {
  assert.throws(() => createMatch(["Ana"], settings()));
  assert.throws(() => createMatch(["Ana", " ana "], settings()));
  assert.equal(playersError(["Ana"]), "Hacen falta al menos 2 jugadores.");
  assert.equal(playersError(["Ana", "Luis"]), null);
  const match = createMatch(["  Ana ", "Luis", "Marta"], settings());
  assert.deepEqual(match.players, ["Ana", "Luis", "Marta"]);
  assert.deepEqual(match.scores, [0, 0, 0]);
  assert.equal(match.turn, 0);
  assert.equal(isBounce(match), false);
});

test("«vale» scores for the player with the turn, draws a new category and moves the turn", () => {
  const match = createMatch(["Ana", "Luis", "Marta"], settings());
  const result = resolveAttempt(match, true);
  assert.equal(result.scorer, 0);
  assert.equal(result.newCategory, true);
  assert.deepEqual(result.match.scores, [1, 0, 0]);
  assert.equal(result.match.turn, 1);
  assert.equal(result.match.attempts, 1);
});

test("in bounce mode a failed category goes once around the table", () => {
  let match = createMatch(["Ana", "Luis", "Marta"], settings({ failMode: "rebote" }));
  let result = resolveAttempt(match, false);
  assert.equal(result.newCategory, false);
  assert.equal(result.match.turn, 1);
  assert.ok(isBounce(result.match));
  result = resolveAttempt(result.match, false);
  assert.equal(result.newCategory, false);
  assert.equal(result.match.bounces, 2);
  // Third failure: everybody tried, a new category comes out.
  result = resolveAttempt(result.match, false);
  assert.equal(result.newCategory, true);
  assert.equal(result.match.bounces, 0);
  assert.equal(result.match.turn, 0);
  assert.deepEqual(result.match.scores, [0, 0, 0]);
  // A bounce that succeeds scores for whoever caught it.
  match = createMatch(["Ana", "Luis"], settings({ failMode: "rebote" }));
  result = resolveAttempt(resolveAttempt(match, false).match, true);
  assert.equal(result.scorer, 1);
  assert.deepEqual(result.match.scores, [0, 1]);
  assert.equal(result.newCategory, true);
});

test("in pass mode a failure always draws a new category", () => {
  const match = createMatch(["Ana", "Luis", "Marta"], settings({ failMode: "pasar" }));
  const result = resolveAttempt(match, false);
  assert.equal(result.newCategory, true);
  assert.equal(result.match.bounces, 0);
  assert.equal(result.match.turn, 1);
});

test("reaching the goal ends the match; without a goal it goes on until stopped", () => {
  const match = createMatch(["Ana", "Luis"], settings({ goal: 5 }));
  const ended = play(match, Array.from({ length: 9 }, () => true));
  assert.equal(ended.finished, true);
  assert.deepEqual(ended.winners, [0]);
  assert.deepEqual(ended.scores, [5, 4]);
  // Nothing changes once finished.
  assert.equal(resolveAttempt(ended, true).match, ended);
  const open = play(createMatch(["Ana", "Luis"], settings({ goal: null })), Array.from({ length: 40 }, () => true));
  assert.equal(open.finished, false);
  assert.deepEqual(open.scores, [20, 20]);
  const stopped = stopMatch(open);
  assert.equal(stopped.finished, true);
  assert.deepEqual(stopped.winners, [0, 1]);
  assert.equal(stopMatch(stopped), stopped);
});

test("standings share positions on ties", () => {
  assert.deepEqual(standings({ players: ["Ana", "Luis", "Marta"], scores: [2, 5, 2] }), [
    { name: "Luis", score: 5, position: 1 },
    { name: "Ana", score: 2, position: 2 },
    { name: "Marta", score: 2, position: 2 },
  ]);
  assert.equal(goalLabel(null), "Sin límite");
  assert.equal(goalLabel(10), "Hasta 10 puntos");
});

test("time fraction is clamped", () => {
  assert.equal(timeFraction(2500, 5000), 0.5);
  assert.equal(timeFraction(-1, 5000), 0);
  assert.equal(timeFraction(9000, 5000), 1);
  assert.equal(timeFraction(100, 0), 0);
});

test("category pool filters by tone, falls back to all and does not repeat", () => {
  const pool = categoryPool(CATEGORIAS_TRES, ["atrevido"]);
  assert.equal(pool.length, 50);
  assert.ok(pool.every(category => category.tono === "atrevido"));
  assert.equal(categoryPool(CATEGORIAS_TRES, []).length, CATEGORIAS_TRES.length);
  const rng = createRng(5);
  let pile = createDrawPile(categoryPool(CATEGORIAS_TRES, ["tranquilo", "risas"]), rng);
  const seen = new Set<string>();
  for (let index = 0; index < 100; index++) {
    const result = draw(pile, rng);
    assert.ok(!seen.has(result.item.texto), "repeated before exhausting the deck");
    seen.add(result.item.texto);
    pile = result.pile;
  }
});
