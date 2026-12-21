import RelatedReading from "../../games-shared/related-reading";
import { guideReading } from "@/lib/editorial-links";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import PageHero from "../../page-hero";
import AdPlacement from "../../ad-placement";

export const metadata = pageMetadata("/previa");

export default function PreviaPage() {
  return (
    <main className="content-page">
      <div className="content-shell">
        <PageHero path="/previa" title="Cómo jugar a El Peaje en una previa">
          <p>Si buscáis cartas para previas sin llevar baraja encima, El Peaje convierte un solo móvil en un juego de cartas online gratis y sin registro: la web mezcla las 52 cartas y guía la partida en grupo antes de salir.</p>
          <Link prefetch={false} className="primary-button" href="/jugar">Empezar a jugar gratis</Link>
        </PageHero>

        <section className="content-section editorial-grid" aria-labelledby="preparar-title">
          <div className="content-heading">
            <h2 id="preparar-title">Preparar una mesa que funcione</h2>
          </div>
          <div className="content-prose">
            <article><h3>1. Una pantalla a la vista</h3><p>Colocad el móvil en un lugar donde todos vean la carta. Asignad quién pulsa y evitad respuestas simultáneas. El QR sirve para abrir la web en otro dispositivo, pero no conecta las partidas: para una ruta compartida usad una sola pantalla.</p></article>
            <article><h3>2. Números y peajes claros</h3><p>En La patata, repartid números del 1 al número de jugadores antes de iniciar. Acordad una consecuencia breve para cada cruce y cómo puede omitirla quien no quiera participar. El destinatario de un pase se elige por número en la pantalla.</p></article>
            <article><h3>3. Un cierre para la sesión</h3><p>Decidid si vais a jugar una partida o una ronda por persona. No hay temporizador: los retrocesos pueden alargar un intento. Si tenéis que salir, podéis cerrar la partida y anotarla como interrumpida; no la contéis como recorrido completado.</p></article>
          </div>
        </section>

        <section className="content-section" aria-labelledby="grupo-title">
          <div className="content-heading">
            <h2 id="grupo-title">Qué modo elegir para el grupo</h2>
          </div>
          <div className="content-prose">
            <p>Para una partida corta, elegid Clásico con dificultad Fácil. Si queréis competir, Por puntos cuenta los fallos y los peajes. Con 3 a 8 jugadores, La patata permite pasar el móvil tras algunos aciertos; las cartas que lo permiten están ocultas hasta responder.</p>
            <p>Consulta <Link prefetch={false} href="/modos-de-juego">todos los modos y dificultades</Link> o lee <Link prefetch={false} href="/como-jugar">las reglas completas</Link> antes de empezar. Si os faltan ideas para los peajes, usad <Link prefetch={false} href="/castigos-para-previas">la tabla de castigos y retos para previas</Link>.</p>
          </div>
        </section>

        <AdPlacement position="after-previa" />

        <section className="responsible-section" aria-labelledby="grupo-cambia-title">
          <h2 id="grupo-cambia-title">Si alguien entra o sale del grupo</h2>
          <p>La patata fija el número de jugadores al empezar. Si cambia el grupo, terminad o interrumpid esa partida e iniciad otra con la nueva configuración. Para más de ocho personas, dividid la mesa o utilizad un operador por equipo; no existen salas compartidas entre móviles. Si buscáis alternar las cartas con otra dinámica en la misma noche, probad <Link prefetch={false} href="/juegos/el-impostor">El impostor</Link>, <Link prefetch={false} href="/juegos/yo-nunca">Yo nunca</Link> o la guía sobre <Link prefetch={false} href="/como-organizar-una-previa-en-casa">cómo organizar una previa en casa</Link>.</p>
          <Link prefetch={false} href="/juegos">Más juegos para la previa con un solo móvil →</Link>
        </section>
        <RelatedReading title="Para la próxima partida" links={guideReading("/previa")} />
      </div>
    </main>
  );
}
