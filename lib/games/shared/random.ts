/**
 * Seeded randomness for games. Pure and deterministic: the same seed gives the
 * same sequence, so game logic can be tested without mocking Math.random.
 *
 * @example
 * const rng = createRng(randomSeed());
 * const order = shuffle(["Ana", "Luis", "Marta"], rng);
 * const word = pick(WORDS, rng);
 */
export type Rng = () => number;

/** mulberry32: small, fast and good enough for casual games (not for security). */
export function createRng(seed: number): Rng {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** A fresh seed for a real game. Uses crypto when available. */
export function randomSeed(): number {
  try {
    const value = new Uint32Array(1);
    globalThis.crypto.getRandomValues(value);
    return value[0];
  } catch {
    return Math.floor(Math.random() * 4294967296);
  }
}
/** Integer in [min, max], both included. */
export function randomInt(min: number, max: number, rng: Rng): number {
  if (max < min) throw new RangeError("max must be >= min");
  return min + Math.floor(rng() * (max - min + 1));
}
/** Fisher–Yates on a copy; the input is never modified. */
export function shuffle<T>(items: readonly T[], rng: Rng): T[] {
  const copy = items.slice();
  for (let index = copy.length - 1; index > 0; index--) {
    const swap = Math.floor(rng() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}
export function pick<T>(items: readonly T[], rng: Rng): T {
  if (!items.length) throw new RangeError("Cannot pick from an empty list");
  return items[Math.floor(rng() * items.length)];
}

/**
 * Draws items without repeating until the pool is exhausted, then reshuffles
 * (avoiding an immediate repeat of the last item when possible).
 * Immutable: `draw` returns the item and the next state.
 */
export type DrawPile<T> = { pool: readonly T[]; order: readonly number[]; cursor: number; last: number | null };
export function createDrawPile<T>(pool: readonly T[], rng: Rng): DrawPile<T> {
  if (!pool.length) throw new RangeError("A draw pile needs at least one item");
  return { pool, order: shuffle(pool.map((_, index) => index), rng), cursor: 0, last: null };
}
export function draw<T>(pile: DrawPile<T>, rng: Rng): { item: T; pile: DrawPile<T> } {
  let { order, cursor } = pile;
  if (cursor >= order.length) {
    order = shuffle(pile.pool.map((_, index) => index), rng);
    if (order.length > 1 && order[0] === pile.last) order = [...order.slice(1), order[0]];
    cursor = 0;
  }
  const index = order[cursor];
  return { item: pile.pool[index], pile: { pool: pile.pool, order, cursor: cursor + 1, last: index } };
}
