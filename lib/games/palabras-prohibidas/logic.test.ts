import assert from "node:assert/strict";
import test from "node:test";
import { createDrawPile, createRng, draw } from "../shared/random";
import { TARJETAS } from "./data/tarjetas";
import { answer, canPass, cleanTeams, createMatch, DEFAULT_SETTINGS, EMPTY_TURN, finishTurn, goalLabel, standings, stopMatch, teamsError, turnPoints, type Settings, type TurnStats } from "./logic";

const card = { palabra: "Playa", prohibidas: ["arena", "mar", "olas", "toalla", "sombrilla"] };
const turn = (correct: number, taboo = 0): TurnStats => ({ correct, taboo, passes: 0, log: [] });

test("teams: 2 to 4, empty names get a default and duplicates are rejected", () => {
  assert.deepEqual(cleanTeams(["  Los  rápidos ", ""]), ["Los rápidos", "Equipo B"]);
  assert.equal(teamsError(["A"]), "Hacen falta al menos 2 equipos.");
  assert.equal(teamsError(["A", "B", "C", "D", "E"]), "Como máximo 4 equipos.");
  assert.equal(teamsError(["Rojo", " rojo "]), "Dos equipos no pueden llamarse igual.");
  assert.equal(teamsError(["", ""]), null, "defaults are Equipo A and Equipo B");
  assert.throws(() => createMatch(["Solo"], DEFAULT_SETTINGS));
});

test("answers: correct +1, taboo −1, passes limited per turn", () => {
  const settings: Settings = { ...DEFAULT_SETTINGS, passes: 1 };
  let stats = answer(EMPTY_TURN, card, "acierto", settings);
  stats = answer(stats, card, "acierto", settings);
  stats = answer(stats, card, "prohibida", settings);
  assert.ok(canPass(stats, settings));
  stats = answer(stats, card, "pasar", settings);
  assert.ok(!canPass(stats, settings));
  assert.equal(answer(stats, card, "pasar", settings), stats, "extra pass ignored");
  assert.deepEqual({ correct: stats.correct, taboo: stats.taboo, passes: stats.passes }, { correct: 2, taboo: 1, passes: 1 });
  assert.equal(stats.log.length, 4);
  assert.equal(turnPoints(stats), 1);
  assert.ok(!canPass(EMPTY_TURN, { ...DEFAULT_SETTINGS, passes: 0 }));
});

test("turns rotate between teams and the points goal is checked at the end of a round", () => {
  const settings: Settings = { ...DEFAULT_SETTINGS, goal: { kind: "puntos", target: 5 } };
  let match = createMatch(["A", "B", "C"], settings);
  match = finishTurn(match, turn(6));
  assert.equal(match.finished, false, "B and C still get their turn");
  assert.equal(match.team, 1);
  match = finishTurn(match, turn(2, 1));
  match = finishTurn(match, turn(3));
  assert.equal(match.finished, true);
  assert.deepEqual(match.winners, [0]);
  assert.deepEqual(match.scores, [6, 1, 3]);
  assert.equal(finishTurn(match, turn(9)), match);
});

test("a tied lead plays extra rounds until someone is ahead", () => {
  let match = createMatch(["A", "B"], { ...DEFAULT_SETTINGS, goal: { kind: "rondas", target: 1 } });
  match = finishTurn(finishTurn(match, turn(3)), turn(3));
  assert.equal(match.finished, false);
  assert.equal(match.tiebreak, true);
  assert.equal(match.round, 1);
  match = finishTurn(finishTurn(match, turn(1)), turn(2));
  assert.equal(match.finished, true);
  assert.deepEqual(match.winners, [1]);
});

test("rounds goal ends after N complete rounds; scores can go negative", () => {
  let match = createMatch(["A", "B"], { ...DEFAULT_SETTINGS, goal: { kind: "rondas", target: 2 } });
  for (const stats of [turn(0, 2), turn(1), turn(2), turn(0)]) match = finishTurn(match, stats);
  assert.equal(match.finished, true);
  assert.deepEqual(match.scores, [0, 1]);
  assert.deepEqual(standings(match), [{ name: "B", score: 1, position: 1 }, { name: "A", score: 0, position: 2 }]);
  const early = createMatch(["A", "B"], DEFAULT_SETTINGS);
  assert.deepEqual(finishTurn(early, turn(0, 1)).scores, [-1, 0]);
});

test("stopping by hand allows shared wins and standings share positions", () => {
  const match = stopMatch(createMatch(["A", "B", "C"], DEFAULT_SETTINGS));
  assert.equal(match.finished, true);
  assert.deepEqual(match.winners, [0, 1, 2]);
  assert.deepEqual(standings({ teams: ["A", "B", "C"], scores: [2, 5, 2] }).map(row => row.position), [1, 2, 2]);
  assert.equal(goalLabel({ kind: "puntos", target: 20 }), "a 20 puntos");
  assert.equal(goalLabel({ kind: "rondas", target: 3 }), "3 rondas");
});

test("the card deck never repeats a card until all have been used", () => {
  const rng = createRng(11);
  let pile = createDrawPile(TARJETAS, rng);
  const seen = new Set<string>();
  for (let index = 0; index < TARJETAS.length; index++) {
    const result = draw(pile, rng);
    assert.ok(!seen.has(result.item.palabra));
    seen.add(result.item.palabra);
    pile = result.pile;
  }
  assert.equal(seen.size, TARJETAS.length);
  for (const item of TARJETAS) assert.equal(item.prohibidas.length, 5, item.palabra);
});
