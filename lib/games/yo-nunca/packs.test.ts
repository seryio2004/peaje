import assert from "node:assert/strict";
import test from "node:test";
import { BOMB_PACKS, categoryPool as bombCategoryPool, type BombCategory } from "../la-bomba/logic";
import { QUE_PREFIERES_PACKS } from "../que-prefieres/packs";
import { createDrawPile, createRng, draw } from "../shared/random";
import { TRES_PACKS, categoryPool as tresCategoryPool } from "../tres-en-cinco/logic";
import { GAME_TONES } from "../types";
import { createDeck, currentCard, nextCard, type TonedCard } from "./engine/deck";
import { createContentPacks, YO_NUNCA_PACKS, type ContentPack } from "./packs";

test("regular, mixed and seasonal decks contain the right sources", () => {
  const regular = ["Regular"];
  const christmas = ["Christmas"];
  const carnival = ["Carnival"];
  assert.deepEqual(createContentPacks(regular, christmas, carnival), {
    habitual: regular,
    mixto: ["Regular", "Christmas"],
    navidad: christmas,
    "mixto-carnaval": ["Regular", "Carnival"],
    carnaval: carnival,
  });
});

function assertCycle<Card>(dealt: readonly Card[], expected: readonly Card[]) {
  assert.ok(expected.length > 1);
  assert.deepEqual(new Set(dealt.slice(0, -1)), new Set(expected));
  assert.equal(new Set(dealt.slice(0, -1)).size, dealt.length - 1);
  assert.notEqual(dealt.at(-1), dealt.at(-2), "no immediate repeat after reshuffling");
}

type SeasonalPack = Exclude<ContentPack, "habitual">;
const SEASONAL_PACKS: readonly SeasonalPack[] = ["mixto", "navidad", "mixto-carnaval", "carnaval"];

function expectedCards<Card extends TonedCard>(
  packs: Record<ContentPack, readonly Card[]>,
  pack: SeasonalPack,
  tones: readonly TonedCard["tono"][],
) {
  const seasonal = pack === "navidad" || pack === "mixto" ? packs.navidad : packs.carnaval;
  const selected = seasonal.filter(card => tones.includes(card.tono));
  assert.ok(selected.length > 0);
  if (pack === "navidad" || pack === "carnaval") return selected;
  return [...packs.habitual.filter(card => tones.includes(card.tono)), ...selected];
}

for (const [game, packs, categoryPool] of [
  ["La bomba", BOMB_PACKS, bombCategoryPool<BombCategory>],
  ["3 en 5", TRES_PACKS, tresCategoryPool<BombCategory>],
] as const) {
  test(`${game}: seasonal packs shuffle without repeats for each tone and for all tones`, () => {
    for (const pack of SEASONAL_PACKS) {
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
  test(`${game}: seasonal decks include the selected cards once per pass in every tone`, () => {
    for (const pack of SEASONAL_PACKS) {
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
