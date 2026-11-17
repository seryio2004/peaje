import assert from "node:assert/strict";
import test from "node:test";
import { createRng } from "../shared/random";
import { canGoBack, cardsForTones, changeTones, countByTone, createDeck, currentCard, deckProgress, isDeckMemoryStore, nextCard, previousCard, rememberDeck, skipCard, type Deck, type TonedCard } from "./engine/deck";
import { addPoints, joinNames, keepPlayers, leaders, rankTally } from "./engine/tally";

const POOL: TonedCard[] = [
  { tono: "tranquilo" }, { tono: "risas" }, { tono: "risas" }, { tono: "atrevido" },
  { tono: "risas" }, { tono: "tranquilo" }, { tono: "risas" }, { tono: "atrevido" },
];
const RISAS = [1, 2, 4, 6];

function drawAll(deck: Deck, count: number, rng = createRng(7)): { deck: Deck; cards: number[] } {
  const cards = [currentCard(deck)];
  for (let step = 1; step < count; step++) { deck = nextCard(deck, POOL, rng); cards.push(currentCard(deck)); }
  return { deck, cards };
}

test("only cards of the chosen tones are dealt", () => {
  assert.deepEqual(cardsForTones(POOL, ["risas"]), RISAS);
  assert.deepEqual(countByTone(POOL), { tranquilo: 2, risas: 4, atrevido: 2 });
  const { cards } = drawAll(createDeck(POOL, ["risas"], createRng(1)), 12);
  assert.ok(cards.every(card => RISAS.includes(card)));
  assert.throws(() => createDeck([{ tono: "risas" }], ["atrevido"], createRng(1)));
});

test("no card repeats until the deck is exhausted, then a new round starts without an immediate repeat", () => {
  for (let seed = 1; seed < 40; seed++) {
    const rng = createRng(seed);
    const { deck, cards } = drawAll(createDeck(POOL, ["risas", "atrevido"], rng), 13, rng);
    assert.deepEqual(cards.slice(0, 6).sort(), [1, 2, 3, 4, 6, 7]);
    assert.deepEqual(cards.slice(6, 12).sort(), [1, 2, 3, 4, 6, 7]);
    assert.notEqual(cards[6], cards[5]);
    assert.equal(deck.round, 3);
  }
});

test("the same seed deals the same order", () => {
  assert.deepEqual(drawAll(createDeck(POOL, ["risas"], createRng(9)), 4, createRng(9)).cards, drawAll(createDeck(POOL, ["risas"], createRng(9)), 4, createRng(9)).cards);
});

test("previous goes back inside the round and progress counts cards", () => {
  const rng = createRng(3);
  let deck = createDeck(POOL, ["risas"], rng);
  assert.equal(canGoBack(deck), false);
  assert.equal(previousCard(deck), deck);
  const first = currentCard(deck);
  deck = nextCard(deck, POOL, rng);
  assert.deepEqual(deckProgress(deck, POOL), { number: 2, total: 4, round: 1, seenOfTones: 2, totalOfTones: 4 });
  deck = previousCard(deck);
  assert.equal(currentCard(deck), first);
  assert.equal(deckProgress(deck, POOL).seenOfTones, 2);
});

test("skipping removes the card from this round and keeps it out of later rounds", () => {
  const rng = createRng(5);
  let deck = createDeck(POOL, ["risas"], rng);
  const skipped = currentCard(deck);
  deck = skipCard(deck, POOL, rng);
  assert.notEqual(currentCard(deck), skipped);
  assert.equal(deck.order.length, 3);
  const { cards } = drawAll(deck, 9, rng);
  assert.ok(!cards.includes(skipped));
  // Skipping every card falls back to the whole tone instead of failing.
  let only = createDeck([{ tono: "risas" }], ["risas"], rng);
  only = skipCard(only, [{ tono: "risas" }], rng);
  assert.equal(currentCard(only), 0);
});

test("skipping the last card of a round starts a new one", () => {
  const rng = createRng(11);
  let deck = createDeck(POOL, ["atrevido"], rng);
  deck = nextCard(deck, POOL, rng);
  const last = currentCard(deck);
  deck = skipCard(deck, POOL, rng);
  assert.equal(deck.round, 2);
  assert.notEqual(currentCard(deck), last);
});

test("cards seen in the session are dealt last when the deck is rebuilt", () => {
  const rng = createRng(13);
  let deck = createDeck(POOL, ["risas"], rng);
  deck = nextCard(deck, POOL, rng);
  const seen = deck.seen.slice();
  const rebuilt = changeTones(deck, POOL, ["risas"], rng);
  assert.equal(rebuilt.order.length, 2);
  assert.ok(rebuilt.order.every(card => !seen.includes(card)));
  // After those two, the next round brings back all four.
  const { cards } = drawAll(rebuilt, 6, rng);
  assert.deepEqual(cards.slice(2, 6).sort(), RISAS);
  // Invalid memory (old data, other game) is ignored.
  assert.equal(createDeck(POOL, ["risas"], rng, { seen: [99, -1, 1.5] }).order.length, 4);
});

test("deck memory round-trips through the storage validator", () => {
  const deck = createDeck(POOL, ["risas"], createRng(2));
  const store = rememberDeck(null, "yo-nunca", deck);
  assert.ok(isDeckMemoryStore(JSON.parse(JSON.stringify(store))));
  assert.ok(!isDeckMemoryStore({ "yo-nunca": { seen: ["a"], skipped: [] } }));
  assert.ok(!isDeckMemoryStore([1, 2]));
  assert.deepEqual(rememberDeck(store, "otro", deck)["yo-nunca"], store["yo-nunca"]);
});

test("tally ranks players with shared positions on ties", () => {
  const players = ["Ana", "Luis", "Marta", "Pau"];
  let tally = addPoints({}, "Luis");
  tally = addPoints(tally, "Marta", 2);
  tally = addPoints(tally, "Luis");
  tally = addPoints(tally, "Pau", -3);
  assert.deepEqual(rankTally(tally, players), [
    { name: "Luis", points: 2, rank: 1 }, { name: "Marta", points: 2, rank: 1 },
    { name: "Ana", points: 0, rank: 3 }, { name: "Pau", points: 0, rank: 3 },
  ]);
  assert.deepEqual(leaders(tally, players), ["Luis", "Marta"]);
  assert.deepEqual(leaders({}, players), []);
  assert.deepEqual(keepPlayers(tally, ["Marta", "Nuevo"]), { Marta: 2 });
  assert.equal(joinNames(["Ana", "Luis", "Marta"]), "Ana, Luis y Marta");
  assert.equal(joinNames(["Ana"]), "Ana");
});
