import { notFound } from "next/navigation";
import { DIFFICULTIES, THEMES, wordPool } from "@/lib/games/adivina-el-dibujo/logic";
import { levels, topics } from "@/lib/translations/catalog-en/draw-and-guess";
import Link from "next/link";
import { Fragment } from "react";
import { catalogEquivalent, englishGameModel, ENGLISH_GAME_INDEX, ENGLISH_GAME_SLUGS, englishGameRoute } from "@/lib/english-catalog-routes";
import { catalogCopy, gameCopy, type EnglishGameCopy, type EnglishGameSlug } from "@/lib/translations/catalog-en/content";
import { COUPLES_LEVELS } from "@/lib/translations/catalog-en/couples-questions";
import { englishDecks } from "@/lib/translations/catalog-en/decks";
import { ENGLISH_SITUATIONS, englishSituationPath, getEnglishSituation, type EnglishSituationSlug } from "@/lib/translations/catalog-en/situations";
import { localPath } from "@/lib/i18n";
import { serializeJsonLd, siteUrl } from "@/lib/seo";
import AdPlacement from "../ad-placement";
import HomeRecommender from "../home-recommender";
import ListIndex from "../games-shared/list-index";
import GameArt from "../games-shared/game-art";
import GameCard, { GameFacts } from "../games-shared/game-card";
import EnglishGame from "./english-game";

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
  const games = ENGLISH_GAME_SLUGS.map(englishGameModel);
  return <main className="content-page home-page">
    <PageData path={path} />
    <div className="content-shell">
      <header className="home-cover">
        {/* eslint-disable-next-line @next/next/no-img-element -- static SVG in a static export: nothing to optimise */}
        <img className="home-cover-art" src="/images/portada.svg" alt="" width={1200} height={900} fetchPriority="high" />
        <div className="home-cover-text"><h1>{copy.title}</h1><p>{copy.intro}</p></div>
      </header>
      <HomeRecommender games={games} locale="en" />
      <section className="home-section">
        <h2>Browse the games</h2>
        <ul className="gs-list">{games.map(game => <li key={game.slug}><GameCard game={game} locale="en" /></li>)}</ul>
        <AdPlacement position="after-catalog-list" />
      </section>
      <section className="content-section" aria-labelledby="en-occasions-title">
        <div className="content-heading"><h2 id="en-occasions-title">Games by occasion</h2></div>
        <ul className="gs-links">{ENGLISH_SITUATIONS.map(item => <li key={item.slug}><Link href={englishSituationPath(item.slug)}>{item.h1}</Link></li>)}</ul>
        <p><Link href={localPath("en", "home")}>El Peaje card game and guides</Link></p>
      </section>
    </div>
  </main>;
}

function Crumbs({ slug, list }: { slug: EnglishGameSlug; list: boolean }) {
  return <nav className="article-breadcrumb" aria-label="Breadcrumb">
    <Link href="/en/">Home</Link> / <Link href={ENGLISH_GAME_INDEX}>Games</Link> /
    {" "}{list ? <Link href={englishGameRoute(slug)!.path}>{gameCopy[slug].name}</Link> : <span aria-current="page">{gameCopy[slug].name}</span>}
    {list && <> / <span aria-current="page">{gameCopy[slug].listTitle}</span></>}
  </nav>;
}

export function EnglishGamePage({ slug }: { slug: EnglishGameSlug }) {
  const game = englishGameModel(slug);
  const copy: EnglishGameCopy = gameCopy[slug];
  const { path, listPath } = englishGameRoute(slug)!;
  const others = ENGLISH_GAME_SLUGS.filter(other => other !== slug);
  const faqPage = {
    "@context": "https://schema.org", "@type": "FAQPage", "@id": siteUrl(path) + "#faq", url: siteUrl(path),
    inLanguage: "en",
    mainEntity: copy.faqs.map(item => ({
      "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  return <main className="content-page gs-page">
    <PageData path={path} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqPage) }} />
    <div className="content-shell">
      <header className="hero-card gs-hero">
        <GameArt slug={game.art ?? game.slug} eager />
        <div className="gs-hero-text">
          <div className="guide-wayfinding"><Crumbs slug={slug} list={false} /></div>
          <h1>{game.seo.h1}</h1>
          <p>{copy.summary}</p>
          <GameFacts game={game} locale="en" />
          <a className="secondary-button" href="#play">Jump to the game</a>
        </div>
      </header>
      <section className="gs-stage" id="play"><h2>Play {copy.name}</h2><EnglishGame slug={slug} /></section>

      <div className="gs-howto">
        <section aria-labelledby="setup-title">
          <h2 id="setup-title">Before you start</h2>
          <ol className="gs-steps">{copy.setup.map(step => <li key={step}>{step}</li>)}</ol>
        </section>
        <section aria-labelledby="rules-title">
          <h2 id="rules-title">How to play {copy.name} on one phone</h2>
          <ol className="gs-rules">{copy.rules.map(rule => <li key={rule.title}><h3>{rule.title}</h3><p>{rule.text}</p></li>)}</ol>
        </section>
      </div>

      <AdPlacement position="after-rules" />

      <section className="content-section" aria-labelledby="tips-title">
        <div className="content-heading"><h2 id="tips-title">Tips for a better round</h2></div>
        <div className="gs-tips">{copy.tips.map(tip => <article key={tip.title}><h3>{tip.title}</h3><p>{tip.text}</p></article>)}</div>
      </section>

      <section className="content-section" aria-labelledby="examples-title">
        <div className="content-heading"><h2 id="examples-title">{copy.examplesTitle ?? (slug === "imposter" ? "Words from the deck" : "Cards from the deck")}</h2></div>
        <div className="variants-grid">{copy.examples.map(example => <article key={example.card}>
          <h3>{example.label ? `${example.label}: ` : ""}{example.card}</h3>
          <p>{example.note}</p>
        </article>)}</div>
        {listPath && <ul className="gs-links"><li><Link href={listPath}>{copy.listTitle}</Link></li></ul>}
      </section>

      {copy.occasions && <section className="content-section" aria-labelledby="occasions-title">
        <div className="content-heading"><h2 id="occasions-title">When to play it</h2></div>
        {copy.occasions.map(item => <p key={item.slug}>{item.before}<Link href={englishSituationPath(item.slug)}>{item.link}</Link>{item.after}</p>)}
      </section>}

      <section className="content-section faq-section gs-split" aria-labelledby="faq-title">
        <div className="content-heading"><h2 id="faq-title">Common questions about {copy.name}</h2></div>
        <div className="faq-list">{copy.faqs.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
      </section>

      <AdPlacement position="after-faq" />

      <section className="content-section" aria-labelledby="related-title">
        <div className="content-heading"><h2 id="related-title">More games for one phone</h2></div>
        <ul className="gs-list">{others.map(other => <li key={other}><GameCard game={englishGameModel(other)} locale="en" /></li>)}</ul>
      </section>

      <nav className="content-section" aria-labelledby="guides-title">
        <div className="content-heading"><h2 id="guides-title">Game nights and prompt lists</h2></div>
        <ul className="gs-links">
          {ENGLISH_SITUATIONS.map(item => <li key={item.slug}><Link href={englishSituationPath(item.slug)}>{item.title}</Link></li>)}
          {others.map(other => {
            const list = englishGameRoute(other)!.listPath;
            return list && <li key={other}><Link href={list}>{gameCopy[other].listTitle}</Link></li>;
          })}
        </ul>
      </nav>
    </div>
  </main>;
}

function EnglishList({ slug }: { slug: Exclude<EnglishGameSlug, "two-truths-and-a-lie" | "draw-and-guess"> }) {
  const list = (items: readonly string[]) => <ol className="gs-steps">{items.map(item => <li key={item}>{item}</li>)}</ol>;
  switch (slug) {
    case "truth-or-dare":
      return <><h2>Truth questions</h2>{list(englishDecks[slug].Truth)}<h2>Dares</h2>{list(englishDecks[slug].Dare)}</>;
    case "couples-questions":
      return COUPLES_LEVELS.map(level => <Fragment key={level}><h2>{level}</h2>{list(englishDecks[slug][level])}</Fragment>);
    case "heads-up":
      return englishDecks[slug].map(pack => <Fragment key={pack.id}><h2>{pack.nombre}</h2>{list(pack.palabras)}</Fragment>);
    case "forbidden-words":
      return <>
        <h2>Describe the word in bold</h2>
        <p>Skip the five words beside it when you give clues.</p>
        <ol className="gs-steps">{englishDecks[slug].map(card => <li key={card.palabra}>
          <strong>{card.palabra}</strong> · {card.prohibidas.join(", ")}
        </li>)}</ol>
      </>;
    case "would-you-rather":
      return list(englishDecks[slug].map(([a, b]) => `${a} or ${b}?`));
    default:
      return list(englishDecks[slug]);
  }
}

function DrawingWordList() {
  const entries = DIFFICULTIES.map(level => ({ id: levels[level].toLowerCase(), title: levels[level] }));
  return <>
    <ListIndex id="levels" title="Jump to a level" entries={entries} />
    {DIFFICULTIES.map((level, index) => <section key={level} className="content-section" aria-labelledby={entries[index].id}>
      <h2 id={entries[index].id}>{levels[level]} drawing prompts</h2>
      {THEMES.map(topic => <Fragment key={topic}>
        <h3 className="gs-list-sub">{topics[topic]}</h3>
        <ul className="gs-word-grid">
          {wordPool(englishDecks["draw-and-guess"], [level], [topic]).map(word => <li key={word.texto}>{word.texto}</li>)}
        </ul>
      </Fragment>)}
      <a className="gs-index-back" href="#levels">Back to levels</a>
    </section>)}
  </>;
}

export function EnglishListPage({ slug }: { slug: EnglishGameSlug }) {
  const copy = gameCopy[slug];
  const { path, listPath } = englishGameRoute(slug)!;
  if (!listPath || slug === "two-truths-and-a-lie") notFound();
  return <main className="content-page">
    <PageData path={listPath} />
    <div className="content-shell">
      <header className="content-page-hero">
        <div className="guide-wayfinding"><Crumbs slug={slug} list /></div>
        <h1>{copy.listTitle}</h1>
        <p>{copy.listDescription}</p>
        <Link className="secondary-button" href={path}>Play {copy.name}</Link>
      </header>
      <AdPlacement position="after-list-editorial" />
      {slug === "draw-and-guess" ? <DrawingWordList /> : <section className="content-section">
        <EnglishList slug={slug} />
      </section>}
      <AdPlacement position="after-list-faq" />
      <nav className="content-section" aria-labelledby="en-list-more">
        <div className="content-heading"><h2 id="en-list-more">More party game guides</h2></div>
        <ul className="gs-links">
          {ENGLISH_SITUATIONS.map(item => <li key={item.slug}><Link href={englishSituationPath(item.slug)}>{item.title}</Link></li>)}
          <li><Link href={ENGLISH_GAME_INDEX}>All English party games</Link></li>
        </ul>
      </nav>
    </div>
  </main>;
}

export function EnglishSituationPage({ slug }: { slug: EnglishSituationSlug }) {
  const situation = getEnglishSituation(slug)!;
  const path = englishSituationPath(slug);
  const picks = situation.picks.map(pick => {
    const route = englishGameRoute(pick.slug)!;
    return { ...pick, route, game: englishGameModel(pick.slug), copy: gameCopy[pick.slug] };
  });
  const others = ENGLISH_SITUATIONS.filter(item => item.slug !== slug);
  const itemList = {
    "@context": "https://schema.org", "@type": "ItemList", "@id": siteUrl(path) + "#games", url: siteUrl(path),
    name: situation.h1,
    itemListElement: picks.map(({ route, copy }, index) => ({
      "@type": "ListItem", position: index + 1, name: copy.name, url: siteUrl(route.path),
    })),
  };
  const faqPage = {
    "@context": "https://schema.org", "@type": "FAQPage", "@id": siteUrl(path) + "#faq", url: siteUrl(path),
    inLanguage: "en",
    mainEntity: situation.faqs.map(item => ({
      "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  return <main className="content-page gs-page">
    <PageData path={path} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(itemList) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqPage) }} />
    <div className="content-shell">
      <header className="content-page-hero">
        <div className="guide-wayfinding">
          <nav className="article-breadcrumb" aria-label="Breadcrumb">
            <Link href="/en/">Home</Link> / <Link href={ENGLISH_GAME_INDEX}>Games</Link> / <span aria-current="page">{situation.title}</span>
          </nav>
        </div>
        <h1>{situation.h1}</h1>
        <div className="content-page-intro">
          <p>{situation.intro}</p>
          <a className="primary-button" href="#picks">See the games</a>
        </div>
      </header>

      <section className="content-section" id="picks" aria-labelledby="picks-title">
        <div className="content-heading"><h2 id="picks-title">Games that fit best</h2></div>
        <div className="gs-picks">{picks.map(({ game, route, copy, why }) => <article key={route.slug}>
          <GameArt slug={game.art ?? game.slug} />
          <div>
            <h3><Link href={route.path}>{copy.name}</Link></h3>
            <p>{why}</p>
            <GameFacts game={game} locale="en" />
            <Link className="gs-pick-play" href={route.path}>Play {copy.name}</Link>
          </div>
        </article>)}</div>
      </section>

      <AdPlacement position="after-situation-picks" />

      <section className="content-section" aria-labelledby="tips-title">
        <div className="content-heading"><h2 id="tips-title">Tips for hosting</h2></div>
        <div className="gs-tips">{situation.tips.map(tip => <article key={tip.title}><h3>{tip.title}</h3><p>{tip.text}</p></article>)}</div>
      </section>

      <section className="content-section" aria-labelledby="lists-title">
        <div className="content-heading"><h2 id="lists-title">Full prompt lists</h2></div>
        <ul className="gs-links">{picks.map(({ route, copy }) => route.listPath && <li key={route.listPath}><Link href={route.listPath}>{copy.listTitle}</Link></li>)}</ul>
      </section>

      <section className="content-section faq-section gs-split" aria-labelledby="faq-title">
        <div className="content-heading"><h2 id="faq-title">Frequently asked questions</h2></div>
        <div className="faq-list">{situation.faqs.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
      </section>

      <AdPlacement position="after-situation-faq" />

      <nav className="content-section" aria-labelledby="other-occasions-title">
        <div className="content-heading"><h2 id="other-occasions-title">More occasions</h2></div>
        <ul className="gs-links">
          {others.map(item => <li key={item.slug}><Link href={englishSituationPath(item.slug)}>{item.h1}</Link></li>)}
          <li><Link href={ENGLISH_GAME_INDEX}>Browse all English games</Link></li>
        </ul>
      </nav>
    </div>
  </main>;
}
