/**
 * Group vote for one ¿Qué prefieres? dilemma: each tap adds a vote to A or B.
 * Pure helpers to count, undo and show the split.
 */
export type Votes = { readonly a: number; readonly b: number };
export type Side = "a" | "b";

export const NO_VOTES: Votes = { a: 0, b: 0 };

export function addVote(votes: Votes, side: Side): Votes {
  return { ...votes, [side]: votes[side] + 1 };
}
export function removeVote(votes: Votes, side: Side): Votes {
  return { ...votes, [side]: Math.max(0, votes[side] - 1) };
}
export function totalVotes(votes: Votes): number {
  return votes.a + votes.b;
}

export type VoteSplit = {
  total: number;
  /** Whole percentages that always add up to 100 (or both 0 without votes). */
  percentA: number;
  percentB: number;
  /** null when there are no votes or it is a tie. */
  winner: Side | null;
  /** Both sides got votes and the difference is at most one vote. */
  divided: boolean;
};
export function voteSplit(votes: Votes): VoteSplit {
  const total = totalVotes(votes);
  if (!total) return { total, percentA: 0, percentB: 0, winner: null, divided: false };
  const percentA = Math.round((votes.a / total) * 100);
  return {
    total,
    percentA,
    percentB: 100 - percentA,
    winner: votes.a === votes.b ? null : votes.a > votes.b ? "a" : "b",
    divided: votes.a > 0 && votes.b > 0 && Math.abs(votes.a - votes.b) <= 1,
  };
}

/** One line for the screen and for screen readers. */
export function splitSummary(votes: Votes, labels: { a: string; b: string }): string {
  const split = voteSplit(votes);
  if (!split.total) return "Todavía no hay votos.";
  const count = (n: number) => n === 1 ? "1 voto" : `${n} votos`;
  const detail = `${labels.a}: ${count(votes.a)} (${split.percentA} %). ${labels.b}: ${count(votes.b)} (${split.percentB} %).`;
  if (split.winner === null) return "Empate. " + detail;
  if (split.total > 1 && (split.winner === "a" ? votes.b : votes.a) === 0) return "Unanimidad. " + detail;
  return (split.divided ? "Grupo dividido. " : "Gana la mayoría. ") + detail;
}

/** Session summary: how many dilemmas ended in a tie, unanimous or split. */
export type DilemmaResult = { card: number; votes: Votes };
export function sessionSummary(results: readonly DilemmaResult[]): { played: number; ties: number; unanimous: number; divided: number } {
  let ties = 0, unanimous = 0, divided = 0;
  for (const { votes } of results) {
    const split = voteSplit(votes);
    if (!split.total) continue;
    if (split.winner === null) ties++;
    else if (votes.a === 0 || votes.b === 0) unanimous++;
    if (split.divided) divided++;
  }
  return { played: results.filter(result => totalVotes(result.votes) > 0).length, ties, unanimous, divided };
}
