import ListIndex, { ListIndexBack } from "../../../../games-shared/list-index";
import RelatedReading from "../../../../games-shared/related-reading";
import { listReading } from "@/lib/editorial-links";
import { getGame } from "@/lib/games";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { IMPOSTOR_CATEGORIES } from "@/lib/games/el-impostor/logic";
import AdPlacement from "../../../../ad-placement";
import PageHero from "../../../../page-hero";
import styles from "../impostor.module.css";

export const metadata = pageMetadata("/juegos/el-impostor/palabras");

const TOTAL = IMPOSTOR_CATEGORIES.reduce((sum, category) => sum + category.words.length, 0);

const CATEGORY_TIPS: { title: string; text: string }[] = [
  { title: "Si es la primera partida", text: "Empezad por Comida, Animales u Objetos de casa. Son palabras que todo el mundo visualiza al momento, así que las pistas salen solas y se entiende rápido la mecánica." },
  { title: "Si el grupo es muy variado", text: "Deportes, Profesiones y Objetos de casa funcionan con cualquiera: no dependen de edad ni de aficiones. Evitad al principio categorías de nicho donde alguien pueda quedarse en blanco sin ser el impostor." },
  { title: "Palabras difíciles para el impostor", text: "Grupo de WhatsApp, Vídeos de TikTok y Primera cita reúnen palabras más abstractas (situaciones, formatos, sensaciones). Las pistas obvias escasean y el impostor lo tiene más fácil para colarse." },
  { title: "Si os conocéis mucho", text: "Vida universitaria y Profesiones dan pie a pistas con guiño interno («lo de Marta en febrero»). Divertidas, pero cuidado: una pista que solo entiende una persona no ayuda a nadie a demostrar nada." },
];

/** /juegos/el-impostor/palabras/: every word of the game, prerendered, for groups playing without the app. */
export default function ImpostorWordsPage() {
  return <main className="content-page">
    <div className="content-shell">
      <PageHero path="/juegos/el-impostor/palabras" title={`${TOTAL} palabras para el impostor por categorías`}>
        <p>Aquí tienes {TOTAL} palabras para el impostor repartidas en {IMPOSTOR_CATEGORIES.length} categorías, cada una con la pista que ve el impostor en modo fácil. Sirven como ideas para el impostor con papelitos, para elegir categorías difíciles o fáciles antes de empezar y para jugar gratis con un solo móvil sin preparar nada.</p>
        <Link prefetch={false} className="primary-button" href="/juegos/el-impostor">Jugar con un solo móvil</Link>
      </PageHero>

      <ListIndex id="categorias" title="Categorías de palabras" entries={IMPOSTOR_CATEGORIES.map(category => ({ id: category.id, title: category.name }))} />

      <section className="content-section" aria-labelledby="como-usar">
        <h2 id="como-usar">Cómo usar la lista sin móvil</h2>
        <ol className="gs-steps">
          <li><strong>Elegid un narrador.</strong> Esa ronda no juega: escoge una palabra de la lista sin que nadie la vea y la tacha para no repetirla.</li>
          <li><strong>Preparad los papeles.</strong> Escribe la palabra en tantos papelitos como jugadores menos uno; en el que sobra pone «impostor» y, si jugáis en modo fácil, también la pista.</li>
          <li><strong>Repartid y jugad.</strong> Cada uno mira su papel sin enseñarlo. Decid la categoría en voz alta, dad una pista por turnos y votad señalando a la vez.</li>
          <li><strong>Rotad el narrador.</strong> En la siguiente ronda pasa a jugar y le toca a la persona de su izquierda elegir palabra.</li>
        </ol>
        <p>Con el <Link prefetch={false} href="/juegos/el-impostor">juego del impostor online</Link> os ahorráis los papeles y el narrador: el móvil reparte los papeles, marca el orden de pistas, recoge la votación y lleva el marcador, y todos podéis jugar todas las rondas.</p>
      </section>

      <section className="content-section editorial-grid" aria-labelledby="elegir-categoria">
        <div className="content-heading"><h2 id="elegir-categoria">Cómo elegir categoría</h2></div>
        <div className="content-prose">
          {CATEGORY_TIPS.map(tip => <article key={tip.title}><h3>{tip.title}</h3><p>{tip.text}</p></article>)}
        </div>
        <p>Una buena palabra para el impostor se puede describir de muchas maneras sin nombrarla y tiene vecinas cercanas en su categoría: «flan» convive con «natillas» y «bizcocho», así que una pista vaga no la delata. Si al leer una palabra solo se os ocurre una pista posible, saltadla.</p>
      </section>

      <AdPlacement position="after-list-editorial" />

      {IMPOSTOR_CATEGORIES.map(category => <section className="content-section" aria-labelledby={category.id} key={category.id}>
        <h2 id={category.id}>Palabras de {category.name.toLocaleLowerCase("es")} para el impostor</h2>
        <ul className={styles.wordList}>
          {category.words.map(word => <li key={word.key}><strong>{word.word}</strong><span>Pista: {word.hint}</span></li>)}
        </ul>
        <ListIndexBack id="categorias" />
      </section>)}

      <section className="content-section" aria-labelledby="inventar">
        <h2 id="inventar">Si queréis inventar vuestras palabras</h2>
        <p>Usad sustantivos concretos que todos conozcan y evitad nombres propios, marcas o bromas que solo entiende una parte del grupo: el impostor tiene que poder fingir que sabe de qué se habla. Comprobad antes que la palabra admite al menos cinco pistas distintas; si no, la primera persona que hable la dejará al descubierto.</p>
        <p>Si queréis cambiar de juego de palabras, probad <Link prefetch={false} href="/juegos/palabras-prohibidas">Palabras prohibidas</Link> por equipos o <Link prefetch={false} href="/juegos/la-bomba">La bomba</Link> con temporizador, o volved a <Link prefetch={false} href="/juegos/el-impostor">las reglas completas de El impostor</Link>.</p>
      </section>
      <RelatedReading title="Más ideas para jugar" links={listReading(getGame("el-impostor"), "palabras")} />
    </div>
  </main>;
}
