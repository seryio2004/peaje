import ListIndex, { ListIndexBack } from "../../../../games-shared/list-index";
import RelatedReading from "../../../../games-shared/related-reading";
import { listReading } from "@/lib/editorial-links";
import { getGame } from "@/lib/games";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { CATEGORIAS_TRES } from "@/lib/games/tres-en-cinco/data/categorias";
import { GAME_TONES, type GameTone } from "@/lib/games/types";
import PageHero from "../../../../page-hero";
import styles from "./categorias.module.css";

export const metadata = pageMetadata("/juegos/tres-en-cinco/categorias");

const TONE_HEADINGS: Record<GameTone, string> = { tranquilo: "Categorías tranquilas", risas: "Categorías de risas", atrevido: "Categorías atrevidas" };

const TONE_INTROS: Record<GameTone, string> = {
  tranquilo: "Cosas de casa, del súper, de clase y del móvil. Tienen respuestas obvias de sobra, así que son las mejores para la primera vuelta, para gente que se acaba de conocer y para quien juega con 10 segundos.",
  risas: "Excusas, torpezas, vergüenzas pequeñas y la vida en el grupo de WhatsApp. Aquí las respuestas se inventan y el jurado decide: si hace gracia y encaja, vale.",
  atrevido: "Primeras citas, apps para ligar, crushes, ex y mensajes de madrugada. Vergüenza ligera, nada explícito. Si a alguien no le apetece, dice «paso» y el grupo pulsa «No vale» sin más.",
};

export default function CategoriasTresPage() {
  return <main className="content-page">
    <div className="content-shell">
      <PageHero path="/juegos/tres-en-cinco/categorias" title={`${CATEGORIAS_TRES.length} preguntas y categorías para el juego de 5 segundos`}>
        <p>Recopilación de {CATEGORIAS_TRES.length} preguntas y categorías para el juego de 5 segundos (3 en 5), ordenadas por tono y acompañadas de seis ejemplos de respuesta cada una para resolver dudas del jurado. Sirven para decir tres cosas en cinco segundos con nuestro temporizador online o leyendo la lista en voz alta.</p>
        <Link prefetch={false} className="primary-button" href="/juegos/tres-en-cinco">Jugar a 3 en 5</Link>
      </PageHero>

      <ListIndex entries={GAME_TONES.map(tone => ({ id: `tono-${tone}`, title: TONE_HEADINGS[tone] }))} />

      <section className="content-section" aria-labelledby="como-usar">
        <h2 id="como-usar">Cómo usar esta lista</h2>
        <div className="content-prose">
          <p>Una buena categoría de 3 en 5 tiene al menos seis respuestas que cualquiera del grupo diría sin pensar. Por eso todas las de esta lista llevan ejemplos: si en una partida dudáis de si algo vale, comparadlo con ellos. No hace falta acertar ninguna de las seis; valen todas las respuestas que encajen y el grupo acepte.</p>
          <p>Para jugar sin la web, que una persona lea la categoría en voz alta y cuente «cinco, cuatro, tres, dos, uno» mientras la otra responde. Si el grupo es nuevo, contad hasta diez. El rebote funciona igual: si alguien falla, la misma categoría pasa a la persona de al lado, que no puede repetir lo ya dicho.</p>
          <p>Las categorías de risas y atrevidas tienen respuestas abiertas. Ahí el jurado manda, y lo normal es ser generoso: el juego va de reírse con lo que sale bajo presión, no de discutir si «hablar con la nevera» cuenta como algo que se hace en casa.</p>
        </div>
      </section>

      {GAME_TONES.map(tone => {
        const list = CATEGORIAS_TRES.filter(category => category.tono === tone);
        return <section className="content-section" aria-labelledby={`tono-${tone}`} key={tone}>
          <h2 id={`tono-${tone}`}>{TONE_HEADINGS[tone]} ({list.length})</h2>
          <p>{TONE_INTROS[tone]}</p>
          <ol className={`quick-rules ${styles.list}`}>{list.map(category => <li key={category.texto}>
            <strong>{category.texto}</strong>
            <span className={styles.examples}>Por ejemplo: {category.ejemplos.join(", ")}.</span>
          </li>)}</ol>
          <ListIndexBack />
        </section>;
      })}

      <section className="content-section" aria-labelledby="mas-juegos">
        <h2 id="mas-juegos">Más juegos de reflejos con el mismo móvil</h2>
        <p>Si os gusta la presión del reloj, <Link prefetch={false} href="/juegos/la-bomba">La bomba</Link> pasa el móvil con un temporizador oculto mientras cada persona dice una respuesta. Para jugar por equipos, <Link prefetch={false} href="/juegos/dimelo-sin-decirmelo">Dímelo sin decírmelo</Link> mezcla mímica y restricciones al azar.</p>
      </section>
      <RelatedReading title="Más ideas para jugar" links={listReading(getGame("tres-en-cinco"), "categorias")} />
    </div>
  </main>;
}
