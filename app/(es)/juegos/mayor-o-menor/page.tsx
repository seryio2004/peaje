import Link from "next/link";
import { meta } from "@/lib/games/mayor-o-menor/meta";
import { content } from "@/lib/games/mayor-o-menor/content";
import { rankLabel } from "@/lib/game";
import GamePage, { gameMetadata } from "../../../games-shared/game-page";
import MayorOMenorGame from "./mayor-o-menor-game";
import styles from "./mayor-o-menor.module.css";

export const metadata = gameMetadata(meta);

/** With a fresh deck and one card face up, 51 cards remain: 4 per other value and 3 of the same value. */
const ODDS = Array.from({ length: 13 }, (_, index) => {
  const rank = index + 2;
  const higher = (14 - rank) * 4, lower = (rank - 2) * 4;
  return { rank, higher, lower, best: higher === lower ? "Da igual" : higher > lower ? "Mayor" : "Menor", chance: Math.round((Math.max(higher, lower) / 51) * 100) };
});

function OddsSection() {
  return <section className="content-section" aria-labelledby="cartas-title">
    <div className="content-heading"><p className="content-kicker">Con la baraja recién mezclada</p><h2 id="cartas-title">Qué conviene decir con cada carta</h2></div>
    <p>Con una carta boca arriba quedan 51 en el mazo: cuatro de cada valor distinto y tres del mismo valor, que siempre son fallo. La tabla dice cuántas cartas te dan la razón con cada respuesta. A medida que salen cartas los números cambian, y ahí está la ventaja de quien lleva la cuenta.</p>
    <div className={styles.oddsWrap} tabIndex={0} role="region" aria-label="Cartas a favor según la carta de referencia">
      <table className={styles.odds}>
        <caption className="sr-only">Cartas a favor de mayor y de menor para cada carta de referencia</caption>
        <thead><tr><th scope="col">Carta</th><th scope="col">Mayor</th><th scope="col">Menor</th><th scope="col">Mejor opción</th><th scope="col">Acierto</th></tr></thead>
        <tbody>{ODDS.map(row => <tr key={row.rank}><th scope="row">{rankLabel(row.rank)}</th><td>{row.higher}</td><td>{row.lower}</td><td>{row.best}</td><td>{row.chance} %</td></tr>)}</tbody>
      </table>
    </div>
    <p>El cálculo completo, con el riesgo de empate y cómo cambia al retirar cartas, está en <Link prefetch={false} href="/probabilidades">las probabilidades de mayor o menor</Link>. Si queréis el mismo reto con ruta, preguntas de color y palo y peajes para el grupo, probad <Link prefetch={false} href="/juegos/el-peaje">El Peaje</Link>.</p>
  </section>;
}

export default function Page() {
  return <GamePage game={meta} content={content} extra={<OddsSection />}><MayorOMenorGame /></GamePage>;
}
