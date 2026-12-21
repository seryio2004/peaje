import Link from "next/link";
import AdPlacement from "../../../../ad-placement";
import ListIndex, { ListIndexBack } from "../../../../games-shared/list-index";
import RelatedReading from "../../../../games-shared/related-reading";
import PageHero from "../../../../page-hero";
import { listReading } from "@/lib/editorial-links";
import { getGame } from "@/lib/games";
import { DIFFICULTIES, THEME_LABELS, THEMES, WORDS, type Difficulty } from "@/lib/games/adivina-el-dibujo/logic";
import { pageMetadata } from "@/lib/seo";
import RandomWord from "./random-word";
import styles from "./palabras.module.css";

export const metadata = pageMetadata("/juegos/adivina-el-dibujo/palabras");

const HEADINGS: Record<Difficulty, string> = {
  facil: "Palabras fáciles para dibujar",
  media: "Palabras de dificultad media",
  dificil: "Palabras difíciles para dibujar",
};

const INTROS: Record<Difficulty, string> = {
  facil: "Se dibujan en diez segundos y se reconocen a la primera: un paraguas, unas gafas, un faro o un vampiro. Van bien para la primera ronda y para quien dice que no sabe dibujar.",
  media: "Piden dos o tres elementos o una escena pequeña. «Sacar al perro» es un perro, una correa y alguien detrás; «Pagar el pato» obliga a dibujar el pato y el dinero por separado.",
  dificil: "Refranes enteros, ideas abstractas y cuadros famosos que hay que construir por partes. «Ahorrar», «Teletrabajar» o «Camarón que se duerme se lo lleva la corriente» dan para un minuto largo de flechas y tachones.",
};

/** /juegos/adivina-el-dibujo/palabras/: every word of the game by difficulty and theme, prerendered. */
export default function PalabrasDibujoPage() {
  return <main className="content-page">
    <div className="content-shell">
      <PageHero path="/juegos/adivina-el-dibujo/palabras" title="Palabras para dibujar y adivinar">
        <p>Aquí están las {WORDS.length} palabras para dibujar y adivinar de Adivina el dibujo, en tres dificultades y cinco temas: objetos de casa, acciones, lugares, refranes y cine. Valen para jugar con papel y lápiz o para abrir la pizarra en un solo móvil.</p>
        <Link prefetch={false} className="primary-button" href="/juegos/adivina-el-dibujo/#jugar">Jugar en la pizarra del móvil</Link>
        <RandomWord />
      </PageHero>

      <ListIndex entries={[
        { id: "con-papel", title: "Cómo jugar con papel" },
        ...DIFFICULTIES.map(difficulty => ({ id: difficulty, title: HEADINGS[difficulty] })),
      ]} />

      <section className="content-section" aria-labelledby="con-papel">
        <h2 id="con-papel">Cómo jugar con papel</h2>
        <ol className="gs-steps">
          <li>Copiad palabras de la lista en papelitos y dobladlos. Si sois muchos, separad los montones por dificultad.</li>
          <li>Haced dos equipos. Quien dibuja saca un papel, lo lee sin enseñarlo y tiene un minuto para que su equipo lo adivine.</li>
          <li>No vale escribir letras ni números, ni hablar. Flechas y rayas de movimiento, sí.</li>
          <li>Un punto por palabra acertada. El turno pasa al otro equipo y dibuja otra persona.</li>
        </ol>
        <p>Para elegir palabras, mirad cuántas piezas tiene el dibujo. «Taza» es una sola forma; «Hacer cola» pide varias personas en fila y algo al fondo que explique por qué esperan.</p>
      </section>

      <AdPlacement position="after-list-editorial" />

      {DIFFICULTIES.map(difficulty => {
        const words = WORDS.filter(word => word.dificultad === difficulty);
        return <section className="content-section" aria-labelledby={difficulty} key={difficulty}>
          <h2 id={difficulty}>{HEADINGS[difficulty]} ({words.length})</h2>
          <p>{INTROS[difficulty]}</p>
          {THEMES.map(theme => <div className={styles.theme} key={theme}>
            <h3>{THEME_LABELS[theme]}</h3>
            <ul className={styles.words}>{words.filter(word => word.tema === theme).map(word => <li key={word.texto}>{word.texto}</li>)}</ul>
          </div>)}
          <ListIndexBack />
        </section>;
      })}

      <section className="content-section" aria-labelledby="mas-juegos">
        <h2 id="mas-juegos">Si preferís no dibujar</h2>
        <p>Con las manos libres, <Link prefetch={false} href="/juegos/dimelo-sin-decirmelo">Dímelo sin decírmelo</Link> pide hacer adivinar con gestos, sonidos o cantando. Si lo vuestro es hablar, <Link prefetch={false} href="/juegos/palabras-prohibidas">Palabras prohibidas</Link> veta las cinco pistas más obvias de cada tarjeta.</p>
      </section>
      <RelatedReading title="Más ideas para jugar" links={listReading(getGame("adivina-el-dibujo"), "palabras")} />
    </div>
  </main>;
}
