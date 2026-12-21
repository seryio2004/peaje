import Link from "next/link";
import AdPlacement from "../../ad-placement";
import EditorialList, { ListBlock } from "../../editorial-list";
import { DIFICULTADES, MIMICA, MIMICA_TOTAL } from "@/lib/editorial-lists/mimica";
import { pageMetadata } from "@/lib/seo";

const PATH = "/palabras-para-mimica";
export const metadata = pageMetadata(PATH);

const GESTOS: [gesto: string, significado: string][] = [
  ["Girar una manivela junto a la oreja", "Es una película, como las cámaras de cine antiguas."],
  ["Dibujar un rectángulo en el aire", "Es una serie de televisión."],
  ["Abrir las manos como un libro", "Es un libro."],
  ["Levantar dedos", "Cuántas palabras tiene el título. Después se levanta otro número para decir cuál vas a representar."],
  ["Apoyar dedos en el antebrazo", "Cuántas sílabas tiene la palabra que vas a hacer."],
  ["Tirarse del lóbulo de la oreja", "«Suena como»: vas a representar una palabra que rima o se parece."],
  ["Juntar el índice y el pulgar", "Es una palabra corta, como «el», «de» o «la»."],
  ["Tocarse la nariz y señalar a alguien", "Lo que acaba de decir esa persona es correcto."],
  ["Separar las manos como si estiraras algo", "La palabra buena es más larga: un plural, un diminutivo, otra terminación."],
];

const FAQS = [
  { question: "¿Cuántas palabras hacen falta para una partida?", answer: "Con dos equipos y turnos de un minuto, cada persona suele gastar entre tres y cinco palabras por turno. Para tres vueltas con ocho personas basta con una categoría entera (26 palabras) y unas cuantas de reserva." },
  { question: "¿Se puede señalar cosas de la habitación?", answer: "En la mímica clásica no: ni señalar objetos, ni mover los labios, ni hacer sonidos. Si jugáis con gente que empieza, podéis permitir señalar en la primera vuelta y quitarlo después." },
  { question: "¿Qué diferencia hay entre mímica y charadas?", answer: "Muchos grupos llaman charadas a la versión con títulos de películas, series o libros, en la que se pactan gestos para el número de palabras y las sílabas. Mímica es cualquier palabra representada sin hablar. Esta lista sirve para las dos." },
  { question: "¿Cómo se puntúan las palabras difíciles?", answer: "Proponemos 1 punto por fácil, 2 por media y 3 por difícil, y que quien actúa elija montón antes de sacar papel. Así arriesgar tiene premio y los equipos que van perdiendo pueden remontar." },
  { question: "¿Hay alguna versión con el móvil?", answer: "Sí. Dímelo sin decírmelo reparte 240 palabras con una restricción distinta en cada una (solo gestos, solo sonidos, de espaldas, a cámara lenta…), cuenta el tiempo y lleva el marcador. En En la frente, quien adivina lleva el móvil en la frente y el resto da pistas a la vez." },
] as const;

export default function PalabrasMimicaPage() {
  return <EditorialList
    path={PATH}
    title="Palabras para mímica y charadas"
    intro={<>{MIMICA_TOTAL} palabras y frases para jugar a mímica en casa, en cinco categorías (películas y series, acciones cotidianas, profesiones, objetos y situaciones absurdas) y tres niveles. Las fáciles salen con un gesto, como «Tiburón»; las difíciles, como «Ocho apellidos vascos», obligan a ir palabra por palabra.</>}
    action={<Link prefetch={false} className="primary-button" href="/juegos/dimelo-sin-decirmelo">Jugar a Dímelo sin decírmelo</Link>}
    index={[{ id: "como-jugar", title: "Cómo jugar" }, { id: "gestos", title: "Gestos de charadas" }, ...MIMICA.map(category => ({ id: category.id, title: category.nombre }))]}
    faqs={FAQS}
  >
    <section className="content-section" id="como-jugar" aria-labelledby="como-jugar-title">
      <div className="content-heading"><h2 id="como-jugar-title">Cómo jugar a mímica con esta lista</h2></div>
      <ol className="gs-steps">
        <li>Haced dos equipos y sentaos alternados, para que cada equipo tenga al rival cerca vigilando que nadie hable.</li>
        <li>Copiad las palabras en papelitos y separadlas en tres montones: fáciles, medias y difíciles.</li>
        <li>Quien actúa elige montón, saca un papel y tiene un minuto para que su equipo lo adivine sin hablar, sin sonidos y sin señalar nada de la habitación.</li>
        <li>Cada acierto suma según el montón: 1 punto la fácil, 2 la media y 3 la difícil. Gana el equipo con más puntos tras tres vueltas.</li>
      </ol>
      <p className="gs-list-note">Si no queréis recortar papeles, <Link prefetch={false} href="/juegos/dimelo-sin-decirmelo">Dímelo sin decírmelo</Link> reparte palabras con una restricción distinta en cada turno (solo gestos, solo sonidos, de espaldas) y lleva el marcador. En <Link prefetch={false} href="/juegos/en-la-frente">En la frente</Link> funciona al revés: el móvil va en la frente de quien adivina y el resto da pistas a la vez.</p>
    </section>

    <section className="content-section" id="gestos" aria-labelledby="gestos-title">
      <div className="content-heading"><h2 id="gestos-title">Gestos de charadas que conviene pactar antes</h2></div>
      <p className="gs-list-lead">Con títulos largos, como «Lo que el viento se llevó», no hay forma de acertar sin estos gestos. Explicadlos antes del primer turno para que valgan igual para los dos equipos.</p>
      <div className="probability-table-wrap" tabIndex={0} role="region" aria-label="Gestos de charadas y su significado">
        <table className="probability-table gs-text-table">
          <caption>Gestos habituales en las charadas</caption>
          <thead><tr><th scope="col">Gesto</th><th scope="col">Qué quiere decir</th></tr></thead>
          <tbody>{GESTOS.map(([gesto, significado]) => <tr key={gesto}><th scope="row">{gesto}</th><td>{significado}</td></tr>)}</tbody>
        </table>
      </div>
    </section>

    <AdPlacement position="after-list-editorial" />

    <section className="content-section" id="dificultad" aria-labelledby="dificultad-title">
      <div className="content-heading"><h2 id="dificultad-title">Qué hace fácil o difícil una palabra</h2></div>
      <p className="gs-list-lead">Una palabra es fácil cuando un solo gesto la resuelve: para «Tiburón» basta una mano en la cabeza haciendo de aleta. Las medias piden encadenar dos ideas, como el coche y el reloj de «Regreso al futuro».</p>
      <p className="gs-list-note">Las difíciles no tienen gesto directo. «Hacer la declaración de la renta» o «Router» obligan a contar una escena entera o a partir la palabra en sílabas con los gestos de arriba. Por eso valen 3 puntos.</p>
    </section>

    {MIMICA.map(category => <ListBlock key={category.id} id={category.id} title={category.nombre} lead={category.lead}>
      {DIFICULTADES.map(level => {
        const words = category[level.key];
        return <div key={level.key}>
          <h3 className="gs-list-sub">{level.label} <span>({words.length}, {level.puntos} {level.puntos === 1 ? "punto" : "puntos"})</span></h3>
          <ul className="gs-word-grid">{words.map(word => <li key={word}>{word}</li>)}</ul>
        </div>;
      })}
    </ListBlock>)}

    <section className="content-section" id="vuestras-palabras" aria-labelledby="vuestras-palabras-title">
      <div className="content-heading"><h2 id="vuestras-palabras-title">Cómo añadir vuestras propias palabras</h2></div>
      <p className="gs-list-lead">Antes de apuntar una palabra nueva, intentad representarla en diez segundos. Si no se os ocurre ningún gesto, va al montón difícil; si se os ocurren tres, al fácil.</p>
      <p className="gs-list-note">Evitad nombres de personas del grupo y bromas internas: hacen gracia a dos personas y dejan fuera al resto. Los mejores añadidos suelen ser situaciones que todo el mundo ha vivido, como las de la lista de <Link prefetch={false} href="/retos-para-amigos-en-casa">retos para amigos en casa</Link>.</p>
    </section>
  </EditorialList>;
}
