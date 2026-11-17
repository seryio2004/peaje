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

const TONOS = ["tranquilo", "risas", "atrevido"] as const;
type Tono = (typeof TONOS)[number];

function normalize(text: string): string {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, "");
}

// Los límites se aplican al inicio de palabra; los términos truncados vetan sus derivados.
// «Vino» tiene también límite final para permitir palabras como «adivino».
const BANNED = /\b(?:alcohol\w*|beber\w*|bebid\w*|trago\w*|chupito\w*|cerveza\w*|copa\w*|borrach\w*|resaca\w*|vinos?\b|cubata\w*|droga\w*|porro\w*|fumar\w*|apost\w*|sexo\w*)/i;

function checkText(text: string): void {
  assert.ok(text.length > 0 && text === text.trim(), `Texto vacío o con espacios externos: ${text}`);
  assert.ok([...text].length <= 110, `Texto demasiado largo (${[...text].length}): ${text}`);
  const plain = text.normalize("NFD").replace(/\p{M}/gu, "");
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
