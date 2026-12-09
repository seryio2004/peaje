import type { ReactElement } from "react";
import Link from "next/link";
import { gamePath } from "@/lib/games";
import { criteriaToSearch, recommend, type RecommendCriteria } from "@/lib/recommender";
import { RECOMMENDER_PAGE as copy } from "@/lib/recommender-page";
import { faqStructuredData, pageMetadata, serializeJsonLd } from "@/lib/seo";
import HomeRecommender from "../../home-recommender";
import PageBreadcrumb from "../../page-breadcrumb";

const PATH = "/recomendador-de-juegos";
export const metadata = pageMetadata(PATH);

/** Links the names of the recommended games inside the case text (a test checks that the text names all three). */
function linkGames(text: string, criteria: RecommendCriteria): (string | ReactElement)[] {
  return recommend(criteria).slice(0, 3).reduce<(string | ReactElement)[]>((parts, { game }) => parts.flatMap(part => {
    const at = typeof part === "string" ? part.indexOf(game.name) : -1;
    if (typeof part !== "string" || at < 0) return [part];
    return [part.slice(0, at), <Link prefetch={false} key={game.slug} href={gamePath(game.slug)}>{game.name}</Link>, part.slice(at + game.name.length)];
  }), [text]);
}

export default function RecommenderPage() {
  return <main className="content-page home-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqStructuredData(PATH, copy.faqs)) }} />
    <div className="content-shell">
      <header className="content-page-hero">
        <div className="guide-wayfinding"><PageBreadcrumb path={PATH} title={copy.h1} /></div>
        <h1 id="page-title">{copy.h1}</h1>
        <p>{copy.intro}</p>
      </header>
      <HomeRecommender />

      <section className="home-section gs-split" aria-labelledby="casos-title">
        <div className="content-heading"><h2 id="casos-title">{copy.cases.heading}</h2><p>{copy.cases.intro}</p></div>
        <div className="home-prose">{copy.cases.items.map(item => <article key={item.title}>
          <h3>{item.title}</h3>
          <p>{linkGames(item.text, item.criteria)}</p>
          {/* Plain link: the recommender only reads the query when the page loads. */}
          <p><a className="secondary-button" href={`${PATH}/${criteriaToSearch(item.criteria)}`} aria-label={`Abrir con estos filtros: ${item.title}`}>Abrir con estos filtros</a></p>
        </article>)}</div>
      </section>

      {[{ id: "como-decide", ...copy.how }, { id: "cambiar", ...copy.after }].map(section => <section className="home-section" key={section.id} aria-labelledby={section.id}>
        <div className="content-heading"><h2 id={section.id}>{section.heading}</h2></div>
        {section.paragraphs.map(text => <p key={text}>{text}</p>)}
      </section>)}

      <section className="home-section faq-section" aria-labelledby="faq-title">
        <div className="content-heading"><h2 id="faq-title">Preguntas frecuentes</h2></div>
        <div className="faq-list">{copy.faqs.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
      </section>

      <nav className="article-related" aria-label="Seguir leyendo">
        <Link prefetch={false} href="/como-elegir-juegos-para-un-grupo">Cómo elegir juego según el grupo</Link>
        <Link prefetch={false} href="/como-organizar-una-previa-en-casa">Cómo organizar una previa en casa</Link>
        <Link prefetch={false} href="/juegos">Todos los juegos</Link>
      </nav>
    </div>
  </main>;
}
