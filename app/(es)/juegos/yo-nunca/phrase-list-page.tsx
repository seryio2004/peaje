import Link from "next/link";
import type { ReactNode } from "react";
import AdPlacement from "../../../ad-placement";
import PageHero from "../../../page-hero";
import { faqStructuredData, serializeJsonLd } from "@/lib/seo";
import { contentPagePath, gamePath, type GameMeta } from "@/lib/games";
import styles from "./lists.module.css";

export type PhraseGroup = {
  /** Anchor id, e.g. «tranquilas». */
  id: string;
  title: string;
  lead: string;
  /** One or more lists inside the group (Verdad o reto has truths and dares). */
  lists: readonly { title?: string; items: readonly ReactNode[] }[];
};

/**
 * Prerendered list page for the phrase games (`/juegos/<slug>/<lista>/`): hero
 * with editorial intro, original guidance, lists grouped by tone, FAQ with
 * FAQPage JSON-LD and links back to the playable game. Works without JavaScript.
 * The editorial text is passed in by each game: it must not be shared.
 */
export default function PhraseListPage({ game, page, playHref, title, intro, editorial, groups, faqs }: {
  game: GameMeta;
  /** Slug of the content page as declared in meta.contentPages. */
  page: string;
  playHref?: string;
  title: string;
  intro: ReactNode;
  /** Sections between the hero and the lists (how to use them, how to write your own…). */
  editorial: ReactNode;
  groups: readonly PhraseGroup[];
  faqs: readonly { question: string; answer: string }[];
}) {
  const path = contentPagePath(game.slug, page);
  const href = playHref ?? gamePath(game.slug);
  const playLabel = playHref ? "Jugar con esta lista" : `Jugar a ${game.name}`;
  return <main className="content-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqStructuredData(path, faqs)) }} />
    <div className="content-shell">
      <PageHero path={path} title={title}>
        {intro}
        <Link prefetch={false} className="primary-button" href={href}>{playLabel}</Link>
      </PageHero>
      <nav aria-label="Tonos de la lista"><ul className={styles.jump}>
        {groups.map(group => <li key={group.id}><a href={`#${group.id}`}>{group.title}</a></li>)}
        <li><a href="#preguntas-frecuentes">Dudas</a></li>
      </ul></nav>

      {editorial}

      <AdPlacement position="after-list-editorial" />

      {groups.map(group => <section className="content-section" aria-labelledby={group.id} key={group.id}>
        <div className="content-heading"><h2 id={group.id}>{group.title}</h2></div>
        <p className={styles.groupLead}>{group.lead}{groups.length > 1 && ` Son ${group.lists.reduce((total, list) => total + list.items.length, 0)} tarjetas.`}</p>
        {group.lists.map((list, index) => <div key={list.title ?? index}>
          {list.title && <h3 className={styles.subhead}>{list.title}</h3>}
          <ol className={styles.list}>{list.items.map((item, position) => <li key={position}>{item}</li>)}</ol>
        </div>)}
      </section>)}

      <section className="content-section faq-section" aria-labelledby="preguntas-frecuentes">
        <div className="content-heading"><h2 id="preguntas-frecuentes">Preguntas frecuentes</h2></div>
        <div className="faq-list">{faqs.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
      </section>

      <AdPlacement position="after-list-faq" />

      <section className="content-section" aria-labelledby="jugar-ahora">
        <div className="content-heading"><h2 id="jugar-ahora">Mejor, que las saque el móvil</h2></div>
        <p className={styles.groupLead}>En la página del juego estas mismas tarjetas salen de una en una, barajadas y sin repetir, con el tono que elijáis.</p>
        <div className={styles.cta}>
          <Link prefetch={false} className="primary-button" href={href}>{playLabel}</Link>
          <Link prefetch={false} className="secondary-button" href="/juegos">Ver todos los juegos</Link>
        </div>
      </section>
    </div>
  </main>;
}
