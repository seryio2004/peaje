import { contentPagePath, getGame, relatedGames, type GameMeta } from "./games";
import { getSituation, situationPath, situationsForGame, type SituationSlug } from "./situations";
import { EDITORIAL_LIST_PAGES, type EditorialListPath } from "./editorial-lists";

export type ReadingLink = { href: string; label: string };

export function listLink(game: GameMeta, slug = game.contentPages?.[0]?.slug): ReadingLink[] {
  const page = game.contentPages?.find(candidate => candidate.slug === slug);
  return page ? [{ href: contentPagePath(game.slug, page.slug), label: page.title }] : [];
}

export function situationLink(slug: SituationSlug): ReadingLink {
  return { href: situationPath(slug), label: getSituation(slug).h1 };
}

export function editorialListLink(path: EditorialListPath): ReadingLink {
  return { href: path, label: EDITORIAL_LIST_PAGES[path].title };
}

/** Which long editorial list continues each game's own list page. */
const GAME_LIST_GUIDES: Partial<Record<string, EditorialListPath>> = {
  "dimelo-sin-decirmelo": "/palabras-para-mimica",
  "en-la-frente": "/palabras-para-mimica",
  "verdad-o-reto": "/retos-para-amigos-en-casa",
  "conversaciones-a-dos": "/preguntas-para-conocer-a-tu-pareja",
};

/** Long editorial lists that fit each situation page, most useful first. */
const SITUATION_GUIDES: Record<SituationSlug, readonly EditorialListPath[]> = {
  "juegos-para-2-personas": ["/preguntas-para-conocer-a-tu-pareja"],
  "juegos-para-grupos-grandes": ["/palabras-para-mimica", "/retos-para-amigos-en-casa"],
  "juegos-para-romper-el-hielo": ["/ejemplos-de-dos-verdades-y-una-mentira", "/palabras-para-mimica"],
  "juegos-rapidos-para-previas": ["/retos-para-amigos-en-casa"],
  "juegos-de-preguntas-para-amigos": ["/ejemplos-de-dos-verdades-y-una-mentira", "/preguntas-para-conocer-a-tu-pareja"],
  "juegos-para-navidad": ["/palabras-para-mimica", "/ejemplos-de-dos-verdades-y-una-mentira"],
  "juegos-para-nochevieja": ["/retos-para-amigos-en-casa", "/palabras-para-mimica"],
  "juegos-para-cena-de-empresa": ["/ejemplos-de-dos-verdades-y-una-mentira", "/palabras-para-mimica"],
  "juegos-para-fiestas-en-casa": ["/retos-para-amigos-en-casa", "/palabras-para-mimica"],
  "juegos-para-cumpleanos-de-adultos": ["/retos-para-amigos-en-casa", "/ejemplos-de-dos-verdades-y-una-mentira"],
  "juegos-para-parejas-en-casa": ["/preguntas-para-conocer-a-tu-pareja"],
  "juegos-para-despedidas-de-soltera-y-soltero": ["/retos-para-amigos-en-casa", "/ejemplos-de-dos-verdades-y-una-mentira"],
};

export function situationGuides(slug: SituationSlug): ReadingLink[] {
  return SITUATION_GUIDES[slug].map(editorialListLink);
}

/** Related reading at the foot of each long editorial list: the games' lists, a sibling list and the situation. */
export function editorialListReading(path: EditorialListPath): ReadingLink[] {
  switch (path) {
    case "/palabras-para-mimica":
      return [...listLink(getGame("dimelo-sin-decirmelo")), ...listLink(getGame("en-la-frente")), editorialListLink("/retos-para-amigos-en-casa"), situationLink("juegos-para-grupos-grandes")];
    case "/ejemplos-de-dos-verdades-y-una-mentira":
      return [{ href: "/preguntas-para-conocer-a-tus-amigos", label: "Preguntas para conocer mejor a tus amigos" }, editorialListLink("/palabras-para-mimica"), situationLink("juegos-para-romper-el-hielo")];
    case "/preguntas-para-conocer-a-tu-pareja":
      return [...listLink(getGame("conversaciones-a-dos")), ...listLink(getGame("que-prefieres"), "preguntas-para-parejas"), situationLink("juegos-para-parejas-en-casa")];
    case "/retos-para-amigos-en-casa":
      return [...listLink(getGame("verdad-o-reto")), { href: "/castigos-para-previas", label: "Retos y pruebas para previas" }, editorialListLink("/palabras-para-mimica"), situationLink("juegos-para-fiestas-en-casa")];
  }
}

export function guideReading(path: string): ReadingLink[] {
  if (path === "/modos-de-juego") {
    return [...listLink(getGame("la-bomba")), situationLink("juegos-para-grupos-grandes")];
  }
  if (path === "/sobre-el-juego" || path === "/previa") {
    return [...listLink(getGame("yo-nunca")), situationLink("juegos-para-fiestas-en-casa")];
  }
  if (path === "/castigos-para-previas") {
    return [...listLink(getGame("verdad-o-reto")), editorialListLink("/retos-para-amigos-en-casa"), situationLink("juegos-rapidos-para-previas")];
  }
  return [
    ...listLink(getGame("verdad-o-reto")),
    situationLink(path === "/probabilidades" || path === "/estrategia"
      ? "juegos-para-2-personas"
      : "juegos-rapidos-para-previas"),
  ];
}

export function listReading(game: GameMeta, page: string): ReadingLink[] {
  if (game.slug === "conversaciones-a-dos" || page === "preguntas-para-parejas") {
    const other = game.slug === "conversaciones-a-dos"
      ? listLink(getGame("que-prefieres"), "preguntas-para-parejas")
      : listLink(getGame("conversaciones-a-dos"));
    return [...other, editorialListLink("/preguntas-para-conocer-a-tu-pareja"), situationLink("juegos-para-parejas-en-casa")];
  }

  const situations = situationsForGame(game.slug);
  const related = situations.find(item => item.slug === "juegos-de-preguntas-para-amigos")
    ?? situations.find(item => item.slug === "juegos-para-grupos-grandes")
    ?? situations.find(item => item.slug === "juegos-para-romper-el-hielo")
    ?? situations[0];
  const mainList = game.contentPages?.[0];

  const otherList = mainList && mainList.slug !== page
    ? listLink(game, mainList.slug)
    : relatedGames(game).flatMap(pick => listLink(pick)).slice(0, 1);

  const guide = GAME_LIST_GUIDES[game.slug];
  return [...otherList, ...(guide ? [editorialListLink(guide)] : []), ...(related ? [situationLink(related.slug)] : [])];
}

export function matchReading(game: GameMeta, next: readonly GameMeta[], players?: number | null): ReadingLink[] {
  const list = [game, ...next].flatMap(pick => listLink(pick)).slice(0, 1);
  const situations = situationsForGame(game.slug);
  const situation = players === 2 ? "juegos-para-2-personas"
    : players != null && players >= 8 ? "juegos-para-grupos-grandes"
    : situations.find(item => item.slug === "juegos-de-preguntas-para-amigos")?.slug
      ?? situations.find(item => item.slug === "juegos-para-romper-el-hielo")?.slug
      ?? "juegos-rapidos-para-previas";
  return [...list, situationLink(situation)];
}
