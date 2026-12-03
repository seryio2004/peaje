import assert from "node:assert/strict";
import test from "node:test";
import { advanceTurn, FIRST_TURN } from "./turn";

test("everyone gets a turn on the same question and the next card has a new starter", () => {
  const first = advanceTurn(FIRST_TURN, 3, "answer");
  assert.deepEqual(first, { nextCard: false, turn: { first: 0, offset: 1, answers: 1 } });
  const second = advanceTurn(first.turn, 3, "pass");
  assert.deepEqual(second, { nextCard: false, turn: { first: 0, offset: 2, answers: 1 } });
  assert.deepEqual(advanceTurn(second.turn, 3, "answer"), {
    nextCard: true,
    turn: { first: 1, offset: 0, answers: 2 },
  });
});

test("skipping changes cards immediately and wraps the starter without counting an answer", () => {
  const { turn } = advanceTurn(FIRST_TURN, 2, "skip");
  assert.equal(turn.first, 1);
  assert.deepEqual(advanceTurn({ ...turn, offset: 1, answers: 2 }, 3, "skip"), {
    nextCard: true,
    turn: { first: 0, offset: 0, answers: 2 },
  });
});
