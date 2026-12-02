import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { meta } from "@/lib/games/verdad-o-reto/meta";
import { VERDADES } from "@/lib/games/verdad-o-reto/data/verdades";
import { RETOS } from "@/lib/games/verdad-o-reto/data/retos";
import PhraseListPage from "../../yo-nunca/phrase-list-page";
import styles from "../../yo-nunca/lists.module.css";

export const metadata = pageMetadata("/juegos/verdad-o-reto/preguntas-y-retos");

const truths = (tone: string) => VERDADES.filter(card => card.tono === tone).map(card => card.texto);
const dares = (tone: string) => RETOS.filter(card => card.tono === tone).map(card => card.texto);
const group = (tone: string) => [{ title: "Verdades", items: truths(tone) }, { title: "Retos", items: dares(tone) }];

const FAQS = [
  { question: "¿Qué preguntas de verdad son buenas para Verdad o reto?", answer: "Las que piden una anécdota en lugar de un secreto: tu primer nombre de usuario en internet, la captura más random que guardas o tu opinión impopular sobre comida. Se contestan con una historia, no con un sí o un no." },
  { question: "¿Qué retos son adecuados para hacer en casa?", answer: "Los que duran menos de un minuto, se hacen sin moverse del salón y no necesitan material: imitaciones, mímica, voces, anuncios inventados o pequeñas actuaciones." },
  { question: "¿Hay retos que impliquen tocar a alguien o escribir a otras personas?", answer: "No. Ningún reto de la lista obliga a contacto físico, a salir de casa, a gastar dinero ni a llamar o escribir a nadie que no esté jugando." },
  { question: "¿Cómo se sortea a quién le toca sin móvil?", answer: "Con papelitos en un vaso o una taza: cada nombre sale una vez y no se devuelve hasta que han salido todos. Es lo mismo que hace el sorteo del juego online." },
];

export default function VerdadORetoListaPage() {
  return <PhraseListPage game={meta} page="preguntas-y-retos" kicker={`${VERDADES.length + RETOS.length} ideas originales · Para amigos y en pareja`} title={`${VERDADES.length} preguntas y ${RETOS.length} retos para Verdad o reto`}
    intro={<p>Aquí tienes {VERDADES.length} preguntas de Verdad o reto y {RETOS.length} retos divertidos originales para jugar con amigos o en pareja. Están separados en tres tonos (tranquilo, risas y atrevido) y todos los retos duran menos de un minuto y se cumplen en el salón, sin material ni mensajes a terceros.</p>}
    editorial={<section className="content-section" aria-labelledby="nuestras-reglas">
      <div className="content-heading"><p className="content-kicker">Lo que no vas a encontrar aquí</p><h2 id="nuestras-reglas">Las reglas con las que están escritas</h2></div>
      <div className={styles.prose}>
        <p>Una partida de Verdad o reto se estropea rápido: basta una pregunta que alguien no quiere contestar o un reto que le deja en ridículo. Esta lista está escrita para evitarlo, y podéis usarla tal cual o dejar que <Link prefetch={false} href="/juegos/verdad-o-reto">el juego de Verdad o reto</Link> sortee turnos, saque las tarjetas y lleve los puntos.</p>
        <h3>Verdades que buscan historias</h3>
        <p>Las preguntas piden anécdotas, gustos y pequeñas vergüenzas, nunca secretos dolorosos ni datos de terceros. Si una respuesta incomoda, se pasa, y nadie pide explicaciones.</p>
        <h3>Cuatro condiciones para cada reto</h3>
        <p>Menos de un minuto. Sin salir del salón ni necesitar material. Sin contacto físico con nadie. Sin llamar, escribir ni publicar nada fuera del grupo. Si inventáis retos propios, que cumplan las cuatro; si no, mejor guardarlos.</p>
        <h3>Pactad los límites antes de empezar</h3>
        <p>Medio minuto basta: qué temas no se tocan, si el tono atrevido entra o no y que «paso» siempre es una respuesta válida. Con eso claro, el grupo se suelta mucho más que con cualquier regla extra. Si os apetece algo con menos protagonismo individual, <Link prefetch={false} href="/juegos/yo-nunca">Yo nunca</Link> reparte la vergüenza entre todos.</p>
      </div>
    </section>}
    groups={[
      { id: "tranquilas", title: "Preguntas y retos tranquilos para empezar o en pareja", lead: "Para empezar, jugar en pareja o romper el hielo: preguntas sobre gustos y costumbres, y retos de ingenio que se hacen sentado.", lists: group("tranquilo") },
      { id: "risas", title: "Preguntas y retos divertidos para amigos", lead: "Torpezas, imitaciones de la mesa, teletienda con un cojín y gestos de NPC para el salón. El objetivo es que se ría también quien cumple el reto.", lists: group("risas") },
      { id: "atrevidas", title: "Preguntas y retos atrevidos de citas y ligoteo", lead: "Citas, ex, ligoteo y mensajes con doble intención. Sugerente como mucho y nunca explícito; solo si todo el grupo está cómodo.", lists: group("atrevido") },
    ]}
    faqs={FAQS} />;
}
