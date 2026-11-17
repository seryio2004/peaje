import assert from "node:assert/strict";
import test from "node:test";
import { createRng } from "../shared/random";
import { EMPTY_STATS, firstPlayer, nextPlayer, recordTurn, turnPoints } from "./turn";

test("everyone plays once per lap and nobody plays twice in a row", () => {
  const players = ["Ana", "Luis", "Marta", "Pau"];
  for (let seed = 1; seed < 30; seed++) {
    const rng = createRng(seed);
    let turn = firstPlayer(players, rng);
    const order = [turn.player];
    for (let step = 1; step < 12; step++) { turn = nextPlayer(turn, rng); order.push(turn.player); }
    for (let lap = 0; lap < 3; lap++) assert.deepEqual(order.slice(lap * 4, lap * 4 + 4).sort(), players.slice().sort());
    for (let index = 1; index < order.length; index++) assert.notEqual(order[index], order[index - 1]);
    assert.equal(turn.lap, 3);
    assert.equal(turn.turnInLap, 4);
  }
});

test("a done dare scores more than a truth; passing scores nothing but is counted", () => {
  assert.equal(turnPoints("verdad", "hecho"), 1);
  assert.equal(turnPoints("reto", "hecho"), 2);
  assert.equal(turnPoints("reto", "paso"), 0);
  let stats = recordTurn(EMPTY_STATS, "Ana", "reto", "hecho");
  stats = recordTurn(stats, "Ana", "verdad", "hecho");
  stats = recordTurn(stats, "Luis", "reto", "paso");
  assert.deepEqual(stats, { points: { Ana: 3 }, passes: { Luis: 1 }, done: { Ana: 2 } });
});
