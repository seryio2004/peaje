import Link from "next/link";
import { meta } from "@/lib/games/el-impostor/meta";
import { content } from "@/lib/games/el-impostor/content";
import GamePage, { gameMetadata } from "../../../games-shared/game-page";
import ImpostorGame from "./impostor-game";

export const metadata = gameMetadata(meta);

/** El impostor: playable with one phone; rules, tips and FAQ are prerendered below. */
export default function Page() {
  return <GamePage game={meta} content={content}
    extra={<section className="content-section" aria-labelledby="sin-movil-title">
      <div className="content-heading"><p className="content-kicker">Sin pantalla</p><h2 id="sin-movil-title">¿Preferís jugar con papelitos?</h2></div>
      <p>Tenéis las 360 palabras del juego, ordenadas por categorías y con su pista, en <Link prefetch={false} href="/juegos/el-impostor/palabras">la lista de palabras para el impostor</Link>. Una persona hace de narrador, escribe la palabra en papeles para todos menos uno y el resto de reglas no cambia.</p>
    </section>}>
    <ImpostorGame />
  </GamePage>;
}
