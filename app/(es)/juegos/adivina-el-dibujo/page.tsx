import Link from "next/link";
import { meta } from "@/lib/games/adivina-el-dibujo/meta";
import { content } from "@/lib/games/adivina-el-dibujo/content";
import { WORDS } from "@/lib/games/adivina-el-dibujo/logic";
import { listReading } from "@/lib/editorial-links";
import AdPlacement from "../../../ad-placement";
import GamePage, { gameMetadata } from "../../../games-shared/game-page";
import RelatedReading from "../../../games-shared/related-reading";
import AdivinaElDibujoGame from "./adivina-el-dibujo-game";

export const metadata = gameMetadata(meta);

/** Adivina el dibujo: a touch drawing board on one phone; rules, tips and FAQ are prerendered below. */
export default function Page() {
  return <GamePage game={meta} content={content}
    extra={<>
      <section className="content-section" aria-labelledby="papel-title">
        <div className="content-heading"><h2 id="papel-title">¿Jugáis con papel y lápiz?</h2></div>
        <p>Las {WORDS.length} palabras del juego están en <Link prefetch={false} href="/juegos/adivina-el-dibujo/palabras">la lista de palabras para dibujar</Link>, ordenadas por dificultad y por tema. Apuntad unas cuantas en papelitos, doblados para que no se vean, y que quien dibuja saque uno por turno con un folio delante y un minuto en el reloj.</p>
        <p>En papel conviene una regla más: el folio se da la vuelta al acabar el turno, para que nadie copie el dibujo anterior.</p>
      </section>
      <RelatedReading title="Más ideas para jugar" links={listReading(meta, "")} />
      <AdPlacement position="after-rules" />
    </>}>
    <AdivinaElDibujoGame />
  </GamePage>;
}
