/**
 * «Card deck» engine shared by the four phrase games (Yo nunca, ¿Quién es más
 * probable?, ¿Qué prefieres? and Verdad o reto). Pure and immutable: every
 * function returns a new deck, so React state and tests stay simple.
 *
 * Cards are referenced by their index in the game's data array (the «pool»).
 * A deck draws the cards of the chosen tones in a shuffled order without
 * repeating any until all of them have come out; then a new round starts.
 * Cards already seen in this browser session are dealt last, and skipped cards
 * do not come back while there are others left.
 *
 * @example
 * let deck = createDeck(YO_NUNCA, ["risas"], rng);
 * YO_NUNCA[currentCard(deck)].texto;
 * deck = nextCard(deck, YO_NUNCA, rng);
 */
import type { GameTone } from "../../types";
import { shuffle, type Rng } from "../../shared/random";

export type TonedCard = { readonly tono: GameTone };

export type Deck = {
  /** Tones chosen by the group; at least one. */
  tones: readonly GameTone[];
  /** Pool indexes for the current round, in drawing order. */
  order: readonly number[];
  /** Position of the current card inside `order`. */
  position: number;
  /** Every pool index shown during the session, oldest first, without repeats. */
  seen: readonly number[];
  /** Pool indexes the group skipped; they are dealt only when nothing else is left. */
  skipped: readonly number[];
  /** 1 for the first pass through the deck, 2 after it is exhausted once… */
  round: number;
};

export type DeckMemory = { seen?: readonly number[]; skipped?: readonly number[] };

/** Pool indexes whose tone is one of `tones`. */
export function cardsForTones(pool: readonly TonedCard[], tones: readonly GameTone[]): number[] {
  const wanted = new Set(tones);
  return pool.flatMap((card, index) => wanted.has(card.tono) ? [index] : []);
}

/** How many cards each tone has, for labels such as «Risas (80)». */
export function countByTone(pool: readonly TonedCard[]): Record<GameTone, number> {
  const counts: Record<GameTone, number> = { tranquilo: 0, risas: 0, atrevido: 0 };
  for (const card of pool) counts[card.tono]++;
  return counts;
}

function addUnique(list: readonly number[], index: number): number[] {
  return list.includes(index) ? list.slice() : [...list, index];
}

/** Round order: unseen cards first, then seen ones; skipped cards only if nothing else is left. */
function roundOrder(pool: readonly TonedCard[], tones: readonly GameTone[], seen: readonly number[], skipped: readonly number[], rng: Rng, avoidFirst: number | null): number[] {
  const candidates = cardsForTones(pool, tones);
  const skippedSet = new Set(skipped);
  const playable = candidates.filter(index => !skippedSet.has(index));
  const usable = playable.length ? playable : candidates;
  const seenSet = new Set(seen);
  const fresh = usable.filter(index => !seenSet.has(index));
  // A new round only starts when everything has been seen, so «fresh» is either all or nothing per round.
  let order = fresh.length ? shuffle(fresh, rng) : shuffle(usable, rng);
  if (order.length > 1 && order[0] === avoidFirst) order = [...order.slice(1), order[0]];
  return order;
}

/** Throws when no card matches the tones (the UI never allows an empty choice). */
export function createDeck(pool: readonly TonedCard[], tones: readonly GameTone[], rng: Rng, memory: DeckMemory = {}): Deck {
  const valid = (index: number) => Number.isInteger(index) && index >= 0 && index < pool.length;
  const seen = (memory.seen ?? []).filter(valid);
  const skipped = (memory.skipped ?? []).filter(valid);
  const order = roundOrder(pool, tones, seen, skipped, rng, null);
  if (!order.length) throw new RangeError("No cards for the chosen tones");
  return { tones: tones.slice(), order, position: 0, seen: addUnique(seen, order[0]), skipped, round: 1 };
}

/** Pool index of the card on the table. */
export function currentCard(deck: Deck): number {
  return deck.order[deck.position];
}

function startRound(deck: Deck, pool: readonly TonedCard[], rng: Rng, seen: readonly number[]): Deck {
  // Every usable card has been seen: forget them for this tone selection so the next round is a full reshuffle.
  const tonesSet = new Set(cardsForTones(pool, deck.tones));
  const keptSeen = seen.filter(index => !tonesSet.has(index));
  const order = roundOrder(pool, deck.tones, keptSeen, deck.skipped, rng, currentCard(deck));
  return { ...deck, order, position: 0, seen: addUnique(seen, order[0]), round: deck.round + 1 };
}

/** Next card; at the end of the round, reshuffles and starts another. */
export function nextCard(deck: Deck, pool: readonly TonedCard[], rng: Rng): Deck {
  if (deck.position + 1 < deck.order.length) {
    const position = deck.position + 1;
    return { ...deck, position, seen: addUnique(deck.seen, deck.order[position]) };
  }
  return startRound(deck, pool, rng, deck.seen);
}

/** Back to the previous card of this round. No-op on the first card. */
export function previousCard(deck: Deck): Deck {
  return deck.position > 0 ? { ...deck, position: deck.position - 1 } : deck;
}

export function canGoBack(deck: Deck): boolean {
  return deck.position > 0;
}

/** Drops the current card from this round and from later rounds, and shows the next one. */
export function skipCard(deck: Deck, pool: readonly TonedCard[], rng: Rng): Deck {
  const skippedIndex = currentCard(deck);
  const order = deck.order.filter((_, position) => position !== deck.position);
  const skipped = addUnique(deck.skipped, skippedIndex);
  if (deck.position < order.length) {
    return { ...deck, order, skipped, seen: addUnique(deck.seen, order[deck.position]) };
  }
  // It was the last card of the round (or the only one): start a new round.
  return startRound({ ...deck, order: [skippedIndex], position: 0, skipped }, pool, rng, deck.seen);
}

/** Keeps the session memory (seen and skipped cards) and deals again with other tones. */
export function changeTones(deck: Deck, pool: readonly TonedCard[], tones: readonly GameTone[], rng: Rng): Deck {
  return createDeck(pool, tones, rng, { seen: deck.seen, skipped: deck.skipped });
}

export type DeckProgress = {
  /** 1-based number of the current card in this round. */
  number: number;
  /** Cards in this round. */
  total: number;
  round: number;
  /** Cards of the chosen tones seen at least once this session. */
  seenOfTones: number;
  /** All cards of the chosen tones. */
  totalOfTones: number;
};
export function deckProgress(deck: Deck, pool: readonly TonedCard[]): DeckProgress {
  const ofTones = cardsForTones(pool, deck.tones);
  const seen = new Set(deck.seen);
  return { number: deck.position + 1, total: deck.order.length, round: deck.round, seenOfTones: ofTones.filter(index => seen.has(index)).length, totalOfTones: ofTones.length };
}

/** Session memory as stored in sessionStorage, keyed by game slug. */
export type DeckMemoryStore = Record<string, { seen: number[]; skipped: number[] }>;
export const DECK_MEMORY_KEY = "peaje.cartas-vistas.v1";

const isIndexList = (value: unknown): value is number[] => Array.isArray(value) && value.length <= 2000 && value.every(item => Number.isInteger(item) && item >= 0);
export function isDeckMemoryStore(value: unknown): value is DeckMemoryStore {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  return Object.values(value).every(entry => !!entry && typeof entry === "object" && isIndexList((entry as { seen?: unknown }).seen) && isIndexList((entry as { skipped?: unknown }).skipped));
}
/** Stores the memory of one deck (identified by `key`, e.g. «yo-nunca» or «verdad-o-reto:retos»). */
export function rememberDeck(store: DeckMemoryStore | null, key: string, deck: Deck): DeckMemoryStore {
  return { ...(store ?? {}), [key]: { seen: deck.seen.slice(), skipped: deck.skipped.slice() } };
}
