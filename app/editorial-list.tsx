import type { ReactNode } from "react";
import AdPlacement from "./ad-placement";
import PageHero from "./page-hero";
import ListIndex, { ListIndexBack } from "./games-shared/list-index";
import RelatedReading from "./games-shared/related-reading";
import { editorialListReading } from "@/lib/editorial-links";
import type { EditorialListPath } from "@/lib/editorial-lists";
import { faqStructuredData, serializeJsonLd } from "@/lib/seo";

export type ListFaq = { question: string; answer: string };

/**
 * Shell of the long editorial lists (CC-04): hero, quick index, the page's own
 * sections, FAQ mirrored in FAQPage JSON-LD, the list ad slot and related reading.
 * The page places `after-list-editorial` itself, after its how-to section.
 */
export default function EditorialList({ path, title, intro, action, index, faqs, children }: {
  path: EditorialListPath;
  title: string;
  intro: ReactNode;
  action: ReactNode;
  index: readonly { id: string; title: string }[];
  faqs: readonly ListFaq[];
  children: ReactNode;
}) {
  return <main className="content-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqStructuredData(path, faqs)) }} />
    <div className="content-shell">
      <PageHero path={path} title={title}>
        <p>{intro}</p>
        {action}
      </PageHero>

      <ListIndex title="Ir a un bloque" entries={[...index, { id: "preguntas-frecuentes", title: "Dudas" }]} />

      {children}

      <section className="content-section faq-section" aria-labelledby="preguntas-frecuentes">
        <div className="content-heading"><h2 id="preguntas-frecuentes">Preguntas frecuentes</h2></div>
        <div className="faq-list">{faqs.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
      </section>

      <AdPlacement position="after-list-faq" />

      <RelatedReading title="Más listas para la quedada" links={editorialListReading(path)} />
    </div>
  </main>;
}

/** One block of the list: heading, a short lead, the items and the way back to the index. */
export function ListBlock({ id, title, lead, children }: { id: string; title: string; lead: ReactNode; children: ReactNode }) {
  return <section className="content-section gs-list-block" id={id} aria-labelledby={id + "-title"}>
    <div className="content-heading"><h2 id={id + "-title"}>{title}</h2></div>
    <p className="gs-list-lead">{lead}</p>
    {children}
    <ListIndexBack />
  </section>;
}
