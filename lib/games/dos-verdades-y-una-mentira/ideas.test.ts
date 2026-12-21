import assert from "node:assert/strict";
import test from "node:test";
import { IDEA_THEMES, IDEAS } from "./data/ideas";
import { ideaPool, ideaThemeLabel } from "./ideas";
import { createDrawPile, createRng, draw } from "../shared/random";

const BANNED = /(?<![\p{L}])(alcohol\p{L}*|beb(?:er|o|es?|emos|éis|en|id\p{L}*)|trag(?:o|os|uito)|chupit\p{L}*|cervez\p{L}*|copas?|borrach\p{L}*|resac\p{L}*|vinos?|cubat\p{L}*|brindi\p{L}*|drog\p{L}*|porros?|fum(?:ar|o|as?)|tabaco|apost\p{L}*|casinos?|sexo|sexual\p{L}*|desnud\p{L}*|armas?|matar|muert\p{L}*|pol[ií]tic\p{L}*|religi\p{L}*|mierda|joder)(?![\p{L}])/iu;
const key = (text: string) => text.toLocaleLowerCase("es").normalize("NFD").replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();

test("the idea bank has at least 90 original prompts across the six themes", () => {
  assert.ok(IDEAS.length >= 90, `only ${IDEAS.length} ideas`);
  assert.deepEqual(IDEA_THEMES.map(theme => theme.id), ["viajes", "manias", "infancia", "trabajo", "comida", "primeras-veces"]);
  for (const theme of IDEA_THEMES) {
    assert.ok(IDEAS.filter(idea => idea.tema === theme.id).length >= 15, theme.id);
  }
  assert.equal(new Set(IDEAS.map(idea => key(idea.texto))).size, IDEAS.length, "no repeated ideas");
});

test("every idea is short, clean and safe for the site", () => {
  for (const { texto } of IDEAS) {
    assert.ok(texto === texto.trim() && /^[¿\p{Lu}]/u.test(texto) && texto.endsWith("."), texto);
    assert.ok([...texto].length <= 90, `too long: ${texto}`);
    assert.ok(!BANNED.test(texto), `banned term: ${texto}`);
    assert.ok(!/[—!]/.test(texto), `dash or exclamation: ${texto}`);
  }
});

test("ideaPool filters by theme and falls back to every idea", () => {
  assert.equal(ideaPool().length, IDEAS.length);
  assert.ok(ideaPool("comida").every(idea => idea.tema === "comida"));
  assert.equal(ideaThemeLabel("trabajo"), "Trabajo o estudios");
});

test("drawing ideas does not repeat until the whole bank has come out", () => {
  const rng = createRng(3);
  let pile = createDrawPile(ideaPool(), rng);
  const seen = new Set<string>();
  for (let count = 0; count < IDEAS.length; count++) {
    const next = draw(pile, rng);
    seen.add(next.item.texto);
    pile = next.pile;
  }
  assert.equal(seen.size, IDEAS.length);
});
