import RelatedReading from "../../games-shared/related-reading";
import { guideReading } from "@/lib/editorial-links";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import PageHero from "../../page-hero";
import AdPlacement from "../../ad-placement";

export const metadata = pageMetadata("/castigos-para-previas");

const CHALLENGES: [card: string, title: string, body: string][] = [
  ["2", "Dedicatoria exprés", "Dedica una frase a alguien de la mesa, como si le dieras un premio. Sin repetir la de otra persona."],
  ["3", "Tu canción", "Elige la próxima canción de la lista. Si nadie la conoce, cuenta por qué te gusta."],
  ["4", "Acento prohibido", "Habla con un acento inventado hasta tu siguiente acierto."],
  ["5", "Dos verdades y una mentira", "Di tres frases sobre ti; el grupo vota cuál es la falsa."],
  ["6", "Cumplido obligatorio", "Dedica un cumplido sincero a la persona de tu derecha."],
  ["7", "Imitación", "Imita a alguien famoso hasta que el grupo lo adivine o pasen 20 segundos."],
  ["8", "Preguntas del grupo", "El grupo te hace una pregunta. Puedes responder o pasar sin dar explicaciones."],
  ["9", "Narrador de documentales", "Describe lo que hace la persona de tu izquierda con voz de documental durante 15 segundos."],
  ["10", "Foto del grupo", "Organizas y haces la foto del grupo; tú eliges la pose."],
  ["J", "Regla nueva", "Inventa una norma leve hasta el final de la partida, como no decir «carta»."],
  ["Q", "Elige un compañero", "Señala a alguien: el próximo peaje lo cumplís los dos."],
  ["K", "El rey decide", "El grupo escoge cualquier reto de esta tabla para ti."],
  ["A", "Pase libre", "Te libras de este peaje. Puedes guardarlo para regalárselo a otra persona."],
];

export default function ChallengesPage() {
  return (
    <main className="content-page">
      <div className="content-shell">
        <PageHero path="/castigos-para-previas" title="Retos y pruebas para previas">
          <p>Ideas de castigos y retos para previas en casa: una tabla del 2 al as para sortear pruebas graciosas con cartas, opciones según el ambiente y una regla para quien llega tarde. Todas se cumplen en la mesa, en menos de un minuto, y sirven como peajes en El Peaje o en cualquier juego de grupo.</p>
          <Link prefetch={false} className="primary-button" href="/juegos">Elegir un juego</Link>
        </PageHero>

        <nav className="article-related" aria-label="En esta guía">
          <a href="#llega-tarde">El que llega tarde</a><a href="#tabla-retos">Tabla del 2 al as</a><a href="#retos-title">Según el ambiente</a><a href="#otros-juegos">En otros juegos</a><a href="#limites">Límites</a>
        </nav>

        <section className="content-section" aria-labelledby="llega-tarde">
          <h2 id="llega-tarde">Reto para el que llega tarde a la previa</h2>
          <p>En casi todos los grupos hay alguien que llega cuando los demás ya llevan un rato. En lugar de discutir, convertidlo en un turno: quien llega el último juega una ruta de El Peaje delante de todos y cumple cada peaje que cruce.</p>
          <ol className="quick-rules">
            <li><strong>Abrid la partida.</strong> Entrad en <Link prefetch={false} href="/jugar">jugar a El Peaje</Link> y elegid un jugador con el modo Clásico.</li>
            <li><strong>Que elija la mesa la dificultad.</strong> Fácil tiene tres preguntas y un peaje. Difícil tiene cuatro preguntas y dos peajes.</li>
            <li><strong>Predice en voz alta.</strong> Mayor o menor, roja o negra y, al final, el palo exacto. Fallar te devuelve hacia atrás y puede obligarte a cruzar otra vez el peaje.</li>
            <li><strong>Cumple al cruzar.</strong> Cada peaje se resuelve con un reto de la tabla de abajo o con el que acordéis antes de empezar.</li>
          </ol>
          <p>Acertar el palo exacto tiene una probabilidad aproximada de una entre cuatro, así que la última pregunta suele obligar a repetir. Puedes ver los cálculos en <Link prefetch={false} href="/probabilidades">las probabilidades de El Peaje</Link>. Cuando termina la ruta, el reto queda cumplido y la persona se une al resto en <Link prefetch={false} href="/modos-de-juego">el modo de grupo La patata</Link>.</p>
        </section>

        <section className="content-section" aria-labelledby="tabla-retos">
          <h2 id="tabla-retos">Tabla de retos del 2 al as</h2>
          <p>Cuando alguien cruza un peaje o pierde una ronda, mirad la última carta que ha salido en pantalla, o sacad una de una baraja, y aplicad la fila de su valor. Así nadie elige el reto a dedo y la partida no se detiene a debatir.</p>
          <div className="probability-table-wrap" tabIndex={0} role="region" aria-label="Retos según el valor de la carta">
            <table className="probability-table">
              <caption>Retos según la carta</caption>
              <thead><tr><th scope="col">Carta</th><th scope="col">Reto</th><th scope="col">Qué hay que hacer</th></tr></thead>
              <tbody>
                {CHALLENGES.map(([card, title, body]) => (
                  <tr key={card}><th scope="row">{card}</th><td>{title}</td><td>{body}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>Si una fila no encaja con vuestro grupo, cambiadla antes de empezar. Los juegos marcan cuándo toca cumplir, pero no eligen retos: la tabla es vuestra.</p>
        </section>

        <AdPlacement position="after-previa" />

        <section className="content-section editorial-grid" aria-labelledby="retos-title">
          <div className="content-heading"><h2 id="retos-title">Retos para previas según el ambiente</h2></div>
          <div className="content-prose">
            <article><h3>Para romper el hielo</h3><p>Cuenta la anécdota más rara de tu semana, di tu plan ideal para esta noche o recomienda una serie en diez segundos. Funcionan bien cuando no todo el grupo se conoce.</p></article>
            <article><h3>Para reírse</h3><p>Narra en diez segundos lo último que desayunaste con voz de narrador de documentales, haz de presentador de la siguiente carta o cuenta un chiste malo. Si nadie se ríe, se repite al próximo peaje.</p></article>
            <article><h3>Para grupos grandes</h3><p>En La patata, quien cruza el peaje elige a otra persona para que lo cumpla con él. También podéis jugar por equipos y que el reto lo decida el equipo rival.</p></article>
          </div>
        </section>

        <section className="content-section" aria-labelledby="otros-juegos">
          <h2 id="otros-juegos">Cómo usar los retos en otros juegos</h2>
          <p>La tabla funciona como penalización en cualquier juego por turnos. En <Link prefetch={false} href="/juegos/la-bomba">La bomba</Link>, quien tenga el móvil cuando explote saca una carta y cumple su fila. En <Link prefetch={false} href="/juegos/el-impostor">El impostor</Link>, si el grupo no descubre al impostor, quien votó a otra persona saca una carta y cumple su fila. En <Link prefetch={false} href="/juegos/verdad-o-reto">Verdad o reto</Link>, la tabla sirve de reserva cuando a nadie se le ocurre un reto.</p>
          <p>Para competir sin retos, contad puntos: en el modo Por puntos de El Peaje un fallo suma un punto y cada peaje dos. Gana quien termine con menos. Tenéis más formas de organizar la mesa en <Link prefetch={false} href="/modos-de-juego">los modos y variantes de El Peaje</Link>.</p>
        </section>

        <section className="responsible-section" aria-labelledby="limites">
          <h2 id="limites">Qué no debería ser un reto</h2>
          <p>Nada que humille, que obligue a comer algo, que implique publicar en redes o escribir a otras personas, que cueste dinero o que ponga a alguien en peligro. Un buen reto es corto, se cumple en la mesa y hace gracia también a quien lo cumple. Cualquiera puede pasar sin dar explicaciones.</p>
          <Link prefetch={false} href="/previa">Cómo organizar El Peaje en la previa →</Link>
        </section>

        <section className="choice-guide" aria-labelledby="dudas-title">
          <h2 id="dudas-title">Dudas frecuentes</h2>
          <h3>¿Qué reto poner al que llega tarde a la previa?</h3>
          <p>Uno que sea un turno, no una humillación: que juegue una ruta de El Peaje en solitario y cumpla los peajes que cruce con la tabla de retos. Dura unos minutos y lo ve todo el grupo.</p>
          <h3>¿Hace falta descargar algo o crear una cuenta?</h3>
          <p>No. <Link prefetch={false} href="/jugar">El Peaje se juega en el navegador</Link>, gratis y sin registro, con un solo móvil para todo el grupo.</p>
          <h3>¿Y si alguien no quiere cumplir un reto?</h3>
          <p>Pasa y se sigue jugando. Si queréis llevar la cuenta, apuntadle un punto en lugar del reto. Consulta <Link prefetch={false} href="/como-jugar">las reglas completas de El Peaje</Link> antes de empezar.</p>
        </section>
        <RelatedReading title="Para la próxima partida" links={guideReading("/castigos-para-previas")} />
      </div>
    </main>
  );
}
