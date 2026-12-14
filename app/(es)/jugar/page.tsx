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
          <h2 id="play-help-title">¿Cambias de modo o de juego?</h2>
        </div>
        <p>
          Consulta las <Link prefetch={false} href="/como-jugar">reglas completas</Link>, compara
          los <Link prefetch={false} href="/modos-de-juego">modos y dificultades</Link>, saca ideas de la <Link prefetch={false} href="/castigos-para-previas">tabla de retos para previas</Link> o mira <Link prefetch={false} href="/previa">cómo adaptar El Peaje a una previa</Link>. Si os apetece cambiar de juego, probad <Link prefetch={false} href="/juegos/el-impostor">El impostor</Link> o entrad a <Link prefetch={false} href="/juegos">más juegos para previas</Link>.
        </p>
      </section>
    </main>
  );
}
