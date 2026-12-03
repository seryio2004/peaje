import Link from "next/link";
import PageBreadcrumb from "./page-breadcrumb";
import { GameFacts } from "./games-shared/game-card";
import { contentPagePath, gamePath, getGame, giftDraw, playHref } from "@/lib/games";
import { faqStructuredData, pageMetadata, pageStructuredData, serializeJsonLd, siteUrl } from "@/lib/seo";
import { SITUATIONS, getSituation, situationPath, type SituationSlug } from "@/lib/situations";

export function situationMetadata(slug: SituationSlug) {
  return pageMetadata(situationPath(slug));
}

/** `/juegos-para-…/`: hand-picked games for one situation, advice and FAQ. Server component. */
export default function SituationPage({ slug }: { slug: SituationSlug }) {
  const situation = getSituation(slug);
  const path = situationPath(slug);
  const picks = situation.picks.map(pick => {
    const game = getGame(pick.slug);
    const packHref = pick.pack ? `${gamePath(game.slug)}/?pack=${pick.pack}` : null;
    return { ...pick, game, packHref };
  });
  const lists = picks.flatMap(({ game }) => (game.contentPages ?? []).map(page => ({ href: contentPagePath(game.slug, page.slug), label: `${page.label} (${game.name})` })));
  const itemList = { "@type": "ItemList", "@id": siteUrl(path) + "#games", url: siteUrl(path), name: situation.h1,
    itemListElement: picks.map(({ game }, index) => ({ "@type": "ListItem", position: index + 1, name: game.name, url: siteUrl(gamePath(game.slug)) })) };
  return <main className="content-page gs-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqStructuredData(path, situation.faqs)) }} />
    <div className="content-shell">
      <header className="content-page-hero">
        <div className="guide-wayfinding"><PageBreadcrumb path={path} title={situation.h1} structuredData={pageStructuredData(path, situation.h1, { nodes: [itemList] })} /><span>EP-52 / JUEGOS PARA PREVIAS</span></div>
        <p className="content-kicker">{situation.kicker}</p>
        <h1>{situation.h1}</h1>
        <div className="content-page-intro">
          <p>{situation.intro}</p>
          <a className="primary-button" href="#seleccion">Ver los juegos</a>
        </div>
        <span className="guide-stamp" aria-hidden="true">♣</span>
      </header>

      {situation.giftDrawLinkText && <p className="content-section">
        <Link prefetch={false} className="secondary-button" href={gamePath(giftDraw.slug)}>{situation.giftDrawLinkText}</Link>
      </p>}

      <section className="content-section" id="seleccion" aria-labelledby="seleccion-title">
        <div className="content-heading"><p className="content-kicker">La selección</p><h2 id="seleccion-title">Los juegos que mejor funcionan</h2></div>
        <div className="variants-grid mode-detail-grid">{picks.map(({ game, why, packHref }) => <article key={game.slug}>
          <h3><Link prefetch={false} href={packHref ?? gamePath(game.slug)}>{game.name}</Link></h3>
          <p>{why}</p>
          <GameFacts game={game} />
          <p><Link prefetch={false} className="secondary-button" href={packHref ?? playHref(game)}>Jugar a {game.name}</Link></p>
        </article>)}</div>
      </section>

      <section className="content-section" aria-labelledby="consejos-title">
        <div className="content-heading"><p className="content-kicker">Para que salga bien</p><h2 id="consejos-title">Consejos para esta situación</h2></div>
        <div className="variants-grid mode-detail-grid">{situation.blocks.map(block => <article key={block.title}><h3>{block.title}</h3><p>{block.text}</p></article>)}</div>
      </section>

      {situation.seasonal?.map(section => <section key={section.id} className="content-section" id={section.id} aria-labelledby={section.id + "-title"}>
        <div className="content-heading"><h2 id={section.id + "-title"}>{section.title}</h2></div>
        <p>{section.text}</p>
        <ul className="gs-links">{section.links.map(({ game: gameSlug, contentPage }) => {
          const game = getGame(gameSlug);
          const list = game.contentPages?.find(page => page.slug === contentPage);
          const href = list ? contentPagePath(game.slug, list.slug) : gamePath(game.slug);
          return <li key={href}><Link prefetch={false} href={href}>{list?.label ?? game.name}</Link></li>;
        })}</ul>
      </section>)}

      {lists.length > 0 && <section className="content-section" aria-labelledby="listas-title">
        <div className="content-heading"><p className="content-kicker">Para leer en voz alta</p><h2 id="listas-title">Listas completas</h2></div>
        <ul className="gs-links">{lists.map(list => <li key={list.href}><Link prefetch={false} href={list.href}>{list.label}</Link></li>)}</ul>
      </section>}

      <section className="content-section faq-section" aria-labelledby="faq-title">
        <div className="content-heading"><p className="content-kicker">Dudas rápidas</p><h2 id="faq-title">Preguntas frecuentes</h2></div>
        <div className="faq-list">{situation.faqs.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
      </section>

      <nav className="content-section" aria-labelledby="otras-title">
        <div className="content-heading"><p className="content-kicker">Otros planes</p><h2 id="otras-title">Juegos para otras situaciones</h2></div>
        <ul className="gs-links">{SITUATIONS.filter(other => other.slug !== slug).map(other => <li key={other.slug}><Link prefetch={false} href={situationPath(other.slug)}>{other.h1}</Link></li>)}</ul>
        <p><Link prefetch={false} className="secondary-button" href="/juegos">Ver todos los juegos →</Link></p>
      </nav>
    </div>
  </main>;
}
