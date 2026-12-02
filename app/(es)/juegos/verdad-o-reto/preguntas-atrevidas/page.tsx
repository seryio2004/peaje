import Link from "next/link";
import { RETOS } from "@/lib/games/verdad-o-reto/data/retos";
import { VERDADES } from "@/lib/games/verdad-o-reto/data/verdades";
import { meta } from "@/lib/games/verdad-o-reto/meta";
import { pageMetadata } from "@/lib/seo";
import PhraseListPage from "../../yo-nunca/phrase-list-page";
import styles from "../../yo-nunca/lists.module.css";

const page = "preguntas-atrevidas";
export const metadata = pageMetadata(`/juegos/verdad-o-reto/${page}`);

const verdades = VERDADES.filter(card => card.tono === "atrevido").map(card => card.texto);
const retos = RETOS.filter(card => card.tono === "atrevido").map(card => card.texto);

const FAQS = [
  { question: "¿Qué nivel tienen estas preguntas atrevidas?", answer: "Son de salseo y vergüenza ligera: citas, mensajes borrados, crush y formas de ligar. No hay preguntas sexuales explícitas ni retos que obliguen a tocar a nadie, enseñar la galería del móvil o mandar mensajes a terceros." },
  { question: "¿Se puede pasar una pregunta si alguien se incomoda?", answer: "Sí, siempre. Si una tarjeta toca un tema personal o nombra a un ex reciente, basta con decir «paso» y seguir con el siguiente turno. En el juego online el botón «Paso» no resta puntos y «Otra tarjeta» cambia la tarjeta al instante." },
  { question: "¿Valen estas tarjetas para jugar en pareja?", answer: "Sí, sobre todo las verdades sobre primeras impresiones, gestos que enamoran y retos de improvisación en casa. Las pocas que mencionan a «alguien de esta mesa» se saltan o se adaptan al otro sobre la marcha." },
  { question: "¿Cómo juego solo con este mazo en el móvil?", answer: "El botón «Jugar con esta lista» abre Verdad o reto con el tono «Atrevido» ya marcado. Solo tenéis que escribir los nombres y pulsar «Sortear quién empieza»; si más adelante queréis bajar el ritmo, el botón «Tono» permite añadir «Tranquilo» o «Risas» en mitad de la partida." },
];

export default function PreguntasAtrevidasPage() {
  return (
    <PhraseListPage
      game={meta}
      page={page}
      playHref="/juegos/verdad-o-reto/?tono=atrevido"
      kicker={`${verdades.length} verdades · ${retos.length} retos`}
      title="Preguntas atrevidas para jugar a Verdad o reto"
      intro={<p>Aquí tenéis las {verdades.length} verdades y los {retos.length} retos del tono atrevido: citas fallidas, indirectas en redes y pequeñas vergüenzas como «¿Cuál es el ick más absurdo que te ha hecho perder el interés de golpe?» o el reto de hacer una declaración de amor a la nevera. Esta lista encaja en grupos con confianza o en una cita con varias quedadas encima, cuando los temas tranquilos ya se quedan cortos. Leed las tarjetas en voz alta por turnos o pulsad «Jugar con esta lista» para abrir el juego online con el tono «Atrevido» ya marcado.</p>}
      editorial={
        <section className="content-section" aria-labelledby="consejos">
          <div className="content-heading"><p className="content-kicker">Antes de sacar la primera tarjeta</p><h2 id="consejos">Tres consejos para jugar en tono atrevido</h2></div>
          <div className={styles.prose}>
            <p>Estas cien tarjetas tiran de ligoteo, ex y primeras impresiones, pero ninguno de los retos pide contacto físico ni escribir a nadie fuera del salón. Si preferís calentar antes con tarjetas suaves, tenéis todos los tonos juntos en la <Link prefetch={false} href="/juegos/verdad-o-reto/preguntas-y-retos">lista general de Verdad o reto</Link>.</p>
            <h3>Calentad con tres turnos suaves</h3>
            <p>Abrir la noche preguntando «¿Has tenido un crush con alguien de esta mesa, aunque fuera un segundo?» suele congelar el salón. Empezad con preguntas sobre citas pasadas o mensajes borrados y dejad las que señalan a gente de la mesa para cuando el grupo ya esté suelto.</p>
            <h3>Acordad qué nombres quedan fuera</h3>
            <p>En grupos donde hay parejas, exparejas o compañeros de trabajo, basta una regla de diez segundos al empezar: «no se nombran personas que no están aquí» o «las preguntas de ex se cuentan sin nombres». Quita tensión y hace que la gente suelte la anécdota de verdad.</p>
            <h3>Si alguien duda, ofrecedle cambiar a reto</h3>
            <p>A veces toca una verdad que pilla en frío pero apetece seguir jugando. Si leéis desde aquí, permitid cambiar esa pregunta por un reto del mismo bloque, como inventar la bio de una app de citas para la persona de la derecha. En el móvil basta con pulsar «Otra tarjeta» para sacar otra o «Paso» sin dar explicaciones.</p>
          </div>
        </section>
      }
      groups={[
        { id: "verdades", title: "Verdades atrevidas", lead: "Preguntas sobre citas, primeras impresiones y pequeños flechazos.", lists: [{ items: verdades }] },
        { id: "retos", title: "Retos atrevidos", lead: "Imitaciones y escenas inventadas que podéis hacer en el salón.", lists: [{ items: retos }] },
      ]}
      faqs={FAQS}
    />
  );
}
