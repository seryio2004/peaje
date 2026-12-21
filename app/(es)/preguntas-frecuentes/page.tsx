import RelatedReading from "../../games-shared/related-reading";
import { guideReading } from "@/lib/editorial-links";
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
        <PageHero path="/preguntas-frecuentes" title="Preguntas frecuentes sobre el juego El Peaje">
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
        <section className="responsible-section" aria-labelledby="faq-next-title">
          <h2 id="faq-next-title">Siguiente paso</h2>
          <p>
            Si ya tienes claras las reglas, abre una partida directa en <Link prefetch={false} href="/jugar">jugar a El Peaje</Link>, compara los <Link prefetch={false} href="/modos-de-juego">seis modos de juego</Link> o repasa <Link prefetch={false} href="/previa">cómo montarlo en una previa</Link>. Para cambiar de dinámica, entra al <Link prefetch={false} href="/juegos">catálogo de juegos con un solo móvil</Link>.
          </p>
        </section>
        <RelatedReading title="Para la próxima partida" links={guideReading("/preguntas-frecuentes")} />
      </div>
    </main>
  );
}
