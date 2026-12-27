import ListIndex, { ListIndexBack } from "../../../../games-shared/list-index";
import RelatedReading from "../../../../games-shared/related-reading";
import { listReading } from "@/lib/editorial-links";
import { getGame } from "@/lib/games";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PACKS } from "@/lib/games/en-la-frente/logic";
import PageHero from "../../../../page-hero";
import styles from "./palabras.module.css";

export const metadata = pageMetadata("/juegos/en-la-frente/palabras");

const TOTAL = PACKS.reduce((sum, pack) => sum + pack.palabras.length, 0);

const PACK_TIPS: { title: string; text: string }[] = [
  { title: "Para la primera ronda", text: "Comida, Animales y Objetos de casa. Son palabras que cualquiera imagina al momento, así que las pistas salen solas y quien adivina pilla enseguida el gesto de inclinar el móvil." },
  { title: "Para hacer mímica", text: "Deportes, Profesiones y Momentos cringe se representan mejor que se describen: un saque de tenis, un socorrista vigilando o alguien empujando una puerta que era de tirar." },
  { title: "Para una fiesta de disfraces", text: "El pack Disfraces va de «Pirata» y «Momia» a «Sábana con dos agujeros». En Carnaval o Halloween, las pistas pueden señalar a alguien del salón que vaya de eso." },
  { title: "Para un grupo que vive en el móvil", text: "Lenguaje de TikTok y Cosas del grupo de WhatsApp. Las palabras son situaciones y expresiones de redes, así que las pistas tiran de ejemplos: «lo que haces cuando no contestas pero lo has leído»." },
  { title: "Para cuando ya hay confianza", text: "Piso compartido y Primera cita dan para anécdotas propias. Ojo con las pistas que solo entiende una persona del grupo: hacen gracia, pero no ayudan a acertar." },
];

/** /juegos/en-la-frente/palabras/: every word of the game, prerendered, for groups playing without the app. */
export default function EnLaFrenteWordsPage() {
  return <main className="content-page">
    <div className="content-shell">
      <PageHero path="/juegos/en-la-frente/palabras" title="Palabras para jugar a adivinar en la frente">
        <p>Lista de {TOTAL} palabras para adivinar en la frente repartidas en {PACKS.length} packs de {PACKS[0].palabras.length}: temas clásicos (comida, animales, deportes) y actuales (lenguaje de TikTok, grupo de WhatsApp, piso compartido o primera cita). Valen para jugar con papelitos en la frente o gratis con un solo móvil.</p>
        <Link prefetch={false} className="primary-button" href="/juegos/en-la-frente">Jugar con el móvil en la frente</Link>
      </PageHero>

      <ListIndex title="Packs de palabras" entries={PACKS.map(pack => ({ id: pack.id, title: pack.nombre }))} />

      <section className="content-section" aria-labelledby="como-usar">
        <h2 id="como-usar">Cómo jugar con esta lista sin móvil</h2>
        <ol className="gs-steps">
          <li><strong>Preparad los papeles.</strong> Elegid uno o dos packs, escribid cada palabra en un papelito, doblado, y echadlos todos a un bote.</li>
          <li><strong>Papel en la frente.</strong> Quien adivina saca uno sin mirarlo y se lo sujeta en la frente con la mano (o con una cinta de pelo), con la palabra hacia el grupo.</li>
          <li><strong>Un minuto de pistas.</strong> El resto describe, imita o tararea sin decir la palabra. Cada acierto va a un montón y cada pase a otro; se saca el siguiente papel al momento.</li>
          <li><strong>Contad y rotad.</strong> Al acabar el minuto se cuentan los aciertos y le toca a la persona de la izquierda. Los papeles pasados vuelven al bote.</li>
        </ol>
        <p>Si preferís no recortar nada, el <Link prefetch={false} href="/juegos/en-la-frente">juego para el móvil</Link> reparte las palabras sin repetir, detecta si inclinas el móvil hacia abajo o hacia arriba, avisa al acabar el tiempo y lleva el marcador de cada jugador.</p>
      </section>

      <section className="content-section" aria-labelledby="elegir-pack">
        <h2 id="elegir-pack">Qué pack elegir según el grupo</h2>
        <div className={styles.tips}>
          {PACK_TIPS.map(tip => <div key={tip.title}><h3>{tip.title}</h3><p>{tip.text}</p></div>)}
        </div>
      </section>

      <section className="content-section" aria-labelledby="lista-palabras">
        <h2 id="lista-palabras">Las {TOTAL} palabras, por packs</h2>
        {PACKS.map(pack => <section key={pack.id} id={pack.id} className={styles.pack} aria-labelledby={`${pack.id}-title`}>
          <h3 id={`${pack.id}-title`}>{pack.nombre} <span>({pack.palabras.length})</span></h3>
          <ul className={styles.words}>{pack.palabras.map(word => <li key={word}>{word}</li>)}</ul>
          <ListIndexBack />
        </section>)}
      </section>

      <section className="content-section" aria-labelledby="crear-pack">
        <h2 id="crear-pack">Cómo inventar vuestro propio pack</h2>
        <div className="content-prose">
          <p>Una buena palabra para este juego se puede explicar de tres formas distintas: describiéndola, imitándola y con un ejemplo. Si solo se os ocurre una, cambiadla. Las situaciones («Audio de siete minutos», «Saludar a quien no te saludaba») funcionan tan bien como los objetos porque todo el mundo las ha vivido.</p>
          <p>Mezclad palabras fáciles y difíciles en una proporción de tres a una, para que el turno tenga ritmo. Evitad nombres de personas del grupo y bromas internas que dejen fuera a quien acaba de llegar, y cualquier palabra que pueda hacer sentir mal a alguien de la mesa.</p>
        </div>
      </section>

      <section className="content-section" aria-labelledby="mas-juegos">
        <h2 id="mas-juegos">Otros juegos de adivinar para el grupo</h2>
        <p>Si os gusta describir a contrarreloj, probad <Link prefetch={false} href="/juegos/palabras-prohibidas">Palabras prohibidas</Link>, donde hay cinco palabras que no se pueden decir, o <Link prefetch={false} href="/juegos/el-impostor">El impostor</Link>, en el que todos describen la misma palabra menos uno que no la conoce.</p>
      </section>
      <RelatedReading title="Más ideas para jugar" links={listReading(getGame("en-la-frente"), "palabras")} />
    </div>
  </main>;
}
