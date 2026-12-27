import Link from "next/link";
import AdPlacement from "./ad-placement";
import RelatedReading from "./games-shared/related-reading";
import { situationGuides, situationLink } from "@/lib/editorial-links";
import PageBreadcrumb from "./page-breadcrumb";
import GameArt from "./games-shared/game-art";
import { GameFacts } from "./games-shared/game-card";
import { contentPagePath, gamePath, getGame, giftDraw, startHref } from "@/lib/games";
import { faqStructuredData, pageMetadata, pageStructuredData, serializeJsonLd, siteUrl } from "@/lib/seo";
import { getSituation, situationPath, type SituationSlug } from "@/lib/situations";

const relatedSituations: Record<SituationSlug, readonly SituationSlug[]> = {
  "juegos-para-2-personas": ["juegos-para-parejas-en-casa", "juegos-rapidos-para-previas"],
  "juegos-para-grupos-grandes": ["juegos-para-fiestas-en-casa", "juegos-de-preguntas-para-amigos"],
  "juegos-para-romper-el-hielo": ["juegos-de-preguntas-para-amigos", "juegos-para-cena-de-empresa"],
  "juegos-rapidos-para-previas": ["juegos-para-romper-el-hielo", "juegos-para-fiestas-en-casa"],
  "juegos-de-preguntas-para-amigos": ["juegos-para-romper-el-hielo", "juegos-para-grupos-grandes"],
  "juegos-para-navidad": ["juegos-para-nochevieja", "juegos-para-grupos-grandes"],
  "juegos-para-nochevieja": ["juegos-para-navidad", "juegos-para-fiestas-en-casa"],
  "juegos-para-cena-de-empresa": ["juegos-para-romper-el-hielo", "juegos-para-grupos-grandes"],
  "juegos-para-fiestas-en-casa": ["juegos-para-grupos-grandes", "juegos-para-cumpleanos-de-adultos"],
  "juegos-para-cumpleanos-de-adultos": ["juegos-para-fiestas-en-casa", "juegos-para-romper-el-hielo"],
  "juegos-para-parejas-en-casa": ["juegos-para-2-personas", "juegos-de-preguntas-para-amigos"],
  "juegos-para-despedidas-de-soltera-y-soltero": ["juegos-para-fiestas-en-casa", "juegos-para-grupos-grandes"],
};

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
    const playPackHref = pick.pack ? startHref(game, `?pack=${pick.pack}`) : null;
    return { ...pick, game, packHref, playPackHref };
  });
  const lists = picks.flatMap(({ game }) => (game.contentPages ?? []).map(page => ({ href: contentPagePath(game.slug, page.slug), label: `${page.label} (${game.name})` })));
  const itemList = { "@type": "ItemList", "@id": siteUrl(path) + "#games", url: siteUrl(path), name: situation.h1,
    itemListElement: picks.map(({ game }, index) => ({ "@type": "ListItem", position: index + 1, name: game.name, url: siteUrl(gamePath(game.slug)) })) };
  return <main className="content-page gs-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqStructuredData(path, situation.faqs)) }} />
    <div className="content-shell">
      <header className="content-page-hero">
        <div className="guide-wayfinding"><PageBreadcrumb path={path} title={situation.h1} structuredData={pageStructuredData(path, situation.h1, { nodes: [itemList] })} /></div>
        <h1>{situation.h1}</h1>
        <div className="content-page-intro">
          <p>{situation.intro}</p>
          <a className="primary-button" href="#seleccion">Ver los juegos</a>
        </div>
      </header>

      {situation.giftDrawLinkText && <p className="content-section">
        <Link prefetch={false} className="secondary-button" href={gamePath(giftDraw.slug)}>{situation.giftDrawLinkText}</Link>
      </p>}

      <section className="content-section" id="seleccion" aria-labelledby="seleccion-title">
        <div className="content-heading"><h2 id="seleccion-title">Los juegos que mejor funcionan</h2></div>
        <div className="gs-picks">{picks.map(({ game, why, packHref, playPackHref }) => <article key={game.slug}>
          <GameArt slug={game.slug} />
          <div>
            <h3><Link prefetch={false} href={packHref ?? gamePath(game.slug)}>{game.name}</Link></h3>
            <p>{why}</p>
            <GameFacts game={game} />
            <Link prefetch={false} className="gs-pick-play" href={playPackHref ?? startHref(game)}>Jugar a {game.name}</Link>
          </div>
        </article>)}</div>
      </section>

      <AdPlacement position="after-situation-picks" />

      <section className="content-section" aria-labelledby="consejos-title">
        <div className="content-heading"><h2 id="consejos-title">Consejos para esta situación</h2></div>
        <div className="gs-tips">{situation.blocks.map(block => <article key={block.title}><h3>{block.title}</h3><p>{block.text}</p></article>)}</div>
      </section>

      {situation.seasonal?.map(section => <section key={section.id} className="content-section" id={section.id} aria-labelledby={section.id + "-title"}>
        <div className="content-heading"><h2 id={section.id + "-title"}>{section.title}</h2></div>
        <p>{section.text}</p>
        <ul className="gs-links">{section.links.map(({ game: gameSlug, contentPage, pack }) => {
          const game = getGame(gameSlug);
          const list = game.contentPages?.find(page => page.slug === contentPage);
          const href = list ? contentPagePath(game.slug, list.slug) : pack ? `${gamePath(game.slug)}/?pack=${pack}` : gamePath(game.slug);
          return <li key={href}><Link prefetch={false} href={href}>{list?.label ?? (pack ? `${game.name} · ${pack === "carnaval" ? "Carnaval" : "Navidad"}` : game.name)}</Link></li>;
        })}</ul>
      </section>)}

      <RelatedReading title="Listas completas de los juegos" links={lists} />

      <RelatedReading title="Más ideas para este plan" links={situationGuides(slug)} />

      <section className="content-section faq-section gs-split" aria-labelledby="faq-title">
        <div className="content-heading"><h2 id="faq-title">Preguntas frecuentes</h2></div>
        <div className="faq-list">{situation.faqs.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
      </section>

      <AdPlacement position="after-situation-faq" />

      <RelatedReading title="Juegos para otras quedadas" links={[
        ...relatedSituations[slug].map(situationLink),
        { href: "/juegos", label: "Ver todos los juegos" },
      ]} />
    </div>
  </main>;
}
