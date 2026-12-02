import Link from "next/link";
import { gameListStructuredData, pageMetadata, serializeJsonLd } from "@/lib/seo";
import PageHero from "../../page-hero";
import GameFilter from "../../game-filter";
import { SITUATIONS, situationPath } from "@/lib/situations";

export const metadata = pageMetadata("/juegos");

export default function GamesIndexPage() {
  return (
    <main className="content-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(gameListStructuredData("/juegos")) }} />
      <div className="content-shell">
        <PageHero path="/juegos" kicker="Catálogo · Gratis · Un solo móvil" title="Todos los juegos para quedadas con amigos">
          <p>Aquí tienes todos los juegos para quedadas con amigos en casa, gratis y sin registro. Son juegos de grupo con un solo móvil que puedes filtrar por número de jugadores y ambiente; si también quieres ajustar el tiempo o si os conocéis, el <Link prefetch={false} href="/">recomendador de la portada</Link> te propone tres.</p>
        </PageHero>
        <section className="content-section" aria-label="Lista de juegos">
          <GameFilter />
        </section>
        <section className="content-section" aria-labelledby="situaciones-title">
          <div className="content-heading">
            <p className="content-kicker">Según el plan</p>
            <h2 id="situaciones-title">Juegos para cada situación</h2>
          </div>
          <ul className="gs-links">{SITUATIONS.map(situation => <li key={situation.slug}><Link prefetch={false} href={situationPath(situation.slug)}>{situation.h1}</Link></li>)}</ul>
        </section>

        <section className="content-section" aria-labelledby="leyenda-title">
          <div className="content-heading"><p className="content-kicker">Cómo leer las fichas</p><h2 id="leyenda-title">Qué significa cada dato</h2></div>
          <div className="variants-grid mode-detail-grid">
            <article><h3>Jugadores</h3><p>El mínimo y el máximo con los que el juego funciona. «12+» significa que no tiene límite práctico: con grupos muy grandes, haced equipos o dos corros.</p></article>
            <article><h3>Ambiente</h3><p>Tranquilo para charlar, Risas para reírse de las respuestas y Atrevido para preguntas de ligoteo o vergüenza ligera. Siempre se puede pasar.</p></article>
            <article><h3>Duración</h3><p>Lo que suele durar una sesión normal. Todos se pueden cortar entre rondas, y los rápidos caben en el rato que tarda en llegar el último.</p></article>
          </div>
        </section>
      </div>
    </main>
  );
}
