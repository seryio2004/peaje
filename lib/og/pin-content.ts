import { ENGLISH_GAME_SLUGS, englishGameModel, englishGameRoute } from "../english-catalog-routes";
import { gameCopy } from "../translations/catalog-en/content";
import { englishDecks } from "../translations/catalog-en/decks";
import { ENGLISH_SITUATIONS } from "../translations/catalog-en/situations";
import { formatPlayers, GAMES, getGame, giftDraw, gamePath, contentPagePath } from "../games";
import { QUESTIONS } from "../games/conversaciones-a-dos/data/preguntas";
import { PALABRAS_DIBUJO } from "../games/adivina-el-dibujo/data/palabras";
import { PALABRAS_DIMELO } from "../games/dimelo-sin-decirmelo/data/palabras";
import { RESTRICCIONES_DIMELO } from "../games/dimelo-sin-decirmelo/data/restricciones";
import { COMODINES_CATEGORIA } from "../games/el-impostor/data/comodines";
import { IMPOSTOR_PACKS } from "../games/el-impostor/data/palabras";
import { IMPOSTOR_PACK_CARNAVAL } from "../games/el-impostor/data/carnaval";
import { EN_LA_FRENTE_PACKS } from "../games/en-la-frente/data/packs";
import { ESCALAS } from "../games/en-la-onda/data/escalas";
import { CATEGORIAS_BOMBA } from "../games/la-bomba/data/categorias";
import { CATEGORIAS_BOMBA_CARNAVAL } from "../games/la-bomba/data/carnaval";
import { TARJETAS } from "../games/palabras-prohibidas/data/tarjetas";
import { PREGUNTAS_PARANOIA } from "../games/paranoia/data/preguntas";
import { QUE_PREFIERES } from "../games/que-prefieres/data/dilemas";
import { QUE_PREFIERES_CARNAVAL } from "../games/que-prefieres/data/carnaval";
import { DILEMMA_LISTS } from "../games/que-prefieres/lists";
import { QUIEN_ES_MAS_PROBABLE } from "../games/quien-es-mas-probable/data/preguntas";
import { CATEGORIAS_TRES } from "../games/tres-en-cinco/data/categorias";
import { CATEGORIAS_TRES_CARNAVAL } from "../games/tres-en-cinco/data/carnaval";
import { RETOS } from "../games/verdad-o-reto/data/retos";
import { VERDADES } from "../games/verdad-o-reto/data/verdades";
import { YO_NUNCA } from "../games/yo-nunca/data/frases";
import { YO_NUNCA_CARNAVAL } from "../games/yo-nunca/data/carnaval";
import { PINS, type Pin } from "../pins";
import { SITUATIONS, situationPath } from "../situations";

/**
 * What each pin image shows. Separate from lib/pins.ts because the Worker
 * bundles that file for the feed and never draws images.
 *
 * Samples are looked up in the decks by a fragment of their text, so the pin
 * always prints the published wording. If a sample leaves its deck, `pick`
 * throws and tests/pinterest.test.ts points at it: choose another one.
 */
export type PinSample =
  /** Two or three entries of the list. `note` is the hint, theme or constraint that goes with it. */
  | { kind: "rows"; rows: readonly { text: string; note?: string }[]; sheet: "saffron" | "cream" }
  /** One choice, drawn as the two cards of the game. */
  | { kind: "versus"; options: readonly [PinOption, PinOption]; cards: readonly [PinGround, PinGround] }
  | { kind: "forbidden"; word: string; banned: readonly string[] }
  | { kind: "scales"; scales: readonly { left: string; right: string }[] };
type PinOption = { label?: string; text: string };

export type PinGround = "saffron" | "petrol" | "sky" | "cream";
export type PinArt =
  | { kind: "game"; name: string; symbol: string; line: string; players: string; ground: PinGround; symbolFirst: boolean }
  | { kind: "list"; count?: string; title: string; bold: boolean; sample: PinSample }
  | { kind: "situation"; lead: string; topic: string; games: readonly { name: string; symbol: string }[]; ground: PinGround };

function pick<T>(deck: readonly T[], textOf: (entry: T) => string, fragment: string): T {
  const entry = deck.find(candidate => textOf(candidate).includes(fragment));
  if (!entry) throw new Error(`Pinterest sample not found in its deck: «${fragment}»`);
  return entry;
}
const texts = (deck: readonly { texto: string }[], ...fragments: string[]) =>
  fragments.map(fragment => ({ text: pick(deck, entry => entry.texto, fragment).texto }));
const dilemma = (deck: readonly { a: string; b: string }[], fragment: string, cards: readonly [PinGround, PinGround] = ["saffron", "sky"]): PinSample => {
  const { a, b } = pick(deck, entry => entry.a, fragment);
  return { kind: "versus", options: [{ text: a }, { text: b }], cards };
};
const scale = (left: string) => {
  const entry = pick(ESCALAS, candidate => candidate.izquierda, left);
  return { left: entry.izquierda, right: entry.derecha };
};

const QUIEN_OPENING = "¿Quién es más probable que ";
const impostorWords = IMPOSTOR_PACKS.flatMap(pack => [...pack.palabras]);
const foreheadWord = (theme: string, word: string) => {
  const pack = pick(EN_LA_FRENTE_PACKS, candidate => candidate.nombre, theme);
  return { text: pick(pack.palabras, entry => entry, word), note: pack.nombre };
};
const DIFFICULTY_NOTES = { facil: "Fácil", media: "Media", dificil: "Difícil" } as const;
const drawingWord = (word: string) => {
  const entry = pick(PALABRAS_DIBUJO, candidate => candidate.texto, word);
  return { text: entry.texto, note: DIFFICULTY_NOTES[entry.dificultad] };
};
const mimeWord = (word: string, constraint: string) => ({
  text: pick(PALABRAS_DIMELO, entry => entry.texto, word).texto,
  note: pick(RESTRICCIONES_DIMELO, entry => entry.nombre, constraint).nombre,
});

const SAMPLES: Readonly<Record<string, PinSample>> = {
  "el-impostor/palabras": {
    kind: "rows", sheet: "saffron",
    rows: ["Croqueta", "Flan", "Lasaña"].map(word => {
      const entry = pick(impostorWords, candidate => candidate.palabra, word);
      return { text: entry.palabra, note: entry.pista };
    }),
  },
  "el-impostor/que-decir": {
    kind: "rows", sheet: "cream",
    rows: ["Comida", "Animales", "Primera cita"].map(theme => {
      const [category, , safeWords] = pick(COMODINES_CATEGORIA, entry => entry[0], theme);
      return { text: category, note: safeWords.split(", ").slice(0, 3).join(", ") };
    }),
  },
  "yo-nunca/frases": { kind: "rows", sheet: "saffron", rows: texts(YO_NUNCA, "«ya salgo»", "una silla plegable", "para sumar 15 más 7") },
  "quien-es-mas-probable/preguntas": {
    kind: "rows", sheet: "cream",
    // The title already says «¿Quién es más probable?», so each row starts where the question differs.
    rows: texts(QUIEN_ES_MAS_PROBABLE, "llame «bro» a su abuela", "busque las gafas", "vuelva con una planta")
      .map(row => ({ text: "…" + row.text.slice(QUIEN_OPENING.length) })),
  },
  "que-prefieres/preguntas": dilemma(QUE_PREFIERES, "Dormir siempre con calcetines"),
  "que-prefieres/preguntas-para-parejas": dilemma(DILEMMA_LISTS.parejas, "Que tu pareja te llame «bro»", ["sky", "cream"]),
  "que-prefieres/preguntas-dificiles": dilemma(DILEMMA_LISTS.dificiles, "Recordar todos tus sueños", ["cream", "saffron"]),
  "que-prefieres/preguntas-graciosas": dilemma(QUE_PREFIERES, "Que tu risa suene como la de un villano"),
  "verdad-o-reto/preguntas-y-retos": {
    kind: "versus", cards: ["cream", "saffron"],
    options: [
      { label: "Verdad", ...texts(VERDADES, "tres de la mañana")[0] },
      { label: "Reto", ...texts(RETOS, "Imita a un GPS")[0] },
    ],
  },
  "verdad-o-reto/preguntas-atrevidas": { kind: "rows", sheet: "cream", rows: texts(VERDADES, "tu beso más inesperado", "parecer más interesante", "el perfil de tu ex") },
  "palabras-prohibidas/tarjetas": (({ palabra, prohibidas }) => ({ kind: "forbidden", word: palabra, banned: prohibidas }))(pick(TARJETAS, card => card.palabra, "Tortilla")),
  "la-bomba/categorias": { kind: "rows", sheet: "saffron", rows: texts(CATEGORIAS_BOMBA, "la nevera de tus abuelos", "a tu peluquero", "como paraguas") },
  "tres-en-cinco/categorias": { kind: "rows", sheet: "cream", rows: texts(CATEGORIAS_TRES, "sabores de helado", "odiabas de pequeño", "frases para ligar malísimas") },
  "en-la-frente/palabras": { kind: "rows", sheet: "saffron", rows: [foreheadWord("Comida", "Churros"), foreheadWord("Animales", "Pingüino"), foreheadWord("Profesiones", "Astronauta")] },
  "en-la-onda/escalas": { kind: "scales", scales: ["Cringe", "Desayuno", "Romántico"].map(scale) },
  "paranoia/preguntas": { kind: "rows", sheet: "cream", rows: texts(PREGUNTAS_PARANOIA, "nombre a todas sus plantas", "un reality de convivencia", "el mejor celestino") },
  "dimelo-sin-decirmelo/palabras": { kind: "rows", sheet: "saffron", rows: [mimeWord("Lavadora centrifugando", "Solo sonidos"), mimeWord("Montaña rusa", "Solo gestos"), mimeWord("Karaoke desafinando", "De espaldas")] },
  "adivina-el-dibujo/palabras": { kind: "rows", sheet: "cream", rows: [drawingWord("Paraguas"), drawingWord("Sacar al perro"), drawingWord("Pagar el pato")] },
  "conversaciones-a-dos/preguntas": {
    kind: "rows", sheet: "saffron",
    rows: ["marcó un verano entero", "una mañana de sábado nuestra"].map(fragment => ({ text: pick(Object.values(QUESTIONS).flat(), entry => entry, fragment) })),
  },
};

const GAME_GROUNDS = ["saffron", "petrol", "sky", "cream"] as const;
const SITUATION_GROUNDS = ["petrol", "cream", "sky"] as const;
const PICKS_SHOWN = 4;

const artByPath = new Map<string, PinArt>();
const games = [...GAMES, giftDraw];
games.forEach((game, index) => {
  artByPath.set(gamePath(game.slug), {
    kind: "game", name: game.name, symbol: game.symbol, players: formatPlayers(game),
    line: game.summary.split(/(?<=[.…]) /)[0],
    ground: GAME_GROUNDS[index % GAME_GROUNDS.length], symbolFirst: index % 2 === 0,
  });
  for (const page of game.contentPages ?? []) {
    const path = contentPagePath(game.slug, page.slug);
    const pin = PINS.find(candidate => !candidate.variant && candidate.path === path);
    const sample = SAMPLES[`${game.slug}/${page.slug}`];
    if (!pin || !sample) throw new Error(`Pinterest list without pin or sample: ${path}`);
    // «150 preguntas y 150 retos…» has two totals: it stays a plain title.
    const counted = / y \d/.test(pin.title) ? null : pin.title.match(/^(\d+) (.+)$/);
    artByPath.set(path, {
      kind: "list", count: counted?.[1], title: counted?.[2] ?? pin.title.split(": ")[0], sample,
      bold: page.slug === "preguntas-atrevidas",
    });
  }
});
SITUATIONS.forEach((situation, index) => {
  const [, lead, topic] = situation.label.replace(/^Para /, "Juegos para ").match(/^(Juegos(?: para| de)?) (.+)$/) ?? [];
  if (!topic) throw new Error(`Pinterest situation label without a topic: ${situation.label}`);
  artByPath.set(situationPath(situation.slug), {
    kind: "situation",
    // Labels read «Para Navidad», «Juegos rápidos» or «Juegos de preguntas»: the topic is what gets big.
    lead, topic,
    games: situation.picks.slice(0, PICKS_SHOWN).map(({ slug }) => getGame(slug)).map(({ name, symbol }) => ({ name, symbol })),
    ground: SITUATION_GROUNDS[index % SITUATION_GROUNDS.length],
  });
});

function guide(path: Pin["path"], title: string, ...entries: string[]) {
  artByPath.set(path, {
    kind: "list", title, bold: false,
    sample: { kind: "rows", sheet: "cream", rows: entries.map(text => ({ text })) },
  });
}

guide("/recomendador-de-juegos", "¿A qué jugamos?",
  "¿Cuántos sois?", "¿Cuánto tiempo tenéis?", "Elegid el ambiente y os proponemos tres juegos.");
guide("/juegos-sin-material", "Juegos sin material",
  "En la cola, 3 en 5", "En el coche, ¿Qué prefieres?", "En la sobremesa, Yo nunca");
guide("/como-organizar-una-previa-en-casa", "Cómo organizar una previa en casa",
  "Para romper el hielo, El impostor", "Entre amigos, Paranoia", "Antes de salir, 3 en 5");
guide("/como-elegir-juegos-para-un-grupo", "Cómo elegir juego según el grupo",
  "Dos con diez minutos, Mayor o menor", "Seis que se acaban de conocer, La bomba");
guide("/preguntas-para-conocer-a-tus-amigos", "80 preguntas para conocer a tus amigos",
  "¿Qué olor te transporta de golpe a un buen momento?", "¿Qué comida sencilla te alegra el día al instante aunque estés agotado?");
guide("/castigos-para-previas", "Retos para la previa",
  "Habla con un acento inventado hasta tu siguiente acierto.", "Dedica un cumplido sincero a la persona de tu derecha.");

const topics = {
  "party-games-for-adults": ["Party games", "for adults"],
  "house-party-games": ["House party", "games"],
  "couples-games-at-home": ["Couples games", "at home"],
  "icebreaker-games": ["Icebreaker", "games"],
};
ENGLISH_SITUATIONS.forEach(({ slug, picks }, index) => {
  const [lead, topic] = topics[slug];
  artByPath.set("/en/" + slug, {
    kind: "situation", lead, topic, ground: SITUATION_GROUNDS[index % SITUATION_GROUNDS.length],
    games: picks.slice(0, PICKS_SHOWN).map(({ slug }) => ({
      name: gameCopy[slug].name, symbol: getGame(englishGameRoute(slug)!.spanish).symbol,
    })),
  });
});

artByPath.set("/en/games", {
  kind: "situation", lead: "Party games", topic: "with friends", ground: "petrol",
  // The four that the second pin of this page leaves out.
  games: (["truth-or-dare", "couples-questions", "five-second-rule", "never-have-i-ever"] as const).map(slug => ({
    name: gameCopy[slug].name, symbol: getGame(englishGameRoute(slug)!.spanish).symbol,
  })),
});
// Real answers of the picker on that page (checked in tests/pinterest.test.ts).
artByPath.set("/en", {
  kind: "list", title: "What should we play?", bold: false,
  sample: { kind: "rows", sheet: "cream", rows: [
    { text: "Two of you", note: "Couples Questions" },
    { text: "Six, just met", note: "Would You Rather or Imposter" },
    { text: "Ten, in a hurry", note: "Most Likely To" },
  ] },
});

const [early, late] = englishDecks["would-you-rather"][0];
const { Truth, Dare } = englishDecks["truth-or-dare"];
const englishRows = (entries: readonly string[]): PinSample => ({
  kind: "rows", sheet: "saffron", rows: entries.map(text => ({ text })),
});
const englishSamples: Record<Exclude<keyof typeof englishDecks, "two-truths-and-a-lie">, PinSample> = {
  "would-you-rather": { kind: "versus", options: [{ text: early }, { text: late }], cards: ["saffron", "sky"] },
  "never-have-i-ever": englishRows(englishDecks["never-have-i-ever"].slice(0, 2)),
  "truth-or-dare": { kind: "versus", options: [{ label: "Truth", text: Truth[0] }, { label: "Dare", text: Dare[2] }], cards: ["sky", "cream"] },
  imposter: englishRows(englishDecks.imposter.slice(0, 3)),
  "most-likely-to": englishRows(englishDecks["most-likely-to"].slice(0, 2)),
  "couples-questions": englishRows(["first thing you noticed about me", "a good Valentine's Day"]
    .map(fragment => pick(englishDecks["couples-questions"]["For Couples"], entry => entry, fragment))),
  "draw-and-guess": englishRows(["Umbrella", "Blowing out candles", "A needle in a haystack"]
    .map(fragment => pick(englishDecks["draw-and-guess"], word => word.texto, fragment).texto)),
  "five-second-rule": englishRows(["forget to pack", "excuses for being late", "hide before your parents visit"]
    .map(fragment => pick(englishDecks["five-second-rule"], entry => entry, fragment))),
  "forbidden-words": {
    kind: "rows", sheet: "cream",
    rows: englishDecks["forbidden-words"].slice(0, 2).map(card => ({
      text: card.palabra, note: "Avoid " + card.prohibidas.join(", "),
    })),
  },
  "heads-up": englishRows(englishDecks["heads-up"].map(pack => pack.palabras[0]).slice(0, 3)),
};
for (const [slug, sample] of Object.entries(englishSamples)) {
  const route = englishGameRoute(slug)!;
  const title = gameCopy[route.slug].listTitle;
  if (!route.listPath || !title) throw new Error(`Missing list for ${slug}`);
  artByPath.set(route.listPath.slice(0, -1), { kind: "list", title, bold: false, sample });
}

// English game pins: same layout as the Spanish ones, with the English copy.
ENGLISH_GAME_SLUGS.forEach((slug, index) => {
  const route = englishGameRoute(slug)!;
  // Older pins keep their original group sizes in the feed.
  const game = slug === "heads-up" ? englishGameModel(slug) : getGame(route.spanish);
  artByPath.set(route.path.slice(0, -1), {
    kind: "game", name: gameCopy[slug].name, symbol: game.symbol, players: formatPlayers(game, "en"),
    line: gameCopy[slug].summary.split(/(?<=\.) /)[0],
    ground: GAME_GROUNDS[(index + 1) % GAME_GROUNDS.length], symbolFirst: index % 2 === 1,
  });
});

/** Second pins of a page (`path#2` in lib/pinterest-order.ts). Each one shows entries the first pin does not. */
const rows = (sheet: "saffron" | "cream", entries: readonly (string | { text: string; note?: string })[]): PinSample => ({
  kind: "rows", sheet, rows: entries.map(entry => typeof entry === "string" ? { text: entry } : entry),
});
const variantList = (title: string, sample: PinSample): PinArt => ({ kind: "list", title, bold: false, sample });
const word = (fragment: string) => {
  const entry = pick(impostorWords, candidate => candidate.palabra, fragment);
  return { text: entry.palabra, note: entry.pista };
};
const englishDare = (fragment: string) => pick(Dare, entry => entry, fragment);
const englishTruth = (fragment: string) => pick(Truth, entry => entry, fragment);
const englishDilemma = (fragment: string, cards: readonly [PinGround, PinGround]): PinSample => {
  const [a, b] = pick(englishDecks["would-you-rather"], entry => entry[0], fragment);
  return { kind: "versus", options: [{ text: a }, { text: b }], cards };
};
const nameThree = (...fragments: string[]) => fragments.map(fragment => pick(englishDecks["five-second-rule"], entry => entry, fragment));
const coupleQuestions = (level: keyof typeof englishDecks["couples-questions"], ...fragments: string[]) =>
  fragments.map(fragment => pick(englishDecks["couples-questions"][level], entry => entry, fragment));
/** With the opening of the card as title, each row starts where the card differs and three of them fit. */
const continued = (deck: readonly string[], opening: string, ...fragments: string[]) =>
  fragments.map(fragment => "…" + pick(deck, entry => entry.startsWith(opening) && entry.includes(fragment) ? entry : "", fragment).slice(opening.length));
const mostLikely = (...fragments: string[]) => continued(englishDecks["most-likely-to"], "Who's most likely to ", ...fragments);
const neverHave = (...fragments: string[]) => continued(englishDecks["never-have-i-ever"], "Never have I ever ", ...fragments);
const VARIANT_ART: Readonly<Record<string, PinArt>> = {
  "/juegos-para-nochevieja#2": variantList("Nochevieja con amigos", rows("cream", [
    { text: "Antes de las uvas", note: "3 en 5 o La bomba" },
    { text: "Tras las doce", note: "Yo nunca o ¿Quién es más probable?" },
    { text: "De madrugada", note: "Paranoia" },
  ])),
  "/juegos/amigo-invisible#2": variantList("Amigo invisible para Reyes", rows("saffron", [
    { text: "Nombres", note: "De 3 a 20 personas" },
    { text: "Exclusiones", note: "Parejas que no se regalan" },
    { text: "Presupuesto", note: "5, 10, 20 o 30 euros" },
  ])),
  "/juegos-para-parejas-en-casa#san-valentin": variantList("San Valentín en casa", rows("saffron", [
    { text: "Conversaciones a dos", note: "Nivel «En pareja»" },
    { text: "¿Qué prefieres?", note: "Adivinad qué elige el otro" },
    { text: "En la onda", note: "De «Romántico» a «Cursi»" },
  ])),
  "/juegos/que-prefieres/preguntas-para-parejas#san-valentin": variantList("¿Qué prefieres? San Valentín",
    dilemma(DILEMMA_LISTS.parejas, "Una sorpresa pequeña un martes cualquiera", ["saffron", "cream"])),
  "/juegos/conversaciones-a-dos/preguntas#san-valentin": variantList("Preguntas de San Valentín", rows("cream",
    ["detalle pequeño mío", "cita sencilla entre semana"].map(fragment => pick(QUESTIONS["en-pareja"], entry => entry, fragment)))),
  "/juegos-para-fiestas-en-casa#carnaval": variantList("Fiesta de Carnaval en casa", rows("cream", [
    { text: "En la frente", note: "Pistas metidos en el disfraz" },
    { text: "Dímelo sin decírmelo", note: "Mímica por equipos" },
    { text: "3 en 5", note: "Turnos de cinco segundos" },
  ])),
  "/juegos/en-la-frente/palabras#carnaval": variantList("En la frente · Carnaval", rows("saffron", [
    foreheadWord("Profesiones", "Payaso"),
    foreheadWord("Profesiones", "Mago"),
    foreheadWord("Profesiones", "Mimo"),
  ])),
  "/juegos/el-impostor#carnaval": variantList("El impostor · Carnaval", rows("saffron",
    ["Disfraz", "Chirigota", "Pasacalles"].map(fragment => {
      const entry = pick(IMPOSTOR_PACK_CARNAVAL.palabras, candidate => candidate.palabra, fragment);
      return { text: entry.palabra, note: entry.pista };
    }))),
  "/juegos/la-bomba#carnaval": variantList("La bomba · Carnaval", rows("cream",
    texts(CATEGORIAS_BOMBA_CARNAVAL, "Dulces y frituras que se comen en Carnaval", "Cosas que ves pasar en una carroza de Carnaval", "Excusas para no ponerte el disfraz que prometiste"))),
  "/juegos/tres-en-cinco#carnaval": variantList("3 en 5 · Carnaval", rows("saffron",
    ["accesorios que llevas en un disfraz", "dulces típicos de Carnaval", "cosas que se caen de un disfraz"].map(fragment => {
      const entry = pick(CATEGORIAS_TRES_CARNAVAL, candidate => candidate.texto, fragment);
      return { text: entry.texto, note: entry.ejemplos.slice(0, 3).join(", ") };
    }))),
  "/juegos/yo-nunca#carnaval": variantList("Yo nunca · Carnaval",
    rows("cream", texts(YO_NUNCA_CARNAVAL, "guardado confeti", "purpurina en el sofá", "peluca torcida"))),
  "/juegos/en-la-frente#carnaval": variantList("En la frente · Carnaval", rows("cream", [
    foreheadWord("Disfraces", "Momia"),
    foreheadWord("Disfraces", "Turista con chanclas"),
    foreheadWord("Disfraces", "Sábana con dos agujeros"),
  ])),
  "/juegos/que-prefieres#carnaval": variantList("¿Qué prefieres? · Carnaval",
    dilemma(QUE_PREFIERES_CARNAVAL, "disfraz hecho a mano", ["cream", "sky"])),
  "/juegos/yo-nunca/frases#2": variantList("Frases de Yo nunca",
    rows("cream", texts(YO_NUNCA, "literalmente «aaa»", "400 pestañas", "al 3 %"))),
  "/juegos/que-prefieres/preguntas#2": variantList("¿Qué prefieres?",
    dilemma(QUE_PREFIERES, "siempre lleva cargador", ["sky", "saffron"])),
  "/juegos/quien-es-mas-probable/preguntas#2": variantList("¿Quién es más probable…?", rows("saffron",
    texts(QUIEN_ES_MAS_PROBABLE, "hable con el gato", "apps del móvil por colores", "14.000 fotos")
      .map(row => "…" + row.text.slice(QUIEN_OPENING.length)))),
  "/juegos/verdad-o-reto/preguntas-y-retos#2": variantList("Verdad o reto", {
    kind: "versus", cards: ["sky", "saffron"],
    options: [
      { label: "Verdad", ...texts(VERDADES, "fondo de pantalla")[0] },
      { label: "Reto", ...texts(RETOS, "mucho aura")[0] },
    ],
  }),
  "/juegos-para-2-personas#2": variantList("Juegos para dos", rows("cream", [
    { text: "El peaje", note: "Al mejor de tres" },
    { text: "¿Qué prefieres?", note: "Adivina qué elegirá el otro" },
    { text: "En la onda", note: "En cooperativo" },
  ])),
  "/juegos/el-impostor/palabras#2": variantList("Palabras para El impostor",
    rows("cream", [word("Champiñón"), word("Palomitas"), word("Acordeón")])),
  "/juegos/conversaciones-a-dos/preguntas#2": variantList("Preguntas para conocerse en pareja", rows("cream",
    ["comida de otro país", "te costó meses aprender"].map(fragment => pick(Object.values(QUESTIONS).flat(), entry => entry, fragment)))),
  "/juegos/que-prefieres/preguntas-para-parejas#2": variantList("¿Qué prefieres? En pareja",
    dilemma(DILEMMA_LISTS.parejas, "Ligar solo por audios", ["cream", "sky"])),
  "/juegos-rapidos-para-previas#2": variantList("Juegos rápidos para la previa", rows("saffron", [
    { text: "3 en 5", note: "Turnos de cinco segundos" },
    { text: "La bomba", note: "Hasta que explota la mecha" },
    { text: "Mayor o menor", note: "Rachas de segundos" },
  ])),
  "/juegos/paranoia/preguntas#2": variantList("Preguntas de Paranoia",
    rows("saffron", texts(PREGUNTAS_PARANOIA, "la playlist más delulu", "el ick más absurdo", "el ex más majo"))),
  "/juegos/palabras-prohibidas/tarjetas#2": variantList("Palabras prohibidas",
    (({ palabra, prohibidas }) => ({ kind: "forbidden", word: palabra, banned: prohibidas }) as const)(pick(TARJETAS, card => card.palabra, "Helado"))),
  "/juegos/la-bomba/categorias#2": variantList("Categorías de La bomba",
    rows("cream", texts(CATEGORIAS_BOMBA, "no bajar la basura", "mientras gira el microondas", "a un pez"))),
  "/preguntas-para-conocer-a-tus-amigos#2": variantList("Preguntas para conocer a tus amigos", rows("saffron", [
    "¿Qué pequeño lujo cotidiano no te da ninguna pereza permitirte?",
    "¿En qué momento del día notas que te rinde más la cabeza?",
  ])),
  "/en/games/would-you-rather/questions#2": variantList("Would You Rather", (() => {
    const [a, b] = pick(englishDecks["would-you-rather"], entry => entry[0], "red light");
    return { kind: "versus", options: [{ text: a }, { text: b }], cards: ["sky", "cream"] } as const;
  })()),
  "/en/games/never-have-i-ever/questions#2": variantList("Never Have I Ever", rows("cream",
    ["glass door", "flat ground"].map(fragment => pick(englishDecks["never-have-i-ever"], entry => entry, fragment)))),
  "/en/games/truth-or-dare/questions-and-dares#2": variantList("Truth or Dare", {
    kind: "versus", cards: ["saffron", "sky"],
    options: [
      { label: "Truth", text: pick(Truth, entry => entry, "oddly competitive") },
      { label: "Dare", text: englishDare("one foot with your eyes closed") },
    ],
  }),
  "/en/games/imposter/words#2": variantList("Imposter game words",
    rows("cream", ["Lighthouse", "Laundromat", "Hammock"].map(fragment => pick(englishDecks.imposter, entry => entry, fragment)))),
  "/en/games/most-likely-to/questions#2": variantList("Most Likely To", rows("saffron",
    ["where they parked", "a shortcut"].map(fragment => pick(englishDecks["most-likely-to"], entry => entry, fragment)))),
  "/en/couples-games-at-home#valentines": variantList("Valentine's Day at home", rows("cream", [
    { text: "Would You Rather", note: "Guess your partner's vote" },
    { text: "Truth or Dare", note: "Skip any card in one tap" },
    { text: "Never Have I Ever", note: "Best of five fingers" },
  ])),
  "/en/games/would-you-rather/questions#valentines": variantList("Valentine's Would You Rather", (() => {
    const [a, b] = pick(englishDecks["would-you-rather"], entry => entry[0], "Plan every stop");
    return { kind: "versus", options: [{ text: a }, { text: b }], cards: ["saffron", "sky"] } as const;
  })()),
  "/recomendador-de-juegos#2": variantList("¿A qué jugamos?", rows("saffron", [
    { text: "Dos en el sofá", note: "¿Qué prefieres? o Conversaciones a dos" },
    { text: "Seis con media hora", note: "¿Quién es más probable? o En la onda" },
    { text: "Nueve antes de salir", note: "Yo nunca, La bomba o 3 en 5" },
  ])),
  "/juegos/conversaciones-a-dos#2": variantList("Conversaciones a dos", rows("cream", [
    { text: pick(QUESTIONS["romper-el-hielo"], entry => entry, "plato de tu casa"), note: "Para romper el hielo" },
    { text: pick(QUESTIONS["mas-a-fondo"], entry => entry, "decisión que te daba miedo"), note: "Más a fondo" },
  ])),
  "/juegos/en-la-onda#2": variantList("En la onda", { kind: "scales", scales: ["Infravalorado", "Main character", "Plan de domingo"].map(scale) }),
  "/juegos-para-despedidas-de-soltera-y-soltero#2": variantList("Juegos para despedidas", rows("cream", [
    ...texts(PREGUNTAS_PARANOIA, "discurso de boda", "cinco amigos nuevos"),
    { text: pick(QUIEN_ES_MAS_PROBABLE, entry => entry.texto, "vuelva con un número nuevo").texto },
  ])),
  "/juegos-para-grupos-grandes#2": variantList("Juegos para grupos grandes", rows("saffron", [
    { text: "La bomba", note: "El móvil cambia de manos cada pocos segundos" },
    { text: "Palabras prohibidas", note: "Por equipos, da igual cuántos seáis" },
    { text: "¿Quién es más probable?", note: "Todos señalan a la vez" },
  ])),
  "/en/party-games-for-adults#2": variantList("Party games for adults", rows("saffron", [
    pick(englishDecks["most-likely-to"], entry => entry, "4% battery"),
    pick(englishDecks["never-have-i-ever"], entry => entry, "fifty browser tabs"),
  ])),
  "/en/house-party-games#2": variantList("House party games", rows("cream", [
    { text: "Most Likely To", note: "Works standing around the kitchen" },
    { text: "Imposter", note: "One-word clues, then a vote" },
    { text: "Never Have I Ever", note: "Late arrivals join on the next card" },
  ])),
  "/en/couples-games-at-home#2": variantList("Couples games at home", (() => {
    const [a, b] = pick(englishDecks["would-you-rather"], entry => entry[0], "next door to your best friend");
    return { kind: "versus", options: [{ text: a }, { text: b }], cards: ["sky", "saffron"] } as const;
  })()),
  "/en/icebreaker-games#2": variantList("Icebreaker games", rows("cream", [
    { text: "Would You Rather", note: "Vote first, explain if you want" },
    { text: "Imposter", note: "One clue per turn" },
    { text: "Never Have I Ever", note: "Everyday habits, not secrets" },
  ])),
  "/en/games#2": variantList("Party games for one phone", rows("saffron",
    (["imposter", "most-likely-to", "would-you-rather"] as const).map(slug => ({
      text: gameCopy[slug].name, note: formatPlayers(getGame(englishGameRoute(slug)!.spanish), "en"),
    })))),
  "/en/games/couples-questions/questions#valentines": variantList("Valentine's questions for couples", rows("cream",
    coupleQuestions("For Couples", "happily repeat exactly", "before next Valentine's Day"))),
  "/en/games/five-second-rule/categories#valentines": variantList("5 second game for Valentine's", rows("saffron",
    nameThree("gifts that would go badly", "romantic movies", "in a Valentine's card"))),
  "/en/games/most-likely-to#2": variantList("How to play Most Likely To", rows("cream", [
    { text: "Read the card", note: "Out loud, to the whole room" },
    { text: "Count down", note: "Three seconds, nobody points" },
    { text: "Point at once", note: "At yourself, if it fits" },
  ])),
  "/en/games/couples-questions#valentines": variantList("Valentine's night in", rows("saffron", [
    { text: "Pick For Couples", note: "Questions about the two of you" },
    { text: "Both answer", note: "Then compare what you said" },
    { text: "Skip any card", note: "No need to explain why" },
  ])),
  "/en/games/imposter#2": variantList("Fair clues for Imposter", rows("cream", [
    { text: pick(englishDecks.imposter, entry => entry, "Lighthouse"), note: "Say coast, not tall tower" },
    { text: pick(englishDecks.imposter, entry => entry, "Origami"), note: "Say crane, not paper" },
    { text: pick(englishDecks.imposter, entry => entry, "Laundromat"), note: "Say quarters, not washing" },
  ])),
  "/en/games/would-you-rather#2": variantList("Would You Rather, in secret", rows("saffron", [
    { text: "Pass and vote", note: "Nobody sees your screen" },
    { text: "Show the split", note: "The percentage on each side" },
    { text: "Ask the minority", note: "One sentence, then the next card" },
  ])),
  "/en/games/five-second-rule#2": variantList("Name 3 in 5 Seconds", rows("cream",
    nameThree("pizza toppings", "rhyme with cat", "in a junk drawer"))),
  "/en/games/couples-questions/questions#2": variantList("Icebreaker questions", rows("saffron",
    coupleQuestions("Icebreakers", "refused to eat as a kid", "straight back to being a kid"))),
  "/en/games/never-have-i-ever#2": variantList("Never Have I Ever rules", rows("cream", [
    { text: "Five fingers up", note: "Your hand keeps the score" },
    { text: "Drop one", note: "If you've done what it says" },
    { text: "Tell the story", note: "Or just smile and say nothing" },
  ])),
  "/en/couples-games-at-home#3": variantList("Truth or Dare for two", {
    kind: "versus", cards: ["cream", "saffron"],
    options: [
      { label: "Truth", text: englishTruth("most awkward first-date") },
      { label: "Dare", text: englishDare("messiest burger") },
    ],
  }),
  "/en/games/truth-or-dare#2": variantList("Truth or Dare house rules", rows("saffron", [
    { text: "Tap Pass", note: "No penalty on any card" },
    { text: "Two truths, max", note: "Then your turn is a dare" },
    { text: "The room judges", note: "Half-hearted dares get a retry" },
  ])),
  "/en/games/most-likely-to/questions#3": variantList("Who's most likely to…", rows("cream",
    mostLikely("send a screenshot", "single thumbs-up", "99 unread emails"))),
  "/en/games/five-second-rule/categories#2": variantList("5 second game categories", rows("cream",
    nameThree("names for a goldfish", "a dog would say", "on a Monday morning"))),
  "/en/games/would-you-rather/questions#3": variantList("Would You Rather: food", englishDilemma("Give up garlic", ["saffron", "cream"])),
  "/en/icebreaker-games#3": variantList("Icebreaker for a new group", englishDilemma("Give up playlists", ["sky", "cream"])),
  "/en/games/imposter/words#3": variantList("Easy Imposter words", rows("saffron",
    ["Popcorn", "Umbrella", "Penguin"].map(fragment => pick(englishDecks.imposter, entry => entry, fragment)))),
  "/en/games/never-have-i-ever/questions#3": variantList("Never have I ever…", rows("saffron",
    neverHave("sent 'sounds good'", "muted a group chat", "internet froze"))),
  "/en/games/couples-questions#2": variantList("A question game in three levels", rows("cream", [
    { text: "Icebreakers", note: "First dates, friends of friends" },
    { text: "Go Deeper", note: "Once you know the basics" },
    { text: "For Couples", note: "Just the two of you" },
  ])),
  "/en/party-games-for-adults#3": variantList("Party games: what to play when", rows("cream", [
    { text: "Imposter", note: "First, round the table" },
    { text: "Most Likely To", note: "While you're all still sitting" },
    { text: "Would You Rather", note: "When the room splits into chats" },
  ])),
  "/en/games/truth-or-dare/questions-and-dares#3": variantList("Truth or Dare", {
    kind: "versus", cards: ["sky", "saffron"],
    options: [
      { label: "Truth", text: englishTruth("everyday adult skill") },
      { label: "Dare", text: englishDare("fitted bedsheet") },
    ],
  }),
  "/en/games/would-you-rather/questions#4": variantList("Would You Rather: powers", englishDilemma("teleport only to places", ["cream", "sky"])),
  "/en/house-party-games#3": variantList("Games for a full living room", rows("saffron", [
    { text: "One reader", note: "The phone stays in one place" },
    { text: "All answer", note: "Point, or drop a finger" },
    { text: "Dares later", note: "After two quick rounds" },
  ])),
  "/en/games/most-likely-to/questions#4": variantList("Who's most likely to…", rows("saffron",
    mostLikely("eat half your fries", "burn water", "order dessert"))),
  "/en/games/five-second-rule/categories#3": variantList("5 second game: dating", rows("saffron",
    nameThree("red flags", "polite ways to end a date", "nicknames couples use"))),
  "/en/games/couples-questions/questions#3": variantList("Deeper questions to ask", rows("cream",
    coupleQuestions("Go Deeper", "a risk you didn't take", "last surprise yourself"))),
  "/en/games/imposter/words#4": variantList("Harder Imposter words", rows("cream",
    ["Matinee", "Observatory", "Gondola"].map(fragment => pick(englishDecks.imposter, entry => entry, fragment)))),
  "/en/games/never-have-i-ever/questions#4": variantList("Never have I ever…", rows("cream",
    neverHave("gotten lost in a city", "way too many outfits", "the wrong car"))),
  "/en/games/truth-or-dare/questions-and-dares#4": variantList("Truths about the room", rows("cream", [
    englishTruth("worst roommate"), englishTruth("best straight face"),
  ])),
  "/en/games/would-you-rather/questions#5": variantList("Would You Rather: home", englishDilemma("cozy cabin", ["sky", "saffron"])),
  "/en/games/imposter#3": variantList("When you're the imposter", rows("saffron", [
    { text: "Listen first", note: "Borrow from earlier clues" },
    { text: "Stay vague", note: "Summer or weekend often fit" },
    { text: "Don't pause", note: "It gives you away" },
  ])),
  "/en/games/most-likely-to/questions#5": variantList("Who's most likely to…", rows("cream",
    mostLikely("start a podcast", "voted off a reality show", "wrong tour group"))),
  "/en/games/five-second-rule#3": variantList("5 second game in teams", rows("saffron", [
    { text: "Two teams", note: "Set the game to 2 players" },
    { text: "Take turns", note: "A new person every time" },
    { text: "No helping", note: "Once the clock is running" },
  ])),
};

export function pinArt(pin: Pin): PinArt {
  const art = pin.variant ? VARIANT_ART[`${pin.path}#${pin.variant}`] : artByPath.get(pin.path);
  if (!art) throw new Error(`Pinterest pin without artwork: ${pin.slug}`);
  return art;
}
