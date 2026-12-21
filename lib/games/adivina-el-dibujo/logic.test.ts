import assert from "node:assert/strict";
import test from "node:test";
import { createRng } from "../shared/random";
import {
  addRound, createMatch, currentDrawer, DEFAULT_SETTINGS, finishTurn, guessers, playersError, ranking, shuffleForTeams,
  sideLabel, splitTeams, stopMatch, turnPoints, type Settings,
} from "./logic";

const teams = (overrides: Partial<Settings> = {}): Settings => ({ ...DEFAULT_SETTINGS, mode: "equipos", ...overrides });
const solo = (overrides: Partial<Settings> = {}): Settings => ({ ...DEFAULT_SETTINGS, mode: "individual", rounds: 2, ...overrides });
const FIVE = ["Ana", "Luis", "Marta", "Pablo", "Sara"];

test("player limits depend on the mode", () => {
  assert.equal(playersError(["Ana", "Luis", "Marta"], "equipos"), "Hacen falta al menos 4 jugadores.");
  assert.equal(playersError(["Ana", "Luis", "Marta", "Pablo"], "equipos"), null);
  assert.equal(playersError(["Ana", "Luis"], "individual"), "Hacen falta al menos 3 jugadores.");
  assert.equal(playersError(["Ana", "Luis", "Marta"], "individual"), null);
  const eleven = Array.from({ length: 11 }, (_, index) => `J${index + 1}`);
  assert.match(playersError(eleven, "individual") ?? "", /hasta 10 jugadores/);
  assert.equal(playersError(eleven, "equipos"), null);
  assert.throws(() => createMatch(["Ana", "Luis", "ana"], solo()), RangeError);
});

test("teams split alternately, drawers rotate inside each team and teams alternate", () => {
  assert.deepEqual(splitTeams(FIVE), [["Ana", "Marta", "Sara"], ["Luis", "Pablo"]]);
  const shuffled = shuffleForTeams(FIVE, createRng(3));
  assert.deepEqual([...shuffled].sort(), [...FIVE].sort());
  let match = createMatch(FIVE, teams({ rounds: 4 }));
  const drawers: string[] = [];
  for (let turn = 0; turn < 6; turn++) {
    drawers.push(currentDrawer(match));
    match = finishTurn(match, { kind: "pasada" });
  }
  assert.deepEqual(drawers, ["Ana", "Luis", "Marta", "Pablo", "Sara", "Luis"]);
  assert.equal(match.round, 3);
  assert.equal(sideLabel(match, 1), "Equipo B");
});

test("in teams a hit scores one point for the drawer's team and the match ends after the rounds", () => {
  let match = createMatch(["Ana", "Luis", "Marta", "Pablo"], teams({ rounds: 2 }));
  match = finishTurn(match, { kind: "acertada" });
  match = finishTurn(match, { kind: "tiempo" });
  assert.deepEqual(match.scores, [1, 0]);
  assert.equal(match.finished, false);
  match = finishTurn(match, { kind: "acertada" });
  match = finishTurn(match, { kind: "acertada" });
  assert.equal(match.finished, true);
  assert.deepEqual(match.scores, [2, 1]);
  assert.deepEqual(match.winners, [0]);
  assert.equal(finishTurn(match, { kind: "acertada" }), match);
});

test("alone, the guesser and the drawer both score, and the drawer cannot guess", () => {
  let match = createMatch(["Ana", "Luis", "Marta"], solo());
  assert.equal(currentDrawer(match), "Ana");
  assert.deepEqual(guessers(match), [1, 2]);
  assert.throws(() => turnPoints(match, { kind: "acertada" }), RangeError);
  assert.throws(() => turnPoints(match, { kind: "acertada", guesser: 0 }), RangeError);
  match = finishTurn(match, { kind: "acertada", guesser: 2 });
  assert.deepEqual(match.scores, [1, 0, 1]);
  assert.equal(currentDrawer(match), "Luis");
  assert.deepEqual(guessers(match), [0, 2]);
  match = finishTurn(match, { kind: "pasada" });
  match = finishTurn(match, { kind: "acertada", guesser: 0 });
  assert.equal(match.round, 1);
  assert.deepEqual(match.scores, [2, 0, 2]);
  assert.equal(sideLabel(match, 2), "Marta");
  for (let turn = 0; turn < 3; turn++) match = finishTurn(match, { kind: "tiempo" });
  assert.equal(match.finished, true);
  assert.deepEqual(match.winners, [0, 2]);
  assert.deepEqual(ranking(match).map(row => row.name), ["Ana", "Marta", "Luis"]);
});

test("a tie can be settled with another round, and the match can be stopped early", () => {
  let match = createMatch(["Ana", "Luis", "Marta", "Pablo"], teams({ rounds: 1 }));
  match = finishTurn(finishTurn(match, { kind: "acertada" }), { kind: "acertada" });
  assert.deepEqual(match.winners, [0, 1]);
  match = addRound(match);
  assert.equal(match.finished, false);
  assert.equal(match.settings.rounds, 2);
  match = finishTurn(finishTurn(match, { kind: "pasada" }), { kind: "acertada" });
  assert.deepEqual(match.winners, [1]);
  const stopped = stopMatch(finishTurn(createMatch(["Ana", "Luis", "Marta"], solo()), { kind: "acertada", guesser: 1 }));
  assert.equal(stopped.finished, true);
  assert.deepEqual(stopped.winners, [0, 1]);
});
