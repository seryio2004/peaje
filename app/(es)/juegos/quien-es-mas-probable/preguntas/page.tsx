import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { meta } from "@/lib/games/quien-es-mas-probable/meta";
import { QUIEN_ES_MAS_PROBABLE } from "@/lib/games/quien-es-mas-probable/data/preguntas";
import PhraseListPage from "../../yo-nunca/phrase-list-page";
import styles from "../../yo-nunca/lists.module.css";

export const metadata = pageMetadata("/juegos/quien-es-mas-probable/preguntas");

const byTone = (tone: string) => QUIEN_ES_MAS_PROBABLE.filter(card => card.tono === tone).map(card => card.texto);

const FAQS = [
  { question: "¿Cuáles son las mejores preguntas de ¿Quién es más probable? para amigos?", answer: "Las que describen una situación concreta y fácil de imaginar: perderse con el GPS, olvidar por qué has entrado en la cocina. Cuanto más visual es la escena, más rápido señala el grupo." },
  { question: "¿Hay preguntas para gente que no se conoce mucho?", answer: "Sí, el bloque tranquilo. Habla de costumbres como llegar pronto o leer las instrucciones, que se pueden votar por intuición sin saber nada íntimo de nadie." },
  { question: "¿Qué preguntas conviene evitar?", answer: "Las que convierten un rasgo de alguien en burla: aspecto, dinero, salud, familia o pareja actual. Ninguna de esta lista lo hace, y si inventáis las vuestras, que tampoco." },
  { question: "¿Qué hago con los empates?", answer: "Se puede compartir la ronda o hacer una segunda votación solo entre las personas empatadas, después de que cada una diga una frase en su defensa." },
];

export default function QuienPreguntasPage() {
  return <PhraseListPage game={meta} page="preguntas" kicker={`${QUIEN_ES_MAS_PROBABLE.length} preguntas para amigos · Juego de señalar`} title={`${QUIEN_ES_MAS_PROBABLE.length} preguntas de ¿Quién es más probable?`}
    intro={<p>Recopilación de {QUIEN_ES_MAS_PROBABLE.length} preguntas de ¿Quién es más probable? para amigos, pensadas para el juego de señalar a la cuenta de tres. Están ordenadas en tranquilas, graciosas y atrevidas para votar en un segundo sin herir a nadie, en papel o con cuenta atrás en un solo móvil.</p>}
    editorial={<section className="content-section" aria-labelledby="como-elegir">
      <div className="content-heading"><p className="content-kicker">Antes de señalar</p><h2 id="como-elegir">Cómo elegir las preguntas</h2></div>
      <div className={styles.prose}>
        <p>¿Quién es más probable? depende de algo que las otras dinámicas no necesitan: que el grupo tenga una idea, aunque sea vaga, de cómo es cada uno. Por eso la lista va de lo que se adivina por intuición a lo que solo saben los amigos de verdad. Podéis leerlas de aquí o jugar en <Link prefetch={false} href="/juegos/quien-es-mas-probable">la versión con cuenta atrás</Link>, que además apunta quién sale más señalado.</p>
        <h3>Votar a la vez lo cambia todo</h3>
        <p>Si cada uno señala cuando quiere, el primero en levantar el dedo decide por los demás. Con una cuenta atrás compartida, todos se mojan a la vez y aparecen los votos que nadie esperaba, que son el motivo de jugar.</p>
        <h3>Situaciones, no etiquetas</h3>
        <p>«¿Quién es más probable que se quede esperando delante de una puerta que ya está abierta?» invita a reírse de una escena. «¿Quién es el más despistado?» suena a diagnóstico. Todas las preguntas de esta página hablan de lo que alguien haría, nunca de cómo es.</p>
        <h3>El ranking, con humor</h3>
        <p>Si lleváis la cuenta, quien gane más rondas se lleva un título honorífico, nada más. Si veis que los votos se concentran siempre en la misma persona, cambiad de bloque o pasad a algo sin votaciones, como <Link prefetch={false} href="/juegos/que-prefieres">¿Qué prefieres?</Link></p>
      </div>
    </section>}
    groups={[
      { id: "tranquilas", title: "Preguntas tranquilas para empezar", lead: "Hábitos, aficiones y pequeñas costumbres que se pueden votar aunque el grupo se conozca desde hace una hora.", lists: [{ items: byTone("tranquilo") }] },
      { id: "risas", title: "Preguntas graciosas de ¿Quién es más probable?", lead: "Despistes y escenas absurdas: aquí se vota pensando en quién protagonizaría el vídeo más gracioso.", lists: [{ items: byTone("risas") }] },
      { id: "atrevidas", title: "Preguntas atrevidas de citas y confianza", lead: "Citas, flechazos y mensajes con doble intención. Picantes solo de vergüenza, sin nada explícito, y mejor con confianza.", lists: [{ items: byTone("atrevido") }] },
    ]}
    faqs={FAQS} />;
}
