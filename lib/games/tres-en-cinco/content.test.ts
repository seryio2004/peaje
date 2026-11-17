import assert from "node:assert/strict";
import test from "node:test";
import { GAME_TONES } from "../types";
import { CATEGORIAS_TRES } from "./data/categorias";

/** Vetoed vocabulary with Unicode word boundaries (so «adivino» or «armario» do not trip it). */
const BANNED = /(?<![\p{L}\p{N}])(alcohol\p{L}*|beb(?:er|o|es?|emos|éis|en|id\p{L}*)|trag(?:o|os|uito)|chupit\p{L}*|cervez\p{L}*|copas?|borrach\p{L}*|resac\p{L}*|vinos?|cubat\p{L}*|brindi\p{L}*|drog\p{L}*|porros?|fum(?:ar|o|as?|ador\p{L}*)|tabaco|cigarr\p{L}*|apost\p{L}*|apuestas?|casinos?|sexo|sexual\p{L}*|desnud\p{L}*|armas?|pistolas?|matar|muert\p{L}*|suicid\p{L}*|pol[ií]tic\p{L}*|religi\p{L}*|iglesias?|mierda|joder|put[ao]s?|coño|hostias?|gilipollas|cabr[oó]n\p{L}*)(?![\p{L}\p{N}])/iu;
const SLANG = /(?<![\p{L}])(delulu|ick|red flags?|green flags?|situationship|pov|npc|aura|rent free|en visto|soft launch|hard launch|fyp|trends?|canon events?|rizz|ghosting|crush|stalke\p{L}*|main character|storytime|era|friendzone|match|like|influencer|unboxing|selfie)(?![\p{L}])/iu;
const normalize = (text: string) => text.toLocaleLowerCase("es").normalize("NFD").replace(/[^\p{L}\p{N}]+/gu, " ").replace(/\p{M}/gu, "").trim();

test("there are 150 categories, 50 per tone", () => {
  assert.equal(CATEGORIAS_TRES.length, 150);
  for (const tone of GAME_TONES) assert.equal(CATEGORIAS_TRES.filter(category => category.tono === tone).length, 50, tone);
});

test("every category starts with «Di 3», fits in 110 characters and is unique", () => {
  const seen = new Set<string>();
  for (const { texto } of CATEGORIAS_TRES) {
    assert.match(texto, /^Di 3 \p{L}/u, texto);
    assert.ok(texto.length <= 110, texto);
    assert.equal(texto, texto.trim());
    const key = normalize(texto);
    assert.ok(!seen.has(key), "duplicate: " + texto);
    seen.add(key);
  }
});

test("every category has at least six short, distinct example answers", () => {
  for (const { texto, ejemplos } of CATEGORIAS_TRES) {
    assert.ok(ejemplos.length >= 6, texto);
    const keys = ejemplos.map(normalize);
    assert.equal(new Set(keys).size, keys.length, "repeated example in " + texto);
    for (const example of ejemplos) assert.ok(example.length > 0 && example.length <= 60, example);
  }
});

test("no category or example mentions a vetoed topic", () => {
  for (const { texto, ejemplos } of CATEGORIAS_TRES) {
    for (const text of [texto, ...ejemplos]) assert.doesNotMatch(text, BANNED, text);
  }
  // The filter respects word boundaries.
  for (const safe of ["Adivino", "Armario", "Copia", "Computadora", "Atragantarse", "Disputa"]) assert.doesNotMatch(safe, BANNED, safe);
  for (const unsafe of ["Una copa", "Beber agua", "Vino tinto", "Sin resaca"]) assert.match(unsafe, BANNED, unsafe);
});

test("social media slang stays under a third of the categories", () => {
  const withSlang = CATEGORIAS_TRES.filter(category => SLANG.test(category.texto)).length;
  assert.ok(withSlang <= CATEGORIAS_TRES.length / 3, `${withSlang} categories use slang`);
});
