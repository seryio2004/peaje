import { GAMES, contentPagePath, gamePath } from "./games";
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
  "/": { title: "Juegos para previas con un solo móvil, gratis", description: "Elige juego para la previa según cuántos sois y el ambiente: El Peaje, El impostor, Yo nunca, Verdad o reto y más, gratis y con un solo móvil.", label: "Inicio" },
  "/juegos": { title: "Todos los juegos para previas y quedadas", description: "Catálogo de juegos para previas y quedadas en casa: filtra por número de jugadores y ambiente, consulta las reglas y juega con un solo móvil.", label: "Juegos" },
  "/compartir": { title: "Compartir El Peaje por QR y enlace", description: "Invita a otra persona con el QR o el enlace de El Peaje. Aprende qué se comparte y cómo abrir una partida independiente desde otro móvil.", label: "Compartir" },
  "/jugar": { title: "Jugar a El Peaje online gratis", description: "Empieza una partida gratis de El Peaje en el navegador. Elige modo y dificultad y juega con 52 cartas, solo, en pareja o en grupo, sin registro.", label: "Jugar a El Peaje", parent: "/juegos/el-peaje" },
  "/como-jugar": { title: "Cómo jugar a El Peaje: reglas de cartas y peajes", description: "Aprende las reglas de El Peaje: predice las cartas, avanza por la ruta, resuelve los peajes y descubre cuándo termina la partida.", label: "Reglas de El Peaje", parent: "/juegos/el-peaje" },
  "/previa": { title: "Cartas para la previa: El Peaje online gratis", description: "Organiza una partida gratis de El Peaje para la previa: reglas rápidas, modos para grupos y peajes con puntos, preguntas o retos que decide el grupo.", label: "El Peaje en la previa", parent: "/juegos/el-peaje" },
  "/castigos-para-previas": { title: "Castigos y retos para previas: ideas sin preparar", description: "Retos y pruebas para previas que se cumplen en la mesa: una tabla del 2 al as, ideas para romper el hielo y una regla para quien llega tarde.", label: "Retos para previas" },
  "/modos-de-juego": { title: "Modos de El Peaje: cuál elegir según los jugadores", description: "Compara los seis modos de El Peaje, incluido La patata para grupos de 3 a 8 personas, elige dificultad y organiza la sesión con variantes de mesa.", label: "Modos de El Peaje", parent: "/juegos/el-peaje" },
  "/preguntas-frecuentes": { title: "Preguntas frecuentes sobre El Peaje", description: "Resuelve tus dudas sobre las cartas, los jugadores, los peajes, el final de partida y la privacidad de El Peaje.", label: "Preguntas sobre El Peaje", parent: "/juegos/el-peaje" },
  "/sobre-el-juego": { title: "Qué es El Peaje: juegos para previas sin registro", description: "Conoce el propósito de El Peaje: un sitio de juegos para previas y quedadas con un solo móvil, gratis y sin registro, y cómo está hecho.", label: "Sobre el sitio" },
  "/probabilidades": { title: "Probabilidades en El Peaje", description: "Consulta los trece valores de mayor o menor, el riesgo de empate y cómo cambian las probabilidades al retirar cartas conocidas de la baraja de El Peaje.", label: "Probabilidades", parent: "/juegos/el-peaje" },
  "/estrategia": { title: "Estrategia y decisiones en El Peaje", description: "Aprende a decidir con cartas centrales y extremas, interpretar el historial y entender el coste de fallar o cruzar un peaje en cada modo de El Peaje.", label: "Estrategia", parent: "/juegos/el-peaje" },
  "/contacto": { title: "Contacto", description: "Consulta cómo comunicar errores, dudas o sugerencias sobre El Peaje y sus juegos para previas.", label: "Contacto" },
  "/privacidad": { title: "Privacidad", description: "Conoce qué datos utiliza El Peaje, cómo funciona la analítica opcional y cómo gestionar tus preferencias de privacidad.", label: "Privacidad" },
  "/cookies": { title: "Cookies y preferencias de privacidad", description: "Consulta el almacenamiento que usan los juegos de El Peaje en tu navegador, acepta o rechaza la analítica opcional y cambia tu elección cuando quieras.", label: "Cookies" },
  "/aviso-legal": { title: "Aviso legal", description: "Información sobre el sitio El Peaje, el uso del contenido y sus condiciones de utilización.", label: "Aviso legal" },
} as const satisfies Record<string, SitePage>;
export type StaticPath = keyof typeof STATIC_PAGES;
export type SitePath = StaticPath | GamePath | SituationPath;

const GAME_PAGES: Record<GamePath, SitePage> = Object.fromEntries(GAMES.flatMap(game => [
  [gamePath(game.slug), { title: game.seo.title, description: game.seo.description, label: game.name, parent: "/juegos" }],
  ...(game.contentPages ?? []).map(page => [contentPagePath(game.slug, page.slug), { title: page.title, description: page.description, label: page.label, parent: gamePath(game.slug) }]),
]));

/** Situation pages (`/juegos-para-…/`) come from lib/situations.ts. */
const SITUATION_PAGES: Record<string, SitePage> = Object.fromEntries(SITUATIONS.map(situation => [situationPath(situation.slug), { title: situation.title, description: situation.description, label: situation.label, parent: "/juegos" }]));

export const SITE_PAGES: Readonly<Record<string, SitePage>> & typeof STATIC_PAGES = { ...STATIC_PAGES, ...GAME_PAGES, ...SITUATION_PAGES };
export const SITE_PATHS = Object.keys(SITE_PAGES) as SitePath[];

export function sitePage(path: SitePath): SitePage {
  const page = SITE_PAGES[path];
  if (!page) throw new Error("Unregistered route: " + path + ". Add it to lib/site-routes.ts or to the game's meta.ts contentPages.");
  return page;
}
export function isSitePath(path: string): path is SitePath {
  return path in SITE_PAGES;
}

export const HEADER_PATHS: SitePath[] = ["/", "/juegos", "/juegos/el-peaje", "/jugar", "/castigos-para-previas"];
export const FOOTER_GROUPS: { title: string; paths: SitePath[] }[] = [
  { title: "Juegos", paths: GAMES.map(game => gamePath(game.slug)) },
  { title: "Según el plan", paths: SITUATIONS.map(situation => situationPath(situation.slug)) },
  { title: "Guías de El Peaje", paths: ["/jugar", "/como-jugar", "/modos-de-juego", "/probabilidades", "/estrategia", "/preguntas-frecuentes", "/previa"] },
  { title: "El sitio", paths: ["/castigos-para-previas", "/compartir", "/sobre-el-juego", "/contacto", "/privacidad", "/cookies", "/aviso-legal"] },
];
