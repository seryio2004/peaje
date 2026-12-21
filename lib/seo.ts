import { catalogEquivalent } from "./english-catalog-routes";
import type { Metadata } from "next";
import { LANGUAGES, LOCAL_PAGES, OG_LOCALES, type ForeignLocale, type LocalPage, languageAlternates, localPath, ogAlternateLocales } from "./i18n";
import { siteConfig } from "./config";
import { SITE_PAGES, sitePage, type SitePath } from "./site-routes";
import { GAMES, giftDraw, formatPlayers, gamePath, type GameMeta } from "./games";

/** All public routes share one canonical origin and use trailing slashes. */
export function siteUrl(path = "/"): string {
  return siteConfig.siteUrl + (path === "/" ? "/" : "/" + path.replace(/^\/+|\/+$/g, "") + "/");
}
/** Path of a game's share image, rendered at build time by app/og/[image]/route.tsx. */
export function gameShareImagePath(slug: string): `/og/${string}.png` {
  return `/og/${slug}.png`;
}
/** The game a page belongs to: its own page `/juegos/<slug>` or one of its lists `/juegos/<slug>/<list>`. */
export function gameForPath(path: string): GameMeta | undefined {
  return [...GAMES, giftDraw].find(game => path === gamePath(game.slug) || path.startsWith(gamePath(game.slug) + "/"));
}
/**
 * og:image / twitter:image of a page: the game's own card for a game page and
 * its lists, the site-wide image for everything else.
 */
export function shareImage(path: string): { url: string; width: 1200; height: 630; alt: string } {
  const game = gameForPath(path);
  if (!game) return { url: siteConfig.siteUrl + "/share-image.png", width: 1200, height: 630, alt: "El Peaje: juegos para previas y quedadas con un solo móvil, gratis y sin registro" };
  return { url: siteConfig.siteUrl + gameShareImagePath(game.slug), width: 1200, height: 630,
    alt: `${game.name}, ${formatPlayers(game).replace(/^(\d+)–/, "de $1 a ")}: se juega con un solo móvil en El Peaje` };
}
export function catalogAlternates(path: string) {
  const pair = catalogEquivalent(path);
  return pair ? { es: siteUrl(pair.es), en: siteUrl(pair.en) } : undefined;
}
export function englishCatalogMetadata(path: string): Metadata {
  const page = catalogEquivalent(path);
  if (!page) throw new Error("Unregistered English catalog route: " + path);
  // Game pages carry a longer search title; pins and breadcrumbs keep the short one.
  const title = ("seoTitle" in page ? page.seoTitle : page.title) + " | El Peaje";
  const { description } = page;
  const url = siteUrl(page.en);
  const images = [{ url: siteConfig.siteUrl + "/share-image.png", width: 1200, height: 630, alt: title }];
  return {
    title: { absolute: title }, description,
    alternates: { canonical: url, languages: catalogAlternates(path) },
    openGraph: { type: "website", locale: OG_LOCALES.en, alternateLocale: [OG_LOCALES.es], siteName: "El Peaje", title, description, url, images },
    twitter: { card: "summary_large_image", title, description, images: images.map(image => image.url) },
  };
}

export function pageMetadata(path: SitePath): Metadata {
  const page = sitePage(path);
  const title = page.title.includes("El Peaje") ? page.title : page.title + " | El Peaje";
  const images = [shareImage(path)];
  const translatedPage = LOCAL_PAGES.find(page => localPath("es", page) === siteUrl(path).replace(siteConfig.siteUrl, ""));
  const languages = translatedPage ? languageAlternates(translatedPage) : catalogAlternates(path);
  return {
    title: { absolute: title },
    description: page.description,
    alternates: { canonical: siteUrl(path), ...(languages ? { languages } : {}) },
    openGraph: { type: "website", locale: OG_LOCALES.es, ...(languages ? { alternateLocale: translatedPage ? ogAlternateLocales("es") : [OG_LOCALES.en] } : {}), siteName: "El Peaje", title, description: page.description, url: siteUrl(path), images },
    twitter: { card: "summary_large_image", title, description: page.description, images: images.map(image => image.url) },
  };
}
/**
 * One multilingual site and one game entity, shared by every layout so the
 * Spanish and translated pages describe the same @id nodes.
 * alternateName helps Google's site-name system separate the brand from
 * road tolls ("peaje") and recognise the domain spelling.
 */
export function siteStructuredData() {
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "WebSite", "@id": siteUrl() + "#website", url: siteUrl(), name: "El Peaje",
      alternateName: ["El Peaje juegos para previas", "El Peaje juego de cartas", "elpejae.com"], inLanguage: [...LANGUAGES], description: SITE_PAGES["/"].description },
    { "@type": ["VideoGame", "WebApplication"], "@id": siteUrl() + "#game", name: "El Peaje", url: siteUrl("/jugar"),
      description: SITE_PAGES["/jugar"].description, inLanguage: [...LANGUAGES], genre: ["Juego de cartas", "Juego de fiesta"],
      applicationCategory: "GameApplication", operatingSystem: "Any", browserRequirements: "Requires JavaScript",
      offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" }, image: siteConfig.siteUrl + "/share-image.png",
      gamePlatform: "Navegador web", isAccessibleForFree: true, numberOfPlayers: { "@type": "QuantitativeValue", minValue: 1, maxValue: 8 },
      isPartOf: { "@id": siteUrl() + "#website" } },
  ] };
}
/**
 * Visible breadcrumb from the home page to `path`, following `parent` in the
 * route registry. The last item uses the page's visible title.
 */
export function breadcrumbTrail(path: Exclude<SitePath, "/">, title: string): { name: string; path: SitePath }[] {
  const ancestors: { name: string; path: SitePath }[] = [];
  for (let parent = sitePage(path).parent as SitePath | undefined; parent && parent !== "/"; parent = sitePage(parent).parent as SitePath | undefined) {
    const current: SitePath = parent;
    if (ancestors.some(item => item.path === current)) throw new Error("Breadcrumb cycle at " + current);
    ancestors.unshift({ name: sitePage(current).label, path: current });
  }
  return [{ name: "Inicio", path: "/" }, ...ancestors, { name: title, path }];
}
/** Match the visible navigation; never fabricate authors, ratings or dates. */
export function pageStructuredData(path: Exclude<SitePath, "/">, title: string, extra: { about?: string; nodes?: Record<string, unknown>[] } = {}) {
  const url = siteUrl(path);
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", "@id": url + "#webpage", url, name: title,
      description: sitePage(path).description, inLanguage: "es",
      isPartOf: { "@id": siteUrl() + "#website" }, breadcrumb: { "@id": url + "#breadcrumb" },
      ...(extra.about ? { about: { "@id": extra.about } } : {}) },
    { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", url,
      itemListElement: breadcrumbTrail(path, title).map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: siteUrl(item.path) })) },
    ...(extra.nodes ?? []),
  ] };
}
/**
 * Describes one game of the catalog. El Peaje reuses the site-wide #game node;
 * the rest get their own Game node (plus WebApplication once playable).
 */
export function gameNode(game: GameMeta): Record<string, unknown> {
  if (game.slug === "el-peaje") return { "@id": siteUrl() + "#game" };
  const url = siteUrl(gamePath(game.slug));
  if (game.slug === giftDraw.slug) {
    return { "@type": "WebApplication", "@id": url + "#application", name: game.name, url,
      description: game.summary, image: siteConfig.siteUrl + gameShareImagePath(game.slug), inLanguage: "es",
      applicationCategory: "UtilitiesApplication", operatingSystem: "Any", browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true, offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" },
      isPartOf: { "@id": siteUrl() + "#website" } };
  }
  const playable = game.status === "playable";
  return { "@type": playable ? ["Game", "WebApplication"] : "Game", "@id": url + "#game", name: game.name, url,
    description: game.summary, image: siteConfig.siteUrl + gameShareImagePath(game.slug), inLanguage: "es", isAccessibleForFree: true, genre: "Juego de grupo",
    numberOfPlayers: { "@type": "QuantitativeValue", minValue: game.players.min, ...(game.players.max === null ? {} : { maxValue: game.players.max }) },
    ...(playable ? { applicationCategory: "GameApplication", operatingSystem: "Any", browserRequirements: "Requires JavaScript",
      offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" } } : {}),
    isPartOf: { "@id": siteUrl() + "#website" } };
}
export function gamePageStructuredData(game: GameMeta) {
  const node = gameNode(game);
  return pageStructuredData(gamePath(game.slug), game.name, { about: String(node["@id"]), nodes: "@type" in node ? [node] : [] });
}
/** The catalog as an ItemList, for the home page and /juegos/. */
export function gameListStructuredData(path: "/" | "/juegos") {
  return { "@context": "https://schema.org", "@type": "ItemList", "@id": siteUrl(path) + "#games", url: siteUrl(path), name: "Juegos para previas",
    itemListElement: GAMES.map((game, index) => ({ "@type": "ListItem", position: index + 1, name: game.name, url: siteUrl(gamePath(game.slug)) })) };
}
/** Translated pages: a WebPage in their language, linked to the shared site and game nodes. */
export function localizedPageStructuredData(lang: ForeignLocale, page: LocalPage, title: string, description: string, homeLabel: string) {
  const url = siteConfig.siteUrl + localPath(lang, page);
  const webPage = { "@type": "WebPage", "@id": url + "#webpage", url, name: title, description, inLanguage: lang,
    isPartOf: { "@id": siteUrl() + "#website" },
    ...(page === "home" || page === "play" ? { about: { "@id": siteUrl() + "#game" } } : {}),
    ...(page === "home" || page === "play" ? {} : { breadcrumb: { "@id": url + "#breadcrumb" } }) };
  if (page === "home" || page === "play") return { "@context": "https://schema.org", "@graph": [webPage] };
  return { "@context": "https://schema.org", "@graph": [webPage,
    { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", url, itemListElement: [
      { "@type": "ListItem", position: 1, name: homeLabel, item: siteConfig.siteUrl + localPath(lang, "home") },
      { "@type": "ListItem", position: 2, name: title, item: url },
    ] }] };
}
/** Only questions rendered on the page; answers are the visible text. */
export function faqStructuredData(path: Exclude<SitePath, "/">, faqs: readonly { question: string; answer: string }[]) {
  return { "@context": "https://schema.org", "@type": "FAQPage", "@id": siteUrl(path) + "#faq", url: siteUrl(path), inLanguage: "es",
    mainEntity: faqs.map(faq => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) };
}
export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
