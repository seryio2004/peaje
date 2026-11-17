import assert from "node:assert/strict";
import test from "node:test";
import { addVote, NO_VOTES, removeVote, sessionSummary, splitSummary, voteSplit } from "./votes";

test("votes add, undo and never go below zero", () => {
  let votes = addVote(addVote(addVote(NO_VOTES, "a"), "b"), "a");
  assert.deepEqual(votes, { a: 2, b: 1 });
  votes = removeVote(removeVote(votes, "b"), "b");
  assert.deepEqual(votes, { a: 2, b: 0 });
});

test("the split always adds up to 100 and names the winner", () => {
  assert.deepEqual(voteSplit(NO_VOTES), { total: 0, percentA: 0, percentB: 0, winner: null, divided: false });
  const third = voteSplit({ a: 1, b: 2 });
  assert.equal(third.percentA + third.percentB, 100);
  assert.equal(third.winner, "b");
  assert.equal(third.divided, true);
  assert.equal(voteSplit({ a: 3, b: 3 }).winner, null);
  assert.equal(voteSplit({ a: 5, b: 1 }).divided, false);
});

test("the summary reads naturally", () => {
  const labels = { a: "Mar", b: "Montaña" };
  assert.equal(splitSummary(NO_VOTES, labels), "Todavía no hay votos.");
  assert.equal(splitSummary({ a: 4, b: 0 }, labels), "Unanimidad. Mar: 4 votos (100 %). Montaña: 0 votos (0 %).");
  assert.equal(splitSummary({ a: 2, b: 2 }, labels), "Empate. Mar: 2 votos (50 %). Montaña: 2 votos (50 %).");
  assert.match(splitSummary({ a: 1, b: 2 }, labels), /^Grupo dividido\. Mar: 1 voto \(33 %\)/);
  assert.match(splitSummary({ a: 5, b: 1 }, labels), /^Gana la mayoría\./);
});

test("session summary counts only voted dilemmas", () => {
  assert.deepEqual(sessionSummary([
    { card: 0, votes: { a: 2, b: 2 } },
    { card: 1, votes: { a: 3, b: 0 } },
    { card: 2, votes: { a: 0, b: 0 } },
    { card: 3, votes: { a: 2, b: 3 } },
  ]), { played: 3, ties: 1, unanimous: 1, divided: 2 });
});
