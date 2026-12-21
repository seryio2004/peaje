import Link from "next/link";
import { faqStructuredData, pageMetadata, serializeJsonLd } from "@/lib/seo";
import PageHero from "../../page-hero";

export const metadata = pageMetadata("/juegos-sin-material");

const MAPA_JUEGOS: [juego: string, jugadores: string, formato: string, mejorUso: string][] = [
  ["El impostor", "3–12", "1 móvil (reparto secreto)", "Romper el hielo y sospechar"],
  ["La bomba", "3–12+", "1 móvil (mecha oculta)", "Subir energía en 5 minutos"],
  ["3 en 5", "2–12+", "De memoria o 1 móvil", "Sobremesas, colas y viajes"],
  ["Palabras prohibidas", "4–12+", "1 móvil o lista leída", "Equipos y grupos grandes"],
  ["En la frente", "3–12+", "1 móvil en la frente", "Risas rápidas con toda la mesa"],
  ["Dímelo sin decírmelo", "4–12+", "1 móvil o lista leída", "Mímica y gestos por equipos"],
  ["¿Qué prefieres?", "2–12+", "De memoria o 1 móvil", "Parejas, coches y debates"],
  ["Yo nunca", "3–12+", "De memoria o 1 móvil", "Sacar anécdotas en grupo"],
  ["¿Quién es más probable?", "3–12+", "De memoria o 1 móvil", "Grupos que ya se conocen"],
  ["El Peaje / Mayor o menor", "1–8", "1 móvil (baraja virtual)", "Cartas sin baraja física"],
];

const FAQS = [
  {
    question: "¿Qué juegos en grupo no necesitan ni cartas, ni papel ni tablero?",
    answer:
      "3 en 5, ¿Qué prefieres?, Yo nunca y ¿Quién es más probable? se juegan incluso de memoria, y con un solo móvil compartido sumas El impostor, La bomba, Palabras prohibidas, En la frente, Paranoia o El Peaje.",
  },
  {
    question: "¿Hace falta descargar una app o que cada persona use su teléfono?",
    answer:
      "No. Todos funcionan en el navegador de un único móvil, gratis y sin registro. Si preferís dejar la pantalla aparte, casi todos incluyen su lista completa para leerla en voz alta.",
  },
  {
    question: "¿Cuál es el mejor juego sin material en un coche o esperando?",
    answer:
      "¿Qué prefieres?, 3 en 5 y Yo nunca son los más cómodos cuando no podéis pasar el teléfono: una persona propone la consigna en voz alta y todo el grupo responde sin mirar ninguna pantalla.",
  },
  {
    question: "¿Se puede jugar sin material con más de diez personas?",
    answer:
      "Sí. La bomba, 3 en 5, Yo nunca, ¿Quién es más probable? y En la frente admiten doce o más jugadores sin alargar turnos. Por equipos, Palabras prohibidas y Dímelo sin decírmelo funcionan igual de bien con mucha gente.",
  },
  {
    question: "¿Cómo evitar quedarse en blanco inventando preguntas o temas?",
    answer:
      "Improvisar aguanta bien diez minutos, pero enseguida se repiten los mismos temas. Usar el modo jugable del móvil o las listas evita silencios, baraja sin repetir y permite elegir tono tranquilo, de risas o atrevido.",
  },
] as const;

export default function JuegosSinMaterialPage() {
  return (
    <main className="content-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(faqStructuredData("/juegos-sin-material", FAQS)),
        }}
      />
      <div className="content-shell">
        <PageHero
          path="/juegos-sin-material"
          title="Juegos sin material para cualquier quedada"
        >
          <p>
            Muchas quedadas surgen sobre la marcha: una sobremesa que se alarga, un viaje o una previa en casa
            donde nadie ha traído baraja ni juegos de mesa. Aquí reunimos los juegos en grupo que no necesitan
            material físico (solo memoria o un único móvil compartido) y cuándo rinde mejor cada uno.
          </p>
          <Link prefetch={false} className="primary-button" href="/juegos">
            Ver todos los juegos
          </Link>
        </PageHero>

        <nav className="article-related" aria-label="En esta guía">
          <a href="#mapa-rapido">Mapa rápido</a>
          <a href="#palabras-y-reflejos">Palabras y reflejos</a>
          <a href="#conversacion-y-votos">Conversación y votos</a>
          <a href="#cartas-sin-baraja">Cartas sin baraja</a>
          <a href="#memoria-o-movil">De memoria o con un móvil</a>
          <a href="#segun-el-sitio">Según el lugar</a>
          <a href="#faq-title">Preguntas frecuentes</a>
        </nav>

        <article className="editorial-article">
          <section className="content-section" id="mapa-rapido" aria-labelledby="mapa-title">
            <div className="content-heading">
              <h2 id="mapa-title">Qué hace bueno a un juego sin material</h2>
            </div>
            <div className="content-prose">
              <p>
                Buscar folios que no aparecen, esperar a que ocho personas descarguen una app o leer diez minutos
                de reglas mata las ganas al instante. Un buen juego sin material se explica en medio minuto, no
                requiere piezas y mete a todo el grupo desde el primer turno. Aquí combinamos juegos que puedes
                lanzar de memoria con dinámicas donde un solo móvil hace de mazo, reloj oculto o repartidor secreto.
              </p>
            </div>

            <div className="probability-table-wrap" tabIndex={0} role="region" aria-label="Resumen de juegos sin material">
              <table className="probability-table">
                <caption>Juegos sin cartas ni papel: jugadores, formato y mejor momento</caption>
                <thead>
                  <tr>
                    <th scope="col">Juego</th>
                    <th scope="col">Jugadores</th>
                    <th scope="col">Qué necesitas</th>
                    <th scope="col">Cuándo encaja mejor</th>
                  </tr>
                </thead>
                <tbody>
                  {MAPA_JUEGOS.map(([juego, jugadores, formato, mejorUso]) => (
                    <tr key={juego}>
                      <th scope="row">{juego}</th>
                      <td>{jugadores}</td>
                      <td>{formato}</td>
                      <td>{mejorUso}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="content-section" id="palabras-y-reflejos" aria-labelledby="palabras-title">
            <div className="content-heading">
              <h2 id="palabras-title">Juegos de palabras, deducción y reflejos</h2>
            </div>
            <div className="content-prose">
              <p>
                Si hay gente que se acaba de conocer o buscáis reíros sin sacar confesiones, los juegos de palabras
                y reflejos funcionan igual en un salón que en una terraza.
              </p>

              <h3>El impostor: pistas de una palabra y votación</h3>
              <p>
                Todos ven en secreto la misma palabra menos el impostor, que solo conoce la categoría. Cada jugador
                dice una pista de una palabra y al final votáis quién finge. Encaja entre 4 y 12 personas para{" "}
                <Link prefetch={false} href="/juegos-para-romper-el-hielo">romper el hielo</Link> sin cortar
                papelitos: en <Link prefetch={false} href="/juegos/el-impostor">El impostor</Link> el móvil reparte
                los papeles, y las{" "}
                <Link prefetch={false} href="/juegos/el-impostor/palabras">360 palabras para el impostor</Link>{" "}
                sirven si preferís jugar con narrador.
              </p>

              <h3>La bomba y 3 en 5: reflejos contrarreloj</h3>
              <p>
                En <Link prefetch={false} href="/juegos/la-bomba">La bomba</Link> el móvil corre alrededor del
                corro diciendo palabras de una categoría antes de que explote la mecha oculta (con{" "}
                <Link prefetch={false} href="/juegos/la-bomba/categorias">90 categorías listas</Link>). En{" "}
                <Link prefetch={false} href="/juegos/tres-en-cinco">3 en 5</Link> tienes cinco segundos para soltar
                tres respuestas de un tema cotidiano, fácil de jugar incluso de memoria o con las{" "}
                <Link prefetch={false} href="/juegos/tres-en-cinco/categorias">150 categorías de 3 en 5</Link>. Sirven
                para reactivar una mesa en cinco minutos o cubrir esperas cortas.
              </p>

              <h3>Equipos y mímica sin caja ni post-its</h3>
              <ul>
                <li>
                  <Link prefetch={false} href="/juegos/palabras-prohibidas">Palabras prohibidas</Link>:{" "}
                  describe una palabra sin pronunciar las cinco vetadas mientras el equipo rival vigila. Funciona en{" "}
                  <Link prefetch={false} href="/juegos-para-grupos-grandes">grupos grandes</Link>; tienes las{" "}
                  <Link prefetch={false} href="/juegos/palabras-prohibidas/tarjetas">150 tarjetas para leer</Link>.
                </li>
                <li>
                  <Link prefetch={false} href="/juegos/en-la-frente">En la frente</Link>: una
                  persona sujeta el móvil en la frente y el resto da pistas a la vez. Encaja en cualquier edad
                  adulta y en{" "}
                  <Link prefetch={false} href="/juegos-para-navidad">sobremesas familiares</Link>, con{" "}
                  <Link prefetch={false} href="/juegos/en-la-frente/palabras">400 palabras por packs</Link>.
                </li>
                <li>
                  <Link prefetch={false} href="/juegos/dimelo-sin-decirmelo">Dímelo sin decírmelo</Link>:{" "}
                  mímica por equipos con restricciones al azar (solo gestos, solo sonidos, una sílaba…), con{" "}
                  <Link prefetch={false} href="/juegos/dimelo-sin-decirmelo/palabras">240 palabras y restricciones</Link>.
                </li>
              </ul>
              <p>
                Para mímica clásica con papelitos, sin móvil, usad las{" "}
                <Link prefetch={false} href="/palabras-para-mimica">palabras para mímica por dificultad</Link>.
              </p>
            </div>
          </section>

          <section className="content-section" id="conversacion-y-votos" aria-labelledby="conversacion-title">
            <div className="content-heading">
              <h2 id="conversacion-title">Juegos de preguntas, dilemas y complicidad</h2>
            </div>
            <div className="content-prose">
              <p>
                Nacieron para jugarse hablando y no exigen nada más. Un único móvil solo evita que repitáis las
                mismas preguntas tras la cuarta ronda. Tienes todos reunidos en{" "}
                <Link prefetch={false} href="/juegos-de-preguntas-para-amigos">juegos de preguntas para amigos</Link>.
              </p>

              <h3>¿Qué prefieres?, Yo nunca y ¿Quién es más probable?</h3>
              <p>
                <Link prefetch={false} href="/juegos/que-prefieres">¿Qué prefieres?</Link> es el todoterreno desde
                dos personas: votáis entre dos opciones y el debate arranca solo (con{" "}
                <Link prefetch={false} href="/juegos/que-prefieres/preguntas">150 dilemas</Link>).{" "}
                <Link prefetch={false} href="/juegos/yo-nunca">Yo nunca</Link> funciona con dedos arriba o marcador
                y se adapta incluso a conocidos recientes en tono tranquilo (revisa las{" "}
                <Link prefetch={false} href="/juegos/yo-nunca/frases">240 frases</Link>). Y{" "}
                <Link prefetch={false} href="/juegos/quien-es-mas-probable">¿Quién es más probable?</Link> pone a
                todo el corro a señalar a la cuenta de tres cuando ya hay confianza (tienes{" "}
                <Link prefetch={false} href="/juegos/quien-es-mas-probable/preguntas">180 preguntas</Link>).
              </p>

              <h3>En la onda, Paranoia y Verdad o reto</h3>
              <ul>
                <li>
                  <Link prefetch={false} href="/juegos/en-la-onda">En la onda</Link>: una escala
                  entre dos extremos y una pista para acertar el punto oculto; cooperativo desde dos personas o por
                  equipos, con{" "}
                  <Link prefetch={false} href="/juegos/en-la-onda/escalas">150 escalas originales</Link>.
                </li>
                <li>
                  <Link prefetch={false} href="/juegos/paranoia">Paranoia</Link>: pregunta secreta,
                  respuesta con un nombre en voz alta y moneda que decide si se revela. Sin pantalla basta susurrar
                  la pregunta al oído usando las{" "}
                  <Link prefetch={false} href="/juegos/paranoia/preguntas">150 preguntas de Paranoia</Link>.
                </li>
                <li>
                  <Link prefetch={false} href="/juegos/verdad-o-reto">Verdad o reto</Link>: pruebas
                  breves que se cumplen en el salón sin objetos ni mensajes a terceros, con pase libre y{" "}
                  <Link prefetch={false} href="/juegos/verdad-o-reto/preguntas-y-retos">300 ideas entre verdades y retos</Link>.
                </li>
              </ul>
            </div>
          </section>

          <section className="content-section" id="cartas-sin-baraja" aria-labelledby="cartas-title">
            <div className="content-heading">
              <h2 id="cartas-title">Juegos de cartas con un solo móvil</h2>
            </div>
            <div className="content-prose">
              <p>
                Si os apetece el ritmo de las cartas pero nadie lleva baraja,{" "}
                <Link prefetch={false} href="/juegos/mayor-o-menor">Mayor o menor exprés</Link> permite encadenar
                rachas en segundos, solo o por turnos, y{" "}
                <Link prefetch={false} href="/juegos/el-peaje">El Peaje</Link> mezcla una baraja francesa completa
                con seis modos hasta ocho personas y peajes combinables con la tabla de{" "}
                <Link prefetch={false} href="/castigos-para-previas">castigos y retos para previas</Link>.
              </p>
            </div>
          </section>

          <section className="content-section" id="memoria-o-movil" aria-labelledby="memoria-title">
            <div className="content-heading">
              <h2 id="memoria-title">Cuándo jugar de memoria y cuándo sacar un móvil</h2>
            </div>
            <div className="content-prose">
              <p>
                Para diez o quince minutos improvisados en una cola, un viaje o una sobremesa tranquila bastan tres
                reglas de memoria:
              </p>
              <ol className="quick-rules">
                <li>
                  3 en 5 de viva voz: la persona de tu izquierda propone un tema cotidiano («tres
                  cosas que siempre se te olvidan al viajar», «tres sonidos molestos») y cuenta cinco segundos con
                  los dedos mientras respondes.
                </li>
                <li>
                  Cadena de categorías sin repetir: elegís un tema amplio (ciudades, objetos de
                  cocina, animales) y cada persona dice una palabra en menos de cuatro segundos. Quien duda o
                  repite cambia el tema.
                </li>
                <li>
                  <Link prefetch={false} href="/juegos/dos-verdades-y-una-mentira">Dos verdades y una mentira</Link>: tres
                  datos breves sobre ti (dos reales y uno inventado) y votación rápida del grupo. El juego online los
                  mezcla en un solo móvil, y si no se os ocurren tenéis{" "}
                  <Link prefetch={false} href="/ejemplos-de-dos-verdades-y-una-mentira">ejemplos por temas</Link>.
                </li>
              </ol>
              <p>
                <strong>Sacad un único móvil</strong> cuando necesitéis información secreta sin árbitro (El impostor,
                Paranoia, En la onda), un temporizador oculto (La bomba), baraja completa sin cartas físicas o
                cientos de preguntas originales para no repetir siempre las mismas.
              </p>
            </div>
          </section>

          <section className="content-section editorial-grid" id="segun-el-sitio" aria-labelledby="sitio-title">
            <div className="content-heading">
              <h2 id="sitio-title">Qué juego sin material va mejor en cada sitio</h2>
            </div>
            <div className="content-prose">
              <article>
                <h3>En un coche, tren o espera</h3>
                <p>
                  Elegid formatos de voz que no pidan pasar el teléfono: ¿Qué prefieres?, 3 en 5 o Yo nunca. Si vais
                  solo dos, mirad{" "}
                  <Link prefetch={false} href="/juegos-para-2-personas">juegos para 2 personas</Link>.
                </p>
              </article>
              <article>
                <h3>En una sobremesa o restaurante</h3>
                <p>
                  Nombrad a una persona que lea en voz alta para no cruzar el móvil por la mesa. Palabras prohibidas,
                  En la frente y El impostor encajan igual que en una{" "}
                  <Link prefetch={false} href="/juegos-para-cena-de-empresa">cena de empresa</Link>.
                </p>
              </article>
              <article>
                <h3>En una previa antes de salir</h3>
                <p>
                  Alternad reflejos rápidos con conversación. Mirad los{" "}
                  <Link prefetch={false} href="/juegos-rapidos-para-previas">juegos rápidos para previas</Link> o
                  abrid el{" "}
                  <Link prefetch={false} href="/?j=6&tono=risas&tiempo=rapido">recomendador de la portada</Link>.
                </p>
              </article>
            </div>
          </section>
        </article>

        <section className="content-section faq-section" aria-labelledby="faq-title">
          <div className="content-heading">
            <h2 id="faq-title">Preguntas frecuentes sobre juegos sin material</h2>
          </div>
          <div className="faq-list">
            {FAQS.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <nav className="article-related" aria-label="Seguir leyendo">
          <Link prefetch={false} href="/como-organizar-una-previa-en-casa">Cómo organizar una previa en casa</Link>
          <Link prefetch={false} href="/como-elegir-juegos-para-un-grupo">Cómo elegir juego según el grupo</Link>
          <Link prefetch={false} href="/juegos-para-romper-el-hielo">Juegos para romper el hielo</Link>
          <Link prefetch={false} href="/juegos/que-prefieres/preguntas">Dilemas para jugar a ¿Qué prefieres?</Link>
          <Link prefetch={false} href="/">Recomendador de juegos</Link>
        </nav>
      </div>
    </main>
  );
}
