/**
 * Concurso de disfraces: pure logic (no React, no browser APIs).
 *
 * Everyone wears a costume and everyone votes: one secret ballot per person
 * with one name per prize, never their own. Ties share the prize. The grand
 * prize goes to whoever adds up the most votes across every prize.
 */
export const MIN_PLAYERS = 3;
export const MAX_PLAYERS = 12;
export const MAX_PRIZES = 5;
export const DEFAULT_PRIZES: readonly string[] = ["original", "gracioso", "casero"];

/** Player index voted for each prize, in prize order; null while it is missing. */
export type Ballot = readonly (number | null)[];
export type PrizeResult = { winners: readonly number[]; votes: number };

export function emptyBallot(prizes: number): Ballot {
  return Array.from({ length: prizes }, () => null);
}
export function castVote(ballot: Ballot, prize: number, candidate: number): Ballot {
  return ballot.map((vote, index) => index === prize ? candidate : vote);
}
export function missingVotes(ballot: Ballot): number {
  return ballot.filter(vote => vote === null).length;
}
/** A complete ballot with existing candidates and no vote for oneself. */
export function isValidBallot(ballot: Ballot, voter: number, players: number): boolean {
  return ballot.length > 0 && ballot.every(vote => vote !== null && Number.isInteger(vote) && vote >= 0 && vote < players && vote !== voter);
}

function leaders(counts: readonly number[]): PrizeResult {
  const votes = Math.max(0, ...counts);
  return { votes, winners: votes === 0 ? [] : counts.flatMap((count, index) => count === votes ? [index] : []) };
}
export function prizeResult(ballots: readonly Ballot[], prize: number, players: number): PrizeResult {
  const counts = Array.from({ length: players }, () => 0);
  for (const ballot of ballots) { const vote = ballot[prize]; if (vote != null) counts[vote] += 1; }
  return leaders(counts);
}
/** Votes of each player added across every prize. */
export function totalVotes(ballots: readonly Ballot[], players: number): number[] {
  const counts = Array.from({ length: players }, () => 0);
  for (const ballot of ballots) for (const vote of ballot) if (vote !== null) counts[vote] += 1;
  return counts;
}
export function grandPrize(ballots: readonly Ballot[], players: number): PrizeResult {
  return leaders(totalVotes(ballots, players));
}

/** «Ana», «Ana y Leo», «Ana, Leo y Mar» (with «e» before an i sound). */
export function joinNames(names: readonly string[]): string {
  if (names.length < 2) return names.join("");
  const last = names[names.length - 1];
  return `${names.slice(0, -1).join(", ")} ${/^h?[ií](?![aeou])/i.test(last) ? "e" : "y"} ${last}`;
}
export function votesLabel(votes: number): string {
  return votes === 1 ? "1 voto" : `${votes} votos`;
}
