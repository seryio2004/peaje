/**
 * Points per player for the phrase games: «yo sí» in Yo nunca, votes received
 * in ¿Quién es más probable?, completed truths and dares in Verdad o reto.
 * Pure and immutable. Keys are player names (the shared list has no duplicates).
 */
export type Tally = Readonly<Record<string, number>>;

export function addPoints(tally: Tally, name: string, points = 1): Tally {
  const next = Math.max(0, (tally[name] ?? 0) + points);
  return { ...tally, [name]: next };
}

export function pointsOf(tally: Tally, name: string): number {
  return tally[name] ?? 0;
}

/** Drops players who are no longer in the list (renamed or removed). */
export function keepPlayers(tally: Tally, players: readonly string[]): Tally {
  return Object.fromEntries(players.filter(name => name in tally).map(name => [name, tally[name]]));
}

export type RankedPlayer = { name: string; points: number; rank: number };

/**
 * Highest points first; ties share the rank (1, 2, 2, 4) and keep the order of
 * the player list, so the result is stable.
 */
export function rankTally(tally: Tally, players: readonly string[]): RankedPlayer[] {
  const sorted = players.map((name, order) => ({ name, order, points: pointsOf(tally, name) }))
    .sort((a, b) => b.points - a.points || a.order - b.order);
  const ranked: RankedPlayer[] = [];
  sorted.forEach((entry, index) => {
    const tied = index > 0 && sorted[index - 1].points === entry.points;
    ranked.push({ name: entry.name, points: entry.points, rank: tied ? ranked[index - 1].rank : index + 1 });
  });
  return ranked;
}

/** Names with the most points, or an empty list when nobody has scored. */
export function leaders(tally: Tally, players: readonly string[]): string[] {
  const ranked = rankTally(tally, players);
  if (!ranked.length || ranked[0].points === 0) return [];
  return ranked.filter(entry => entry.rank === 1).map(entry => entry.name);
}

/** «Ana», «Ana y Luis», «Ana, Luis y Marta». */
export function joinNames(names: readonly string[]): string {
  if (names.length <= 1) return names[0] ?? "";
  return names.slice(0, -1).join(", ") + " y " + names[names.length - 1];
}
