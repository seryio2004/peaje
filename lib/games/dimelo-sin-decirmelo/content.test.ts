import assert from "node:assert/strict";
import test from "node:test";
import { GAME_TONES } from "../types";
import { PALABRAS_DIMELO } from "./data/palabras";
import { RESTRICCIONES_DIMELO } from "./data/restricciones";

/** Vetoed vocabulary with Unicode word boundaries (so «adivino» or «armario» do not trip it). */
const BANNED = /(?<![\p{L}\p{N}])(alcohol\p{L}*|beb(?:er|o|es?|emos|éis|en|id\p{L}*)|trag(?:o|os|uito)|chupit\p{L}*|cervez\p{L}*|copas?|borrach\p{L}*|resac\p{L}*|vinos?|cubat\p{L}*|brindi\p{L}*|drog\p{L}*|porros?|fum(?:ar|o|as?|ador\p{L}*)|tabaco|cigarr\p{L}*|apost\p{L}*|apuestas?|casinos?|sexo|sexual\p{L}*|desnud\p{L}*|armas?|pistolas?|matar|muert\p{L}*|suicid\p{L}*|pol[ií]tic\p{L}*|religi\p{L}*|iglesias?|mierda|joder|put[ao]s?|coño|hostias?|gilipollas|cabr[oó]n\p{L}*)(?![\p{L}\p{N}])/iu;
const SLANG = /(?<![\p{L}])(delulu|ick|red flags?|green flags?|situationship|pov|npc|aura|rent free|en visto|soft launch|hard launch|fyp|trends?|canon events?|rizz|ghosting|crush|stalke\p{L}*|main character|storytime|era|friendzone|match|like|influencer|unboxing|selfie)(?![\p{L}])/iu;
const normalize = (text: string) => text.toLocaleLowerCase("es").normalize("NFD").replace(/[^\p{L}\p{N}]+/gu, " ").replace(/\p{M}/gu, "").trim();

test("there are 240 words, 80 per tone", () => {
  assert.equal(PALABRAS_DIMELO.length, 240);
  for (const tone of GAME_TONES) assert.equal(PALABRAS_DIMELO.filter(word => word.tono === tone).length, 80, tone);
});

test("words are unique, short and clean", () => {
  const seen = new Set<string>();
  for (const { texto } of PALABRAS_DIMELO) {
    assert.ok(texto.length > 0 && texto.length <= 110, texto);
    assert.equal(texto, texto.trim());
    const key = normalize(texto);
    assert.ok(!seen.has(key), "duplicate: " + texto);
    seen.add(key);
    assert.doesNotMatch(texto, BANNED, texto);
  }
  for (const safe of ["Adivino", "Armario", "Copia", "Atragantarse"]) assert.doesNotMatch(safe, BANNED, safe);
  for (const unsafe of ["Una copa", "Beber agua", "Vino tinto"]) assert.match(unsafe, BANNED, unsafe);
});

test("social media slang stays under a third of the words", () => {
  const withSlang = PALABRAS_DIMELO.filter(word => SLANG.test(word.texto)).length;
  assert.ok(withSlang <= PALABRAS_DIMELO.length / 3, `${withSlang} words use slang`);
});

test("there are 10–14 distinct, clean restrictions", () => {
  assert.ok(RESTRICCIONES_DIMELO.length >= 10 && RESTRICCIONES_DIMELO.length <= 14);
  const ids = RESTRICCIONES_DIMELO.map(restriction => restriction.id);
  const names = RESTRICCIONES_DIMELO.map(restriction => normalize(restriction.nombre));
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(new Set(names).size, names.length);
  for (const restriction of RESTRICCIONES_DIMELO) {
    assert.match(restriction.id, /^[a-z]+(?:-[a-z]+)*$/);
    assert.ok(restriction.nombre.length <= 30 && restriction.instruccion.length <= 110, restriction.id);
    assert.doesNotMatch(restriction.nombre + " " + restriction.instruccion, BANNED);
  }
  // A mix of silent and spoken restrictions keeps turns varied.
  assert.ok(RESTRICCIONES_DIMELO.some(restriction => restriction.voz) && RESTRICCIONES_DIMELO.some(restriction => !restriction.voz));
});
