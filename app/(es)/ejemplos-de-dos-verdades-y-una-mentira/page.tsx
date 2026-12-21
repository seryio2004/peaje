import Link from "next/link";
import AdPlacement from "../../ad-placement";
import EditorialList, { ListBlock } from "../../editorial-list";
import { DOS_VERDADES_TOTAL, TEMAS, TRIOS } from "@/lib/editorial-lists/dos-verdades";
import { pageMetadata } from "@/lib/seo";

const PATH = "/ejemplos-de-dos-verdades-y-una-mentira";
export const metadata = pageMetadata(PATH);

const ORDINAL = ["primera", "segunda", "tercera"] as const;

const TRUCOS: { title: string; text: string }[] = [
  { title: "Iguala las tres frases", text: "Si dos frases ocupan una línea y la tercera trae fechas y nombres, la mesa ya sabe cuál es. Mismo tamaño, mismo tono y el mismo nivel de detalle en las tres." },
  { title: "Gasta tu verdad más rara", text: "La frase que suena a invento («Una cabra me robó el mapa en una excursión») se lleva casi todos los votos. Si es verdad, has ganado la ronda." },
  { title: "Una mentira normal", text: "«Aprobé el carné de conducir a la primera» cuela mejor que cualquier exageración. Piensa una respuesta para la pregunta más probable («¿en qué autoescuela?») antes de empezar." },
  { title: "Contesta corto", text: "Quien se justifica mucho se delata. Ante cualquier pregunta, un dato concreto y silencio. Si te ríes, ríete igual en las tres." },
];

const FAQS = [
  { question: "¿Cuántas personas hacen falta para jugar?", answer: "Desde tres. Entre cuatro y ocho cada persona dice su trío y todo el mundo vota; con más de diez conviene jugar por equipos para que la ronda no se haga larga." },
  { question: "¿Cómo se pilla la mentira?", answer: "Fíjate en la frase con más detalle que las otras dos, en la que se cuenta más rápido y en las respuestas que llegan demasiado preparadas. Y pregunta por lo que no se puede inventar al momento: un nombre, una fecha, un color." },
  { question: "¿Y si no se me ocurren verdades curiosas?", answer: "Usa esta lista como chuleta: busca dos frases que sean ciertas en tu caso y elige una tercera que no lo sea. Casi todo el mundo tiene alguna de manías o de comida que sirve." },
  { question: "¿Funciona con gente que no se conoce?", answer: "Es de los mejores juegos para eso, porque cada persona decide qué cuenta de sí misma. Empezad por manías y comida, y dejad infancia y anécdotas para la segunda vuelta." },
  { question: "¿Hay una versión con el móvil?", answer: "Se juega de palabra, sin móvil. Si después queréis seguir conociendo al grupo con un juego que lleve el turno y las preguntas, probad Yo nunca o Verdad o reto en tono tranquilo." },
] as const;

export default function DosVerdadesPage() {
  return <EditorialList
    path={PATH}
    title="Ejemplos de dos verdades y una mentira"
    intro={<>{DOS_VERDADES_TOTAL} frases para montar tu trío de dos verdades y una mentira, por temas: viajes, manías, infancia, trabajo y estudios, comida y anécdotas graciosas. Elige dos que sean ciertas en tu caso, añade una que no lo sea y que el grupo vote cuál te has inventado.</>}
    action={<Link prefetch={false} className="primary-button" href="/juegos-para-romper-el-hielo">Ver juegos para romper el hielo</Link>}
    index={[{ id: "como-jugar", title: "Cómo se juega" }, { id: "trios", title: "Tríos resueltos" }, ...TEMAS.map(theme => ({ id: theme.id, title: theme.nombre }))]}
    faqs={FAQS}
  >
    <section className="content-section" id="como-jugar" aria-labelledby="como-jugar-title">
      <div className="content-heading"><h2 id="como-jugar-title">Cómo se juega a dos verdades y una mentira</h2></div>
      <ol className="gs-steps">
        <li>Por turnos, cada persona dice tres frases sobre sí misma: dos son ciertas y una inventada, en el orden que quiera.</li>
        <li>El resto puede hacer dos preguntas en total sobre cualquiera de las frases. Para defender la mentira, las respuestas también pueden ser falsas.</li>
        <li>Todo el mundo vota a la vez levantando uno, dos o tres dedos.</li>
        <li>Quien acierta gana un punto. Quien ha dicho las frases gana un punto por cada persona a la que ha engañado.</li>
      </ol>
      <p className="gs-list-note">Con más de diez personas, jugad por equipos: cada equipo prepara el trío de uno de sus miembros y el otro equipo debate en voz alta antes de votar. Es un buen juego para la primera media hora de una quedada; tenéis más en <Link prefetch={false} href="/juegos-sin-material">juegos sin material</Link>.</p>
    </section>

    <section className="content-section" id="trucos" aria-labelledby="trucos-title">
      <div className="content-heading"><h2 id="trucos-title">Cómo preparar un trío que engañe</h2></div>
      <div className="gs-tips">{TRUCOS.map(truco => <article key={truco.title}><h3>{truco.title}</h3><p>{truco.text}</p></article>)}</div>
    </section>

    <AdPlacement position="after-list-editorial" />

    <ListBlock id="trios" title="Cuatro tríos resueltos" lead="Cuatro tríos de ejemplo con la mentira señalada, para ver por qué unas cuelan y otras no.">
      <div className="gs-tips">{TRIOS.map(trio => <article key={trio.tema}>
        <h3>Trío de {trio.tema.toLowerCase()}</h3>
        <ol className="gs-steps">{trio.frases.map(frase => <li key={frase}>{frase}</li>)}</ol>
        <p className="gs-list-note">La mentira es la {ORDINAL[trio.mentira]}. {trio.porque}</p>
      </article>)}</div>
    </ListBlock>

    {TEMAS.map(theme => <ListBlock key={theme.id} id={theme.id} title={`Ejemplos sobre ${theme.nombre.toLowerCase()}`} lead={theme.lead}>
      <ol className="gs-long-list">{theme.frases.map(frase => <li key={frase}>{frase}</li>)}</ol>
    </ListBlock>)}

    <section className="responsible-section" id="limites" aria-labelledby="limites-title">
      <h2 id="limites-title">Lo que mejor dejar fuera</h2>
      <p>Salud, dinero, exparejas y cualquier cosa de otra persona de la mesa que no te haya dado permiso para contar. La gracia está en que nadie sepa qué es verdad, no en que alguien pase un mal rato. Si queréis seguir con preguntas personales a otro ritmo, tenéis <Link prefetch={false} href="/preguntas-para-conocer-a-tus-amigos">preguntas para conocer a tus amigos</Link>.</p>
    </section>
  </EditorialList>;
}
