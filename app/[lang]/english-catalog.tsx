import Link from "next/link";
import { catalogEquivalent, ENGLISH_GAME_INDEX, ENGLISH_GAME_SLUGS, englishGameRoute } from "@/lib/english-catalog-routes";
import { getGame } from "@/lib/games";
import { catalogCopy, englishGame, gameCopy, type EnglishGameSlug } from "@/lib/translations/catalog-en/content";
import { englishDecks } from "@/lib/translations/catalog-en/decks";
import { localPath } from "@/lib/i18n";
import { serializeJsonLd, siteUrl } from "@/lib/seo";
import HomeRecommender from "../home-recommender";
import GameCard, { GameFacts } from "../games-shared/game-card";
import EnglishGame from "./english-game";

function cardModel(slug: EnglishGameSlug) {
  const route = englishGameRoute(slug)!;
  return englishGame(slug, getGame(route.spanish), route.path);
}

function PageData({ path }: { path: string }) {
  const page = catalogEquivalent(path)!;
  const url = siteUrl(path);
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd({
    "@context": "https://schema.org", "@type": "WebPage", "@id": url + "#webpage", url,
    name: page.title, description: page.description, inLanguage: "en", isPartOf: { "@id": siteUrl() + "#website" },
  }) }} />;
}

export function EnglishCatalog({ path }: { path: keyof typeof catalogCopy }) {
  const copy = catalogCopy[path];
  const games = ENGLISH_GAME_SLUGS.map(cardModel);
  return <main className="content-page home-page">
    <PageData path={path} />
    <div className="content-shell">
      <header className="home-hero"><h1>{copy.title}</h1><p>{copy.intro}</p></header>
      <HomeRecommender games={games} locale="en" />
      <section className="home-section">
        <h2>Browse the games</h2>
        <ul className="gs-grid">{games.map(game => <li key={game.slug}><GameCard game={game} locale="en" /></li>)}</ul>
        <p><Link href={localPath("en", "home")}>El Peaje card game and guides</Link></p>
      </section>
    </div>
  </main>;
}

// PROVISIONAL (CR-04): review the English navigation and section labels.
function Crumbs({ slug, list }: { slug: EnglishGameSlug; list: boolean }) {
  return <nav className="article-breadcrumb" aria-label="Breadcrumb">
    <Link href="/en/">Home</Link> / <Link href={ENGLISH_GAME_INDEX}>Games</Link> /
    {" "}{list ? <Link href={englishGameRoute(slug)!.path}>{gameCopy[slug].name}</Link> : <span aria-current="page">{gameCopy[slug].name}</span>}
    {list && <> / <span aria-current="page">{gameCopy[slug].listTitle}</span></>}
  </nav>;
}

export function EnglishGamePage({ slug }: { slug: EnglishGameSlug }) {
  const game = cardModel(slug);
  const copy = gameCopy[slug];
  const { path, listPath } = englishGameRoute(slug)!;
  return <main className="content-page gs-page">
    <PageData path={path} />
    <div className="content-shell">
      <header className="content-page-hero hero-card">
        <div className="guide-wayfinding"><Crumbs slug={slug} list={false} /></div>
        <span className="guide-stamp" aria-hidden="true">{game.symbol}</span>
        <h1>{game.seo.h1}</h1>
        <div className="content-page-intro"><p>{copy.summary}</p><a className="secondary-button" href="#play">Jump to the game</a></div>
        <GameFacts game={game} className="gs-facts gs-hero-facts" locale="en" />
      </header>
      <section className="gs-stage" id="play"><h2>Play {copy.name}</h2><EnglishGame slug={slug} /></section>
      <section className="content-section">
        <h2>How to play</h2>
        <ol className="gs-steps">{copy.rules.map(rule => <li key={rule}>{rule}</li>)}</ol>
        <p><Link href={listPath}>{copy.listTitle}</Link></p>
      </section>
    </div>
  </main>;
}

export function EnglishListPage({ slug }: { slug: EnglishGameSlug }) {
  const copy = gameCopy[slug];
  const { path, listPath } = englishGameRoute(slug)!;
  const list = (items: readonly string[]) => <ol className="gs-steps">{items.map(item => <li key={item}>{item}</li>)}</ol>;
  return <main className="content-page">
    <PageData path={listPath} />
    <div className="content-shell">
      <header className="content-page-hero">
        <div className="guide-wayfinding"><Crumbs slug={slug} list /></div>
        <h1>{copy.listTitle}</h1>
        <p>{copy.listDescription}</p>
        <Link className="secondary-button" href={path}>Play {copy.name}</Link>
      </header>
      <section className="content-section">
        {slug === "truth-or-dare"
          ? <><h2>Truth questions</h2>{list(englishDecks[slug].Truth)}<h2>Dares</h2>{list(englishDecks[slug].Dare)}</>
          : list(slug === "would-you-rather" ? englishDecks[slug].map(([a, b]) => `${a} or ${b}?`) : englishDecks[slug])}
      </section>
    </div>
  </main>;
}
