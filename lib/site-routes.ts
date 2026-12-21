import { EDITORIAL_LIST_PAGES, EDITORIAL_LIST_PATHS } from "./editorial-lists";
import { ENGLISH_CATALOG_PAGES } from "./english-catalog-routes";
import { GAMES, giftDraw, contentPagePath, gamePath } from "./games";
import { RECOMMENDER_PAGE } from "./recommender-page";
import { SITUATIONS, situationPath, type SituationPath } from "./situations";

/**
 * Route registry. Stable URLs: changing a label does not rename a route.
 * Game pages (`/juegos/<slug>`) and their content pages are generated from the
 * catalog in `lib/games`, so adding a game never edits this file.
 * `parent` builds the visible breadcrumb and its BreadcrumbList.
 */
/** `parent` must be a registered path; breadcrumbTrail() throws otherwise (checked by tests and the build). */
export type SitePage = { title: string; description: string; label: string; parent?: `/${string}` };
export type GamePath = `/juegos/${string}`;

const STATIC_PAGES = {
  "/": { title: "Juegos para previas con un solo móvil", description: "Elige juegos para previas con amigos gratis, sin registro y con un solo móvil: recomendador según cuántos sois y el tono para El impostor, Yo nunca y más.", label: "Inicio" },
  "/juegos": { title: "Juegos para quedadas con amigos", description: "Catálogo de juegos para quedadas con amigos en casa: gratis, sin registro y con un solo móvil. Filtra por número de jugadores, ambiente y duración.", label: "Juegos" },
  "/recomendador-de-juegos": { title: RECOMMENDER_PAGE.title, description: RECOMMENDER_PAGE.description, label: "Recomendador de juegos" },
  "/compartir": { title: "Compartir El Peaje por QR o enlace", description: "Comparte El Peaje por QR o enlace con tus amigos en segundos: abre el sitio gratis y sin registro en otro móvil para empezar una partida independiente.", label: "Compartir" },
  "/jugar": { title: "Jugar a El Peaje online gratis", description: "Empieza una partida gratis de El Peaje en el navegador. Elige modo y dificultad y juega con 52 cartas, solo, en pareja o en grupo, sin registro.", label: "Jugar a El Peaje", parent: "/juegos/el-peaje" },
  "/juegos-de-beber": { title: "El Peaje: juego de beber con cartas online gratis", description: "El peaje, el juego de beber con cartas de siempre, en un solo móvil: predice mayor o menor, roja o negra y el palo, y paga cada fallo y cada peaje. Gratis.", label: "El Peaje como juego de beber", parent: "/juegos/el-peaje" },
  "/como-jugar": { title: "Cómo jugar a El Peaje: reglas paso a paso", description: "Reglas de El Peaje con baraja de 52 cartas: predicciones de mayor o menor, empates, retrocesos en los peajes y cómo se gana la partida en un solo móvil.", label: "Reglas de El Peaje", parent: "/juegos/el-peaje" },
  "/previa": { title: "Cartas para previas online: juega a El Peaje", description: "Juego de cartas para previas gratis y sin registro con un solo móvil: juega a El Peaje de 3 a 8 personas en modo La patata y acuerda retos en cada cruce.", label: "El Peaje en la previa", parent: "/juegos/el-peaje" },
  "/castigos-para-previas": { title: "Retos y castigos divertidos para previas", description: "Ideas de castigos y retos para previas en casa: tabla del 2 al as para sortear pruebas graciosas en la mesa, sin material y aptas para cualquier juego.", label: "Retos para previas" },
  "/como-organizar-una-previa-en-casa": { title: "Cómo organizar una previa en casa", description: "Guía para organizar una previa en casa antes de salir: espacio, picoteo, música, horarios y qué juego con un solo móvil encaja en cada fase de la noche.", label: "Organizar una previa" },
  "/juegos-sin-material": { title: "Juegos sin material para jugar con amigos", description: "Juegos en grupo sin cartas, tablero ni papel: dinámicas con un solo móvil y reglas para jugar de memoria en cualquier quedada, piso, viaje o sobremesa.", label: "Juegos sin material" },
  "/como-elegir-juegos-para-un-grupo": { title: "Cómo elegir juegos según el grupo", description: "Cómo elegir juego para una quedada según cuántos sois, si os conocéis, la energía y el tiempo disponible, con tabla de decisión y enlaces al recomendador.", label: "Cómo elegir juego" },
  "/preguntas-para-conocer-a-tus-amigos": { title: "Preguntas para conocer mejor a tus amigos", description: "80 preguntas originales para conocer mejor a tus amigos, en cuatro niveles y con repreguntas para conversar en casa o en una quedada sin incomodar a nadie.", label: "Preguntas para conocer amigos" },
  ...EDITORIAL_LIST_PAGES,
  "/modos-de-juego": { title: "Modos de juego de El Peaje: de 1 a 8 jugadores", description: "Compara los seis modos de El Peaje online gratis: Clásico, Por puntos, Cooperativo, Turnos rápidos para 2, Peaje seguro y La patata para grupos de 3 a 8.", label: "Modos de El Peaje", parent: "/juegos/el-peaje" },
  "/preguntas-frecuentes": { title: "Preguntas frecuentes de El Peaje: reglas y dudas", description: "Respuestas rápidas sobre El Peaje: qué pasa con los empates, cuánto vale el as, cómo funcionan los peajes en La patata y qué datos guarda tu navegador.", label: "Preguntas sobre El Peaje", parent: "/juegos/el-peaje" },
  "/sobre-el-juego": { title: "Qué es El Peaje: juego de cartas y catálogo para previas", description: "Qué es El Peaje, quién mantiene el proyecto y cómo funciona este sitio gratuito de cartas y juegos para previas con un solo móvil, sin registro.", label: "Sobre el sitio" },
  "/probabilidades": { title: "Probabilidades de las cartas en El Peaje", description: "Tabla de probabilidades de las cartas en El Peaje: aciertos de mayor y menor por valor, probabilidad de empate y cómo cambian las opciones al retirar cartas.", label: "Probabilidades", parent: "/juegos/el-peaje" },
  "/estrategia": { title: "Estrategia de El Peaje: decisiones de cartas", description: "Estrategia y consejos para jugar a El Peaje de cartas: qué elegir con cartas extremas o centrales, cómo usar el historial y cómo gestionar cada peaje.", label: "Estrategia", parent: "/juegos/el-peaje" },
  "/contacto": { title: "Contacto de El Peaje", description: "Contacta con El Peaje para reportar un error, proponer mejoras o resolver dudas sobre el juego de cartas y los juegos para previas.", label: "Contacto" },
  "/privacidad": { title: "Privacidad en El Peaje", description: "Política de privacidad de El Peaje: qué datos se guardan solo en tu navegador, cómo funciona la analítica opcional y cómo ejercer tus derechos.", label: "Privacidad" },
  "/cookies": { title: "Cookies y preferencias en El Peaje", description: "Consulta qué guarda El Peaje en tu navegador, gestiona las preferencias de cookies y analítica opcional y cambia tu elección en cualquier momento.", label: "Cookies" },
  "/aviso-legal": { title: "Aviso legal de El Peaje", description: "Aviso legal de El Peaje: titularidad del sitio, condiciones de uso de los juegos para previas y responsabilidad sobre los contenidos.", label: "Aviso legal" },
} as const satisfies Record<string, SitePage>;
export type StaticPath = keyof typeof STATIC_PAGES;
export type SitePath = StaticPath | GamePath | SituationPath;

const GAME_PAGES: Record<GamePath, SitePage> = Object.fromEntries([...GAMES, giftDraw].flatMap(game => [
  [gamePath(game.slug), { title: game.seo.title, description: game.seo.description, label: game.name, parent: "/juegos" }],
  ...(game.contentPages ?? []).map(page => [contentPagePath(game.slug, page.slug), { title: page.title, description: page.description, label: page.label, parent: gamePath(game.slug) }]),
]));

/** Situation pages (`/juegos-para-…/`) come from lib/situations.ts. */
const SITUATION_PAGES: Record<string, SitePage> = Object.fromEntries(SITUATIONS.map(situation => [situationPath(situation.slug), { title: situation.title, description: situation.description, label: situation.label, parent: "/juegos" }]));

export const SITE_PAGES: Readonly<Record<string, SitePage>> & typeof STATIC_PAGES = { ...STATIC_PAGES, ...GAME_PAGES, ...SITUATION_PAGES };
export const SITE_PATHS = Object.keys(SITE_PAGES) as SitePath[];

export const ENGLISH_CATALOG_PATHS = ENGLISH_CATALOG_PAGES.map(page => page.en);

export function sitePage(path: SitePath): SitePage {
  const page = SITE_PAGES[path];
  if (!page) throw new Error("Unregistered route: " + path + ". Add it to lib/site-routes.ts or to the game's meta.ts contentPages.");
  return page;
}
export function isSitePath(path: string): path is SitePath {
  return path in SITE_PAGES;
}

export const HEADER_PATHS: SitePath[] = ["/juegos", "/castigos-para-previas", "/juegos/el-peaje", "/recomendador-de-juegos"];
export const FOOTER_GROUPS: { title: string; paths: SitePath[] }[] = [
  { title: "Juegos", paths: GAMES.map(game => gamePath(game.slug)) },
  { title: "Según el plan", paths: SITUATIONS.map(situation => situationPath(situation.slug)) },
  { title: "Guías de El Peaje", paths: ["/jugar", "/como-jugar", "/modos-de-juego", "/probabilidades", "/estrategia", "/preguntas-frecuentes", "/previa"] },
  { title: "El sitio", paths: ["/recomendador-de-juegos", "/castigos-para-previas", "/como-organizar-una-previa-en-casa", "/juegos-sin-material", "/como-elegir-juegos-para-un-grupo", "/preguntas-para-conocer-a-tus-amigos", ...EDITORIAL_LIST_PATHS, "/compartir", "/sobre-el-juego", "/contacto", "/privacidad", "/cookies", "/aviso-legal"] },
];
