import assert from "node:assert/strict";
import test from "node:test";
import { drawAssignments, type Assignment, type Exclusion } from "./logic";

const names = ["Ana", "Belén", "Cris", "Dani", "Eva"];

function isEligible(giver: string, recipient: string, exclusions: readonly Exclusion[]): boolean {
  return giver !== recipient && !exclusions.some(([a, b]) =>
    (a === giver && b === recipient) || (a === recipient && b === giver),
  );
}

function assertValidDraw(assignments: Assignment[], players: readonly string[], exclusions: readonly Exclusion[]) {
  assert.deepEqual(assignments.map(assignment => assignment.giver), players);
  assert.deepEqual(assignments.map(assignment => assignment.recipient).sort(), [...players].sort());
  for (const { giver, recipient } of assignments) assert.ok(isEligible(giver, recipient, exclusions));
}

function possibleByEnumeration(givers: readonly string[], recipients: readonly string[], exclusions: readonly Exclusion[]): boolean {
  const [giver, ...rest] = givers;
  if (giver === undefined) return true;
  return recipients.some(recipient => isEligible(giver, recipient, exclusions)
    && possibleByEnumeration(rest, recipients.filter(name => name !== recipient), exclusions));
}

function pairs(players: readonly string[]): Exclusion[] {
  return players.flatMap((first, index) => players.slice(index + 1).map(second => [first, second] as const));
}

test("the seed is reproducible and different seeds can produce different assignments", () => {
  const players = Object.freeze(names.slice());
  const exclusions = Object.freeze([Object.freeze(["Ana", "Belén"] as const)]);
  const result = drawAssignments(players, exclusions, 42);
  assert.deepEqual(result, drawAssignments(players, exclusions, 42));
  assert.ok(result.ok);
  assertValidDraw(result.assignments, players, exclusions);
  const variants = new Set(Array.from({ length: 10 }, (_, seed) => JSON.stringify(drawAssignments(players, exclusions, seed))));
  assert.ok(variants.size > 1);
});

test("rejects a group of fewer than three participants or duplicate names", () => {
  assert.deepEqual(drawAssignments(names.slice(0, 2), [], 1), { ok: false, reason: "too-few-participants" });
  assert.deepEqual(drawAssignments(["Ana", "Ana", "Dani"], [], 1), { ok: false, reason: "duplicate-participants" });
});

test("explains the bottleneck when two participants can only give to the same person", () => {
  assert.deepEqual(drawAssignments(names.slice(0, 3), [["Ana", "Belén"]], 2), {
    ok: false,
    reason: "impossible",
    givers: ["Ana", "Belén"],
    eligibleRecipients: ["Cris"],
  });
});

test("identifies a participant with nobody eligible to receive their gift", () => {
  const exclusions = names.slice(1).map(other => ["Ana", other] as const);
  assert.deepEqual(drawAssignments(names, exclusions, 3), {
    ok: false,
    reason: "impossible",
    givers: ["Ana"],
    eligibleRecipients: [],
  });
});

test("finds the only valid draw in a group of 20 with many restrictions", () => {
  const players = Array.from({ length: 20 }, (_, index) => `Persona ${index + 1}`);
  const permittedPair = (name: string) => Math.floor(players.indexOf(name) / 2);
  const exclusions = pairs(players).filter(([a, b]) => permittedPair(a) !== permittedPair(b));
  for (let seed = 0; seed < 10; seed++) {
    const result = drawAssignments(players, exclusions, seed);
    assert.ok(result.ok);
    assertValidDraw(result.assignments, players, exclusions);
  }
});

test("agrees with exhaustive enumeration for every exclusion pattern in groups of three to five", () => {
  for (let count = 3; count <= 5; count++) {
    const players = names.slice(0, count);
    const allPairs = pairs(players);
    for (let mask = 0; mask < 2 ** allPairs.length; mask++) {
      const exclusions = allPairs.filter((_, index) => mask & (1 << index));
      const result = drawAssignments(players, exclusions, mask);
      assert.equal(result.ok, possibleByEnumeration(players, players, exclusions));
      if (result.ok) {
        assertValidDraw(result.assignments, players, exclusions);
      } else {
        assert.equal(result.reason, "impossible");
        const recipients = players.filter(recipient =>
          result.givers.some(giver => isEligible(giver, recipient, exclusions)),
        );
        assert.deepEqual(result.eligibleRecipients, recipients);
        assert.ok(recipients.length < result.givers.length);
      }
    }
  }
});
