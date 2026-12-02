import Link from "next/link";
import { faqStructuredData, pageMetadata, serializeJsonLd } from "@/lib/seo";
import { PREGUNTAS_PARANOIA } from "@/lib/games/paranoia/data/preguntas";
import type { GameTone } from "@/lib/games/types";
import PageHero from "../../../../page-hero";
import styles from "./preguntas.module.css";

const PATH = "/juegos/paranoia/preguntas";
export const metadata = pageMetadata(PATH);

const GROUPS: readonly { tone: GameTone; id: string; title: string; lead: string }[] = [
  { tone: "risas", id: "risas", title: "Preguntas graciosas y de risas para Paranoia", lead: "Despistes, redes y situaciones absurdas: quién tendría la villain era más corta, quién mandaría un audio de siete minutos para decir «vale». Para cualquier grupo con un poco de confianza." },
  { tone: "atrevido", id: "atrevidas", title: "Preguntas atrevidas para Paranoia", lead: "Crush, primeras citas, soft launch y ex. Sugerentes como mucho, nunca explícitas, y escritas para que salir nombrado dé risa y no apuro." },
];

const FAQS = [
  { question: "¿Qué preguntas funcionan mejor en Paranoia?", answer: "Las que describen una escena concreta y se responden con un nombre sin pensar: «¿Quién de aquí contestaría “estoy llegando” todavía en pijama?». Cuanto más visual, más rápido sale el nombre y más intriga genera." },
  { question: "¿Qué preguntas conviene evitar?", answer: "Las que señalan algo que a la persona nombrada le puede doler: físico, origen, orientación, salud, dinero o la pareja actual de alguien. Ninguna de esta lista lo hace; si inventáis las vuestras, que tampoco." },
  { question: "¿Cómo se juega a Paranoia sin móvil?", answer: "Una persona susurra una pregunta de la lista a la de su derecha, que responde en voz alta con un nombre. Se lanza una moneda real: cara, se cuenta la pregunta; cruz, se queda en secreto." },
  { question: "¿Se puede pasar una pregunta?", answer: "Siempre. Quien no quiera responder dice «paso» y el turno sigue, sin explicaciones. En la versión del móvil también se puede pedir otra pregunta." },
];

export default function ParanoiaPreguntasPage() {
  return <main className="content-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqStructuredData(PATH, FAQS)) }} />
    <div className="content-shell">
      <PageHero path={PATH} kicker={`${PREGUNTAS_PARANOIA.length} preguntas · Risas y atrevidas · Juego de la moneda`} title={`${PREGUNTAS_PARANOIA.length} preguntas para jugar a Paranoia`}>
        <p>Aquí tienes {PREGUNTAS_PARANOIA.length} preguntas para jugar a Paranoia con amigos, repartidas en graciosas y atrevidas. Todas empiezan por «¿Quién de aquí…?» y se responden en voz alta con el nombre de alguien del grupo antes de tirar la moneda: sirven para susurrarlas sin móvil o para jugar gratis con un solo teléfono.</p>
        <Link prefetch={false} className="primary-button" href="/juegos/paranoia">Jugar a Paranoia</Link>
      </PageHero>

      <nav aria-label="Tonos de la lista"><ul className={styles.jump}>
        {GROUPS.map(group => <li key={group.id}><a href={`#${group.id}`}>{group.title}</a></li>)}
        <li><a href="#preguntas-frecuentes">Dudas</a></li>
      </ul></nav>

      <section className="content-section" aria-labelledby="como-usar">
        <div className="content-heading"><p className="content-kicker">Antes de leerlas</p><h2 id="como-usar">Cómo usar esta lista</h2></div>
        <div className={styles.prose}>
          <p>Paranoia necesita que solo una persona conozca la pregunta. Si las leéis de aquí, que una sola persona tenga la lista y la susurre; si no, se pierde la intriga. En <Link prefetch={false} href="/juegos/paranoia">la versión del móvil</Link> la pregunta solo aparece para quien la lee, desaparece al taparla y una moneda decide si sale a la luz.</p>
          <h3>Escenas, no etiquetas</h3>
          <p>«¿Quién de aquí se reiría en el momento más serio de una reunión?» invita a imaginar una escena. «¿Quién es el más inmaduro?» suena a juicio. Todas las preguntas de esta página hablan de lo que alguien haría, nunca de cómo es, para que nadie se sienta señalado.</p>
          <h3>El nombre, sin explicaciones</h3>
          <p>Quien responde no tiene que justificar nada. La gracia está en la cara de la persona nombrada, que no sabe si le han preguntado algo bonito o algo que da muchísima vergüenza. Por eso hay tantas preguntas positivas mezcladas con las comprometidas.</p>
        </div>
      </section>

      {GROUPS.map(group => {
        const list = PREGUNTAS_PARANOIA.filter(question => question.tono === group.tone);
        return <section className="content-section" aria-labelledby={group.id} key={group.id}>
          <div className="content-heading"><p className="content-kicker">{list.length} preguntas</p><h2 id={group.id}>{group.title}</h2></div>
          <p className={styles.groupLead}>{group.lead}</p>
          <ol className={styles.list}>{list.map(question => <li key={question.texto}>{question.texto}</li>)}</ol>
        </section>;
      })}

      <section className="content-section faq-section" aria-labelledby="preguntas-frecuentes">
        <div className="content-heading"><p className="content-kicker">Antes de copiar la lista</p><h2 id="preguntas-frecuentes">Preguntas frecuentes</h2></div>
        <div className="faq-list">{FAQS.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
      </section>

      <section className="content-section" aria-labelledby="mas-juegos">
        <div className="content-heading"><p className="content-kicker">Con el mismo móvil</p><h2 id="mas-juegos">Mejor, que la moneda decida</h2></div>
        <p className={styles.groupLead}>En la página del juego las preguntas salen barajadas y sin repetir, con moneda y comodines. Si preferís que todo el mundo vote a la vez, probad <Link prefetch={false} href="/juegos/quien-es-mas-probable">¿Quién es más probable?</Link>; para confesiones en primera persona, <Link prefetch={false} href="/juegos/yo-nunca">Yo nunca</Link>.</p>
        <div className={styles.cta}>
          <Link prefetch={false} className="primary-button" href="/juegos/paranoia">Jugar a Paranoia</Link>
          <Link prefetch={false} className="secondary-button" href="/juegos">Ver todos los juegos</Link>
        </div>
      </section>
    </div>
  </main>;
}
