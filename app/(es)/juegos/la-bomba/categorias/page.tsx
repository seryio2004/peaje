import ListIndex, { ListIndexBack } from "../../../../games-shared/list-index";
import RelatedReading from "../../../../games-shared/related-reading";
import { listReading } from "@/lib/editorial-links";
import { getGame } from "@/lib/games";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { CATEGORIAS_BOMBA } from "@/lib/games/la-bomba/data/categorias";
import { GAME_TONES, type GameTone } from "@/lib/games/types";
import PageHero from "../../../../page-hero";

export const metadata = pageMetadata("/juegos/la-bomba/categorias");

const TONE_HEADINGS: Record<GameTone, string> = { tranquilo: "Categorías tranquilas", risas: "Categorías de risas", atrevido: "Categorías atrevidas" };

const TONE_INTROS: Record<GameTone, string> = {
  tranquilo: "Cosas de casa, del móvil, del súper y de la familia, con respuestas de sobra en cualquier mesa. Son las mejores para empezar, para grupos que se acaban de conocer y para la primera vuelta.",
  risas: "Torpezas, despistes y escenas cotidianas («Cosas que has contestado al camarero cuando te dice “que aproveche”», letras cantadas mal). Valen todas mientras el grupo se ría y nadie repita.",
  atrevido: "Citas, ligoteo, ex y mensajes de madrugada, con vergüenza ligera y nada explícito. Si alguien prefiere no responder, que diga «paso» y pase el móvil: la mecha sigue corriendo.",
};

export default function CategoriasPage() {
  return <main className="content-page">
    <div className="content-shell">
      <PageHero path="/juegos/la-bomba/categorias" title="Categorías y ejemplos para jugar a La bomba">
        <p>Aquí tienes {CATEGORIAS_BOMBA.length} categorías para jugar a La bomba, separadas en tranquilas, de risas y atrevidas. Todos los temas tienen muchas respuestas posibles para pasar la bomba de mano en mano sin que el grupo se atasque, tanto con nuestro temporizador oculto online como con papelitos.</p>
        <Link prefetch={false} className="primary-button" href="/juegos/la-bomba">Jugar a La bomba</Link>
      </PageHero>

      <ListIndex entries={GAME_TONES.map(tone => ({ id: `tono-${tone}`, title: TONE_HEADINGS[tone] }))} />

      <section className="content-section" aria-labelledby="elegir">
        <h2 id="elegir">Cómo elegir una buena categoría</h2>
        <div className="content-prose">
          <p>Una categoría funciona si cualquiera del grupo puede sacar al menos cinco respuestas sin pensar mucho. «Cosas que hay siempre en el cajón de los cables» da para varias vueltas; «capitales de Oceanía» se acaba en dos turnos y deja al grupo en silencio esperando la explosión. Si dudáis, decid tres respuestas en voz alta antes de encender la mecha: si cuesta, cambiadla.</p>
          <p>Las categorías de torpezas y anécdotas, como las de la sección de risas, cambian el juego: ya no se trata de enumerar objetos, sino de improvisar rápido mientras el grupo decide si la respuesta cuela. Alternadlas con las tranquilas para que la partida no se vuelva un examen.</p>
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
          <ListIndexBack />
        </section>;
      })}

      <section className="content-section" aria-labelledby="mas-juegos">
        <h2 id="mas-juegos">Más juegos con el mismo móvil</h2>
        <p>Si os quedáis con ganas de palabras, <Link prefetch={false} href="/juegos/palabras-prohibidas">Palabras prohibidas</Link> pone a describir por equipos con cuenta atrás. Para algo más tranquilo entre rondas, <Link prefetch={false} href="/juegos/mayor-o-menor">Mayor o menor exprés</Link> se juega en un minuto por persona.</p>
      </section>
      <RelatedReading title="Más ideas para jugar" links={listReading(getGame("la-bomba"), "categorias")} />
    </div>
  </main>;
}
