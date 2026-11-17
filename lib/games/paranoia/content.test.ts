import assert from "node:assert/strict";
import test from "node:test";
import { PREGUNTAS_PARANOIA } from "./data/preguntas";
import { content } from "./content";
import { meta } from "./meta";

const strip = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "");
const normalize = (text: string) => strip(text).toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
// Límite de palabra al inicio; los términos truncados vetan sus derivados («vino» con límite final para permitir «adivino»).
const BANNED = /\b(?:alcohol\w*|beber\w*|bebid\w*|trago\w*|chupito\w*|cerveza\w*|copas?\b|borrach\w*|resaca\w*|vinos?\b|cubata\w*|brindis\w*|sorbo\w*|droga\w*|porro\w*|fumar\w*|tabaco\w*|apost\w*|sexo\w*|sexual\w*|desnud\w*|armas?\b|pistola\w*|matar\w*|muert\w*|suicid\w*|politic\w*|religio\w*|joder\w*|mierda\w*|puta\w*|cono\b|gilipoll\w*|gordo\w*|feo\b|fea\b|dinero\w*|sueldo\w*|enferm\w*)/i;
// Nada de pedir que se enseñe o se lea contenido real del móvil.
const PHONE_CONTENT = /\b(?:ensena\w*|lee\w* en voz alta|galeria\w*|historial de (?:chat|mensajes))/i;
// «¿Quién de aquí…?» y sus variantes con preposición («¿A quién de aquí…?», «¿Con quién de aquí…?»).
const PREFIX = /^¿(?:(?:A|Con|De|Para|Por|En) quién|Quién) de aquí /;

test("Paranoia: 150 preguntas, 75 de risas y 75 atrevidas", () => {
  assert.equal(PREGUNTAS_PARANOIA.length, 150);
  assert.equal(PREGUNTAS_PARANOIA.filter(pregunta => pregunta.tono === "risas").length, 75);
  assert.equal(PREGUNTAS_PARANOIA.filter(pregunta => pregunta.tono === "atrevido").length, 75);
});

test("Paranoia: formato, longitud y vocabulario", () => {
  for (const { texto } of PREGUNTAS_PARANOIA) {
    assert.ok(texto === texto.trim(), `Espacios externos: ${texto}`);
    assert.ok([...texto].length <= 110, `Demasiado larga (${[...texto].length}): ${texto}`);
    assert.match(texto, PREFIX, `Debe empezar por «¿Quién de aquí»: ${texto}`);
    assert.ok(texto.endsWith("?"), `Debe acabar en «?»: ${texto}`);
    assert.ok(!BANNED.test(strip(texto)), `Término vetado: ${texto}`);
    assert.ok(!PHONE_CONTENT.test(strip(texto)), `Pide enseñar contenido del móvil: ${texto}`);
  }
});

test("Paranoia: sin duplicados normalizados", () => {
  const seen = new Set<string>();
  for (const { texto } of PREGUNTAS_PARANOIA) {
    const key = normalize(texto);
    assert.ok(!seen.has(key), `Duplicada: ${texto}`);
    seen.add(key);
  }
});

test("Paranoia: la ficha y la guía no mencionan temas vetados", () => {
  assert.ok(!BANNED.test(strip(JSON.stringify(content))));
  assert.ok(!BANNED.test(strip(JSON.stringify(meta))));
  assert.ok(content.rules.length >= 5 && content.rules.length <= 7);
  assert.ok(content.tips.length >= 4 && content.tips.length <= 6);
  assert.ok((content.variants?.length ?? 0) >= 2 && (content.variants?.length ?? 0) <= 4);
  assert.ok(content.faqs.length >= 4 && content.faqs.length <= 6);
});
