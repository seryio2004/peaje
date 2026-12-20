import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import PageHero from "../../page-hero";

export const metadata = pageMetadata("/juegos-de-beber");

// Recovered on 20 December 2026 by decision of the site owner: it is the page
// behind «peaje juego de beber», the search that brings most clicks. It is the
// only page that talks about drinking, it carries no ads and nothing in the
// games themselves changes (see docs/juegos-de-beber.md).
export default function DrinkingGamePage() {
  return (
    <main className="content-page">
      <div className="content-shell">
        <PageHero path="/juegos-de-beber" title="El Peaje, juego de beber con cartas online">
          <p>El peaje de toda la vida se juega con una baraja: predices la siguiente carta y, si fallas o cruzas un peaje, bebes. Aquí la baraja la pone el móvil. Mezcla las 52 cartas, lleva la ruta y avisa de cada peaje, así que nadie tiene que hacer de crupier.</p>
          <Link prefetch={false} className="primary-button" href="/jugar">Jugar a El Peaje</Link>
        </PageHero>

        <section className="content-section" aria-labelledby="reglas-title">
          <h2 id="reglas-title">Cómo se juega al peaje con bebida</h2>
          <ol className="quick-rules">
            <li><strong>Abrid la partida en un móvil.</strong> Entrad en <Link prefetch={false} href="/jugar">jugar a El Peaje</Link>. No hace falta app, cuenta ni baraja.</li>
            <li><strong>Pactad el precio antes de empezar.</strong> Lo normal es un sorbo por fallo y dos por cada peaje, la misma cuenta que usa el modo Por puntos.</li>
            <li><strong>Predecid la carta.</strong> Mayor o menor, roja o negra y, al final, el palo exacto. En Media y Difícil también hay que decir si el palo es redondo (corazones, tréboles) o picudo (diamantes, picas).</li>
            <li><strong>Si fallas, retrocedes.</strong> El empate cuenta como fallo y el as es la carta más alta. Al volver atrás también se paga cada peaje que cruces.</li>
            <li><strong>La ruta acaba en el palo.</strong> La partida termina al acertar el palo exacto de la última pregunta o al agotar la baraja.</li>
          </ol>
        </section>

        <section className="content-section" aria-labelledby="modo-title">
          <h2 id="modo-title">Qué modo elegir según cuántos seáis</h2>
          <div className="probability-table-wrap" tabIndex={0} role="region" aria-label="Modos de El Peaje según los jugadores">
            <table className="probability-table">
              <caption>Una sola pantalla para toda la mesa</caption>
              <thead><tr><th scope="col">Grupo</th><th scope="col">Modo</th><th scope="col">Quién paga</th></tr></thead>
              <tbody>
                <tr><th scope="row">Dos personas</th><td>Turnos rápidos</td><td>Cada uno lleva su ruta. Al fallar, pagas y el turno pasa al otro.</td></tr>
                <tr><th scope="row">De 3 a 8</th><td>La patata</td><td>Quien tiene el móvil. Con algunas cartas acertadas puedes pasárselo a otro.</td></tr>
                <tr><th scope="row">Todos contra la baraja</th><td>Cooperativo</td><td>La mesa entera. Al sexto fallo se acaba la partida.</td></tr>
                <tr><th scope="row">Para competir</th><td>Por puntos</td><td>Una ruta cada uno. El marcador suma 1 por fallo y 2 por peaje, y pierde quien acabe con más.</td></tr>
              </tbody>
            </table>
          </div>
          <p>Los seis modos y las tres dificultades están en <Link prefetch={false} href="/modos-de-juego">modos de El Peaje</Link>. Las reglas con ejemplos de turnos, en <Link prefetch={false} href="/como-jugar">cómo jugar</Link>.</p>
        </section>

        <section className="content-section" aria-labelledby="ejemplo-title">
          <h2 id="ejemplo-title">Una ronda de ejemplo</h2>
          <p>La carta de referencia es el 6 de corazones y dices mayor. Sale el 10 de tréboles: aciertas y avanzas. Si saliera el 6 de diamantes, sería fallo, porque el empate no salva. Retrocedes, y si en el camino de vuelta hay un peaje, también se paga.</p>
          <p>En La patata, el 10 de tréboles podría ser una de las 20 cartas de pase. Entonces decides si sigues tú o le pasas el móvil a otra persona, que hereda la ruta tal como está.</p>
        </section>

        <section className="responsible-section" aria-labelledby="cabeza-title">
          <h2 id="cabeza-title">Antes de repartir</h2>
          <p>Solo para mayores de edad. Que sean sorbos y no vasos enteros: en una mala racha se encadenan varios fallos y algún peaje de vuelta. Dejad agua en la mesa y que nadie que vaya a conducir juegue con bebida.</p>
          <p>Quien no beba juega igual. Puede apuntarse los puntos, o la mesa entera puede elegir Peaje seguro, que cambia cada peaje por una pregunta o un reto pequeño. Si os faltan ideas, la <Link prefetch={false} href="/castigos-para-previas">tabla de retos para previas</Link> tiene uno para cada carta.</p>
        </section>

        <section className="choice-guide" aria-labelledby="dudas-title">
          <h2 id="dudas-title">Dudas frecuentes</h2>
          <h3>¿Cuántas personas pueden jugar?</h3>
          <p>De 1 a 8 con un solo móvil. A partir de nueve, mejor dos mesas, cada una con su móvil.</p>
          <h3>¿La web dice cuánto beber?</h3>
          <p>No. El juego marca los fallos y los peajes, y el precio de cada uno lo pactáis vosotros antes de empezar.</p>
          <h3>¿Hay otros juegos para la misma noche?</h3>
          <p>Sí. Para cuando os canséis de cartas, el <Link prefetch={false} href="/recomendador-de-juegos">recomendador de juegos</Link> propone tres según cuántos sois y el tiempo que tenéis.</p>
        </section>
      </div>
    </main>
  );
}
