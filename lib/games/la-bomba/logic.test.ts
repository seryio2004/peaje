import assert from "node:assert/strict";
import test from "node:test";
import { createDrawPile, createRng, draw } from "../shared/random";
import { CATEGORIAS_BOMBA } from "./data/categorias";
import { activePlayers, bombStandings, categoryPool, createBombMatch, drawFuseMs, explode, FUSE_RANGES, tickInterval, TICK_FASTEST_MS, TICK_SLOWEST_MS } from "./logic";

test("the fuse is reproducible with a seed and stays inside the range", () => {
  const range = { min: 20, max: 60 };
  assert.equal(drawFuseMs(range, createRng(4)), drawFuseMs(range, createRng(4)));
  const rng = createRng(99);
  const values = Array.from({ length: 2000 }, () => drawFuseMs(range, rng));
  for (const value of values) assert.ok(Number.isInteger(value) && value >= 20_000 && value <= 60_000);
  // Spread over the whole range, not clustered: both thirds at the edges get hits.
  assert.ok(values.some(value => value < 33_000) && values.some(value => value > 47_000));
  assert.throws(() => drawFuseMs({ min: 0, max: 10 }, rng));
  assert.throws(() => drawFuseMs({ min: 30, max: 10 }, rng));
  for (const option of FUSE_RANGES) assert.ok(option.min > 0 && option.max > option.min);
});

test("ticking speeds up with elapsed time only, never with the secret fuse", () => {
  assert.equal(tickInterval(0, 60_000), TICK_SLOWEST_MS);
  assert.equal(tickInterval(60_000, 60_000), TICK_FASTEST_MS);
  assert.equal(tickInterval(120_000, 60_000), TICK_FASTEST_MS);
  let previous = Infinity;
  for (let elapsed = 0; elapsed <= 60_000; elapsed += 5_000) {
    const interval = tickInterval(elapsed, 60_000);
    assert.ok(interval <= previous);
    previous = interval;
  }
  // The function has no fuse parameter at all: two rounds with different fuses tick identically.
  assert.equal(tickInterval.length, 2);
});

test("category pool filters by tone and falls back to everything", () => {
  const pool = categoryPool(CATEGORIAS_BOMBA, ["tranquilo"]);
  assert.ok(pool.length > 0 && pool.every(category => category.tono === "tranquilo"));
  assert.equal(categoryPool(CATEGORIAS_BOMBA, []).length, CATEGORIAS_BOMBA.length);
});

test("categories are not repeated until the deck is exhausted", () => {
  const rng = createRng(21);
  let pile = createDrawPile(CATEGORIAS_BOMBA, rng);
  const seen = new Set<string>();
  for (let index = 0; index < CATEGORIAS_BOMBA.length; index++) {
    const result = draw(pile, rng);
    assert.ok(!seen.has(result.item.texto), result.item.texto);
    seen.add(result.item.texto);
    pile = result.pile;
  }
  assert.equal(seen.size, CATEGORIAS_BOMBA.length);
});

test("lives mode: the loser starts, eliminated players are skipped and the last one wins", () => {
  let match = createBombMatch(["Ana", "Luis", "Marta"], "vidas", 2);
  match = explode(match, 1);
  assert.deepEqual(match.counts, [2, 1, 2]);
  assert.equal(match.starter, 1);
  match = explode(match, 1);
  assert.deepEqual(activePlayers(match), [0, 2]);
  assert.equal(match.starter, 2, "Luis is out, so the next active player starts");
  assert.equal(explode(match, 1), match, "an eliminated player cannot explode again");
  match = explode(explode(match, 0), 0);
  assert.equal(match.finished, true);
  assert.deepEqual(match.winners, [2]);
  assert.deepEqual(bombStandings(match).map(row => row.name), ["Marta", "Ana", "Luis"]);
  assert.throws(() => createBombMatch(["Solo"], "vidas", 3));
});

test("points mode: fixed number of rounds, fewest explosions win and ties share", () => {
  let match = createBombMatch(["Ana", "Luis", "Marta"], "puntos", 3);
  match = explode(match, 0);
  match = explode(match, 1);
  assert.equal(match.finished, false);
  assert.equal(match.starter, 1);
  match = explode(match, 0);
  assert.equal(match.finished, true);
  assert.deepEqual(match.counts, [2, 1, 0]);
  assert.deepEqual(match.winners, [2]);
  let tied = createBombMatch(["A", "B", "C"], "puntos", 1);
  tied = explode(tied, 0);
  assert.deepEqual(tied.winners, [1, 2]);
});
