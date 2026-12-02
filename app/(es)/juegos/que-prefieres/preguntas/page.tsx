import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { meta } from "@/lib/games/que-prefieres/meta";
import { QUE_PREFIERES } from "@/lib/games/que-prefieres/data/dilemas";
import PhraseListPage from "../../yo-nunca/phrase-list-page";
import styles from "../../yo-nunca/lists.module.css";

export const metadata = pageMetadata("/juegos/que-prefieres/preguntas");

const byTone = (tone: string) => QUE_PREFIERES.filter(card => card.tono === tone)
  .map(card => <span className={styles.dilemma} key={card.a}>¿Prefieres {lower(card.a)} <em>o</em> {lower(card.b)}?</span>);
/** «Una semana junto al mar» → «una semana junto al mar», keeping acronyms and proper nouns that start with two capitals. */
function lower(text: string): string {
  return /^[A-ZÁÉÍÓÚÑ]{2}/.test(text) ? text : text.charAt(0).toLocaleLowerCase("es") + text.slice(1);
}

const FAQS = [
  { question: "¿Cómo es un buen dilema para jugar?", answer: "Uno en el que las dos opciones tienen algo bueno y algo malo, de modo que el grupo se parte. Si todos eligen lo mismo, el dilema estaba descompensado." },
  { question: "¿Sirven para jugar en pareja?", answer: "Sí. Los del bloque tranquilo y los atrevidos funcionan muy bien de dos en dos, sobre todo si cada uno intenta adivinar la respuesta del otro antes de decir la suya." },
  { question: "¿Qué tienen los dilemas atrevidos?", answer: "Citas, primeras impresiones, declaraciones y formas de ligar. Dan para hablar de gustos sin preguntar nada íntimo ni explícito." },
  { question: "¿Se pueden usar en un viaje en coche?", answer: "Es uno de sus mejores usos: no necesitan mirar una pantalla. Quien va de copiloto lee el dilema y los demás votan en voz alta." },
];

export default function QuePrefieresPreguntasPage() {
  return <PhraseListPage game={meta} page="preguntas" kicker={`${QUE_PREFIERES.length} dilemas equilibrados · Tranquilos, de risas y atrevidos`} title={`${QUE_PREFIERES.length} preguntas de ¿Qué prefieres?`}
    intro={<p>Estas {QUE_PREFIERES.length} preguntas de ¿Qué prefieres? están pensadas para elegir entre dos opciones igual de tentadoras o igual de complicadas. Son dilemas originales para jugar con amigos o en pareja, agrupados por tono y listos para leer en voz alta o votar en porcentajes con un solo móvil.</p>}
    editorial={<section className="content-section" aria-labelledby="dilema-equilibrado">
      <div className="content-heading"><p className="content-kicker">Ninguna opción es perfecta</p><h2 id="dilema-equilibrado">Qué hace que un dilema funcione</h2></div>
      <div className={styles.prose}>
        <p>En cada pareja de opciones hay una ventaja escondida en cada lado y una pega que la compensa. Así es como se consigue un reparto de 60 a 40 en lugar de un 100 a 0. Si preferís que el reparto lo calcule el móvil, en <Link prefetch={false} href="/juegos/que-prefieres">el juego de ¿Qué prefieres?</Link> cada voto es un toque y al final salen los porcentajes.</p>
        <h3>Tres formas de usar la lista</h3>
        <p>Para conocer a alguien, el bloque tranquilo: casa, viajes, rutinas. Para una mesa que ya está animada, el de risas, que son dilemas absurdos sin respuesta sensata. Y para una conversación en pareja o entre amigos con confianza, el atrevido, que trata de citas y de cómo le gusta a cada uno que le traten.</p>
        <h3>De la respuesta a la conversación</h3>
        <p>Votar dura un segundo; lo que da juego es el porqué. Una regla sencilla: la minoría explica su elección en una frase y la mayoría puede hacer una sola pregunta. Si la respuesta convence a alguien, que cambie de bando en voz alta.</p>
        <h3>Escribir dilemas propios</h3>
        <p>Partid de algo que os guste y buscadle un precio: gimnasio siempre vacío pero sin música frente a gimnasio siempre lleno pero con tu playlist. Si queréis algo que dependa más de quién está en la mesa, probad <Link prefetch={false} href="/juegos/quien-es-mas-probable">¿Quién es más probable?</Link></p>
      </div>
    </section>}
    groups={[
      { id: "tranquilas", title: "Dilemas tranquilos", lead: "Móvil, piso compartido, horarios, costumbres y manías de cada día. Sirven para conocerse sin que nadie tenga que contar nada comprometido.", lists: [{ items: byTone("tranquilo") }] },
      { id: "risas", title: "Dilemas de risas", lead: "Borradores de TikTok, mensajes al grupo equivocado, torpezas en público y situaciones absurdas de las que no se salva nadie.", lists: [{ items: byTone("risas") }] },
      { id: "atrevidas", title: "Dilemas atrevidos", lead: "Primeras citas, declaraciones, formas de ligar y detalles que enamoran. Nada explícito: vergüenza ligera y mucha opinión.", lists: [{ items: byTone("atrevido") }] },
    ]}
    faqs={FAQS} />;
}
