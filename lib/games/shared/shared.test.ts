import assert from "node:assert/strict";
import test from "node:test";
import { createDrawPile, createRng, draw, pick, randomInt, shuffle } from "./random";
import { nextActiveTurn, nextTurn, previousTurn, roundStarter, turnOrder } from "./turns";
import { cleanPlayerName, defaultPlayers, isPlayerList, normalizePlayers, playerCountError, PLAYER_LIST_MAX, PLAYER_NAME_MAX } from "./players";

test("seeded RNG is deterministic and within [0, 1)", () => {
  const a = createRng(42), b = createRng(42), c = createRng(43);
  const seqA = Array.from({ length: 50 }, a), seqB = Array.from({ length: 50 }, b), seqC = Array.from({ length: 50 }, c);
  assert.deepEqual(seqA, seqB);
  assert.notDeepEqual(seqA, seqC);
  for (const value of seqA) assert.ok(value >= 0 && value < 1);
});

test("shuffle keeps every item, does not mutate and depends on the seed", () => {
  const items = Array.from({ length: 20 }, (_, index) => index);
  const shuffled = shuffle(items, createRng(1));
  assert.deepEqual([...shuffled].sort((x, y) => x - y), items);
  assert.deepEqual(items, Array.from({ length: 20 }, (_, index) => index));
  assert.deepEqual(shuffle(items, createRng(1)), shuffled);
  assert.notDeepEqual(shuffle(items, createRng(2)), shuffled);
  assert.deepEqual(shuffle([], createRng(1)), []);
});

test("randomInt and pick stay in range", () => {
  const rng = createRng(7);
  for (let index = 0; index < 500; index++) {
    const value = randomInt(10, 60, rng);
    assert.ok(Number.isInteger(value) && value >= 10 && value <= 60);
  }
  assert.throws(() => randomInt(5, 4, rng));
  assert.ok(["a", "b"].includes(pick(["a", "b"], rng)));
  assert.throws(() => pick([], rng));
});

test("draw pile does not repeat until exhausted and avoids back-to-back repeats on reshuffle", () => {
  const rng = createRng(9);
  const pool = ["a", "b", "c", "d"];
  let pile = createDrawPile(pool, rng);
  for (let round = 0; round < 25; round++) {
    const seen: string[] = [];
    for (let index = 0; index < pool.length; index++) {
      const previous = pile.last;
      const result = draw(pile, rng);
      if (index === 0 && previous !== null) assert.notEqual(pool.indexOf(result.item), previous);
      seen.push(result.item);
      pile = result.pile;
    }
    assert.deepEqual([...seen].sort(), pool);
  }
  assert.throws(() => createDrawPile([], rng));
  const single = createDrawPile(["x"], rng);
  assert.equal(draw(draw(single, rng).pile, rng).item, "x");
});

test("turn rotation wraps in both directions and skips excluded players", () => {
  assert.equal(nextTurn(0, 3), 1);
  assert.equal(nextTurn(2, 3), 0);
  assert.equal(previousTurn(0, 3), 2);
  assert.equal(nextTurn(1, 4, -6), 3);
  assert.throws(() => nextTurn(0, 0));
  assert.deepEqual(turnOrder(4, 2), [2, 3, 0, 1]);
  assert.deepEqual(turnOrder(3), [0, 1, 2]);
  assert.equal(nextActiveTurn(0, 4, new Set([1, 2])), 3);
  assert.equal(nextActiveTurn(3, 4, new Set([0])), 1);
  assert.equal(nextActiveTurn(0, 2, new Set([0, 1])), null);
  assert.deepEqual([0, 1, 2, 3, 4].map(round => roundStarter(round, 3)), [0, 1, 2, 0, 1]);
});

test("player names are cleaned, de-duplicated and limited", () => {
  assert.equal(cleanPlayerName("  Ana   María "), "Ana María");
  assert.equal(Array.from(cleanPlayerName("x".repeat(50))).length, PLAYER_NAME_MAX);
  assert.deepEqual(normalizePlayers(["Ana", " ana ", "", "Luis", "LUIS", "Marta"]), ["Ana", "Luis", "Marta"]);
  assert.equal(normalizePlayers(Array.from({ length: 40 }, (_, index) => "P" + index)).length, PLAYER_LIST_MAX);
  assert.ok(isPlayerList(["Ana"]));
  assert.ok(!isPlayerList([1, 2]));
  assert.ok(!isPlayerList("Ana"));
  assert.deepEqual(defaultPlayers(3), ["Jugador 1", "Jugador 2", "Jugador 3"]);
  assert.equal(playerCountError(2, 3, null), "Hacen falta al menos 3 jugadores.");
  assert.equal(playerCountError(11, 3, 10), "Este juego admite como máximo 10 jugadores.");
  assert.equal(playerCountError(5, 3, null), null);
});
