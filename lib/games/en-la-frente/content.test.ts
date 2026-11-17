import assert from "node:assert/strict";
import test from "node:test";
import { EN_LA_FRENTE_PACKS } from "./data/packs";
import { content } from "./content";
import { meta } from "./meta";

const normalize = (text: string) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLocaleLowerCase("es").replace(/[^a-z0-9ñ]+/g, " ").trim();

// Banned topics (alcohol, drugs, tobacco, gambling, weapons, violence, explicit, religion, politics, insults).
const BANNED = /alcohol|beber|bebid|trago|chupito|cerveza|borrach|resaca|brindis|cubata|sangría|\bcopas?\b|\bvinos?\b|droga|porro|fumar|tabaco|cigarr|apost|casino|sexo|desnud|pistola|\barmas?\b|matar|muert|sangre|pelea|polític|religi|iglesia|\bgord[oa]s?\b|\bfe[oa]s?\b|joder|mierda|puta|coño|hostia/i;
// Product brands that are easy to slip in by accident.
const BRANDS = /tupper|thermomix|roomba|nocilla|cola ?cao|kleenex|post-?it|velcro|tinder|netflix|spotify|instagram|youtube|bizum|zumba|crossfit|spinning|donuts|\blego\b|playstation|iphone/i;

test("10 packs × 40 words, kebab-case ids and names", () => {
  assert.equal(EN_LA_FRENTE_PACKS.length, 10);
  const ids = new Set<string>();
  for (const pack of EN_LA_FRENTE_PACKS) {
    assert.match(pack.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(!ids.has(pack.id), pack.id);
    ids.add(pack.id);
    assert.ok(pack.nombre.length > 0 && pack.nombre.length <= 40);
    assert.equal(pack.palabras.length, 40, pack.id);
  }
});

test("words: ≤ 40 characters, trimmed, no duplicates across packs (normalized)", () => {
  const seen = new Map<string, string>();
  for (const pack of EN_LA_FRENTE_PACKS) for (const word of pack.palabras) {
    assert.ok(word.length > 0 && word.length <= 40, word);
    assert.equal(word, word.trim().replace(/\s+/g, " "), word);
    const key = normalize(word);
    assert.ok(!seen.has(key), `${word} (${pack.id}) duplicates ${seen.get(key)}`);
    seen.set(key, pack.id);
  }
  assert.equal(seen.size, 400);
});

test("words and pack names avoid banned topics and brands", () => {
  for (const pack of EN_LA_FRENTE_PACKS) for (const text of [pack.nombre, ...pack.palabras]) {
    assert.ok(!BANNED.test(text), "banned: " + text);
    assert.ok(!BRANDS.test(text), "brand: " + text);
  }
});

test("the banned-topic filter has no false positives on ordinary words", () => {
  for (const word of ["Adivino", "Escoba", "Divino", "Armario"]) assert.ok(!BANNED.test(word), word);
  for (const word of ["Vino", "Copas", "Resaca", "Arma"]) assert.ok(BANNED.test(word), word);
});

test("page content: lengths and topics", () => {
  assert.ok(content.rules.length >= 5 && content.rules.length <= 7);
  assert.ok(content.tips.length >= 4 && content.tips.length <= 6);
  assert.ok((content.variants?.length ?? 0) >= 2 && (content.variants?.length ?? 0) <= 4);
  assert.ok(content.faqs.length >= 4 && content.faqs.length <= 6);
  assert.ok(content.faqs.some(faq => /iphone/i.test(faq.question + faq.answer)), "FAQ about the motion permission on iPhone");
  const text = JSON.stringify(content) + JSON.stringify(meta);
  assert.ok(!BANNED.test(text));
  assert.equal(meta.status, "playable");
  assert.equal(meta.contentPages?.length, 1);
});
