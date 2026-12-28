import { getGame, gamePath, contentPagePath } from "./games";
import { englishGame, catalogCopy, gameCopy, type EnglishGameSlug } from "./translations/catalog-en/content";
import { ENGLISH_SITUATIONS, englishSituationPath } from "./translations/catalog-en/situations";

/** Exact Spanish counterparts. Extra Spanish lists have no English alternate. */
const gameRoutes = {
  "would-you-rather": { spanish: "que-prefieres", spanishList: "preguntas", list: "questions" },
  "never-have-i-ever": { spanish: "yo-nunca", spanishList: "frases", list: "questions" },
  "truth-or-dare": { spanish: "verdad-o-reto", spanishList: "preguntas-y-retos", list: "questions-and-dares" },
  imposter: { spanish: "el-impostor", spanishList: "palabras", list: "words" },
  "most-likely-to": { spanish: "quien-es-mas-probable", spanishList: "preguntas", list: "questions" },
  "couples-questions": { spanish: "conversaciones-a-dos", spanishList: "preguntas", list: "questions" },
  "five-second-rule": { spanish: "tres-en-cinco", spanishList: "categorias", list: "categories" },
  "forbidden-words": { spanish: "palabras-prohibidas", spanishList: "tarjetas", list: "cards" },
  "heads-up": { spanish: "en-la-frente", spanishList: "palabras", list: "words" },
  "two-truths-and-a-lie": { spanish: "dos-verdades-y-una-mentira", spanishList: null, list: null },
  "draw-and-guess": { spanish: "adivina-el-dibujo", spanishList: "palabras", list: "words" },
} as const satisfies Record<EnglishGameSlug, { spanish: string; spanishList: string | null; list: string | null }>;

export const ENGLISH_GAME_SLUGS = Object.keys(gameRoutes) as EnglishGameSlug[];
export const ENGLISH_GAME_INDEX = "/en/games/";
export const englishGamePath = (slug: EnglishGameSlug) => `/en/games/${slug}/`;

export function englishGameRoute(slug: string) {
  if (!Object.hasOwn(gameRoutes, slug)) return undefined;
  const key = slug as EnglishGameSlug;
  const route = gameRoutes[key];
  return { ...route, slug: key, path: englishGamePath(key), listPath: route.list ? englishGamePath(key) + route.list + "/" : null };
}

export function englishGameModel(slug: EnglishGameSlug) {
  const route = englishGameRoute(slug)!;
  return englishGame(slug, getGame(route.spanish), route.path);
}

export const ENGLISH_CATALOG_PAGES = [
  { es: "/", en: "/en/", ...catalogCopy["/en/"] },
  { es: "/juegos", en: ENGLISH_GAME_INDEX, ...catalogCopy[ENGLISH_GAME_INDEX] },
  ...ENGLISH_GAME_SLUGS.flatMap(slug => {
    const { spanish, spanishList, path, listPath } = englishGameRoute(slug)!;
    const copy = gameCopy[slug];
    return [
      { es: gamePath(spanish), en: path, title: copy.name + " online", seoTitle: copy.seoTitle, description: copy.summary },
      ...(spanishList && listPath && copy.listTitle && copy.listDescription
        ? [{ es: contentPagePath(spanish, spanishList), en: listPath, title: copy.listTitle, description: copy.listDescription }]
        : []),
    ];
  }),
  ...ENGLISH_SITUATIONS.map(situation => ({
    es: situation.spanish,
    en: englishSituationPath(situation.slug),
    title: situation.title,
    description: situation.description,
  })),
];

export function catalogEquivalent(path: string) {
  const normalized = (url: string) => url.replace(/\/$/, "") || "/";
  return ENGLISH_CATALOG_PAGES.find(page => page.es === normalized(path) || normalized(page.en) === normalized(path));
}
