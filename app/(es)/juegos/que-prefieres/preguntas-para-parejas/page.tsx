import Link from "next/link";
import { CITAS_DILEMAS as citasDilemas, CONVIVENCIA_DILEMAS as convivenciaDilemas } from "@/lib/games/que-prefieres/lists";
import { meta } from "@/lib/games/que-prefieres/meta";
import { pageMetadata } from "@/lib/seo";
import PhraseListPage from "../../yo-nunca/phrase-list-page";
import styles from "../../yo-nunca/lists.module.css";

const page = "preguntas-para-parejas";
export const metadata = pageMetadata(`/juegos/que-prefieres/${page}`);

const total = convivenciaDilemas.length + citasDilemas.length;

function renderDilemas(items: readonly { a: string; b: string }[]) {
  return items.map(({ a, b }) => <span className={styles.dilemma} key={a}>{a} <em>o</em> {b}</span>);
}

const FAQS = [
  { question: "¿Cómo se juega a ¿Qué prefieres? entre dos personas con un solo móvil?", answer: "Pulsad «Jugar con esta lista» y tocad «Sacar el primer dilema». Pasad el móvil para que cada uno toque su opción en secreto y pulsad «Ver el reparto» cuando estén los dos votos. Si leéis directamente desde esta página, decid vuestra elección a la cuenta de tres para no influir en el otro." },
  { question: "¿Valen estas preguntas para una primera cita o solo para parejas estables?", answer: "Sirven para los dos casos. El bloque de convivencia y planes funciona muy bien al principio porque habla de gustos, viajes y rutinas; el de citas mezcla humor ligero con preferencias sobre cómo os gusta que os traten." },
  { question: "¿Qué hacemos si una pregunta abre una discusión real de convivencia?", answer: "Usadla para reíros del tema y dejad la negociación seria para otro momento, o saltad directamente al siguiente dilema. Ninguna tarjeta está pensada para examinar a nadie ni para sacar trapos sucios." },
  { question: "¿Están todos estos dilemas dentro del juego online?", answer: `Sí, los ${total} de esta página: los ${convivenciaDilemas.length} de convivencia y los ${citasDilemas.length} de citas. Al pulsar «Jugar con esta lista» se abre ¿Qué prefieres? con la lista «Parejas» ya marcada; si después queréis pasar a otra selección o elegir por tono, tenéis el botón «Cambiar de lista».` },
];

export default function PreguntasParaParejasPage() {
  return (
    <PhraseListPage
      game={meta}
      page={page}
      playHref="/juegos/que-prefieres/?tono=parejas"
      kicker={`${total} dilemas para dos`}
      title="Preguntas de ¿Qué prefieres? para jugar en pareja"
      intro={<p>Esta lista reúne {total} dilemas de ¿Qué prefieres? pensados para jugar entre dos, repartidos entre convivencia diaria y citas: elegir entre un quinto con terraza sin ascensor o un bajo interior, o decidir si preferís decir «te quiero» primero o esperar. Sirve igual para una primera cita en la que queréis salir de las preguntas de siempre que para una pareja que ya comparte piso y quiere comprobar cuánto se conoce. Turnaos para leer en voz alta o pulsad «Jugar con esta lista» para abrir ¿Qué prefieres? con estos {total} dilemas de parejas ya cargados.</p>}
      editorial={
        <section className="content-section" aria-labelledby="consejos">
          <div className="content-heading"><p className="content-kicker">Jugar a dos sin que se quede corto</p><h2 id="consejos">Tres formas de sacarle partido en pareja</h2></div>
          <div className={styles.prose}>
            <p>Cuando solo votáis dos personas, un reparto del 50 % no sorprende a nadie; la gracia está en el pronóstico y en el porqué. Si buscáis más planes con un solo móvil, tenéis nuestra selección de <Link prefetch={false} href="/juegos-para-parejas-en-casa">juegos para parejas en casa</Link>.</p>
            <h3>Adivinad primero la respuesta del otro</h3>
            <p>Antes de decir qué prefieres tú, di qué crees que va a votar tu pareja y por qué. Llevad una cuenta rápida de aciertos durante diez dilemas: saldrán manías que dabais por sabidas, como si prefiere cenar a las siete o a las once, o si aguantaría un viaje sin horario.</p>
            <h3>Empezad por convivencia si lleváis poco tiempo</h3>
            <p>El primer bloque trata de viajes, casas, desayunos y rutinas, así que entra fácil en una cita o un trayecto en coche. Dejad el bloque de citas y primeras impresiones para cuando ya haya confianza y os apetezca hablar de detalles, mensajes o cómo manejáis un enfado.</p>
            <h3>Si empatáis, negociad la condición</h3>
            <p>En los dilemas cotidianos, preguntar «¿qué tendría que cambiar para que eligieras la otra opción?» alarga la charla mucho más que pasar de tarjeta enseguida. Si alguno toca un tema que hoy no apetece discutir, se salta sin más.</p>
          </div>
        </section>
      }
      groups={[
        { id: "convivencia", title: "Convivencia y planes", lead: "Rutinas, viajes y decisiones de cada día.", lists: [{ items: renderDilemas(convivenciaDilemas) }] },
        { id: "citas", title: "Citas y primeras impresiones", lead: "Preguntas sobre cómo os gusta conocer a alguien y qué detalles os llaman la atención.", lists: [{ items: renderDilemas(citasDilemas) }] },
      ]}
      faqs={FAQS}
    />
  );
}
