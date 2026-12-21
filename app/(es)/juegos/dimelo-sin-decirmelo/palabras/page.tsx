import ListIndex, { ListIndexBack } from "../../../../games-shared/list-index";
import RelatedReading from "../../../../games-shared/related-reading";
import { listReading } from "@/lib/editorial-links";
import { getGame } from "@/lib/games";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PALABRAS_DIMELO } from "@/lib/games/dimelo-sin-decirmelo/data/palabras";
import { RESTRICCIONES_DIMELO } from "@/lib/games/dimelo-sin-decirmelo/data/restricciones";
import { GAME_TONES, type GameTone } from "@/lib/games/types";
import PageHero from "../../../../page-hero";
import styles from "./palabras.module.css";

export const metadata = pageMetadata("/juegos/dimelo-sin-decirmelo/palabras");

const TONE_HEADINGS: Record<GameTone, string> = { tranquilo: "Palabras tranquilas", risas: "Palabras de risas", atrevido: "Palabras atrevidas" };

const TONE_INTROS: Record<GameTone, string> = {
  tranquilo: "Objetos, animales, oficios y acciones de cada día. Se reconocen al instante con gestos, así que van bien para aprender el juego y para grupos que se acaban de conocer.",
  risas: "Situaciones absurdas y escenas con el móvil en la mano, como el audio de siete minutos o la gaviota que te roba el bocadillo. Más largas y más divertidas de actuar.",
  atrevido: "Citas, ligoteo y ex, todo actuable sin tocar a nadie y sin nada explícito: una primera cita, el ghosting o la duda eterna entre dos besos y dar la mano.",
};

export default function PalabrasDimeloPage() {
  return <main className="content-page">
    <div className="content-shell">
      <PageHero path="/juegos/dimelo-sin-decirmelo/palabras" title="Palabras y restricciones para Dímelo sin decírmelo">
        <p>Estas {PALABRAS_DIMELO.length} palabras para Dímelo sin decírmelo y sus {RESTRICCIONES_DIMELO.length} restricciones (solo gestos, solo sonidos, una sílaba, de espaldas y más) sirven para jugar a mímica por equipos con papelitos y cronómetro o gratis en el navegador con un solo móvil.</p>
        <Link prefetch={false} className="primary-button" href="/juegos/dimelo-sin-decirmelo">Jugar a Dímelo sin decírmelo</Link>
      </PageHero>

      <ListIndex entries={[{ id: "restricciones", title: "Restricciones" }, ...GAME_TONES.map(tone => ({ id: `tono-${tone}`, title: TONE_HEADINGS[tone] }))]} />

      <section className="content-section" aria-labelledby="restricciones">
        <h2 id="restricciones">Las {RESTRICCIONES_DIMELO.length} restricciones</h2>
        <p>Cada palabra se comunica de una de estas formas. Todas se cumplen en un salón, de pie o sentado, sin tocar a nadie y sin material. Quien actúa lee la restricción en voz alta; el equipo rival vigila que se cumpla.</p>
        <ol className={`quick-rules ${styles.rules}`}>{RESTRICCIONES_DIMELO.map(rule => <li key={rule.id}>
          <strong>{rule.nombre}.</strong> {rule.instruccion}
        </li>)}</ol>
      </section>

      <section className="content-section" aria-labelledby="sin-movil">
        <h2 id="sin-movil">Cómo jugar con esta lista sin la web</h2>
        <div className="content-prose">
          <p>Escribid palabras de la lista en papelitos y las restricciones en otros de distinto color. En cada turno, quien actúa saca un papel de cada montón, lee en voz alta la restricción y empieza el cronómetro: un minuto para que su equipo adivine todas las que pueda. Las palabras acertadas se quedan fuera; las pasadas vuelven al montón.</p>
          <p>Para empezar, quedaos con las restricciones más fáciles (solo gestos, sin manos, de espaldas y como un anuncio) y añadid las difíciles, como palabras de una sílaba o solo con la cara, cuando el grupo ya le haya cogido el truco.</p>
        </div>
      </section>

      {GAME_TONES.map(tone => {
        const list = PALABRAS_DIMELO.filter(word => word.tono === tone);
        return <section className="content-section" aria-labelledby={`tono-${tone}`} key={tone}>
          <h2 id={`tono-${tone}`}>{TONE_HEADINGS[tone]} ({list.length})</h2>
          <p>{TONE_INTROS[tone]}</p>
          <ul className={styles.words}>{list.map(word => <li key={word.texto}>{word.texto}</li>)}</ul>
          <ListIndexBack />
        </section>;
      })}

      <section className="content-section" aria-labelledby="mas-juegos">
        <h2 id="mas-juegos">Más juegos por equipos con el mismo móvil</h2>
        <p>Si preferís describir hablando, <Link prefetch={false} href="/juegos/palabras-prohibidas">Palabras prohibidas</Link> veta las cinco pistas más obvias de cada tarjeta. Para turnos rapidísimos entre partidas, <Link prefetch={false} href="/juegos/tres-en-cinco">3 en 5</Link> pide tres respuestas en cinco segundos.</p>
      </section>
      <RelatedReading title="Más ideas para jugar" links={listReading(getGame("dimelo-sin-decirmelo"), "palabras")} />
    </div>
  </main>;
}
