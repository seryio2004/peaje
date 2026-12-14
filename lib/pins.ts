import { GAMES, giftDraw, contentPagePath, gamePath } from "./games";
import { QUESTIONS } from "./games/conversaciones-a-dos/data/preguntas";
import { PALABRAS_DIMELO } from "./games/dimelo-sin-decirmelo/data/palabras";
import { IMPOSTOR_CATEGORIES } from "./games/el-impostor/logic";
import { EN_LA_FRENTE_PACKS } from "./games/en-la-frente/data/packs";
import { ESCALAS } from "./games/en-la-onda/data/escalas";
import { CATEGORIAS_BOMBA } from "./games/la-bomba/data/categorias";
import { TARJETAS } from "./games/palabras-prohibidas/data/tarjetas";
import { PREGUNTAS_PARANOIA } from "./games/paranoia/data/preguntas";
import { QUE_PREFIERES } from "./games/que-prefieres/data/dilemas";
import { QUIEN_ES_MAS_PROBABLE } from "./games/quien-es-mas-probable/data/preguntas";
import { CATEGORIAS_TRES } from "./games/tres-en-cinco/data/categorias";
import { RETOS } from "./games/verdad-o-reto/data/retos";
import { VERDADES } from "./games/verdad-o-reto/data/verdades";
import { YO_NUNCA } from "./games/yo-nunca/data/frases";
import { PIN_ORDER, PIN_ORDER_EN } from "./pinterest-order";
import { ENGLISH_CATALOG_PAGES } from "./english-catalog-routes";
import { SITE_PAGES } from "./site-routes";

export const PINTEREST_ORIGIN = "https://elpejae.com";
export const PIN_FEED_PATH = "/pinterest.xml";
export const PIN_FEED_PATH_EN = "/pinterest-en.xml";
export const PIN_IMAGE_DIR = "/pinterest/images/";

type PinCopy = { title: string; description: string };
type PinPath = typeof PIN_ORDER[number] | typeof PIN_ORDER_EN[number];

// List counts come from the same decks that the Spanish pages render.
const listCopy: Partial<Record<PinPath, readonly [string, string]>> = {
  "/juegos/el-impostor/palabras": [
    `${IMPOSTOR_CATEGORIES.reduce((sum, pack) => sum + pack.words.length, 0)} palabras para El impostor`,
    "De croqueta a gazpacho. Cada palabra tiene una pista para quien quiera jugar en modo fácil.",
  ],
  "/juegos/yo-nunca/frases": [
    `${YO_NUNCA.length} frases de Yo nunca para amigos`,
    "Del «jajaja» con cara seria a los cinco minutos más de sueño. Leed por turnos y contad quién lo ha hecho.",
  ],
  "/juegos/quien-es-mas-probable/preguntas": [
    `${QUIEN_ES_MAS_PROBABLE.length} preguntas de ¿Quién es más probable?`,
    "Leed una pregunta y señalad a la persona del grupo que encaje. Hay preguntas tranquilas, de risas y atrevidas.",
  ],
  "/juegos/que-prefieres/preguntas": [
    `${QUE_PREFIERES.length} preguntas de ¿Qué prefieres?`,
    "¿Dormir con calcetines o con un pie fuera de la sábana? Elegid una opción y comparad los votos.",
  ],
  "/juegos/verdad-o-reto/preguntas-y-retos": [
    `${VERDADES.length} preguntas y ${RETOS.length} retos para Verdad o reto`,
    "Leed las tarjetas por turnos. Los retos duran menos de un minuto y se pueden hacer en el salón.",
  ],
  "/juegos/palabras-prohibidas/tarjetas": [
    `${TARJETAS.length} tarjetas de Palabras prohibidas`,
    "Describid la palabra de la tarjeta sin usar las pistas vetadas. Podéis copiar las tarjetas o jugar con el móvil.",
  ],
  "/juegos/la-bomba/categorias": [
    `${CATEGORIAS_BOMBA.length} categorías para jugar a La bomba`,
    "Decid una palabra de la categoría y pasad el móvil antes de que suene la bomba.",
  ],
  "/juegos/tres-en-cinco/categorias": [
    `${CATEGORIAS_TRES.length} categorías para jugar a 3 en 5`,
    "Decid tres respuestas de la categoría antes de que se agoten los cinco segundos. Cada tarjeta trae ejemplos.",
  ],
  "/juegos/en-la-frente/palabras": [
    `${EN_LA_FRENTE_PACKS.reduce((sum, pack) => sum + pack.palabras.length, 0)} palabras para jugar a En la frente`,
    "Elegid un tema como comida o animales. Quien lleva el móvil en la frente adivina la palabra con las pistas del grupo.",
  ],
  "/juegos/en-la-onda/escalas": [
    `${ESCALAS.length} escalas para jugar a En la onda`,
    "Cada escala trae ejemplos de pistas. Dad una y dejad que el equipo decida dónde colocar la aguja.",
  ],
  "/juegos/paranoia/preguntas": [
    `${PREGUNTAS_PARANOIA.length} preguntas para jugar a Paranoia`,
    "Susurrad la pregunta y decid la respuesta en voz alta. La moneda decide si el resto se entera de lo que se preguntó.",
  ],
  "/juegos/dimelo-sin-decirmelo/palabras": [
    `${PALABRAS_DIMELO.length} palabras para Dímelo sin decírmelo`,
    "Haced mímica por equipos con las restricciones de la lista. El equipo tiene que acertar la palabra antes de que acabe el turno.",
  ],
  "/juegos/conversaciones-a-dos/preguntas": [
    `${Object.values(QUESTIONS).reduce((sum, questions) => sum + questions.length, 0)} preguntas para conocerse en pareja`,
    "Elegid un nivel y leed una pregunta por turno. Podéis saltar cualquiera y seguir hablando de la que os dé conversación.",
  ],
};

const catalog = new Map<string, PinCopy>(Object.entries(SITE_PAGES));
for (const page of ENGLISH_CATALOG_PAGES) catalog.set(page.en.slice(0, -1), page);

// Keep the original game summaries and list descriptions in the published feed.
for (const game of [...GAMES, giftDraw]) {
  catalog.set(gamePath(game.slug), { title: game.seo.title, description: game.summary });
  for (const page of game.contentPages ?? []) {
    catalog.set(contentPagePath(game.slug, page.slug), page);
  }
}

export const PINS = [...PIN_ORDER, ...PIN_ORDER_EN].map(path => {
  const page = catalog.get(path);
  if (!page) throw new Error(`Unknown Pinterest destination: ${path}`);
  const [title, description] = listCopy[path] ?? [page.title, page.description];
  const slug = path.slice(1).replaceAll("/", "--");
  const url = new URL(path + "/", PINTEREST_ORIGIN);
  const guid = url.href;
  url.search = new URLSearchParams({
    utm_source: "pinterest",
    utm_medium: "social",
    utm_campaign: slug,
  }).toString();
  return { path, language: path.startsWith("/en/") ? "en" : "es", slug, title, description, guid, url: url.href, image: `${PIN_IMAGE_DIR}${slug}.png` };
});

export type Pin = (typeof PINS)[number];
