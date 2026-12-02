import Link from "next/link";
import { QUE_PREFIERES } from "@/lib/games/que-prefieres/data/dilemas";
import { meta } from "@/lib/games/que-prefieres/meta";
import { pageMetadata } from "@/lib/seo";
import PhraseListPage from "../../yo-nunca/phrase-list-page";
import styles from "../../yo-nunca/lists.module.css";

const page = "preguntas-graciosas";
export const metadata = pageMetadata(`/juegos/que-prefieres/${page}`);

const dilemas = QUE_PREFIERES.filter(card => card.tono === "risas");

const FAQS = [
  { question: "¿Qué hacemos si todo el grupo vota la misma opción?", answer: "Nombrad a alguien «abogado del diablo» durante quince segundos para que defienda la opción que sacó cero votos. Si consigue convencer a una sola persona, se repite el recuento; si no, pasáis al siguiente dilema." },
  { question: "¿Sirven estas preguntas graciosas si hay gente que no se conoce?", answer: "Sí, es uno de los mejores usos de esta lista. Al tratar de torpezas universales, audios a todo volumen y fallos de corrector, nadie tiene que exponerse ni contar secretos para participar desde el primer minuto." },
  { question: "¿Cómo juego solo con los dilemas graciosos en el móvil?", answer: "Al pulsar «Jugar con esta lista» se abre ¿Qué prefieres? con el tono «Risas» ya marcado. Solo tenéis que pulsar «Sacar el primer dilema», votar con un toque por persona y tocar «Ver el reparto» para ver los porcentajes." },
  { question: "¿Se repite algún dilema con las listas difíciles o de parejas?", answer: `No. Esta página reúne las ${dilemas.length} tarjetas del bloque Risas, mientras que las selecciones de parejas y de dilemas difíciles combinan tarjetas de los otros tonos con dilemas escritos aparte.` },
];

export default function PreguntasGraciosasPage() {
  return (
    <PhraseListPage
      game={meta}
      page={page}
      playHref="/juegos/que-prefieres/?tono=risas"
      kicker={`${dilemas.length} dilemas`}
      title="Preguntas graciosas para jugar a ¿Qué prefieres?"
      intro={<p>Aquí están los {dilemas.length} dilemas del tono Risas de ¿Qué prefieres?: despistes cotidianos, meteduras de pata y escenas absurdas como elegir entre «que tu risa suene como la de un villano» o «que tu risa suene como un pato», o entre bailar en la cola del súper y desfilar por el pasillo. Funciona con cualquier grupo de amigos, incluso si acaba de llegar gente que no se conoce, porque nadie tiene que contar nada personal. Leedlos en voz alta o pulsad «Jugar con esta lista» para votar en secreto con el tono «Risas» ya marcado.</p>}
      editorial={
        <section className="content-section" aria-labelledby="consejos">
          <div className="content-heading"><p className="content-kicker">Sacarle jugo a los dilemas absurdos</p><h2 id="consejos">Tres consejos para que el tono Risas no decaiga</h2></div>
          <div className={styles.prose}>
            <p>Cuando las dos opciones dan vergüenza ajena, votar en dos segundos sabe a poco si nadie defiende su elección. Si después os apetece mezclar con dilemas más serios, tenéis los 150 completos en la <Link prefetch={false} href="/juegos/que-prefieres/preguntas">lista general de ¿Qué prefieres?</Link> o la selección de <Link prefetch={false} href="/juegos/que-prefieres/preguntas-dificiles">preguntas difíciles</Link>.</p>
            <h3>Defended vuestra opción totalmente en serio</h3>
            <p>Si el dilema es llevar la cremallera bajada todo el día o llevar espinaca en el diente, la regla que mejor funciona es prohibir el «me da igual». Quien quede en minoría tiene diez segundos para vender su opción como una decisión sensata.</p>
            <h3>Poned un ejemplo real antes de pasar</h3>
            <p>Muchos dilemas de esta lista ya os han pasado: decir «igualmente» cuando te felicitan el cumpleaños o mandar una captura a la persona que sale en ella. Preguntar «¿a quién le ha pasado esto esta semana?» convierte un voto rápido en una anécdota de cinco minutos.</p>
            <h3>Cortad la tanda antes de cansaros</h3>
            <p>El humor absurdo pierde chispa si encadenáis cuarenta tarjetas seguidas. Haced bloques de diez o doce dilemas y cambiad a otro juego de grupo, como <Link prefetch={false} href="/juegos/quien-es-mas-probable">¿Quién es más probable?</Link>, para aprovechar las bromas que acaban de salir.</p>
          </div>
        </section>
      }
      groups={[{
        id: "dilemas",
        title: "Dilemas para echarse unas risas",
        lead: "Leed las dos opciones antes de votar.",
        lists: [{ items: dilemas.map(({ a, b }) => <span className={styles.dilemma} key={a}>{a} <em>o</em> {b}</span>) }],
      }]}
      faqs={FAQS}
    />
  );
}
