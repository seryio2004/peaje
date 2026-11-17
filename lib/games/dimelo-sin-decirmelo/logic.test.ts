import assert from "node:assert/strict";
import test from "node:test";
import { createDrawPile, createRng, draw } from "../shared/random";
import { PALABRAS_DIMELO } from "./data/palabras";
import { RESTRICCIONES_DIMELO } from "./data/restricciones";
import {
  addRound, answer, canPass, createMatch, currentActor, DEFAULT_SETTINGS, EMPTY_TURN, finishTurn, playersError, shuffleForTeams,
  splitTeams, stopMatch, wordPool, type Settings, type TurnStats,
} from "./logic";

const settings = (overrides: Partial<Settings> = {}): Settings => ({ ...DEFAULT_SETTINGS, ...overrides });
const word = PALABRAS_DIMELO[0];
const rule = RESTRICCIONES_DIMELO[0];
const turnWith = (correct: number): TurnStats => ({ correct, passes: 0, log: [] });

test("teams are split alternately and need four players", () => {
  assert.deepEqual(splitTeams(["Ana", "Luis", "Marta", "Pablo", "Sara"]), [["Ana", "Marta", "Sara"], ["Luis", "Pablo"]]);
  assert.equal(playersError(["Ana", "Luis", "Marta"]), "Hacen falta al menos 4 jugadores.");
  assert.equal(playersError(["Ana", "Luis", "Marta", "Pablo"]), null);
  assert.throws(() => createMatch(["Ana", "Luis", "Marta", "ana"], settings()));
  const shuffled = shuffleForTeams(["Ana", "Luis", "Marta", "Pablo"], createRng(3));
  assert.deepEqual([...shuffled].sort(), ["Ana", "Luis", "Marta", "Pablo"]);
  assert.deepEqual(shuffleForTeams(["Ana", "Luis", "Marta", "Pablo"], createRng(3)), shuffled);
});

test("actors rotate inside each team and teams alternate", () => {
  let match = createMatch(["Ana", "Luis", "Marta", "Pablo", "Sara"], settings({ rounds: 4 }));
  const actors: string[] = [];
  for (let turn = 0; turn < 6; turn++) {
    actors.push(currentActor(match));
    match = finishTurn(match, EMPTY_TURN);
  }
  assert.deepEqual(actors, ["Ana", "Luis", "Marta", "Pablo", "Sara", "Luis"]);
  assert.equal(match.round, 3);
});

test("answers count, passes are limited and unlimited passes work", () => {
  let stats = answer(EMPTY_TURN, word, rule, "acertada", settings());
  assert.equal(stats.correct, 1);
  assert.deepEqual(stats.log[0], { palabra: word.texto, restriccion: rule.nombre, answer: "acertada" });
  const limited = settings({ passes: 1 });
  stats = answer(stats, word, rule, "pasar", limited);
  assert.equal(stats.passes, 1);
  assert.equal(canPass(stats, limited), false);
  assert.equal(answer(stats, word, rule, "pasar", limited), stats);
  let free = EMPTY_TURN;
  for (let index = 0; index < 20; index++) free = answer(free, word, rule, "pasar", settings({ passes: null }));
  assert.equal(free.passes, 20);
  assert.equal(free.correct, 0);
});

test("the match ends after the chosen rounds with the leader as winner", () => {
  let match = createMatch(["Ana", "Luis", "Marta", "Pablo"], settings({ rounds: 2 }));
  match = finishTurn(match, turnWith(3));
  assert.equal(match.team, 1);
  match = finishTurn(match, turnWith(1));
  assert.equal(match.round, 1);
  assert.equal(match.finished, false);
  match = finishTurn(match, turnWith(2));
  match = finishTurn(match, turnWith(2));
  assert.equal(match.finished, true);
  assert.deepEqual(match.scores, [5, 3]);
  assert.deepEqual(match.winners, [0]);
  assert.equal(finishTurn(match, turnWith(9)), match);
});

test("a tie can be settled with an extra round, and the match can be stopped", () => {
  let match = createMatch(["Ana", "Luis", "Marta", "Pablo"], settings({ rounds: 2 }));
  for (const points of [1, 1, 2, 2]) match = finishTurn(match, turnWith(points));
  assert.equal(match.finished, true);
  assert.deepEqual(match.winners, [0, 1]);
  match = addRound(match);
  assert.equal(match.finished, false);
  assert.equal(match.settings.rounds, 3);
  match = finishTurn(finishTurn(match, turnWith(1)), turnWith(0));
  assert.equal(match.finished, true);
  assert.deepEqual(match.winners, [0]);
  const stopped = stopMatch(createMatch(["Ana", "Luis", "Marta", "Pablo"], settings()));
  assert.equal(stopped.finished, true);
  assert.deepEqual(stopped.winners, [0, 1]);
});

test("word pool filters by tone and words do not repeat until the deck runs out", () => {
  assert.equal(wordPool(PALABRAS_DIMELO, ["risas"]).length, 80);
  assert.equal(wordPool(PALABRAS_DIMELO, []).length, PALABRAS_DIMELO.length);
  const rng = createRng(11);
  let pile = createDrawPile(wordPool(PALABRAS_DIMELO, ["tranquilo", "atrevido"]), rng);
  const seen = new Set<string>();
  for (let index = 0; index < 160; index++) {
    const result = draw(pile, rng);
    assert.ok(!seen.has(result.item.texto));
    seen.add(result.item.texto);
    pile = result.pile;
  }
});
