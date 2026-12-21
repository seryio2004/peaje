import { contentPagePath, getGame, relatedGames, type GameMeta } from "./games";
import { getSituation, situationPath, situationsForGame, type SituationSlug } from "./situations";

export type ReadingLink = { href: string; label: string };

export function listLink(game: GameMeta, slug = game.contentPages?.[0]?.slug): ReadingLink[] {
  const page = game.contentPages?.find(candidate => candidate.slug === slug);
  return page ? [{ href: contentPagePath(game.slug, page.slug), label: page.title }] : [];
}

export function situationLink(slug: SituationSlug): ReadingLink {
  return { href: situationPath(slug), label: getSituation(slug).h1 };
}

export function guideReading(path: string): ReadingLink[] {
  if (path === "/modos-de-juego") {
    return [...listLink(getGame("la-bomba")), situationLink("juegos-para-grupos-grandes")];
  }
  if (path === "/sobre-el-juego" || path === "/previa") {
    return [...listLink(getGame("yo-nunca")), situationLink("juegos-para-fiestas-en-casa")];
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
    return [...other, situationLink("juegos-para-parejas-en-casa")];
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

  return [...otherList, ...(related ? [situationLink(related.slug)] : [])];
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
