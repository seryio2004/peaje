import assert from "node:assert/strict";
import test from "node:test";
import { IMPOSTOR_PACKS } from "../lib/games/el-impostor/data/palabras";
import { IMPOSTOR_PACK_NAVIDAD } from "../lib/games/el-impostor/data/navidad";
import { IMPOSTOR_PACK_CARNAVAL } from "../lib/games/el-impostor/data/carnaval";
import { CATEGORIAS_BOMBA } from "../lib/games/la-bomba/data/categorias";
import { CATEGORIAS_BOMBA_NAVIDAD } from "../lib/games/la-bomba/data/navidad";
import { CATEGORIAS_BOMBA_CARNAVAL } from "../lib/games/la-bomba/data/carnaval";
import { CATEGORIAS_TRES } from "../lib/games/tres-en-cinco/data/categorias";
import { CATEGORIAS_TRES_NAVIDAD } from "../lib/games/tres-en-cinco/data/navidad";
import { CATEGORIAS_TRES_CARNAVAL } from "../lib/games/tres-en-cinco/data/carnaval";
import { YO_NUNCA } from "../lib/games/yo-nunca/data/frases";
import { YO_NUNCA_NAVIDAD } from "../lib/games/yo-nunca/data/navidad";
import { YO_NUNCA_CARNAVAL } from "../lib/games/yo-nunca/data/carnaval";
import { QUE_PREFIERES } from "../lib/games/que-prefieres/data/dilemas";
import { QUE_PREFIERES_NAVIDAD } from "../lib/games/que-prefieres/data/navidad";
import { QUE_PREFIERES_CARNAVAL } from "../lib/games/que-prefieres/data/carnaval";
import type { BombCategory } from "../lib/games/la-bomba/logic";
import type { TresCategory } from "../lib/games/tres-en-cinco/logic";
import type { TonedCard } from "../lib/games/yo-nunca/engine/deck";

const TONOS = ["tranquilo", "risas", "atrevido"] as const;
type Tono = (typeof TONOS)[number];

function normalize(text: string): string {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, "");
}

const BANNED = /\b(?:alcohol\w*|beber\w*|bebid\w*|trago\w*|chupito\w*|cerveza\w*|copa\w*|borrach\w*|resaca\w*|vinos?\b|cubata\w*|droga\w*|porro\w*|fumar\w*|apost\w*|sexo\w*)/i;
const BANNED_CARNAVAL = /(?<![\p{L}\p{N}])(?:cava|champ[aá]n\p{L}*|champagne|sidra\p{L}*|ponche\p{L}*|licor\p{L}*|an[ií]s|orujo|ginebra|whisky|vodka|c[oó]ctel\p{L}*|brindi\p{L}*|brind(?:ar|o|as?|amos|an)|barra libre|tabaco|cigarr\p{L}*|apuestas?|casinos?|loter[ií]a\p{L}*|quiniela\p{L}*|sexual\p{L}*|desnud\p{L}*|pol[ií]tic\p{L}*|religi\p{L}*|iglesias?|misa\p{L}*|mierda|joder|put[ao]s?|coño|hostias?|gilipollas|cabr[oó]n\p{L}*)(?![\p{L}\p{N}])/iu;
const BRANDS = /(?<![\p{L}\p{N}])(?:whatsapp|tiktok|instagram|youtube|spotify|netflix|amazon|zara|mercadona|coca[- ]?cola|ferrero|tupper|thermomix|roomba|nocilla|cola ?cao|kleenex|post-?it|velcro|tinder|bizum|iphone|playstation|lego)(?![\p{L}\p{N}])/iu;

function checkText(text: string, maxLength = 110): void {
  assert.ok(text.length > 0 && text === text.trim(), `Texto vacío o con espacios externos: ${text}`);
  assert.ok([...text].length <= maxLength, `Texto demasiado largo (${[...text].length}): ${text}`);
  const plain = text.normalize("NFD").replace(/\p{M}/gu, "");
  assert.ok(!BANNED.test(plain), `Término vetado: ${text}`);
  assert.ok(!BANNED_CARNAVAL.test(text), `Término de fiesta vetado: ${text}`);
  assert.ok(!BRANDS.test(text), `Marca vetada: ${text}`);
}

function uniqueAgainst(texts: readonly string[], existing: readonly string[] = []): void {
  const seen = new Set(existing.map(normalize));
  for (const text of texts) {
    checkText(text);
    const key = normalize(text);
    assert.ok(!seen.has(key), `Texto duplicado: ${text}`);
    seen.add(key);
  }
}

function checkTones(rows: readonly { readonly tono: Tono }[], expected: Record<Tono, number>): void {
  const total = expected.tranquilo + expected.risas + expected.atrevido;
  assert.equal(rows.length, total);
  for (const row of rows) assert.ok(TONOS.includes(row.tono), `Tono desconocido: ${row.tono}`);
  for (const tono of TONOS) {
    assert.equal(rows.filter(row => row.tono === tono).length, expected[tono], tono);
  }
}

test("el impostor (carnaval): pack compatible con IMPOSTOR_PACKS, treinta palabras y pistas válidas sin duplicados", () => {
  const asPack: {
    readonly id: string;
    readonly nombre: string;
    readonly palabras: readonly { readonly palabra: string; readonly pista: string }[];
  } = IMPOSTOR_PACK_CARNAVAL;

  assert.equal(asPack.id, "carnaval");
  assert.equal(asPack.nombre, "Carnaval");
  assert.match(asPack.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.equal(asPack.palabras.length, 30);

  const existingPacks = [...IMPOSTOR_PACKS, IMPOSTOR_PACK_NAVIDAD];
  uniqueAgainst([asPack.id], existingPacks.map(pack => pack.id));
  uniqueAgainst([asPack.nombre], existingPacks.map(pack => pack.nombre));

  const existingWords = existingPacks.flatMap(pack => pack.palabras.map(entry => entry.palabra));
  const existingHints = existingPacks.flatMap(pack => pack.palabras.map(entry => entry.pista));
  uniqueAgainst(asPack.palabras.map(row => row.palabra), existingWords);
  uniqueAgainst(asPack.palabras.map(row => row.pista), existingHints);

  for (const row of asPack.palabras) {
    assert.ok(!normalize(row.pista).includes(normalize(row.palabra)), `La pista revela ${row.palabra}`);
  }
});

test("la bomba (carnaval): veinte categorías válidas repartidas entre tonos y sin duplicados", () => {
  const categories: readonly BombCategory[] = CATEGORIAS_BOMBA_CARNAVAL;
  checkTones(categories, { tranquilo: 7, risas: 7, atrevido: 6 });
  uniqueAgainst(categories.map(row => row.texto), [...CATEGORIAS_BOMBA, ...CATEGORIAS_BOMBA_NAVIDAD].map(row => row.texto));
});

test("tres en cinco (carnaval): veinte categorías «Di 3…» con seis ejemplos cortos y sin duplicados", () => {
  const categories: readonly TresCategory[] = CATEGORIAS_TRES_CARNAVAL;
  checkTones(categories, { tranquilo: 7, risas: 7, atrevido: 6 });
  uniqueAgainst(categories.map(row => row.texto), [...CATEGORIAS_TRES, ...CATEGORIAS_TRES_NAVIDAD].map(row => row.texto));

  for (const { texto, ejemplos } of categories) {
    assert.match(texto, /^Di 3 \p{L}/u, texto);
    assert.ok(ejemplos.length >= 6, `Faltan ejemplos en: ${texto}`);
    const seen = new Set<string>();
    for (const example of ejemplos) {
      checkText(example, 60);
      const key = normalize(example);
      assert.ok(!seen.has(key), `Ejemplo repetido en ${texto}: ${example}`);
      seen.add(key);
    }
  }
});

test("yo nunca (carnaval): cuarenta frases con prefijo obligatorio, repartidas en tres tonos y sin duplicados", () => {
  const cards: readonly (TonedCard & { readonly texto: string })[] = YO_NUNCA_CARNAVAL;
  checkTones(cards, { tranquilo: 14, risas: 14, atrevido: 12 });
  uniqueAgainst(cards.map(row => row.texto), [...YO_NUNCA, ...YO_NUNCA_NAVIDAD].map(row => row.texto));
  for (const row of cards) {
    assert.ok(row.texto.startsWith("Yo nunca "), row.texto);
  }
});

test("qué prefieres (carnaval): treinta dilemas equilibrados, diez por tono y sin opciones repetidas", () => {
  const cards: readonly (TonedCard & { readonly a: string; readonly b: string })[] = QUE_PREFIERES_CARNAVAL;
  checkTones(cards, { tranquilo: 10, risas: 10, atrevido: 10 });
  const previous = [...QUE_PREFIERES, ...QUE_PREFIERES_NAVIDAD];
  uniqueAgainst(
    cards.flatMap(row => [row.a, row.b]),
    previous.flatMap(row => [row.a, row.b]),
  );
  const pairs = new Set(previous.map(row => [normalize(row.a), normalize(row.b)].sort().join("|")));
  for (const row of cards) {
    assert.notEqual(normalize(row.a), normalize(row.b));
    const key = [normalize(row.a), normalize(row.b)].sort().join("|");
    assert.ok(!pairs.has(key), `Dilema repetido: ${row.a} / ${row.b}`);
    pairs.add(key);
  }
});

test("el filtro de Carnaval bloquea alcohol, brindis y temas vetados sin falsos positivos", () => {
  const forbidden = [
    "alcohol", "beber", "bebida", "trago", "chupito", "cerveza", "copas",
    "borrachera", "resaca", "vino", "cubata", "cava", "champán", "sidra",
    "ponche", "licor", "brindis", "brindar", "barra libre", "lotería",
    "apuesta", "iglesia", "misa", "política", "religión", "sexo",
  ];
  for (const word of forbidden) assert.throws(() => checkText(`Texto con ${word}.`), word);
  for (const safe of ["adivino", "copiar", "atragantarse", "matasuegras", "peluca", "chirigota"]) {
    checkText(safe);
  }
});
