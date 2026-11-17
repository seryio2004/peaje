import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { CATEGORIAS_BOMBA } from "@/lib/games/la-bomba/data/categorias";
import { GAME_TONES, type GameTone } from "@/lib/games/types";
import PageHero from "../../../../page-hero";

export const metadata = pageMetadata("/juegos/la-bomba/categorias");

const TONE_HEADINGS: Record<GameTone, string> = { tranquilo: "Categorías tranquilas", risas: "Categorías de risas", atrevido: "Categorías atrevidas" };

const TONE_INTROS: Record<GameTone, string> = {
  tranquilo: "Categorías de toda la vida, con decenas de respuestas cada una. Son las mejores para empezar, para grupos que se acaban de conocer y para la primera vuelta de la noche.",
  risas: "Aquí no hay respuestas correctas: hay que inventar. Valen todas mientras el grupo se ría y nadie repita. Funcionan mejor cuando el grupo ya ha entrado en calor.",
  atrevido: "Citas, cumplidos y planes de dos, con un punto de vergüenza ligera y nada que incomode. Si alguien prefiere no responder, que diga «paso» y pase el móvil: la mecha sigue corriendo.",
};

export default function CategoriasPage() {
  return <main className="content-page">
    <div className="content-shell">
      <PageHero path="/juegos/la-bomba/categorias" kicker="La bomba · lista completa" title="Categorías para jugar a La bomba">
        <p>Estas son las {CATEGORIAS_BOMBA.length} categorías que usa La bomba, ordenadas por tono. Todas tienen muchas respuestas posibles, que es lo que necesita un juego en el que cada persona dice una palabra y pasa el móvil antes de que explote. Podéis jugar con la versión del móvil, que las reparte sin repetir, o leerlas de esta lista y usar cualquier temporizador que no muestre el tiempo.</p>
        <Link prefetch={false} className="primary-button" href="/juegos/la-bomba">Jugar a La bomba</Link>
      </PageHero>

      <section className="content-section" aria-labelledby="elegir">
        <h2 id="elegir">Cómo elegir una buena categoría</h2>
        <div className="content-prose">
          <p>Una categoría funciona si cualquiera del grupo puede sacar al menos cinco respuestas sin pensar mucho. «Animales» da para varias vueltas; «capitales de Oceanía» se acaba en dos turnos y deja al grupo en silencio esperando la explosión. Si dudáis, decid tres respuestas en voz alta antes de encender la mecha: si cuesta, cambiadla.</p>
          <p>Las categorías de inventar, como las de la sección de risas, cambian el juego: ya no se trata de recordar sino de improvisar, y el grupo decide si una respuesta cuela. Alternadlas con las clásicas para que la partida no se vuelva un examen.</p>
          <p>Si jugáis sin la web, apuntad varias categorías en papelitos, sacadlas de una bolsa y usad un temporizador que no enseñe los segundos. Lo importante es que nadie sepa cuándo va a sonar.</p>
        </div>
      </section>

      {GAME_TONES.map(tone => {
        const list = CATEGORIAS_BOMBA.filter(category => category.tono === tone);
        if (!list.length) return null;
        return <section className="content-section" aria-labelledby={`tono-${tone}`} key={tone}>
          <h2 id={`tono-${tone}`}>{TONE_HEADINGS[tone]} ({list.length})</h2>
          <p>{TONE_INTROS[tone]}</p>
          <ol className="quick-rules">{list.map(category => <li key={category.texto}>{category.texto}</li>)}</ol>
        </section>;
      })}

      <section className="content-section" aria-labelledby="mas-juegos">
        <h2 id="mas-juegos">Más juegos con el mismo móvil</h2>
        <p>Si os quedáis con ganas de palabras, <Link prefetch={false} href="/juegos/palabras-prohibidas">Palabras prohibidas</Link> pone a describir por equipos con cuenta atrás. Para algo más tranquilo entre rondas, <Link prefetch={false} href="/juegos/mayor-o-menor">Mayor o menor exprés</Link> se juega en un minuto por persona.</p>
      </section>
    </div>
  </main>;
}
