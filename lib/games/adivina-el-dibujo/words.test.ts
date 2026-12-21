import assert from "node:assert/strict";
import test from "node:test";
import { DIFFICULTIES, THEMES, WORDS, wordPool } from "./logic";

const BANNED = /(?<![\p{L}\p{N}])(alcohol\p{L}*|beb(?:er|o|es?|emos|éis|en|id\p{L}*)|trag(?:o|os|uito)|chupit\p{L}*|cervez\p{L}*|copas?|borrach\p{L}*|resac\p{L}*|vinos?|cubat\p{L}*|brindi\p{L}*|sangría|drog\p{L}*|porros?|fum(?:ar|o|as?|ador\p{L}*)|tabaco|cigarr\p{L}*|apost\p{L}*|apuestas?|casinos?|sexo|sexual\p{L}*|desnud\p{L}*|armas?|pistolas?|matar|muert\p{L}*|sangre|pelea\p{L}*|pol[ií]tic\p{L}*|religi\p{L}*|iglesias?|mierda|joder|put[ao]s?|coño|hostias?)(?![\p{L}\p{N}])/iu;
const BRANDS = /tupper|thermomix|roomba|nocilla|cola ?cao|kleenex|post-?it|velcro|tinder|netflix|spotify|instagram|youtube|tiktok|whatsapp|bizum|lego|playstation|iphone|disney|marvel|pixar/i;
const key = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("es").replace(/[^a-z0-9ñ]+/g, " ").trim();

test("180 words, twelve for every difficulty and theme", () => {
  assert.equal(WORDS.length, 180);
  for (const difficulty of DIFFICULTIES) {
    for (const theme of THEMES) {
      assert.equal(WORDS.filter(word => word.dificultad === difficulty && word.tema === theme).length, 12, `${difficulty}/${theme}`);
    }
  }
});

test("words are unique, short, tidy and free of vetoed topics and brands", () => {
  const seen = new Set<string>();
  for (const { texto } of WORDS) {
    assert.equal(texto, texto.trim());
    assert.ok(texto.length > 1 && [...texto].length <= 60, texto);
    assert.match(texto, /^\p{Lu}/u, `${texto} starts with a capital`);
    assert.doesNotMatch(texto, /[.!?¡¿]$/, texto);
    assert.doesNotMatch(texto, BANNED, texto);
    assert.doesNotMatch(texto, BRANDS, texto);
    assert.ok(!seen.has(key(texto)), `duplicate: ${texto}`);
    seen.add(key(texto));
  }
});

test("the pool filters by difficulty and theme, and an empty choice means all", () => {
  assert.equal(wordPool(WORDS, ["facil"], ["objetos"]).length, 12);
  assert.equal(wordPool(WORDS, ["facil", "media"], THEMES).length, 120);
  assert.equal(wordPool(WORDS, [], ["cultura"]).length, 36);
  assert.equal(wordPool(WORDS, [], []).length, WORDS.length);
  assert.ok(wordPool(WORDS, ["dificil"], ["expresiones"]).every(word => word.dificultad === "dificil" && word.tema === "expresiones"));
});
