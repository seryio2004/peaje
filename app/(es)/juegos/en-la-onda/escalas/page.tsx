import ListIndex, { ListIndexBack } from "../../../../games-shared/list-index";
import RelatedReading from "../../../../games-shared/related-reading";
import { listReading } from "@/lib/editorial-links";
import { getGame } from "@/lib/games";
import Link from "next/link";
import { faqStructuredData, pageMetadata, serializeJsonLd } from "@/lib/seo";
import { ESCALAS } from "@/lib/games/en-la-onda/data/escalas";
import { GAME_TONES, type GameTone } from "@/lib/games/types";
import PageHero from "../../../../page-hero";
import styles from "./escalas.module.css";

const PATH = "/juegos/en-la-onda/escalas";
export const metadata = pageMetadata(PATH);

const TONE_HEADINGS: Record<GameTone, string> = { tranquilo: "Escalas tranquilas", risas: "Escalas de risas", atrevido: "Escalas atrevidas" };
const TONE_IDS: Record<GameTone, string> = { tranquilo: "tranquilas", risas: "risas", atrevido: "atrevidas" };
const TONE_INTROS: Record<GameTone, string> = {
  tranquilo: "Gustos, comida, planes y cosas de casa. Sirven para cualquier grupo, también para gente que se acaba de conocer, porque las pistas salen de la vida diaria.",
  risas: "Redes, vergüenzas pequeñas y lenguaje de internet: de «cringe» a «aura», de «main character» a «NPC». Funcionan mejor cuando el grupo ya se ha soltado.",
  atrevido: "Citas, ligoteo y ex, siempre en plan sugerente y nunca explícito. Dan para pistas muy comentadas: mejor con un grupo con confianza.",
};

const FAQS = [
  { question: "¿Qué hace buena una escala de En la onda?", answer: "Que tenga una gradación clara entre los dos extremos y que cada persona la entienda un poco a su manera. «Frío ↔ caliente» tiene gradación pero poco debate; «infravalorado ↔ sobrevalorado» tiene las dos cosas." },
  { question: "¿Puedo inventar mis propias escalas?", answer: "Sí. Elegid dos extremos opuestos, comprobad que se os ocurren al menos tres cosas para el centro y apuntadlos. Las escalas sobre gente del grupo, siempre en buen plan." },
  { question: "¿Cómo se juega con esta lista y sin la web?", answer: "Dibujad un semicírculo en un papel con los dos extremos. Quien da la pista marca el objetivo en secreto, lo tapa y el grupo señala con un boli dónde cree que está." },
  { question: "¿Qué pistas no valen?", answer: "Números, porcentajes y sinónimos de los extremos. Para «Lento ↔ Rápido», decir «rapidísimo» no vale; decir «una tortuga con prisa», sí." },
];

const EXAMPLES = [
  { escala: "Infravalorado ↔ Sobrevalorado", objetivo: "casi en el centro, un poco a la derecha", pista: "El brunch" },
  { escala: "Cringe ↔ Aura", objetivo: "del todo en «aura»", pista: "Responder un audio largo con un «ok» y seguir con tu vida" },
  { escala: "Beige flag ↔ Red flag", objetivo: "más cerca de «beige flag»", pista: "Que ponga nombre a sus plantas" },
] as const;

export default function EscalasPage() {
  return <main className="content-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqStructuredData(PATH, FAQS)) }} />
    <div className="content-shell">
      <PageHero path={PATH} title={`${ESCALAS.length} escalas para jugar a En la onda`}>
        <p>Lista de {ESCALAS.length} escalas para jugar a En la onda con pares de extremos ordenados por tono y ejemplos reales de pistas (como «Infravalorado ↔ Sobrevalorado» o «Cringe ↔ Aura»). Sirven para jugar dibujando la escala en papel o en el modo online con diana secreta y un solo móvil.</p>
        <Link prefetch={false} className="primary-button" href="/juegos/en-la-onda">Jugar a En la onda</Link>
      </PageHero>

      <ListIndex entries={[...GAME_TONES.map(tone => ({ id: TONE_IDS[tone], title: TONE_HEADINGS[tone] })), { id: "preguntas-frecuentes", title: "Dudas" }]} />

      <section className="content-section" aria-labelledby="como-dar-pistas">
        <div className="content-heading"><h2 id="como-dar-pistas">Cómo dar una buena pista</h2></div>
        <div className={styles.prose}>
          <p>Una pista funciona cuando tu grupo la colocaría justo donde tú la ves. No se trata de tener razón, sino de pensar como los demás: si todos sabéis que una amiga del grupo vive en su main character era, ponerla de pista en «Main character ↔ NPC» es casi una diana segura.</p>
          <p>Cuando el objetivo cae en un extremo, busca lo más exagerado que se te ocurra. Cuando cae en el centro, busca algo que divida: ahí es donde el grupo discute y la partida se pone buena. Y si no se te ocurre nada en diez segundos, pide otra escala.</p>
          <h3>Tres ejemplos</h3>
          <ul className={styles.examples}>
            {EXAMPLES.map(example => <li key={example.escala}><strong>{example.escala}</strong><span>Objetivo {example.objetivo}. Pista: «{example.pista}».</span></li>)}
          </ul>
        </div>
      </section>

      {GAME_TONES.map(tone => {
        const list = ESCALAS.filter(escala => escala.tono === tone);
        return <section className="content-section" aria-labelledby={TONE_IDS[tone]} key={tone}>
          <div className="content-heading"><h2 id={TONE_IDS[tone]}>{TONE_HEADINGS[tone]}</h2></div>
          <p className={styles.groupLead}>{TONE_INTROS[tone]} Son {list.length} escalas.</p>
          <ol className={styles.list}>{list.map(escala => <li key={escala.izquierda + escala.derecha}><span>{escala.izquierda}</span><span className={styles.arrow} aria-hidden="true">↔</span><span className="sr-only"> hasta </span><span>{escala.derecha}</span></li>)}</ol>
          <ListIndexBack />
        </section>;
      })}

      <section className="content-section faq-section" aria-labelledby="preguntas-frecuentes">
        <div className="content-heading"><h2 id="preguntas-frecuentes">Preguntas frecuentes</h2></div>
        <div className="faq-list">{FAQS.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
      </section>

      <section className="content-section" aria-labelledby="mas-juegos">
        <div className="content-heading"><h2 id="mas-juegos">Mejor, que el móvil esconda la diana</h2></div>
        <p className={styles.groupLead}>En la página del juego las escalas salen de una en una, con el objetivo escondido hasta que fijáis la aguja y los puntos contados solos. Si os gusta debatir opiniones, probad también <Link prefetch={false} href="/juegos/que-prefieres">¿Qué prefieres?</Link>; si preferís adivinar quién miente, <Link prefetch={false} href="/juegos/el-impostor">El impostor</Link>.</p>
        <div className={styles.cta}>
          <Link prefetch={false} className="primary-button" href="/juegos/en-la-onda">Jugar a En la onda</Link>
          <Link prefetch={false} className="secondary-button" href="/juegos">Ver todos los juegos</Link>
        </div>
      </section>
      <RelatedReading title="Más ideas para jugar" links={listReading(getGame("en-la-onda"), "escalas")} />
    </div>
  </main>;
}
