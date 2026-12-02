import Link from "next/link";
import { meta } from "@/lib/games/el-peaje/meta";
import { content } from "@/lib/games/el-peaje/content";
import { GAME_MODES } from "@/lib/site-content";
import GamePage, { gameMetadata } from "../../../games-shared/game-page";

export const metadata = gameMetadata(meta);

const GUIDES = [
  { number: "01", suit: "♠", title: "Tiene reglas y todo", text: "Adivina la carta, avanza y resuelve los peajes. Está explicado aquí por si lo de pulsar cosas no funciona.", href: "/como-jugar", action: "Leer las reglas" },
  { number: "02", suit: "♦", title: "El problema, a tu gusto", text: "Seis modos, incluido La patata para grupos, y variantes para organizar la sesión.", href: "/modos-de-juego", action: "Ver los modos" },
  { number: "03", suit: "♣", title: "¿Pero esto por qué?", text: "Qué pasa al fallar, cuándo cambia el turno y cuándo acaba la partida. Todo menos por qué has elegido esa carta.", href: "/preguntas-frecuentes", action: "Resolver dudas" },
];

/** El Peaje: the flagship game. Plays on /jugar/; this page inherits the old home content and links to its guides. */
export default function ElPeajePage() {
  return <GamePage game={meta} content={content} playZoneTitle="Juega ahora: la baraja ya está mezclada"
    extra={<>
      <div className="route-strip" aria-label="Características del juego">
        <div><strong>52</strong><span>cartas. Las hemos contado.</span></div>
        <div><strong>1–8</strong><span>jugadores según el modo</span></div>
        <div><strong>06</strong><span>modos de juego</span></div>
        <div><strong>2–3</strong><span>dificultades según el modo</span></div>
      </div>
      <section className="landing-section" aria-labelledby="guias-title">
        <div className="content-heading">
          <p className="content-kicker">El manual que vas a saltarte</p>
          <h2 id="guias-title">Luego no digas que no estaba explicado.</h2>
          <p>Reglas, modos y respuestas. Está todo aquí, bastante a mano.</p>
        </div>
        <div className="landing-card-grid">
          {GUIDES.map(guide => (
            <Link prefetch={false} className="exit-card" href={guide.href} key={guide.number}>
              <div className="exit-card-top"><span>SALIDA {guide.number}</span><span aria-hidden="true">{guide.suit}</span></div>
              <h3>{guide.title}</h3><p>{guide.text}</p>
              <span className="exit-card-action">{guide.action}<span aria-hidden="true">↗</span></span>
            </Link>
          ))}
        </div>
      </section>
      <section className="landing-section" aria-labelledby="decisiones-title">
        <div className="content-heading"><p className="content-kicker">Antes de echarle la culpa al mazo</p><h2 id="decisiones-title">Hay decisiones detrás de cada carta.</h2><p>Un 8 da las mismas opciones de mayor y menor al empezar. Después de revelar cartas, esa igualdad puede desaparecer. El recorrido combina esa información con retrocesos y peajes: no basta con acertar una vez.</p></div>
        <div className="landing-card-grid">
          <Link prefetch={false} className="exit-card" href="/probabilidades"><h3>Cuenta las posibilidades</h3><p>Una tabla para cada valor y ejemplos calculados con la baraja de 52 cartas del juego.</p><span className="exit-card-action">Ver probabilidades →</span></Link>
          <Link prefetch={false} className="exit-card" href="/estrategia"><h3>Decide con lo que sabes</h3><p>Cuándo ayuda recordar cartas y qué cuesta un fallo cerca de un peaje.</p><span className="exit-card-action">Leer estrategia →</span></Link>
          <Link prefetch={false} className="exit-card" href="/previa"><h3>Prepara la previa</h3><p>Una pantalla a la vista, números para La patata y peajes claros antes de repartir.</p><span className="exit-card-action">Organizar la partida →</span></Link>
        </div>
      </section>
      <section className="landing-responsible">
        <div><p className="content-kicker">Un segundo de seriedad</p><h2>Que mañana<br />os sigáis hablando.</h2></div>
        <div><p>El peaje lo ponéis vosotros: puntos, preguntas o retos cortos. Acordad algo que os apetezca a todos. Si alguien pasa, se respeta. No hace falta montar un interrogatorio por una carta.</p><Link prefetch={false} href="/castigos-para-previas">Ideas de retos para los peajes <span aria-hidden="true">↗</span></Link></div>
      </section>
      <section className="landing-section share-invitation"><p className="content-kicker">Para el grupo de los 400 mensajes sin leer</p><h2>Mándales algo que se pueda jugar.</h2><p>Pásales el QR. No hay que hacerse una cuenta ni descargarse nada. Cada móvil abre su propia partida; para jugar en grupo, compartid una pantalla.</p><Link prefetch={false} className="secondary-button" href="/compartir">Compartir el QR o el enlace →</Link></section>
    </>}>
    <p>La partida se abre en <Link prefetch={false} href="/jugar">la mesa de juego de El Peaje</Link>: elige jugadores, modo y dificultad, y reparte. Funciona en el navegador del móvil o del ordenador, gratis y sin registro.</p>
    <ul className="gs-links" aria-label="Modos de juego">
      {GAME_MODES.map(mode => <li key={mode.number}><strong>{mode.title}</strong> · {mode.summary}</li>)}
    </ul>
    <div className="gs-button-row">
      <Link prefetch={false} className="secondary-button" href="/jugar">Venga, reparte <span aria-hidden="true">↗</span></Link>
      <Link prefetch={false} className="secondary-button" href="/como-jugar">Pero cómo se juega</Link>
    </div>
  </GamePage>;
}
