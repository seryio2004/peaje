import { englishGameRoute } from "../english-catalog-routes";
import { gameCopy } from "../translations/catalog-en/content";
import { englishDecks } from "../translations/catalog-en/decks";
import { ENGLISH_SITUATIONS } from "../translations/catalog-en/situations";
import { formatPlayers, GAMES, getGame, giftDraw, gamePath, contentPagePath } from "../games";
import { QUESTIONS } from "../games/conversaciones-a-dos/data/preguntas";
import { PALABRAS_DIMELO } from "../games/dimelo-sin-decirmelo/data/palabras";
import { RESTRICCIONES_DIMELO } from "../games/dimelo-sin-decirmelo/data/restricciones";
import { COMODINES_CATEGORIA } from "../games/el-impostor/data/comodines";
import { IMPOSTOR_PACKS } from "../games/el-impostor/data/palabras";
import { EN_LA_FRENTE_PACKS } from "../games/en-la-frente/data/packs";
import { ESCALAS } from "../games/en-la-onda/data/escalas";
import { CATEGORIAS_BOMBA } from "../games/la-bomba/data/categorias";
import { TARJETAS } from "../games/palabras-prohibidas/data/tarjetas";
import { PREGUNTAS_PARANOIA } from "../games/paranoia/data/preguntas";
import { QUE_PREFIERES } from "../games/que-prefieres/data/dilemas";
import { DILEMMA_LISTS } from "../games/que-prefieres/lists";
import { QUIEN_ES_MAS_PROBABLE } from "../games/quien-es-mas-probable/data/preguntas";
import { CATEGORIAS_TRES } from "../games/tres-en-cinco/data/categorias";
import { RETOS } from "../games/verdad-o-reto/data/retos";
import { VERDADES } from "../games/verdad-o-reto/data/verdades";
import { YO_NUNCA } from "../games/yo-nunca/data/frases";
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
    const pin = PINS.find(candidate => new URL(candidate.guid).pathname === path + "/");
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

const [early, late] = englishDecks["would-you-rather"][0];
const { Truth, Dare } = englishDecks["truth-or-dare"];
const englishRows = (entries: readonly string[]): PinSample => ({
  kind: "rows", sheet: "saffron", rows: entries.map(text => ({ text })),
});
const englishSamples: Record<keyof typeof englishDecks, PinSample> = {
  "would-you-rather": { kind: "versus", options: [{ text: early }, { text: late }], cards: ["saffron", "sky"] },
  "never-have-i-ever": englishRows(englishDecks["never-have-i-ever"].slice(0, 2)),
  "truth-or-dare": { kind: "versus", options: [{ label: "Truth", text: Truth[0] }, { label: "Dare", text: Dare[2] }], cards: ["sky", "cream"] },
  imposter: englishRows(englishDecks.imposter.slice(0, 3)),
  "most-likely-to": englishRows(englishDecks["most-likely-to"].slice(0, 2)),
};
for (const [slug, sample] of Object.entries(englishSamples)) {
  const route = englishGameRoute(slug)!;
  const title = gameCopy[route.slug].listTitle;
  artByPath.set(route.listPath.slice(0, -1), { kind: "list", title, bold: false, sample });
}

export function pinArt(pin: Pin): PinArt {
  const art = artByPath.get(pin.path);
  if (!art) throw new Error(`Pinterest pin without artwork: ${pin.slug}`);
  return art;
}
