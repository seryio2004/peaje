import assert from "node:assert/strict";
import test from "node:test";
import { DILEMMA_LIST_IDS, DILEMMA_LISTS } from "../../que-prefieres/lists";
import { QUE_PREFIERES } from "../../que-prefieres/data/dilemas";
import { DIFICILES_EXTRA, PAREJAS_CITAS_EXTRA, PAREJAS_CONVIVENCIA_EXTRA } from "../../que-prefieres/data/listas-extra";
import { deckSelectionFromSearch } from "./selection";

test("the tone parameter selects only tones available in the game", () => {
  const pool = [{ tono: "risas" }, { tono: "atrevido" }] as const;
  assert.equal(deckSelectionFromSearch("?tono=atrevido", pool), "atrevido");
  assert.equal(deckSelectionFromSearch("?pack=navidad&tono=risas", pool), "risas");
  for (const search of ["", "?tono=tranquilo", "?tono=parejas", "?tono=Risas", "?tono=constructor"]) {
    assert.equal(deckSelectionFromSearch(search, pool), null);
  }
});

test("the playable lists include the full editorial selections without duplicates", () => {
  assert.equal(deckSelectionFromSearch("?tono=parejas", QUE_PREFIERES, DILEMMA_LIST_IDS), "parejas");
  assert.equal(deckSelectionFromSearch("?tono=dificiles", QUE_PREFIERES, DILEMMA_LIST_IDS), "dificiles");
  const pair = ({ a, b }: { a: string; b: string }) => JSON.stringify([a, b]);
  const cases = [
    { cards: DILEMMA_LISTS.parejas, extra: [...PAREJAS_CONVIVENCIA_EXTRA, ...PAREJAS_CITAS_EXTRA], fromMainDeck: 32 },
    { cards: DILEMMA_LISTS.dificiles, extra: DIFICILES_EXTRA, fromMainDeck: 35 },
  ];
  assert.equal(new Set([...DILEMMA_LISTS.parejas, ...DILEMMA_LISTS.dificiles].map(pair)).size, 100);
  for (const { cards, extra, fromMainDeck } of cases) {
    assert.equal(cards.length, 50);
    const original = new Set(QUE_PREFIERES.map(pair));
    const pairs = cards.map(pair);
    assert.equal(pairs.filter(card => original.has(card)).length, fromMainDeck);
    assert.deepEqual(pairs.filter(card => !original.has(card)), extra.map(pair));
  }
});
