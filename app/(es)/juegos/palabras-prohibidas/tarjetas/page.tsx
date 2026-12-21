import ListIndex, { ListIndexBack } from "../../../../games-shared/list-index";
import RelatedReading from "../../../../games-shared/related-reading";
import { listReading } from "@/lib/editorial-links";
import { getGame } from "@/lib/games";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { TARJETAS } from "@/lib/games/palabras-prohibidas/data/tarjetas";
import PageHero from "../../../../page-hero";
import styles from "./tarjetas.module.css";

export const metadata = pageMetadata("/juegos/palabras-prohibidas/tarjetas");

const initial = (word: string) => word.normalize("NFD").replace(/[̀-ͯ]/g, "").charAt(0).toUpperCase();
const SORTED = [...TARJETAS].sort((a, b) => a.palabra.localeCompare(b.palabra, "es"));
const GROUPS = SORTED.reduce<{ letter: string; cards: (typeof TARJETAS)[number][] }[]>((groups, card) => {
  const letter = initial(card.palabra);
  const last = groups[groups.length - 1];
  if (last?.letter === letter) last.cards.push(card); else groups.push({ letter, cards: [card] });
  return groups;
}, []);

export default function TarjetasPage() {
  return <main className="content-page">
    <div className="content-shell">
      <PageHero path="/juegos/palabras-prohibidas/tarjetas" title={`${TARJETAS.length} tarjetas para jugar a Palabras prohibidas`}>
        <p>Estas {TARJETAS.length} tarjetas de Palabras prohibidas reúnen cada palabra objetivo con sus cinco palabras vetadas, listas para leer en voz alta, copiar en papel o usar con un reloj de cocina. Son los mismos ejemplos que reparte la versión online, que además lleva la cuenta atrás y el marcador por equipos con un solo móvil.</p>
        <Link prefetch={false} className="primary-button" href="/juegos/palabras-prohibidas">Jugar con el móvil</Link>
      </PageHero>

      <ListIndex title="Tarjetas por letra" entries={GROUPS.map(group => ({ id: `letra-${group.letter}`, title: group.letter }))} />

      <section className="content-section" aria-labelledby="sin-movil">
        <h2 id="sin-movil">Cómo jugar con esta lista</h2>
        <ol className="quick-rules">
          <li><strong>Copiad las tarjetas en papel</strong> o recortadlas de una hoja: una palabra arriba y las cinco prohibidas debajo. Doblad cada tarjeta para que no se vea de lejos.</li>
          <li><strong>Mezcladlas boca abajo</strong> en un montón. Quien describe roba de una en una; el rival que tiene al lado lee la misma tarjeta para vigilar.</li>
          <li><strong>Un minuto por turno</strong> con el temporizador de cualquier reloj o de la cocina. Cada acierto, un punto; cada prohibida dicha, un punto menos.</li>
          <li><strong>Separad las tarjetas usadas</strong> en dos montones, acertadas y falladas, para contar rápido al acabar el turno y no repetirlas.</li>
        </ol>
        <p>Si lo que queréis es no tener que apuntar nada, la <Link prefetch={false} href="/juegos/palabras-prohibidas">versión para el móvil</Link> reparte las tarjetas sin repetir, avisa con sonido al acabar el tiempo y lleva el marcador de hasta cuatro equipos.</p>
      </section>

      <section className="content-section" aria-labelledby="consejos-lista">
        <h2 id="consejos-lista">Consejos para usar y ampliar las tarjetas</h2>
        <div className="content-prose">
          <p>Las prohibidas de cada tarjeta son las pistas más obvias, las que cualquiera diría primero. Por eso el juego obliga a buscar rodeos: hablar del uso de un objeto, de dónde se encuentra o de una frase hecha donde aparece. Si una tarjeta os parece imposible, no la quitéis: dejadla para la ronda final, cuando el grupo ya está rodado.</p>
          <p>Para escribir tarjetas nuevas, elegid palabras que todo el grupo conozca y anotad las cinco primeras cosas que diríais para describirlas. Esas son las prohibidas. Evitad nombres de personas del grupo o bromas internas que dejen fuera a quien acaba de llegar.</p>
          <p>Con gente que juega por primera vez, podéis tapar las dos últimas prohibidas de cada tarjeta. Con un grupo experto, añadid una sexta palabra entre todos antes de empezar el turno.</p>
        </div>
      </section>

      <section className="content-section" aria-labelledby="lista-tarjetas">
        <h2 id="lista-tarjetas">Las {TARJETAS.length} tarjetas, por orden alfabético</h2>
        {GROUPS.map(group => <div key={group.letter}>
          <h3 className={styles.letter} id={`letra-${group.letter}`}>{group.letter}</h3>
          <ul className={styles.grid}>
            {group.cards.map(card => <li key={card.palabra} className={styles.card}>
              <h4>{card.palabra}</h4>
              <p>No digas</p>
              <ul>{card.prohibidas.map(word => <li key={word}>{word}</li>)}</ul>
            </li>)}
          </ul>
          <ListIndexBack />
        </div>)}
      </section>

      <section className="content-section" aria-labelledby="mas-juegos">
        <h2 id="mas-juegos">Otros juegos de palabras para el grupo</h2>
        <p>Si os gusta describir a contrarreloj, probad <Link prefetch={false} href="/juegos/la-bomba">La bomba</Link>, donde hay que decir palabras de una categoría antes de que explote el móvil, o <Link prefetch={false} href="/juegos/el-impostor">El impostor</Link>, en el que todos describen la misma palabra menos uno que no la conoce.</p>
      </section>
      <RelatedReading title="Más ideas para jugar" links={listReading(getGame("palabras-prohibidas"), "tarjetas")} />
    </div>
  </main>;
}
