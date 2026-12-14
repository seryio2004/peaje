import Link from "next/link";
import { GAMES, gamePath, getGame } from "@/lib/games";
import { gameListStructuredData, pageMetadata, serializeJsonLd } from "@/lib/seo";
import GameCard from "../games-shared/game-card";
import HomeRecommender from "../home-recommender";
import { SITUATIONS, situationPath } from "@/lib/situations";

export const metadata = pageMetadata("/");

/** Shown with a big drawing; the recommender above already opens with El Peaje. */
const FEATURED = ["el-impostor", "verdad-o-reto"];

const link = (slug: string, text: string) => <Link prefetch={false} href={gamePath(slug)}>{text}</Link>;

export default function Home() {
  return (
    <main className="content-page home-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(gameListStructuredData("/")) }} />
      <div className="content-shell">
        <header className="home-cover">
          {/* eslint-disable-next-line @next/next/no-img-element -- static SVG in a static export: nothing to optimise */}
          <img className="home-cover-art" src="/images/portada.svg" alt="" width={1200} height={900} fetchPriority="high" />
          <div className="home-cover-text">
            <h1 id="home-title">Juegos para previas <em>con un solo móvil</em></h1>
            <p>Elige juegos para previas online antes de salir según cuántos sois y el ambiente del grupo, gratis, sin registro y con un solo móvil. En la mesa o pasando el teléfono de mano en mano tenéis {GAMES.length} juegos para la previa con amigos, con El Peaje, El impostor, Yo nunca, Verdad o reto y el resto del catálogo.</p>
          </div>
        </header>

        <HomeRecommender />

        <section className="home-section" aria-labelledby="catalogo-title">
          <div className="content-heading">
            <h2 id="catalogo-title">Todos los juegos</h2>
            <p>Cada juego tiene su página con reglas, consejos y dudas frecuentes, y todos se juegan directamente en el navegador con un solo móvil, sin instalar nada.</p>
          </div>
          <div className="gs-features">{FEATURED.map(slug => <GameCard game={getGame(slug)} variant="feature" key={slug} />)}</div>
          <div className="gs-list">{GAMES.filter(game => !FEATURED.includes(game.slug)).map(game => <GameCard game={game} key={game.slug} />)}</div>
          <p className="gs-list-end"><Link prefetch={false} className="secondary-button" href="/juegos">Filtrar juegos por jugadores y ambiente →</Link></p>
        </section>

        <section className="home-section" aria-labelledby="situaciones-title">
          <div className="content-heading"><h2 id="situaciones-title">Juegos para cada situación</h2></div>
          <ul className="home-plans">{SITUATIONS.map(situation => <li key={situation.slug}><Link prefetch={false} href={situationPath(situation.slug)}>{situation.h1}</Link></li>)}</ul>
        </section>

        <section className="home-section gs-split" aria-labelledby="elegir-title">
          <div className="content-heading"><h2 id="elegir-title">Cómo elegir juego para la previa</h2></div>
          <div className="home-prose">
            <article>
              <h3>Según cuántos sois</h3>
              <p>En pareja funcionan los dilemas de {link("que-prefieres", "¿Qué prefieres?")} y las cartas de {link("el-peaje", "El Peaje")} o {link("mayor-o-menor", "Mayor o menor")}. De cuatro a ocho personas casi todo encaja; con más de diez, mejor juegos por equipos como {link("palabras-prohibidas", "Palabras prohibidas")} o rondas rápidas como {link("la-bomba", "La bomba")}, donde el turno vuelve pronto.</p>
            </article>
            <article>
              <h3>Según el ambiente</h3>
              <p>«Tranquilo» son juegos para charlar sin levantar la voz. «Risas» son los de reírse de las respuestas y de uno mismo. «Atrevido» sube un punto con preguntas de ligoteo o algo de vergüenza ligera: {link("yo-nunca", "Yo nunca")} o {link("verdad-o-reto", "Verdad o reto")} funcionan mejor cuando ya hay confianza.</p>
            </article>
            <article>
              <h3>Según el tiempo</h3>
              <p>Si salís en diez minutos, elegid algo rápido: una ronda de La bomba o de Mayor o menor. Si la previa va para largo, un juego por equipos con marcador mantiene a todo el mundo dentro. Empezad por uno corto y alargad si el grupo se anima. En la página del <Link prefetch={false} href="/recomendador-de-juegos">recomendador de juegos</Link> hay seis grupos de ejemplo con lo que sale en cada uno.</p>
            </article>
            <article>
              <h3>Si no os conocéis todos</h3>
              <p>Al principio, mejor {link("el-impostor", "El impostor")} o las cartas: rompen el hielo sin preguntar nada personal. Dejad para más tarde los juegos que se basan en conoceros, como {link("quien-es-mas-probable", "¿Quién es más probable?")}, cuando ya haya historias que contar.</p>
            </article>
          </div>
        </section>

        <section className="home-rules" aria-labelledby="normas-title">
          <div className="content-heading"><h2 id="normas-title">Para que todos quieran repetir</h2></div>
          <div>
            <article><h3>Cualquiera puede pasar</h3><p>Ninguna pregunta ni reto es obligatorio. «Paso» es una respuesta completa y no necesita explicación.</p></article>
            <article><h3>Penalizaciones cortas</h3><p>Si un juego tiene penalización, que sean puntos o un reto de menos de un minuto que se cumpla en la mesa. Tenéis ideas en la <Link prefetch={false} href="/castigos-para-previas">tabla de retos para previas</Link>.</p></article>
            <article><h3>Un móvil para todos</h3><p>Los juegos están pensados para una sola pantalla. Si alguien quiere abrir la web en su móvil, puede usar el <Link prefetch={false} href="/compartir">QR para compartir</Link>, pero cada dispositivo es una partida independiente.</p></article>
          </div>
        </section>

        <section className="home-section" aria-labelledby="sitio-title">
          <div className="content-heading"><h2 id="sitio-title">Un sitio de juegos para previas, hecho alrededor de una baraja</h2></div>
          <p>El Peaje empezó como un <Link prefetch={false} href="/jugar">juego de cartas online</Link>: predices la siguiente carta, avanzas o retrocedes y cumples los peajes que cruzas. Sigue siendo el juego principal, con <Link prefetch={false} href="/modos-de-juego">seis modos de juego</Link> y guías de <Link prefetch={false} href="/como-jugar">reglas</Link>, <Link prefetch={false} href="/previa">cómo jugarlo en la previa</Link>, <Link prefetch={false} href="/probabilidades">probabilidades</Link> y <Link prefetch={false} href="/estrategia">estrategia</Link>. A su alrededor hemos reunido otros {GAMES.length - 1} juegos de grupo listos para jugar en el navegador, con sus propias listas de palabras, frases y retos. Más sobre el proyecto en <Link prefetch={false} href="/sobre-el-juego">sobre el sitio</Link>.</p>
        </section>
      </div>
    </main>
  );
}
