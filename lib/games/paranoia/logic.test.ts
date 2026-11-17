import assert from "node:assert/strict";
import test from "node:test";
import { createRng } from "../shared/random";
import { PREGUNTAS_PARANOIA } from "./data/preguntas";
import { canUseWildcard, createParanoiaMatch, finishTurn, flipCoin, isRevealed, mostNamed, nameOptions, questionPool, spendWildcard } from "./logic";

test("the coin is reproducible with a seed and fair enough", () => {
  const a = createRng(42), b = createRng(42);
  const first = Array.from({ length: 20 }, () => flipCoin(a));
  assert.deepEqual(first, Array.from({ length: 20 }, () => flipCoin(b)));
  const rng = createRng(9);
  const flips = Array.from({ length: 4000 }, () => flipCoin(rng));
  const heads = flips.filter(coin => coin === "cara").length;
  assert.ok(heads > 1800 && heads < 2200, `cara ${heads}/4000`);
  assert.ok(flips.every(coin => coin === "cara" || coin === "cruz"));
  assert.equal(flipCoin(() => 0.49), "cara");
  assert.equal(flipCoin(() => 0.5), "cruz");
});

test("question pool filters by tone and falls back to everything", () => {
  assert.ok(questionPool(PREGUNTAS_PARANOIA, ["atrevido"]).every(question => question.tono === "atrevido"));
  assert.equal(questionPool(PREGUNTAS_PARANOIA, ["risas"]).length, 75);
  assert.equal(questionPool(PREGUNTAS_PARANOIA, []).length, PREGUNTAS_PARANOIA.length);
});

test("a match needs three players and the reader cannot name themselves", () => {
  assert.throws(() => createParanoiaMatch(["Ana", "Luis"]));
  const match = createParanoiaMatch(["Ana", "Luis", "Marta"], 1, 1);
  assert.equal(match.reader, 1);
  assert.deepEqual(nameOptions(match), [0, 2]);
  assert.throws(() => finishTurn(match, { named: 1, revealed: true }));
});

test("turns rotate and only counters are kept, never the question", () => {
  let match = createParanoiaMatch(["Ana", "Luis", "Marta"]);
  match = finishTurn(match, { named: 2, revealed: true });
  match = finishTurn(match, { named: 2, revealed: false });
  match = finishTurn(match, { named: null, revealed: false });
  assert.equal(match.reader, 0);
  assert.equal(match.turnsPlayed, 3);
  assert.equal(match.revealed, 1);
  assert.equal(match.secret, 1, "a pass is neither revealed nor secret");
  assert.deepEqual(match.named, [0, 0, 2]);
  assert.deepEqual(mostNamed(match), ["Marta"]);
  assert.ok(!JSON.stringify(match).includes("¿"), "the match state never stores question texts");
});

test("wildcards: only after cruz, only the named player, limited per match", () => {
  let match = createParanoiaMatch(["Ana", "Luis", "Marta"], 1);
  assert.ok(!canUseWildcard(match, "cara", 1), "no need after cara");
  assert.ok(!canUseWildcard(match, "cruz", 0), "the reader cannot use one on their own turn");
  assert.ok(canUseWildcard(match, "cruz", 1));
  match = spendWildcard(match, "cruz", 1);
  assert.deepEqual(match.wildcards, [1, 0, 1]);
  assert.ok(!canUseWildcard(match, "cruz", 1));
  assert.throws(() => spendWildcard(match, "cruz", 1));
  assert.ok(isRevealed("cruz", true) && isRevealed("cara", false) && !isRevealed("cruz", false));
  const none = createParanoiaMatch(["Ana", "Luis", "Marta"], 0);
  assert.ok(!canUseWildcard(none, "cruz", 1));
  assert.deepEqual(createParanoiaMatch(["Ana", "Luis", "Marta"], 2).wildcards, [2, 2, 2]);
});

test("mostNamed is empty at the start and includes ties", () => {
  let match = createParanoiaMatch(["Ana", "Luis", "Marta", "Leo"]);
  assert.deepEqual(mostNamed(match), []);
  match = finishTurn(match, { named: 1, revealed: false });
  match = finishTurn(match, { named: 3, revealed: false });
  assert.deepEqual(mostNamed(match), ["Luis", "Leo"]);
});
