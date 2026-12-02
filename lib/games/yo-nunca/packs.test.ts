import assert from "node:assert/strict";
import test from "node:test";
import { BOMB_PACKS, categoryPool as bombCategoryPool, type BombCategory } from "../la-bomba/logic";
import { QUE_PREFIERES_PACKS } from "../que-prefieres/packs";
import { createDrawPile, createRng, draw } from "../shared/random";
import { TRES_PACKS, categoryPool as tresCategoryPool } from "../tres-en-cinco/logic";
import { GAME_TONES } from "../types";
import { createDeck, currentCard, nextCard, type TonedCard } from "./engine/deck";
import { createContentPacks, YO_NUNCA_PACKS, type ContentPack } from "./packs";

test("regular, mixed and Christmas decks contain the right sources", () => {
  const regular = ["Regular"];
  const christmas = ["Christmas"];
  assert.deepEqual(createContentPacks(regular, christmas), {
    habitual: regular,
    mixto: ["Regular", "Christmas"],
    navidad: christmas,
  });
});

function assertCycle<Card>(dealt: readonly Card[], expected: readonly Card[]) {
  assert.ok(expected.length > 1);
  assert.deepEqual(new Set(dealt.slice(0, -1)), new Set(expected));
  assert.equal(new Set(dealt.slice(0, -1)).size, dealt.length - 1);
  assert.notEqual(dealt.at(-1), dealt.at(-2), "no immediate repeat after reshuffling");
}

function expectedCards<Card extends TonedCard>(
  packs: Record<ContentPack, readonly Card[]>,
  pack: "mixto" | "navidad",
  tones: readonly TonedCard["tono"][],
) {
  const christmas = packs.navidad.filter(card => tones.includes(card.tono));
  assert.ok(christmas.length > 0);
  if (pack === "navidad") return christmas;
  return [...packs.habitual.filter(card => tones.includes(card.tono)), ...christmas];
}

for (const [game, packs, categoryPool] of [
  ["La bomba", BOMB_PACKS, bombCategoryPool<BombCategory>],
  ["3 en 5", TRES_PACKS, tresCategoryPool<BombCategory>],
] as const) {
  test(`${game}: Christmas packs shuffle without repeats for each tone and for all tones`, () => {
    for (const pack of ["navidad", "mixto"] as const) {
      for (const tones of [[], ...GAME_TONES.map(tone => [tone])]) {
        const pool = categoryPool(packs[pack], tones);
        const expected = expectedCards<TonedCard>(packs, pack, tones.length ? tones : GAME_TONES);
        const rng = createRng(42);
        let pile = createDrawPile(pool, rng);
        const dealt = Array.from({ length: expected.length + 1 }, () => {
          const result = draw(pile, rng);
          pile = result.pile;
          return result.item;
        });
        assertCycle(dealt, expected);
      }
    }
  });
}

for (const [game, packs] of [
  ["Yo nunca", YO_NUNCA_PACKS],
  ["¿Qué prefieres?", QUE_PREFIERES_PACKS],
] as const) {
  test(`${game}: Christmas decks include the selected cards once per pass in every tone`, () => {
    for (const pack of ["navidad", "mixto"] as const) {
      for (const tones of [GAME_TONES, ...GAME_TONES.map(tone => [tone])]) {
        const pool = packs[pack];
        const expected = expectedCards<TonedCard>(packs, pack, tones);
        const rng = createRng(42);
        let deck = createDeck(pool, tones, rng);
        const dealt = Array.from({ length: expected.length + 1 }, () => {
          const card = pool[currentCard(deck)];
          deck = nextCard(deck, pool, rng);
          return card;
        });
        assertCycle(dealt, expected);
      }
    }
  });
}
