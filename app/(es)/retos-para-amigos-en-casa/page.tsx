import Link from "next/link";
import AdPlacement from "../../ad-placement";
import EditorialList, { ListBlock } from "../../editorial-list";
import { RETOS, RETOS_TOTAL } from "@/lib/editorial-lists/retos";
import { pageMetadata } from "@/lib/seo";

const PATH = "/retos-para-amigos-en-casa";
export const metadata = pageMetadata(PATH);

const FAQS = [
  { question: "¿Cuántos retos hacen falta para una noche?", answer: "Pocos, si se usan como castigo de otro juego: con ocho personas salen unos veinte en dos horas. Elegid un bloque por fase de la noche y guardad los de equipo para cuando el grupo esté entero." },
  { question: "¿Cómo se decide quién hace el reto?", answer: "Lo más justo es que lo marque un juego: quien pierde la ronda, quien tiene el móvil cuando explota La bomba o quien saca la carta más baja. Así nadie elige a dedo." },
  { question: "¿Qué hacemos si alguien no quiere hacer un reto?", answer: "Pasa y sigue jugando. Si lleváis puntos, que se apunte uno en contra en lugar del reto. Nadie tiene que explicar por qué no le apetece." },
  { question: "¿Sirven para grupos grandes?", answer: "Sí, sobre todo los del bloque de equipos, que mueven a varias personas a la vez. Con más de doce, que cada reto lo cumpla una pareja para que el turno vuelva antes." },
  { question: "¿En qué se diferencian de los retos de Verdad o reto?", answer: "Los 150 retos de Verdad o reto salen en el juego, por tonos y alternando con verdades. Estos son otros, pensados para sortearlos sin móvil o como castigo de cualquier juego, y una parte se hace por equipos." },
] as const;

export default function RetosAmigosPage() {
  return <EditorialList
    path={PATH}
    title="Retos para amigos en casa"
    intro={<>{RETOS_TOTAL} retos para hacer con amigos en casa, en el salón y con lo que haya a mano: rápidos de 30 segundos, en pareja o por equipos, de mímica y voz y graciosos sin incomodar. Sirven como castigo de cualquier juego o para una ronda de retos sin más.</>}
    action={<Link prefetch={false} className="primary-button" href="/juegos/verdad-o-reto">Jugar a Verdad o reto</Link>}
    index={[{ id: "como-sortear", title: "Cómo sortearlos" }, ...RETOS.map(group => ({ id: group.id, title: group.nombre })), { id: "limites", title: "Límites" }]}
    faqs={FAQS}
  >
    <section className="content-section" id="como-sortear" aria-labelledby="como-sortear-title">
      <div className="content-heading"><h2 id="como-sortear-title">Cómo sortear los retos</h2></div>
      <ol className="gs-steps">
        <li>Elegid un bloque según el momento: los de 30 segundos para no parar la partida, los de equipo cuando el grupo está entero y los de mímica cuando apetece que el salón mire.</li>
        <li>Quien pierde una ronda de cualquier juego dice un número del 1 al 25 (o al 30 en el bloque rápido) y cumple el reto de ese número.</li>
        <li>Si el reto ya ha salido, toca el siguiente de la lista. Si no le apetece, pasa y se apunta un punto en contra.</li>
      </ol>
      <p className="gs-list-note">Para no tener que inventar el castigo, <Link prefetch={false} href="/juegos/verdad-o-reto">Verdad o reto</Link> sortea a quién le toca y alterna preguntas con retos, y en los <Link prefetch={false} href="/castigos-para-previas">retos para previas</Link> tenéis una tabla del 2 al as para sortear con una baraja.</p>
    </section>

    <AdPlacement position="after-list-editorial" />

    {RETOS.map(group => <ListBlock key={group.id} id={group.id} title={group.titulo} lead={group.lead}>
      <ol className="gs-long-list">{group.retos.map(reto => <li key={reto}>{reto}</li>)}</ol>
    </ListBlock>)}

    <section className="responsible-section" id="limites" aria-labelledby="limites-title">
      <h2 id="limites-title">Qué no debería ser un reto</h2>
      <p>Nada que obligue a comer algo, a tocar a otra persona si no quiere, a publicar en redes o escribir a alguien de fuera, que cueste dinero o que se haga en la calle. Un buen reto dura menos de un minuto, se hace en el salón y deja a quien lo cumple con ganas de seguir jugando. Más ideas para la noche en <Link prefetch={false} href="/juegos-para-fiestas-en-casa">juegos para fiestas en casa</Link>.</p>
    </section>
  </EditorialList>;
}
