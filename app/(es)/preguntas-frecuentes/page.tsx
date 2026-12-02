import { faqStructuredData, pageMetadata, serializeJsonLd } from "@/lib/seo";
import Link from "next/link";
import { FAQS } from "../../../lib/site-content";
import AdPlacement from "../../ad-placement";
import PageHero from "../../page-hero";

export const metadata = pageMetadata("/preguntas-frecuentes");

export default function FaqPage() {
  return (
    <main className="content-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqStructuredData("/preguntas-frecuentes", FAQS)) }} />
      <div className="content-shell">
        <PageHero path="/preguntas-frecuentes" kicker="Dudas de El Peaje · Respuestas rápidas" title="Preguntas frecuentes sobre el juego El Peaje">
          <p>
            Resuelve tus dudas sobre el juego de cartas El Peaje: qué pasa con los
            empates, cómo funcionan los peajes, las opciones de la baraja y cómo
            se juega a La patata.
          </p>
          <Link prefetch={false} className="secondary-button" href="/como-jugar">Leer todas las reglas</Link>
        </PageHero>
        <section className="content-section faq-section" aria-label="Listado de preguntas frecuentes">
          <div className="faq-list">
            {FAQS.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
        <AdPlacement position="after-faq" />
      </div>
    </main>
  );
}
