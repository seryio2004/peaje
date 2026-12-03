import Link from "next/link";
import type { ReactNode } from "react";
import PageBreadcrumb from "../page-breadcrumb";
import GameCard, { GameFacts } from "./game-card";
import PlayZoneFollow from "./play-zone-follow";
import { contentPagePath, gamePath, playHref, relatedGames, type GameContent, type GameMeta } from "@/lib/games";
import { faqStructuredData, gamePageStructuredData, pageMetadata, serializeJsonLd } from "@/lib/seo";
import { situationPath, situationsForGame } from "@/lib/situations";

/** Metadata for `/juegos/<slug>/`, from the game's meta.ts. Use: `export const metadata = gameMetadata(meta);` */
export function gameMetadata(game: GameMeta) {
  return pageMetadata(gamePath(game.slug));
}

/**
 * Reusable page for every game: hero, play zone, rules, tips, variants, FAQ
 * (with FAQPage JSON-LD), content pages and related games. Server component.
 *
 * @example Guide (no playable part yet)
 *   import { meta } from "@/lib/games/yo-nunca/meta";
 *   import { content } from "@/lib/games/yo-nunca/content";
 *   export const metadata = gameMetadata(meta);
 *   export default function Page() { return <GamePage game={meta} content={content} />; }
 *
 * @example Playable: pass the client game as children; it renders in the play zone.
 *   export default function Page() {
 *     return <GamePage game={meta} content={content}><ImpostorGame /></GamePage>;
 *   }
 */
export default function GamePage({ game, content, children, extra, playZoneTitle }: {
  game: GameMeta;
  content: GameContent;
  /** The playable game (a client component). Omit for `guide` pages. */
  children?: ReactNode;
  /** Extra sections rendered after the play zone (prerendered, e.g. links to guides). */
  extra?: ReactNode;
  /** Heading of the play zone. Default: «Juega ahora» or «Qué necesitáis». */
  playZoneTitle?: string;
}) {
  const path = gamePath(game.slug);
  const external = playHref(game) !== path;
  const playable = !!children;
  return <main className="content-page gs-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqStructuredData(path, content.faqs)) }} />
    <div className="content-shell">
      <header className="content-page-hero hero-card">
        <div className="guide-wayfinding"><PageBreadcrumb path={path} title={game.name} structuredData={gamePageStructuredData(game)} /><span>EP-52 / JUEGOS PARA PREVIAS</span></div>
        <span className="guide-stamp" aria-hidden="true">{game.symbol}</span>
        <p className="content-kicker">{game.seo.kicker}</p>
        <h1>{game.seo.h1}</h1>
        <div className="content-page-intro">
          <p>{content.intro}</p>
          {external
            ? <Link prefetch={false} className="primary-button" href={playHref(game)}>Jugar a {game.name}</Link>
            /* Only a jump to the play zone: the red action is the game's own start button (UI-05) */
            : <a className="secondary-button" href="#jugar">{playable ? "Empezar a jugar" : "Cómo se juega"}</a>}
        </div>
        <GameFacts game={game} className="gs-facts gs-hero-facts" />
      </header>

      <section className="gs-stage" id="jugar" aria-labelledby="jugar-title">
        <h2 id="jugar-title">{playZoneTitle ?? (playable ? "Juega ahora" : "Qué necesitáis")}</h2>
        {playable && <PlayZoneFollow zoneId="jugar" />}
        {playable ? children : <>
          <ol className="gs-steps">{content.setup.map(step => <li key={step}>{step}</li>)}</ol>
          {game.materials && <p><strong>Material:</strong> {game.materials}.</p>}
        </>}
      </section>

      {extra}

      {playable && <section className="content-section" aria-labelledby="preparacion-title">
        <div className="content-heading"><p className="content-kicker">Antes de empezar</p><h2 id="preparacion-title">Preparación</h2></div>
        <ol className="gs-steps">{content.setup.map(step => <li key={step}>{step}</li>)}</ol>
      </section>}

      <section className="content-section" aria-labelledby="reglas-title">
        <div className="content-heading"><p className="content-kicker">Paso a paso</p><h2 id="reglas-title">Cómo se juega a {game.name}</h2></div>
        <ol className="gs-rules">{content.rules.map(rule => <li key={rule.title}><h3>{rule.title}</h3><p>{rule.text}</p></li>)}</ol>
      </section>

      <section className="content-section" aria-labelledby="consejos-title">
        <div className="content-heading"><p className="content-kicker">Para que salga bien</p><h2 id="consejos-title">Consejos</h2></div>
        <div className="variants-grid mode-detail-grid">{content.tips.map(tip => <article key={tip.title}><h3>{tip.title}</h3><p>{tip.text}</p></article>)}</div>
      </section>

      {content.variants && content.variants.length > 0 && <section className="content-section" aria-labelledby="variantes-title">
        <div className="content-heading"><p className="content-kicker">Otras formas de jugar</p><h2 id="variantes-title">Variantes</h2></div>
        <div className="variants-grid mode-detail-grid">{content.variants.map(variant => <article key={variant.title}><h3>{variant.title}</h3><p>{variant.text}</p></article>)}</div>
      </section>}

      {game.contentPages && game.contentPages.length > 0 && <section className="content-section" aria-labelledby="listas-title">
        <div className="content-heading"><p className="content-kicker">Para jugar sin pensar</p><h2 id="listas-title">Listas e ideas</h2></div>
        <ul className="gs-links">{game.contentPages.map(page => <li key={page.slug}><Link prefetch={false} href={contentPagePath(game.slug, page.slug)}>{page.label}</Link></li>)}</ul>
      </section>}

      <section className="content-section faq-section" aria-labelledby="faq-title">
        <div className="content-heading"><p className="content-kicker">Dudas rápidas</p><h2 id="faq-title">Preguntas frecuentes sobre {game.name}</h2></div>
        <div className="faq-list">{content.faqs.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
      </section>

      <section className="content-section" aria-labelledby="relacionados-title">
        <div className="content-heading"><p className="content-kicker">Si os ha gustado</p><h2 id="relacionados-title">Juegos parecidos</h2></div>
        <div className="gs-grid">{relatedGames(game).map(related => <GameCard game={related} key={related.slug} />)}</div>
        {situationsForGame(game.slug).length > 0 && <p className="gs-situations">{game.name} aparece en: {situationsForGame(game.slug).map((situation, index, all) => <span key={situation.slug}><Link prefetch={false} href={situationPath(situation.slug)}>{situation.h1.toLowerCase()}</Link>{index < all.length - 1 ? " · " : "."}</span>)}</p>}
        <p><Link prefetch={false} className="secondary-button" href="/juegos">Ver todos los juegos →</Link></p>
      </section>
    </div>
  </main>;
}
