import assert from "node:assert/strict";
import test from "node:test";
import { ESCALAS } from "./data/escalas";
import { content } from "./content";
import { meta } from "./meta";

const TONOS = ["tranquilo", "risas", "atrevido"] as const;
const strip = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "");
const normalize = (text: string) => strip(text).toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
// Límite de palabra al inicio; los términos truncados vetan sus derivados («vino» con límite final para permitir «adivino»).
const BANNED = /\b(?:alcohol\w*|beber\w*|bebid\w*|trago\w*|chupito\w*|cerveza\w*|copas?\b|borrach\w*|resaca\w*|vinos?\b|cubata\w*|brindis\w*|sorbo\w*|droga\w*|porro\w*|fumar\w*|tabaco\w*|apost\w*|sexo\w*|sexual\w*|desnud\w*|armas?\b|pistola\w*|matar\w*|muert\w*|suicid\w*|politic\w*|religio\w*|joder\w*|mierda\w*|puta\w*|cono\b|gilipoll\w*|gordo\w*|feo\b|fea\b)/i;

test("En la onda: 150 escalas, 50 por tono", () => {
  assert.equal(ESCALAS.length, 150);
  for (const tono of TONOS) assert.equal(ESCALAS.filter(escala => escala.tono === tono).length, 50, tono);
});

test("En la onda: extremos cortos, distintos y sin términos vetados", () => {
  for (const { izquierda, derecha } of ESCALAS) {
    for (const end of [izquierda, derecha]) {
      assert.ok(end.length > 0 && end === end.trim(), `Extremo vacío o con espacios: «${end}»`);
      assert.ok([...end].length <= 40, `Extremo demasiado largo: «${end}»`);
      assert.ok(!BANNED.test(strip(end)), `Término vetado: «${end}»`);
    }
    assert.notEqual(normalize(izquierda), normalize(derecha));
    assert.ok([...`${izquierda} ↔ ${derecha}`].length <= 110);
  }
});

test("En la onda: sin escalas duplicadas (tampoco invertidas)", () => {
  const seen = new Set<string>();
  for (const { izquierda, derecha } of ESCALAS) {
    const key = [normalize(izquierda), normalize(derecha)].sort().join("|");
    assert.ok(!seen.has(key), `Escala duplicada: ${izquierda} ↔ ${derecha}`);
    seen.add(key);
  }
});

test("En la onda: la ficha y la guía no mencionan temas vetados", () => {
  assert.ok(!BANNED.test(strip(JSON.stringify(content))));
  assert.ok(!BANNED.test(strip(JSON.stringify(meta))));
  assert.ok(content.rules.length >= 5 && content.rules.length <= 7);
  assert.ok(content.tips.length >= 4 && content.tips.length <= 6);
  assert.ok((content.variants?.length ?? 0) >= 2 && (content.variants?.length ?? 0) <= 4);
  assert.ok(content.faqs.length >= 4 && content.faqs.length <= 6);
});

test("el filtro de términos vetados no da falsos positivos habituales", () => {
  for (const ok of ["Adivino", "Armario", "Copiar", "Aplicación", "Muy de ahora"]) assert.ok(!BANNED.test(strip(ok)), ok);
  for (const ko of ["Vino", "Copas", "Brindis", "Tabaco"]) assert.ok(BANNED.test(strip(ko)), ko);
});
