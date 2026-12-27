import assert from "node:assert/strict";
import test from "node:test";
import { POSES, PREMIOS } from "./data/concurso";
import { castVote, DEFAULT_PRIZES, emptyBallot, grandPrize, isValidBallot, joinNames, MAX_PRIZES, missingVotes, prizeResult, totalVotes, type Ballot } from "./logic";

test("a ballot is valid when complete and without votes for oneself", () => {
  let ballot = emptyBallot(2);
  assert.equal(missingVotes(ballot), 2);
  assert.ok(!isValidBallot(ballot, 0, 3));
  ballot = castVote(castVote(ballot, 0, 1), 1, 2);
  assert.equal(missingVotes(ballot), 0);
  assert.ok(isValidBallot(ballot, 0, 3));
  assert.ok(!isValidBallot(ballot, 1, 3), "self vote");
  assert.ok(!isValidBallot([1, 3], 0, 3), "unknown candidate");
  assert.ok(!isValidBallot([], 0, 3));
});

test("each prize counts its own votes and ties share it", () => {
  const ballots: Ballot[] = [[1, 2], [2, 0], [1, 0], [2, 0]];
  assert.deepEqual(prizeResult(ballots, 0, 4), { votes: 2, winners: [1, 2] });
  assert.deepEqual(prizeResult(ballots, 1, 4), { votes: 3, winners: [0] });
  assert.deepEqual(totalVotes(ballots, 4), [3, 2, 3, 0]);
  assert.deepEqual(grandPrize(ballots, 4), { votes: 3, winners: [0, 2] });
  assert.deepEqual(prizeResult([], 0, 4), { votes: 0, winners: [] });
});

test("winner names read well in Spanish", () => {
  assert.equal(joinNames(["Ana"]), "Ana");
  assert.equal(joinNames(["Ana", "Leo", "Mar"]), "Ana, Leo y Mar");
  assert.equal(joinNames(["Ana", "Inés"]), "Ana e Inés");
  assert.equal(joinNames(["Ana", "Iago"]), "Ana y Iago");
});

test("prizes and poses are unique and clean", () => {
  assert.equal(PREMIOS.length, 9);
  assert.equal(new Set(PREMIOS.map(prize => prize.id)).size, PREMIOS.length);
  assert.ok(DEFAULT_PRIZES.every(id => PREMIOS.some(prize => prize.id === id)) && DEFAULT_PRIZES.length <= MAX_PRIZES);
  assert.equal(POSES.length, 24);
  assert.equal(new Set(POSES).size, POSES.length);
  for (const text of [...POSES, ...PREMIOS.flatMap(prize => [prize.nombre, prize.pista])]) {
    assert.ok(text === text.trim() && text.length <= 80, text);
    assert.doesNotMatch(text, /alcohol|beber|bebid|copa|brindis|borrach|sexy/i);
  }
});
