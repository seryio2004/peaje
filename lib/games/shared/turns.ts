/**
 * Turn rotation helpers for pass-the-phone games. Pure functions over indexes.
 *
 * @example
 * let turn = 0;
 * turn = nextTurn(turn, players.length);          // 1
 * const order = turnOrder(players.length, 2);      // [2, 3, 0, 1]
 */
export function nextTurn(current: number, count: number, step = 1): number {
  if (count <= 0) throw new RangeError("count must be positive");
  return (((current + step) % count) + count) % count;
}
export function previousTurn(current: number, count: number): number {
  return nextTurn(current, count, -1);
}
/** Indexes starting at `start`, wrapping around: turnOrder(4, 2) → [2, 3, 0, 1]. */
export function turnOrder(count: number, start = 0): number[] {
  return Array.from({ length: count }, (_, offset) => nextTurn(start, count, offset));
}
/** Next index that is not excluded (e.g. eliminated players). Returns null if none is left. */
export function nextActiveTurn(current: number, count: number, excluded: ReadonlySet<number>): number | null {
  for (let step = 1; step <= count; step++) {
    const candidate = nextTurn(current, count, step);
    if (!excluded.has(candidate)) return candidate;
  }
  return null;
}
/** Who starts round `round` (0-based) if the first player rotates each round. */
export function roundStarter(round: number, count: number, firstStarter = 0): number {
  return nextTurn(firstStarter, count, round);
}
