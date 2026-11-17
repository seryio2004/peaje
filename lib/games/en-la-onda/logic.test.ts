import assert from "node:assert/strict";
import test from "node:test";
import { createDrawPile, createRng, draw } from "../shared/random";
import { ESCALAS } from "./data/escalas";
import {
  clampDial, createOndaMatch, currentGiver, describePosition, dialPoint, drawTarget, isOver, maxCoopScore, needleRotation, playTurn,
  rivalGuessCorrect, scalePool, scoreGuess, scoringZones, settingsError, splitTeams, targetSide, TARGET_MAX, TARGET_MIN, wedgePath, winningTeam,
  type OndaSettings,
} from "./logic";

const scale = { izquierda: "Cringe", derecha: "Aura" };
const coop = (players: string[], rounds = 3): OndaSettings => ({ mode: "cooperativo", players, rounds, goal: 10, rivalGuess: false });
const teams = (players: string[], goal = 10, rivalGuess = true): OndaSettings => ({ mode: "equipos", players, rounds: 5, goal, rivalGuess });

test("targets are reproducible with a seed and stay inside the dial", () => {
  assert.equal(drawTarget(createRng(7)), drawTarget(createRng(7)));
  const rng = createRng(123);
  const values = Array.from({ length: 3000 }, () => drawTarget(rng));
  for (const value of values) assert.ok(Number.isInteger(value) && value >= TARGET_MIN && value <= TARGET_MAX);
  assert.ok(values.includes(TARGET_MIN) && values.includes(TARGET_MAX), "both edges are reachable");
});

test("scoring by distance: 4, 3, 2 or 0, symmetric", () => {
  assert.equal(scoreGuess(50, 50), 4);
  assert.equal(scoreGuess(50, 53), 4);
  assert.equal(scoreGuess(50, 47), 4);
  assert.equal(scoreGuess(50, 54), 3);
  assert.equal(scoreGuess(50, 59), 3);
  assert.equal(scoreGuess(50, 60), 2);
  assert.equal(scoreGuess(50, 35), 2);
  assert.equal(scoreGuess(50, 66), 0);
  assert.equal(scoreGuess(50, 0), 0);
  for (let target = 0; target <= 100; target += 7) for (let needle = 0; needle <= 100; needle += 9) assert.equal(scoreGuess(target, needle), scoreGuess(needle, target));
});

test("clampDial rounds and limits to 0–100", () => {
  assert.equal(clampDial(-5), 0);
  assert.equal(clampDial(140), 100);
  assert.equal(clampDial(49.6), 50);
  assert.equal(clampDial(Number.NaN), 50);
});

test("rival guess: left or right of the needle, nobody wins on an exact hit", () => {
  assert.equal(targetSide(30, 50), "izquierda");
  assert.equal(targetSide(70, 50), "derecha");
  assert.equal(targetSide(50, 50), null);
  assert.ok(rivalGuessCorrect(30, 50, "izquierda"));
  assert.ok(!rivalGuessCorrect(30, 50, "derecha"));
  assert.ok(!rivalGuessCorrect(50, 50, "izquierda") && !rivalGuessCorrect(50, 50, "derecha"));
});

test("cooperative mode: givers rotate and the match ends after the chosen rounds", () => {
  let match = createOndaMatch(coop(["Ana", "Luis"], 3));
  assert.deepEqual([0, 1, 2].map(() => { const name = currentGiver(match).name; match = playTurn(match, { scale, target: 40, needle: 42 }).match; return name; }), ["Ana", "Luis", "Ana"]);
  assert.equal(match.scores[0], 12);
  assert.equal(match.scores[0], maxCoopScore(3));
  assert.ok(isOver(match));
  assert.equal(winningTeam(match), null);
  assert.throws(() => playTurn(match, { scale, target: 1, needle: 1 }));
});

test("teams alternate, rotate their giver and the rival can steal a point", () => {
  assert.deepEqual(splitTeams(["A", "B", "C", "D", "E"]), [["A", "C", "E"], ["B", "D"]]);
  let match = createOndaMatch(teams(["A", "B", "C", "D"], 6));
  const givers: string[] = [];
  const step = (target: number, needle: number, rivalGuess: "izquierda" | "derecha" | null = null) => {
    givers.push(currentGiver(match).name);
    const played = playTurn(match, { scale, target, needle, rivalGuess });
    match = played.match;
    return played.result;
  };
  const first = step(20, 30, "izquierda"); // team 0 scores 2, rival right → +1 team 1
  assert.equal(first.points, 2);
  assert.deepEqual(first.rival, { guess: "izquierda", correct: true });
  assert.deepEqual(match.scores, [2, 1]);
  step(80, 80, "derecha"); // team 1 bullseye, rival guess cannot be right
  assert.deepEqual(match.scores, [2, 5]);
  assert.ok(!isOver(match));
  step(10, 90, "derecha"); // team 0 misses, rival wrong
  assert.deepEqual(match.scores, [2, 5]);
  assert.ok(!isOver(match), "only checked after both teams played the same turns");
  step(50, 52); // team 1 gets 4 → 9 ≥ 6
  assert.deepEqual(givers, ["A", "B", "C", "D"]);
  assert.ok(isOver(match));
  assert.equal(winningTeam(match), 1);
});

test("teams: a tie at the goal keeps playing, and the rival guess can be disabled", () => {
  let match = createOndaMatch(teams(["A", "B", "C", "D"], 4, false));
  match = playTurn(match, { scale, target: 50, needle: 50, rivalGuess: "derecha" }).match;
  assert.deepEqual(match.scores, [4, 0], "rival guess ignored when disabled");
  match = playTurn(match, { scale, target: 50, needle: 50 }).match;
  assert.deepEqual(match.scores, [4, 4]);
  assert.ok(!isOver(match));
  match = playTurn(match, { scale, target: 50, needle: 99 }).match;
  match = playTurn(match, { scale, target: 50, needle: 58 }).match;
  assert.ok(isOver(match));
  assert.equal(winningTeam(match), 1);
});

test("settings are validated: 2 players minimum, 4 for teams", () => {
  assert.ok(settingsError(coop(["Ana"])));
  assert.equal(settingsError(coop(["Ana", "Luis"])), null);
  assert.ok(settingsError(teams(["A", "B", "C"])));
  assert.throws(() => createOndaMatch(teams(["A", "B", "C"])));
});

test("dial geometry: ends, top and needle rotation", () => {
  assert.deepEqual(dialPoint(0), { x: 10, y: 100 });
  assert.deepEqual(dialPoint(50), { x: 100, y: 10 });
  assert.deepEqual(dialPoint(100), { x: 190, y: 100 });
  assert.equal(needleRotation(100), 0);
  assert.equal(needleRotation(0), -180);
  assert.equal(needleRotation(50), -90);
  assert.equal(wedgePath(30, 30), null);
  assert.match(wedgePath(40, 60) ?? "", /^M100 100L/);
  const zones = scoringZones(2);
  assert.deepEqual(zones.map(zone => zone.points), [2, 3, 4]);
  assert.ok(zones.every(zone => zone.path), "zones near the edge are clipped, not dropped");
});

test("describePosition names the closest end", () => {
  assert.match(describePosition(3, scale), /Cringe/);
  assert.match(describePosition(85, scale), /Aura/);
  assert.equal(describePosition(50, scale), "en el centro");
});

test("scale pool filters by tone, falls back to all and never repeats until exhausted", () => {
  const pool = scalePool(ESCALAS, ["risas"]);
  assert.ok(pool.length === 50 && pool.every(item => item.tono === "risas"));
  assert.equal(scalePool(ESCALAS, []).length, ESCALAS.length);
  const rng = createRng(5);
  let pile = createDrawPile(pool, rng);
  const seen = new Set<string>();
  for (let index = 0; index < pool.length; index++) {
    const next = draw(pile, rng);
    const key = next.item.izquierda + "|" + next.item.derecha;
    assert.ok(!seen.has(key));
    seen.add(key);
    pile = next.pile;
  }
});
