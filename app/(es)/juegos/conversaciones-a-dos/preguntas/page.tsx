import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { meta } from "@/lib/games/conversaciones-a-dos/meta";
import { LEVELS, QUESTIONS, type LevelId } from "@/lib/games/conversaciones-a-dos/data/preguntas";
import PhraseListPage from "../../yo-nunca/phrase-list-page";
import styles from "../../yo-nunca/lists.module.css";

export const metadata = pageMetadata("/juegos/conversaciones-a-dos/preguntas");

const leads: Record<LevelId, string> = {
  "romper-el-hielo": "Comida, barrios, viajes y manías cotidianas. Sirven para una primera cita, una sobremesa con caras nuevas o los primeros diez minutos antes de entrar en materia.",
  "mas-a-fondo": "Recuerdos, cambios personales, amistades y decisiones que os han marcado. Preguntas directas para hablar con calma sin sonar a consulta.",
  "en-pareja": "Pensadas para dos personas que ya están juntas: costumbres compartidas, detalles en los que os fijáis y planes juntos, sin temas de exparejas ni celos.",
};

export default function Page() {
  const total = LEVELS.reduce((count, level) => count + QUESTIONS[level.id].length, 0);
  return <PhraseListPage game={meta} page="preguntas" title="Preguntas para conocerse en pareja"
    kicker={`${total} preguntas abiertas · 3 niveles`}
    intro={<p>Aquí tienes {total} preguntas abiertas para conoceros en pareja o charlar en grupo pequeño, separadas en tres niveles: para romper el hielo, más a fondo y en pareja. Podéis leerlas directamente desde esta lista o abrir Conversaciones a dos para que salgan barajadas por turnos con un solo móvil.</p>}
    editorial={<section className="content-section" aria-labelledby="como-usar">
      <div className="content-heading"><p className="content-kicker">Antes de empezar</p><h2 id="como-usar">Cómo usar esta lista sin que parezca una entrevista</h2></div>
      <div className={styles.prose}>
        <p>Si leéis las preguntas seguidas sin parar, la charla se agota pronto. Funciona mejor elegir un bloque, dejar margen para repreguntar o abrir <Link prefetch={false} href="/juegos/conversaciones-a-dos">Conversaciones a dos</Link> para que el móvil saque las cartas de una en una. Si buscáis más planes tranquilos para dos, mirad también nuestra selección de <Link prefetch={false} href="/juegos-para-parejas-en-casa">juegos para parejas en casa</Link>.</p>
        <h3>Elegid bloque según el momento</h3>
        <p>En una primera cita o con gente nueva, arrancad por «Para romper el hielo»: hablan de platos de casa, barrios, viajes y costumbres sin pedir confianza previa. «Más a fondo» encaja en una sobremesa larga o en un viaje en coche, y «En pareja» está pensado para dos personas que ya comparten relación.</p>
        <h3>Responded los dos a la misma pregunta</h3>
        <p>En lugar de lanzar preguntas a una sola persona, contestad ambos a la misma carta y comparad. Una pregunta como «¿Qué plan de cita sencilla entre semana deberíamos recuperar más a menudo?» da mucho más juego cuando los dos decís vuestra versión y acordáis cuándo hacerlo.</p>
        <h3>Si os apetece cambiar de ritmo</h3>
        <p>Cuando llevéis un rato charlando y queráis algo más ágil para votar sin pensar tanto, podéis pasar a las <Link prefetch={false} href="/juegos/que-prefieres/preguntas-para-parejas">preguntas de ¿Qué prefieres? para parejas</Link>.</p>
      </div>
    </section>}
    groups={LEVELS.map(({ id, label }) => ({ id, title: label, lead: leads[id], lists: [{ items: QUESTIONS[id] }] }))}
    faqs={[
      { question: "¿Qué bloque conviene elegir en una primera cita?", answer: "Empezad por «Para romper el hielo». Son preguntas sobre platos de casa, viajes, planes de domingo o recuerdos ligeros que dan pie a contar historias sin pedir confianza previa. Si la charla fluye, podéis pasar a «Más a fondo»." },
      { question: "¿En qué se diferencian las preguntas «Más a fondo» de las de «En pareja»?", answer: "«Más a fondo» habla de decisiones, aprendizajes y recuerdos personales, así que sirve tanto en pareja como entre amigos. «En pareja» presupone que ya estáis juntos y pregunta por vuestra convivencia, vuestros planes y las pequeñas manías del día a día." },
      { question: "¿Hace falta seguir la lista en orden o contestar todas?", answer: "No. Con seis u ocho preguntas bien comentadas suele sobrar para una cena o un rato de sofá. Si una no encaja o no apetece ese día, pasadla sin dar explicaciones." },
      { question: "¿Están todas estas preguntas dentro del juego con el móvil?", answer: `Sí, las ${total} de esta página: cincuenta por cada nivel. Al abrir Conversaciones a dos elegís cuántas personas sois y qué bloque queréis, y el móvil las saca barajadas sin repetir en la sesión.` },
    ]} />;
}
