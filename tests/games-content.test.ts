import assert from "node:assert/strict";
import test from "node:test";
import { IMPOSTOR_PACKS } from "../lib/games/el-impostor/data/palabras";
import { YO_NUNCA } from "../lib/games/yo-nunca/data/frases";
import { QUIEN_ES_MAS_PROBABLE } from "../lib/games/quien-es-mas-probable/data/preguntas";
import { QUE_PREFIERES } from "../lib/games/que-prefieres/data/dilemas";
import { VERDADES } from "../lib/games/verdad-o-reto/data/verdades";
import { RETOS } from "../lib/games/verdad-o-reto/data/retos";
import { TARJETAS } from "../lib/games/palabras-prohibidas/data/tarjetas";
import { CATEGORIAS_BOMBA } from "../lib/games/la-bomba/data/categorias";
import { CATEGORIAS_TRES } from "../lib/games/tres-en-cinco/data/categorias";
import { PALABRAS_DIMELO } from "../lib/games/dimelo-sin-decirmelo/data/palabras";
import { RESTRICCIONES_DIMELO } from "../lib/games/dimelo-sin-decirmelo/data/restricciones";
import { EN_LA_FRENTE_PACKS } from "../lib/games/en-la-frente/data/packs";
import { content as enLaFrenteContent } from "../lib/games/en-la-frente/content";
import { meta as enLaFrenteMeta } from "../lib/games/en-la-frente/meta";
import { ESCALAS } from "../lib/games/en-la-onda/data/escalas";
import { content as enLaOndaContent } from "../lib/games/en-la-onda/content";
import { meta as enLaOndaMeta } from "../lib/games/en-la-onda/meta";
import { PREGUNTAS_PARANOIA } from "../lib/games/paranoia/data/preguntas";
import { content as paranoiaContent } from "../lib/games/paranoia/content";
import { meta as paranoiaMeta } from "../lib/games/paranoia/meta";

const TONOS = ["tranquilo", "risas", "atrevido"] as const;
type Tono = (typeof TONOS)[number];

function stripAccents(text: string): string {
  return text.normalize("NFD").replace(/\p{M}/gu, "");
}

function normalize(text: string): string {
  return stripAccents(text).toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, "");
}

// Los límites se aplican al inicio de palabra; los términos truncados vetan sus derivados.
// «Vino» tiene también límite final para permitir palabras como «adivino».
const BANNED = /\b(?:alcohol\w*|beber\w*|bebid\w*|trago\w*|chupito\w*|cerveza\w*|copa\w*|borrach\w*|resaca\w*|vinos?\b|cubata\w*|droga\w*|porro\w*|fumar\w*|apost\w*|sexo\w*)/i;

// Word boundaries keep innocent words like «adivino» and «armario» out of the match.
const BANNED_WORDS_AND_CATEGORIES = /(?<![\p{L}\p{N}])(alcohol\p{L}*|beb(?:er|o|es?|emos|éis|en|id\p{L}*)|trag(?:o|os|uito)|chupit\p{L}*|cervez\p{L}*|copas?|borrach\p{L}*|resac\p{L}*|vinos?|cubat\p{L}*|brindi\p{L}*|drog\p{L}*|porros?|fum(?:ar|o|as?|ador\p{L}*)|tabaco|cigarr\p{L}*|apost\p{L}*|apuestas?|casinos?|sexo|sexual\p{L}*|desnud\p{L}*|armas?|pistolas?|matar|muert\p{L}*|suicid\p{L}*|pol[ií]tic\p{L}*|religi\p{L}*|iglesias?|mierda|joder|put[ao]s?|coño|hostias?|gilipollas|cabr[oó]n\p{L}*)(?![\p{L}\p{N}])/iu;
const SLANG = /(?<![\p{L}])(delulu|ick|red flags?|green flags?|situationship|pov|npc|aura|rent free|en visto|soft launch|hard launch|fyp|trends?|canon events?|rizz|ghosting|crush|stalke\p{L}*|main character|storytime|era|friendzone|match|like|influencer|unboxing|selfie)(?![\p{L}])/iu;
const normalizeWordSpaces = (text: string) => text.toLocaleLowerCase("es").normalize("NFD").replace(/[^\p{L}\p{N}]+/gu, " ").replace(/\p{M}/gu, "").trim();

const normalizePackWord = (text: string) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLocaleLowerCase("es").replace(/[^a-z0-9ñ]+/g, " ").trim();
const BANNED_PACK_TERMS = /alcohol|beber|bebid|trago|chupito|cerveza|borrach|resaca|brindis|cubata|sangría|\bcopas?\b|\bvinos?\b|droga|porro|fumar|tabaco|cigarr|apost|casino|sexo|desnud|pistola|\barmas?\b|matar|muert|sangre|pelea|polític|religi|iglesia|\bgord[oa]s?\b|\bfe[oa]s?\b|joder|mierda|puta|coño|hostia/i;
const BRANDS = /tupper|thermomix|roomba|nocilla|cola ?cao|kleenex|post-?it|velcro|tinder|netflix|spotify|instagram|youtube|bizum|zumba|crossfit|spinning|donuts|\blego\b|playstation|iphone/i;

const BANNED_PROMPT_TERMS = /\b(?:alcohol\w*|beber\w*|bebid\w*|trago\w*|chupito\w*|cerveza\w*|copas?\b|borrach\w*|resaca\w*|vinos?\b|cubata\w*|brindis\w*|sorbo\w*|droga\w*|porro\w*|fumar\w*|tabaco\w*|apost\w*|sexo\w*|sexual\w*|desnud\w*|armas?\b|pistola\w*|matar\w*|muert\w*|suicid\w*|politic\w*|religio\w*|joder\w*|mierda\w*|puta\w*|cono\b|gilipoll\w*|gordo\w*|feo\b|fea\b)/i;
const BANNED_PARANOIA_TERMS = /\b(?:dinero\w*|sueldo\w*|enferm\w*)/i;
// Paranoia avoids asking players to show or read anything from their own phones.
const PHONE_CONTENT = /\b(?:ensena\w*|lee\w* en voz alta|galeria\w*|historial de (?:chat|mensajes))/i;
const PARANOIA_PREFIX = /^¿(?:(?:A|Con|De|Para|Por|En) quién|Quién) de aquí /;

function checkText(text: string): void {
  assert.ok(text.length > 0 && text === text.trim(), `Texto vacío o con espacios externos: ${text}`);
  assert.ok([...text].length <= 110, `Texto demasiado largo (${[...text].length}): ${text}`);
  const plain = stripAccents(text);
  assert.ok(!BANNED.test(plain), `Término vetado: ${text}`);
}

function unique(texts: readonly string[]): void {
  const seen = new Set<string>();
  for (const text of texts) {
    checkText(text);
    const key = normalize(text);
    assert.ok(!seen.has(key), `Texto duplicado: ${text}`);
    seen.add(key);
  }
}

function counts(rows: readonly { tono: Tono }[], perTone: number): void {
  assert.equal(rows.length, perTone * TONOS.length);
  for (const tono of TONOS) {
    assert.equal(rows.filter(row => row.tono === tono).length, perTone, tono);
  }
  for (const row of rows) assert.ok(TONOS.includes(row.tono), `Tono desconocido: ${row.tono}`);
}

test("el impostor: doce categorías de treinta palabras originales y pistas válidas", () => {
  assert.equal(IMPOSTOR_PACKS.length, 12);
  unique(IMPOSTOR_PACKS.map(pack => pack.id));
  unique(IMPOSTOR_PACKS.map(pack => pack.nombre));
  const words = IMPOSTOR_PACKS.flatMap(pack => [...pack.palabras]);
  assert.equal(words.length, 360);
  unique(words.map(row => row.palabra));
  unique(words.map(row => row.pista));
  for (const pack of IMPOSTOR_PACKS) {
    assert.match(pack.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.equal(pack.palabras.length, 30, pack.id);
    for (const row of pack.palabras) {
      assert.ok(!normalize(row.pista).includes(normalize(row.palabra)), `La pista revela ${row.palabra}`);
    }
  }
});

test("yo nunca: ochenta frases por tono, únicas y con el prefijo obligatorio", () => {
  counts(YO_NUNCA, 80);
  unique(YO_NUNCA.map(row => row.texto));
  for (const row of YO_NUNCA) assert.ok(row.texto.startsWith("Yo nunca "), row.texto);
});

test("quién es más probable: sesenta preguntas por tono con prefijo y cierre", () => {
  counts(QUIEN_ES_MAS_PROBABLE, 60);
  unique(QUIEN_ES_MAS_PROBABLE.map(row => row.texto));
  for (const row of QUIEN_ES_MAS_PROBABLE) {
    assert.ok(row.texto.startsWith("¿Quién es más probable que "), row.texto);
    assert.ok(row.texto.endsWith("?"), row.texto);
  }
});

test("qué prefieres: cincuenta dilemas por tono con opciones distintas y sin pares repetidos", () => {
  counts(QUE_PREFIERES, 50);
  unique(QUE_PREFIERES.flatMap(row => [row.a, row.b]));
  const pairs = new Set<string>();
  for (const row of QUE_PREFIERES) {
    assert.notEqual(normalize(row.a), normalize(row.b));
    const key = [normalize(row.a), normalize(row.b)].sort().join("|");
    assert.ok(!pairs.has(key), `Dilema repetido: ${row.a} / ${row.b}`);
    pairs.add(key);
  }
});

test("verdad o reto: cincuenta verdades y cincuenta retos por tono", () => {
  counts(VERDADES, 50);
  counts(RETOS, 50);
  unique([...VERDADES, ...RETOS].map(row => row.texto));
  for (const row of VERDADES) assert.match(row.texto, /^¿.+\?$/u);
});

test("palabras prohibidas: ciento cincuenta objetivos únicos con cinco prohibidas en minúsculas", () => {
  assert.equal(TARJETAS.length, 150);
  unique(TARJETAS.map(row => row.palabra));
  for (const row of TARJETAS) {
    assert.equal(row.prohibidas.length, 5, row.palabra);
    unique(row.prohibidas);
    for (const word of row.prohibidas) {
      assert.equal(word, word.toLowerCase(), word);
      assert.notEqual(normalize(word), normalize(row.palabra), row.palabra);
    }
  }
});

test("la bomba: treinta categorías por tono, distintas y con textos válidos", () => {
  counts(CATEGORIAS_BOMBA, 30);
  unique(CATEGORIAS_BOMBA.map(row => row.texto));
});

test("el filtro detecta todos los términos y derivados sin confundir adivino o copiar", () => {
  const forbidden = ["alcohol", "beber", "bebidas", "trago", "chupito", "cerveza", "copas",
    "borrachera", "resaca", "vino", "cubata", "drogas", "porro", "fumar", "apostar", "sexo"];
  for (const word of forbidden) assert.throws(() => checkText(`Texto con ${word}.`));
  for (const word of ["adivino", "adivinar", "copiar", "recopilar"]) checkText(word);
  assert.equal(normalize("¡Árbol, 2!"), normalize("arbol 2"));
});

test("3 en 5: there are 150 categories, 50 per tone", () => {
  assert.equal(CATEGORIAS_TRES.length, 150);
  for (const tone of TONOS) assert.equal(CATEGORIAS_TRES.filter(category => category.tono === tone).length, 50, tone);
});

test("3 en 5: every category starts with «Di 3», fits in 110 characters and is unique", () => {
  const seen = new Set<string>();
  for (const { texto } of CATEGORIAS_TRES) {
    assert.match(texto, /^Di 3 \p{L}/u, texto);
    assert.ok(texto.length <= 110, texto);
    assert.equal(texto, texto.trim());
    const key = normalizeWordSpaces(texto);
    assert.ok(!seen.has(key), "duplicate: " + texto);
    seen.add(key);
  }
});

test("3 en 5: every category has at least six short, distinct example answers", () => {
  for (const { texto, ejemplos } of CATEGORIAS_TRES) {
    assert.ok(ejemplos.length >= 6, texto);
    const keys = ejemplos.map(normalizeWordSpaces);
    assert.equal(new Set(keys).size, keys.length, "repeated example in " + texto);
    for (const example of ejemplos) assert.ok(example.length > 0 && example.length <= 60, example);
  }
});

test("3 en 5: no category or example mentions a vetoed topic", () => {
  for (const { texto, ejemplos } of CATEGORIAS_TRES) {
    for (const text of [texto, ...ejemplos]) assert.doesNotMatch(text, BANNED_WORDS_AND_CATEGORIES, text);
  }
  // The filter respects word boundaries.
  for (const safe of ["Adivino", "Armario", "Copia", "Computadora", "Atragantarse", "Disputa"]) assert.doesNotMatch(safe, BANNED_WORDS_AND_CATEGORIES, safe);
  for (const unsafe of ["Una copa", "Beber agua", "Vino tinto", "Sin resaca"]) assert.match(unsafe, BANNED_WORDS_AND_CATEGORIES, unsafe);
});

test("3 en 5: social media slang stays under a third of the categories", () => {
  const withSlang = CATEGORIAS_TRES.filter(category => SLANG.test(category.texto)).length;
  assert.ok(withSlang <= CATEGORIAS_TRES.length / 3, `${withSlang} categories use slang`);
});

test("Dímelo: there are 240 words, 80 per tone", () => {
  assert.equal(PALABRAS_DIMELO.length, 240);
  for (const tone of TONOS) assert.equal(PALABRAS_DIMELO.filter(word => word.tono === tone).length, 80, tone);
});

test("Dímelo: words are unique, short and clean", () => {
  const seen = new Set<string>();
  for (const { texto } of PALABRAS_DIMELO) {
    assert.ok(texto.length > 0 && texto.length <= 110, texto);
    assert.equal(texto, texto.trim());
    const key = normalizeWordSpaces(texto);
    assert.ok(!seen.has(key), "duplicate: " + texto);
    seen.add(key);
    assert.doesNotMatch(texto, BANNED_WORDS_AND_CATEGORIES, texto);
  }
  for (const safe of ["Adivino", "Armario", "Copia", "Atragantarse"]) assert.doesNotMatch(safe, BANNED_WORDS_AND_CATEGORIES, safe);
  for (const unsafe of ["Una copa", "Beber agua", "Vino tinto"]) assert.match(unsafe, BANNED_WORDS_AND_CATEGORIES, unsafe);
});

test("Dímelo: social media slang stays under a third of the words", () => {
  const withSlang = PALABRAS_DIMELO.filter(word => SLANG.test(word.texto)).length;
  assert.ok(withSlang <= PALABRAS_DIMELO.length / 3, `${withSlang} words use slang`);
});

test("Dímelo: there are 10–14 distinct, clean restrictions", () => {
  assert.ok(RESTRICCIONES_DIMELO.length >= 10 && RESTRICCIONES_DIMELO.length <= 14);
  const ids = RESTRICCIONES_DIMELO.map(restriction => restriction.id);
  const names = RESTRICCIONES_DIMELO.map(restriction => normalizeWordSpaces(restriction.nombre));
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(new Set(names).size, names.length);
  for (const restriction of RESTRICCIONES_DIMELO) {
    assert.match(restriction.id, /^[a-z]+(?:-[a-z]+)*$/);
    assert.ok(restriction.nombre.length <= 30 && restriction.instruccion.length <= 110, restriction.id);
    assert.doesNotMatch(restriction.nombre + " " + restriction.instruccion, BANNED_WORDS_AND_CATEGORIES);
  }
  // A mix of silent and spoken restrictions keeps turns varied.
  assert.ok(RESTRICCIONES_DIMELO.some(restriction => restriction.voz) && RESTRICCIONES_DIMELO.some(restriction => !restriction.voz));
});

test("En la frente: 10 packs × 40 words, kebab-case ids and names", () => {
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

test("En la frente: words: ≤ 40 characters, trimmed, no duplicates across packs (normalized)", () => {
  const seen = new Map<string, string>();
  for (const pack of EN_LA_FRENTE_PACKS) for (const word of pack.palabras) {
    assert.ok(word.length > 0 && word.length <= 40, word);
    assert.equal(word, word.trim().replace(/\s+/g, " "), word);
    const key = normalizePackWord(word);
    assert.ok(!seen.has(key), `${word} (${pack.id}) duplicates ${seen.get(key)}`);
    seen.set(key, pack.id);
  }
  assert.equal(seen.size, 400);
});

test("En la frente: words and pack names avoid banned topics and brands", () => {
  for (const pack of EN_LA_FRENTE_PACKS) for (const text of [pack.nombre, ...pack.palabras]) {
    assert.ok(!BANNED_PACK_TERMS.test(text), "banned: " + text);
    assert.ok(!BRANDS.test(text), "brand: " + text);
  }
});

test("En la frente: the banned-topic filter has no false positives on ordinary words", () => {
  for (const word of ["Adivino", "Escoba", "Divino", "Armario"]) assert.ok(!BANNED_PACK_TERMS.test(word), word);
  for (const word of ["Vino", "Copas", "Resaca", "Arma"]) assert.ok(BANNED_PACK_TERMS.test(word), word);
});

test("En la frente: page content: lengths and topics", () => {
  assert.ok(enLaFrenteContent.rules.length >= 5 && enLaFrenteContent.rules.length <= 7);
  assert.ok(enLaFrenteContent.tips.length >= 4 && enLaFrenteContent.tips.length <= 6);
  assert.ok((enLaFrenteContent.variants?.length ?? 0) >= 2 && (enLaFrenteContent.variants?.length ?? 0) <= 4);
  assert.ok(enLaFrenteContent.faqs.length >= 4 && enLaFrenteContent.faqs.length <= 6);
  assert.ok(enLaFrenteContent.faqs.some(faq => /iphone/i.test(faq.question + faq.answer)), "FAQ about the motion permission on iPhone");
  const text = JSON.stringify(enLaFrenteContent) + JSON.stringify(enLaFrenteMeta);
  assert.ok(!BANNED_PACK_TERMS.test(text));
  assert.equal(enLaFrenteMeta.status, "playable");
  assert.equal(enLaFrenteMeta.contentPages?.length, 1);
});

test("En la onda: 150 escalas, 50 por tono", () => {
  assert.equal(ESCALAS.length, 150);
  for (const tono of TONOS) assert.equal(ESCALAS.filter(escala => escala.tono === tono).length, 50, tono);
});

test("En la onda: extremos cortos, distintos y sin términos vetados", () => {
  for (const { izquierda, derecha } of ESCALAS) {
    for (const end of [izquierda, derecha]) {
      assert.ok(end.length > 0 && end === end.trim(), `Extremo vacío o con espacios: «${end}»`);
      assert.ok([...end].length <= 40, `Extremo demasiado largo: «${end}»`);
      assert.ok(!BANNED_PROMPT_TERMS.test(stripAccents(end)), `Término vetado: «${end}»`);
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
  assert.ok(!BANNED_PROMPT_TERMS.test(stripAccents(JSON.stringify(enLaOndaContent))));
  assert.ok(!BANNED_PROMPT_TERMS.test(stripAccents(JSON.stringify(enLaOndaMeta))));
  assert.ok(enLaOndaContent.rules.length >= 5 && enLaOndaContent.rules.length <= 7);
  assert.ok(enLaOndaContent.tips.length >= 4 && enLaOndaContent.tips.length <= 6);
  assert.ok((enLaOndaContent.variants?.length ?? 0) >= 2 && (enLaOndaContent.variants?.length ?? 0) <= 4);
  assert.ok(enLaOndaContent.faqs.length >= 4 && enLaOndaContent.faqs.length <= 6);
});

test("En la onda: el filtro de términos vetados no da falsos positivos habituales", () => {
  for (const ok of ["Adivino", "Armario", "Copiar", "Aplicación", "Muy de ahora"]) assert.ok(!BANNED_PROMPT_TERMS.test(stripAccents(ok)), ok);
  for (const ko of ["Vino", "Copas", "Brindis", "Tabaco"]) assert.ok(BANNED_PROMPT_TERMS.test(stripAccents(ko)), ko);
});

test("Paranoia: 150 preguntas, 75 de risas y 75 atrevidas", () => {
  assert.equal(PREGUNTAS_PARANOIA.length, 150);
  assert.equal(PREGUNTAS_PARANOIA.filter(pregunta => pregunta.tono === "risas").length, 75);
  assert.equal(PREGUNTAS_PARANOIA.filter(pregunta => pregunta.tono === "atrevido").length, 75);
});

test("Paranoia: formato, longitud y vocabulario", () => {
  for (const { texto } of PREGUNTAS_PARANOIA) {
    assert.ok(texto === texto.trim(), `Espacios externos: ${texto}`);
    assert.ok([...texto].length <= 110, `Demasiado larga (${[...texto].length}): ${texto}`);
    assert.match(texto, PARANOIA_PREFIX, `Debe empezar por «¿Quién de aquí»: ${texto}`);
    assert.ok(texto.endsWith("?"), `Debe acabar en «?»: ${texto}`);
    assert.ok(!BANNED_PROMPT_TERMS.test(stripAccents(texto)) && !BANNED_PARANOIA_TERMS.test(stripAccents(texto)), `Término vetado: ${texto}`);
    assert.ok(!PHONE_CONTENT.test(stripAccents(texto)), `Pide enseñar contenido del móvil: ${texto}`);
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
  assert.ok(!BANNED_PROMPT_TERMS.test(stripAccents(JSON.stringify(paranoiaContent))) && !BANNED_PARANOIA_TERMS.test(stripAccents(JSON.stringify(paranoiaContent))));
  assert.ok(!BANNED_PROMPT_TERMS.test(stripAccents(JSON.stringify(paranoiaMeta))) && !BANNED_PARANOIA_TERMS.test(stripAccents(JSON.stringify(paranoiaMeta))));
  assert.ok(paranoiaContent.rules.length >= 5 && paranoiaContent.rules.length <= 7);
  assert.ok(paranoiaContent.tips.length >= 4 && paranoiaContent.tips.length <= 6);
  assert.ok((paranoiaContent.variants?.length ?? 0) >= 2 && (paranoiaContent.variants?.length ?? 0) <= 4);
  assert.ok(paranoiaContent.faqs.length >= 4 && paranoiaContent.faqs.length <= 6);
});
