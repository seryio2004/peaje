import Link from "next/link";
import { meta } from "@/lib/games/en-la-frente/meta";
import { content } from "@/lib/games/en-la-frente/content";
import GamePage, { gameMetadata } from "../../../games-shared/game-page";
import EnLaFrenteGame from "./en-la-frente-game";

export const metadata = gameMetadata(meta);

/** En la frente: playable with one phone (tilt or touch); rules, tips and FAQ are prerendered below. */
export default function Page() {
  return <GamePage game={meta} content={content}
    extra={<section className="content-section" aria-labelledby="sin-movil-title">
      <div className="content-heading"><p className="content-kicker">Sin pantalla</p><h2 id="sin-movil-title">¿Jugáis con papelitos?</h2></div>
      <p>Las 400 palabras del juego, ordenadas en sus 10 packs, están en <Link prefetch={false} href="/juegos/en-la-frente/palabras">la lista de palabras de En la frente</Link>. Escribidlas en papeles, que quien adivina se pegue uno en la frente sin mirarlo y el resto le dé pistas con un reloj de un minuto.</p>
    </section>}>
    <EnLaFrenteGame />
  </GamePage>;
}
