import Link from "next/link";
import AdPlacement from "../../ad-placement";
import EditorialList, { ListBlock } from "../../editorial-list";
import { MOMENTOS, PAREJA_TOTAL } from "@/lib/editorial-lists/pareja";
import { pageMetadata } from "@/lib/seo";

const PATH = "/preguntas-para-conocer-a-tu-pareja";
export const metadata = pageMetadata(PATH);

const FAQS = [
  { question: "¿En qué se diferencia de las preguntas de Conversaciones a dos?", answer: "Las 150 de Conversaciones a dos son las que salen en el juego, en tres niveles, y el móvil marca a quién le toca. Estas son otras, ordenadas por el momento de la relación, y vienen con consejos para usarlas sin el móvil." },
  { question: "¿Cuántas preguntas conviene hacer en una noche?", answer: "Menos de las que parece: cinco o seis bien contestadas dan para una cena entera. Si a las diez preguntas seguís a buen ritmo, cambiad de bloque en lugar de seguir con el mismo." },
  { question: "¿Valen para una primera cita?", answer: "El primer bloque está pensado para eso. Dejad convivencia y futuro para más adelante: preguntar por el tipo de casa que imagina alguien en la segunda cita pesa demasiado." },
  { question: "¿Qué hacemos si una pregunta toca algo delicado?", answer: "Se pasa sin dar explicaciones y se elige otra. Si notáis que un tema da para hablar con calma, apuntadlo y sacadlo otro día, no en mitad del juego." },
  { question: "¿Se pueden usar con amigos?", answer: "Las de humor y buena parte de las de recuerdos, sí, cambiando «nosotros» por el grupo. Para amigos hay una lista propia de preguntas para conocer mejor a tus amigos." },
] as const;

export default function PreguntasParejaPage() {
  return <EditorialList
    path={PATH}
    title="Preguntas para conocer a tu pareja"
    intro={<>{PAREJA_TOTAL} preguntas para conocer a tu pareja ordenadas por momento: primeras citas, convivencia, recuerdos, futuro y humor. Cada bloque explica cuándo sacarlo y cómo seguir la conversación para que no parezca una entrevista.</>}
    action={<Link prefetch={false} className="primary-button" href="/juegos/conversaciones-a-dos">Jugar a Conversaciones a dos</Link>}
    index={[{ id: "como-preguntar", title: "Cómo preguntar" }, ...MOMENTOS.map(moment => ({ id: moment.id, title: moment.nombre }))]}
    faqs={FAQS}
  >
    <section className="content-section" id="como-preguntar" aria-labelledby="como-preguntar-title">
      <div className="content-heading"><h2 id="como-preguntar-title">Cómo preguntar sin que parezca un examen</h2></div>
      <p className="gs-list-lead">Una lista de preguntas leída de corrido convierte la cena en un cuestionario. Lo que funciona es lo contrario: pocas preguntas, contestadas por los dos y con tiempo para irse por las ramas.</p>
      <p className="gs-list-note">Quien pregunta, contesta también. Si preguntas «¿qué olor te hace sentir que estás en casa?», ten pensada tu respuesta: así la otra persona no siente que la están evaluando.</p>
      <p className="gs-list-note">Antes de pasar a la siguiente, repregunta una vez. «¿Desde cuándo?», «¿con quién?» y «¿lo volverías a hacer?» sirven para casi todas y sacan la parte interesante de la respuesta.</p>
      <p className="gs-list-note">Cualquiera puede pasar una pregunta sin explicar por qué. Y lo que salga aquí no se usa luego en una discusión: si no, la próxima vez nadie contesta en serio.</p>
      <div className="probability-table-wrap" tabIndex={0} role="region" aria-label="Cuándo usar cada bloque de preguntas">
        <table className="probability-table gs-text-table">
          <caption>Qué bloque usar según el momento</caption>
          <thead><tr><th scope="col">Bloque</th><th scope="col">Preguntas</th><th scope="col">Cuándo sacarlo</th></tr></thead>
          <tbody>{MOMENTOS.map(moment => <tr key={moment.id}><th scope="row"><a href={`#${moment.id}`}>{moment.nombre}</a></th><td>{moment.preguntas.length}</td><td>{moment.cuando}</td></tr>)}</tbody>
        </table>
      </div>
    </section>

    <AdPlacement position="after-list-editorial" />

    {MOMENTOS.map(moment => <ListBlock key={moment.id} id={moment.id} title={moment.titulo} lead={moment.lead}>
      <ol className="gs-long-list">{moment.preguntas.map(question => <li key={question}>{question}</li>)}</ol>
      <p className="gs-list-note">{moment.consejo}</p>
    </ListBlock>)}

    <section className="content-section" id="con-el-movil" aria-labelledby="con-el-movil-title">
      <div className="content-heading"><h2 id="con-el-movil-title">Si preferís que el móvil elija</h2></div>
      <p className="gs-list-lead"><Link prefetch={false} href="/juegos/conversaciones-a-dos">Conversaciones a dos</Link> saca una pregunta abierta, marca a quién le toca responder primero y no repite. Sus <Link prefetch={false} href="/juegos/conversaciones-a-dos/preguntas">150 preguntas en tres niveles</Link> son distintas de las de esta página, así que podéis alternar.</p>
      <p className="gs-list-note">Si os apetece algo más rápido, las <Link prefetch={false} href="/juegos/que-prefieres/preguntas-para-parejas">preguntas de ¿Qué prefieres? para parejas</Link> se contestan eligiendo entre dos opciones y dan pie a defender cada una. Tenéis más planes para dos en <Link prefetch={false} href="/juegos-para-parejas-en-casa">juegos para parejas en casa</Link>.</p>
    </section>
  </EditorialList>;
}
