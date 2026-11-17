import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { meta } from "@/lib/games/yo-nunca/meta";
import { YO_NUNCA } from "@/lib/games/yo-nunca/data/frases";
import PhraseListPage from "../phrase-list-page";
import styles from "../lists.module.css";

export const metadata = pageMetadata("/juegos/yo-nunca/frases");

const byTone = (tone: string) => YO_NUNCA.filter(card => card.tono === tone).map(card => card.texto);

const FAQS = [
  { question: "¿Puedo usar estas frases de Yo nunca sin el móvil?", answer: "Sí. Están pensadas para leerse en voz alta. Si jugáis con dedos, cada persona empieza con cinco levantados y baja uno por cada frase que sí haya hecho." },
  { question: "¿Qué frases de Yo nunca sirven para gente que no se conoce?", answer: "Las del bloque tranquilo: hablan de costumbres, viajes y manías, y cualquiera puede reconocerlas sin contar nada personal. Después, las de risas suelen romper el hielo." },
  { question: "¿Las frases atrevidas son subidas de tono?", answer: "No. Tratan de citas, ligoteo, ex y mensajes que dan vergüenza. Son para adultos con confianza, pero no hay nada explícito ni nada que obligue a contar intimidades." },
  { question: "¿Puedo inventar frases propias?", answer: "Claro. Funcionan mejor si son concretas, empiezan por «Yo nunca he…» y las ha hecho más o menos la mitad del grupo. Evitad las que solo puedan referirse a una persona." },
];

export default function YoNuncaFrasesPage() {
  return <PhraseListPage game={meta} page="frases" kicker={`${YO_NUNCA.length} frases · tranquilas, de risas y atrevidas`} title="Frases de Yo nunca para jugar en grupo"
    intro={<p>Una frase de Yo nunca buena no es la más escandalosa, sino la que hace que media mesa se mire y diga «¿tú también?». Estas {YO_NUNCA.length} están escritas para eso: situaciones concretas que mucha gente ha vivido y casi nadie confiesa, ordenadas de menos a más compromiso.</p>}
    editorial={<section className="content-section" aria-labelledby="como-usarlas">
      <div className="content-heading"><p className="content-kicker">Antes de leerlas</p><h2 id="como-usarlas">Cómo sacarles partido</h2></div>
      <div className={styles.prose}>
        <p>Podéis leerlas en orden, abrir la lista por cualquier sitio o dejar que las saque <Link prefetch={false} href="/juegos/yo-nunca">el juego de Yo nunca</Link>, que las baraja, no repite y recuerda las que ya han salido. En cualquier caso, la regla es la misma: se lee la frase y quien la haya hecho lo reconoce, bajando un dedo o apuntándose un «yo sí».</p>
        <h3>La regla de la mitad</h3>
        <p>Las frases que mejor funcionan son las que ha hecho, más o menos, la mitad del grupo. Si nadie las ha hecho, se quedan en silencio; si las han hecho todos, nadie pregunta. Por eso hay pocas obviedades en la lista y ninguna hazaña imposible: buscar las gafas llevándolas puestas, sí; dar la vuelta al mundo, no.</p>
        <h3>Empezad por abajo</h3>
        <p>Con gente que no se conoce, dedicad la primera ronda al bloque tranquilo. Son frases sobre costumbres y pequeñas manías que dan pie a hablar sin exponer a nadie. El bloque de risas va de torpezas cotidianas, y el atrevido de citas, ex y mensajes: dejadlo para cuando haya confianza y saltad las frases que alguien prefiera no oír.</p>
        <h3>Si escribís las vuestras</h3>
        <p>Empezad siempre por «Yo nunca he…», contad un hecho concreto y no una opinión, y comprobad que no apunta a una sola persona de la mesa. Una frase que solo puede ir por alguien no es una pregunta: es señalarle. Y si tenéis curiosidad por una anécdota en concreto, quizá os encaje más <Link prefetch={false} href="/juegos/verdad-o-reto">Verdad o reto</Link>.</p>
      </div>
    </section>}
    groups={[
      { id: "tranquilas", title: "Frases tranquilas", lead: "Costumbres, viajes, manías y pequeños placeres. Ideales para el principio de la noche o para grupos que acaban de juntarse.", lists: [{ items: byTone("tranquilo") }] },
      { id: "risas", title: "Frases de risas", lead: "Despistes, torpezas y momentos absurdos que todo el mundo ha vivido y pocos admiten en voz alta.", lists: [{ items: byTone("risas") }] },
      { id: "atrevidas", title: "Frases atrevidas", lead: "Citas, ligoteo, ex y mensajes que mejor no haber enviado. Vergüenza ligera, sin nada explícito: usadlas solo si todo el grupo está cómodo.", lists: [{ items: byTone("atrevido") }] },
    ]}
    faqs={FAQS} />;
}
