import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import GameWithAds from "../../game-with-ads";

export const metadata = pageMetadata("/jugar");

export default function PlayPage() {
  return (
    <main className="play-page">
      <section className="game-stage" aria-label="Juego El Peaje">
        <GameWithAds />
      </section>
      <section className="post-game-guide" aria-labelledby="play-help-title">
        <div>
          <p className="content-kicker">Antes de otra partida</p>
          <h2 id="play-help-title">¿Quieres ajustar la experiencia?</h2>
        </div>
        <p>
          Consulta las <Link prefetch={false} href="/como-jugar">reglas completas</Link>, compara
          los <Link prefetch={false} href="/modos-de-juego">modos y dificultades</Link> o descubre <Link prefetch={false} href="/previa">cómo adaptar El Peaje a una previa</Link> antes de
          elegir una nueva configuración. Si os apetece cambiar de juego, tenéis <Link prefetch={false} href="/juegos">más juegos para previas</Link>.
        </p>
      </section>
    </main>
  );
}
