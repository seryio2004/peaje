import { createRng, shuffle } from "../shared/random";

export const MIN_PARTICIPANTS = 3;

export type Exclusion = readonly [first: string, second: string];
export type Assignment = { giver: string; recipient: string };

export type DrawResult =
  | { ok: true; assignments: Assignment[] }
  | { ok: false; reason: "too-few-participants" }
  | { ok: false; reason: "duplicate-participants" }
  | { ok: false; reason: "impossible"; givers: string[]; eligibleRecipients: string[] };

/** A seeded draw, with a complete matching search if shuffled draws fail. */
export function drawAssignments(
  participants: readonly string[],
  exclusions: readonly Exclusion[],
  seed: number,
): DrawResult {
  const count = participants.length;
  if (count < MIN_PARTICIPANTS) return { ok: false, reason: "too-few-participants" };
  const indexByName = new Map(participants.map((name, index) => [name, index]));
  if (indexByName.size !== count) return { ok: false, reason: "duplicate-participants" };

  const indices = participants.map((_, index) => index);
  const blocked = indices.map(index => new Set([index]));
  for (const [first, second] of exclusions) {
    const a = indexByName.get(first);
    const b = indexByName.get(second);
    if (a === undefined || b === undefined) continue;
    blocked[a].add(b);
    blocked[b].add(a);
  }

  const rng = createRng(seed);
  const result = (recipients: readonly number[]): DrawResult => ({
    ok: true,
    assignments: participants.map((giver, index) => ({ giver, recipient: participants[recipients[index]] })),
  });

  // Try whole permutations first. Sparse restrictions can make acceptance unlikely.
  for (let attempt = 0; attempt < 64; attempt++) {
    const recipients = shuffle(indices, rng);
    if (recipients.every((recipient, giver) => !blocked[giver].has(recipient))) return result(recipients);
  }

  const candidates = blocked.map(forbidden => shuffle(indices.filter(index => !forbidden.has(index)), rng));
  const giverByRecipient = new Map<number, number>();

  // Find a free recipient, reassigning previous givers along the path when necessary.
  function assign(giver: number, visited: Set<number>): boolean {
    for (const recipient of candidates[giver]) {
      if (visited.has(recipient)) continue;
      visited.add(recipient);
      const previousGiver = giverByRecipient.get(recipient);
      if (previousGiver === undefined || assign(previousGiver, visited)) {
        giverByRecipient.set(recipient, giver);
        return true;
      }
    }
    return false;
  }

  for (const giver of shuffle(indices, rng)) {
    const visited = new Set<number>();
    if (assign(giver, visited)) continue;

    // All reachable recipients are taken. Their current givers and this giver
    // have fewer eligible recipients than people who need to give.
    const reachedGivers = new Set([giver]);
    for (const recipient of visited) {
      const currentGiver = giverByRecipient.get(recipient);
      if (currentGiver !== undefined) reachedGivers.add(currentGiver);
    }
    return {
      ok: false,
      reason: "impossible",
      givers: participants.filter((_, index) => reachedGivers.has(index)),
      eligibleRecipients: participants.filter((_, index) => visited.has(index)),
    };
  }

  const recipients = new Array<number>(count);
  for (const [recipient, giver] of giverByRecipient) recipients[giver] = recipient;
  return result(recipients);
}
