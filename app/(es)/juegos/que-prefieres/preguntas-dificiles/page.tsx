import Link from "next/link";
import { DILEMMA_LISTS } from "@/lib/games/que-prefieres/lists";
import { meta } from "@/lib/games/que-prefieres/meta";
import { pageMetadata } from "@/lib/seo";
import PhraseListPage from "../../yo-nunca/phrase-list-page";
import styles from "../../yo-nunca/lists.module.css";

const page = "preguntas-dificiles";
export const metadata = pageMetadata(`/juegos/que-prefieres/${page}`);

const dilemas = DILEMMA_LISTS.dificiles;

const FAQS = [
  { question: "¿Qué pasa si nadie se decide entre las dos opciones?", answer: "No vale responder «ninguna». Si alguien se queda bloqueado, el grupo cuenta cinco segundos y tiene que señalar una aunque sea a regañadientes; luego puede explicar qué condición le faltaba para estar convencido." },
  { question: "¿Cómo desempatamos si el grupo queda partido al 50 %?", answer: "Elegid un portavoz por bando con veinte segundos para dar su mejor argumento. Después se vota una segunda vez; si nadie cambia de lado, dejad el empate como señal de que el dilema era bueno y pasad al siguiente." },
  { question: "¿Sirve esta lista para grupos grandes o es mejor en mesas pequeñas?", answer: "Funciona mejor entre tres y ocho personas, porque da tiempo a que hablen los dos bandos sin que el debate se haga eterno. Si sois más, votad primero con el móvil o a mano alzada y dejad hablar solo a dos personas por opción." },
  { question: "¿Se pueden pasar los dilemas más personales o incómodos?", answer: `Sí. Esta selección mezcla renuncias cotidianas con dilemas sociales sobre chats, parejas y amistades. Si alguno no encaja con la mesa, saltadlo sin dar vueltas: al pulsar «Jugar con esta lista» se carga el mazo «Difíciles» con estos ${dilemas.length} dilemas y el botón «Saltar» pasa al siguiente sin repetirlo.` },
];

export default function PreguntasDificilesPage() {
  return (
    <PhraseListPage
      game={meta}
      page={page}
      playHref="/juegos/que-prefieres/?tono=dificiles"
      kicker={`${dilemas.length} dilemas`}
      title="Dilemas difíciles para jugar a ¿Qué prefieres?"
      intro={<p>Aquí tenéis {dilemas.length} dilemas difíciles de ¿Qué prefieres? donde elegir cuesta de verdad porque las dos opciones tienen un precio parecido: «perder todas tus fotos de 2019» o tus playlists, o vivir a cinco minutos del trabajo lejos de tus amigos frente a vivir al lado de ellos con una hora de trayecto. Esta lista funciona en sobremesas largas, viajes en coche o grupos de amigos a los que les gusta debatir en serio sobre prioridades. Dad diez segundos de silencio antes de votar o pulsad «Jugar con esta lista» para abrir el mazo «Difíciles» con estos {dilemas.length} dilemas y votar en secreto con un toque.</p>}
      editorial={
        <section className="content-section" aria-labelledby="consejos">
          <div className="content-heading"><p className="content-kicker">Cuando ninguna opción es fácil</p><h2 id="consejos">Tres consejos para que el debate no se atasque</h2></div>
          <div className={styles.prose}>
            <p>Un dilema difícil funciona cuando nadie intenta buscar escapatorias. Si después de discutir un rato queréis aflojar el tono, podéis pasar a las <Link prefetch={false} href="/juegos/que-prefieres/preguntas-graciosas">preguntas graciosas de ¿Qué prefieres?</Link> o abrir el mazo completo en <Link prefetch={false} href="/juegos/que-prefieres">el juego online</Link>.</p>
            <h3>Prohibido buscar letra pequeña</h3>
            <p>Siempre sale alguien diciendo «me quedo sin cobertura en casa pero uso wifi» o «me compro una batería externa». Cortadlo desde el primer turno: las dos opciones se cumplen tal cual están escritas, sin parches, porque ahí está la gracia del dilema.</p>
            <h3>Poned un tope de diez segundos para votar</h3>
            <p>Si dejáis que alguien dude dos minutos en voz alta, el resto acaba mirando el móvil. Contad hasta diez, que todo el mundo vote a la vez (o toque su opción en el teléfono) y guardad el debate para después de ver cómo se ha partido la mesa.</p>
            <h3>Obligad a defender lo que perdéis, no lo que ganáis</h3>
            <p>En dilemas como elegir entre «que tu pareja lea tu chat con tu mejor amigo» o al revés, pedir a cada bando que explique qué le da miedo perder saca respuestas mucho más honestas que repetir lo bueno de su opción. Si alguien cambia de idea tras escuchar al otro bando, repetid el recuento.</p>
          </div>
        </section>
      }
      groups={[{
        id: "dilemas",
        title: "Dilemas difíciles de elegir",
        lead: "Imaginad que la opción elegida se cumple tal como está escrita.",
        lists: [{ items: dilemas.map(({ a, b }) => <span className={styles.dilemma} key={a}>{a} <em>o</em> {b}</span>) }],
      }]}
      faqs={FAQS}
    />
  );
}
