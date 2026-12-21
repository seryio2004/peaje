import RelatedReading from "../../games-shared/related-reading";
import { guideReading } from "@/lib/editorial-links";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { DIFFICULTIES, GAME_MODES } from "../../../lib/site-content";
import AdPlacement from "../../ad-placement";
import PageHero from "../../page-hero";

export const metadata = pageMetadata("/modos-de-juego");

/** Formerly /variantes/ (301 to /modos-de-juego/, see public/_redirects). */
const SESSION_VARIANTS = [
  { title: "Una ruta para romper el hielo", players: "1 o 2", setup: "Clásico, dificultad fácil. Elegid una pregunta breve como peaje.", rules: "Jugad una sola partida hasta completar la ruta o agotar el mazo. Si sois dos, una persona predice en voz alta y la otra revela y valida; intercambiad papeles en la siguiente partida.", time: "Reservad 5–10 minutos", difference: "Reduce la sesión a un recorrido de tres preguntas. No impone un límite de tiempo al motor: si la partida se alarga, podéis cerrarla sin anotarla como victoria." },
  { title: "Duelo de dos rutas", players: "2", setup: "Turnos rápidos, misma dificultad para ambos. Acordad antes si gana quien complete primero.", rules: "Cada persona conserva su ruta y baraja. Al acertar sigue; al fallar cede el turno. Para una revancha, empezad una partida nueva e intercambiad quién comienza. Anotad el resultado fuera de la web.", time: "Reservad 10–20 minutos para ida y revancha", difference: "Usa el modo de turnos ya implementado. El objetivo de la sesión lo acordáis vosotros; no añade un ranking ni sincroniza mazos." },
  { title: "La patata con reparto de participación", players: "3–8", setup: "La patata normal. Asignad los números de jugador y colocad el móvil donde todos vean las cartas.", rules: "Cuando se habilite un pase, elegid a quien menos haya respondido. Si hay empate, seguid el orden de los números. Llevad la cuenta en papel. Un fallo conserva el móvil y un peaje debe completarse antes de cederlo.", time: "Reservad 10–15 minutos por sesión", difference: "Añade un acuerdo social al pase opcional. No garantiza un número igual de turnos, porque las cartas de pase y los aciertos siguen siendo necesarios." },
  { title: "Mesa por equipos", players: "4–8, en dos equipos", setup: "Cooperativo, dificultad media. Cada equipo juega una partida nueva; anotad quién llega al final y con cuántos fallos.", rules: "En cada equipo una persona pulsa y todos debaten la predicción antes de revelar. Si ambos completan, gana quien tenga menos fallos; si empatan, compartid el resultado. Si ninguno completa, repetid en fácil. La web termina el reto al sexto fallo.", time: "Reservad 15–25 minutos para las dos partidas", difference: "Los equipos y la comparación se gestionan fuera del juego. El modo cooperativo sigue teniendo una sola ruta y no identifica a cada miembro." },
  { title: "Peajes de conversación", players: "1–8 según la configuración", setup: "Para uno o dos, Peaje seguro. Para 3–8, La patata. Preparad cinco preguntas sencillas: una recomendación, un recuerdo divertido o una preferencia.", rules: "En cada cruce escoged una pregunta y contestadla o pasad sin explicar el motivo. Confirmad el peaje para continuar. Evitad tareas físicas o preguntas personales que alguien no quiera responder.", time: "Reservad 10–20 minutos, según las conversaciones", difference: "Sustituye la consecuencia social del peaje por conversación. No cambia las cartas, los retrocesos ni la necesidad de confirmar cada cruce." },
  { title: "Tres intentos por puntos", players: "2–8 por turnos, con un solo operador", setup: "Por puntos, dificultad media. Preparad una hoja con tres columnas de resultados para cada participante.", rules: "Cada persona inicia tres partidas nuevas en configuración de un jugador. Para cada ruta completada apuntad fallos + 2 × peajes. Ordenad primero por número de rutas completadas, después por menor suma de puntos de esas rutas. Marcad los mazos agotados como no completados; si hay empate, compartid puesto.", time: "Reservad 5–10 minutos por intento; con grupos puede ser una sesión larga", difference: "Propone una clasificación manual que distingue completar de agotar el mazo. No presenta un marcador online ni equipara barajas diferentes como si fueran idénticas." },
];

export default function ModesPage() {
  return (
    <main className="content-page">
      <div className="content-shell">
        <PageHero path="/modos-de-juego" title="Qué modo de El Peaje elegir según el grupo">
          <p>
            Compara los seis modos de juego de El Peaje, de 1 a 8 jugadores, y sus variantes de mesa
            (como Turnos rápidos para dos personas o La patata para grupos de 3 a
            8) junto con la dificultad que encaje con vuestro tiempo.
          </p>
          <Link prefetch={false} className="primary-button" href="/jugar">Elegir configuración</Link>
        </PageHero>

        <section className="content-section" aria-labelledby="modes-title">
          <div className="content-heading">
            <h2 id="modes-title">Elige el ritmo y el objetivo</h2>
          </div>
          <div className="variants-grid mode-detail-grid">
            {GAME_MODES.map((mode) => (
              <article key={mode.number}>
                <h3>{mode.title}</h3>
                <span>{mode.summary}</span>
                <p>{mode.text}</p>
              </article>
            ))}
          </div>
        </section>

        <AdPlacement position="after-modes" />

        <section className="content-section" aria-labelledby="difficulty-title">
          <div className="content-heading">
            <h2 id="difficulty-title">La dificultad cambia la ruta</h2>
            <p>Los cinco modos originales tienen tres niveles. La patata usa dos: Normal y Difícil.</p>
          </div>
          <div className="choice-guide">
            <h3>Las dos dificultades de La patata</h3>
            <p><strong>Normal:</strong> el recorrido difícil habitual, con 4 preguntas y 2 peajes.</p>
            <p><strong>Difícil:</strong> 5 preguntas y 2 peajes. Añade par o impar antes del palo exacto: J = 11, Q = 12, K = 13 y A = 14.</p>
          </div>
          <div className="difficulty-guide difficulty-guide-standalone">
            <div className="difficulty-guide-heading"><h3>Comparativa rápida</h3></div>
            <div className="difficulty-guide-grid">
              {DIFFICULTIES.map((difficulty) => (
                <article key={difficulty.title}>
                  <strong>{difficulty.title}</strong>
                  <span>{difficulty.detail}</span>
                  <p>{difficulty.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="choice-guide" aria-labelledby="choice-title">
          <h2 id="choice-title">¿Cuál conviene elegir?</h2>
          <p><strong>Para aprender:</strong> clásico y fácil.</p>
          <p><strong>Para competir:</strong> por puntos y dificultad media.</p>
          <p><strong>Para grupos de 3 a 8:</strong> La patata, con un móvil compartido y pases sorpresa al acertar. Si necesitas repasar el orden de preguntas antes de empezar, consulta <Link prefetch={false} href="/como-jugar">las reglas de El Peaje</Link> o <Link prefetch={false} href="/castigos-para-previas">ideas de retos para los peajes</Link>.</p>
        </section>

        <section className="content-section" aria-labelledby="variantes">
          <div className="content-heading">
            <h2 id="variantes">Variantes para organizar una sesión</h2>
            <p>Seis propuestas que usan las opciones actuales de El Peaje. Son acuerdos para vuestra sesión, no botones nuevos: el motor conserva sus reglas y los tiempos son orientativos, no duraciones medidas.</p>
          </div>
          <div className="variants-grid mode-detail-grid">
            {SESSION_VARIANTS.map((variant) => (
              <article key={variant.title}>
                <h3>{variant.title}</h3>
                <span>{variant.players} · {variant.time}</span>
                <p><strong>Preparación:</strong> {variant.setup}</p>
                <p><strong>Reglas:</strong> {variant.rules}</p>
                <p><strong>Qué cambia:</strong> {variant.difference}</p>
              </article>
            ))}
          </div>
          <p>Si sois más de ocho, formad mesas separadas o jugad por equipos con un operador: La patata admite como máximo ocho números de jugador y cada móvil abre una partida independiente. Para mesas numerosas también tenéis <Link prefetch={false} href="/juegos-para-grupos-grandes">juegos para grupos grandes</Link> como <Link prefetch={false} href="/juegos/palabras-prohibidas">Palabras prohibidas</Link> y <Link prefetch={false} href="/juegos/la-bomba">La bomba</Link>.</p>
        </section>
        <RelatedReading title="Para la próxima partida" links={guideReading("/modos-de-juego")} />
      </div>
    </main>
  );
}
