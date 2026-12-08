import Link from "next/link";
import { faqStructuredData, pageMetadata, serializeJsonLd } from "@/lib/seo";
import PageHero from "../../page-hero";

export const metadata = pageMetadata("/como-elegir-juegos-para-un-grupo");

const DECISIONES: [escenario: string, mejorOpcion: string, porQue: string, href: string][] = [
  [
    "2 personas · tranquilo · 10 min",
    "¿Qué prefieres?, Mayor o menor, El Peaje",
    "Turnos alternos sin necesitar corro",
    "/recomendador-de-juegos/?j=2&tono=tranquilo&tiempo=rapido",
  ],
  [
    "2 personas · cita o pareja",
    "¿Qué prefieres?, En la onda, Verdad o reto",
    "Debate y complicidad en dos",
    "/recomendador-de-juegos/?j=2&tono=atrevido",
  ],
  [
    "4–5 personas · risas · 20 min",
    "El impostor, 3 en 5, El Peaje",
    "Rondas ágiles donde todos hablan",
    "/recomendador-de-juegos/?j=4&tono=risas&tiempo=normal",
  ],
  [
    "6 personas · no se conocen todos",
    "El impostor, ¿Qué prefieres?, La bomba",
    "Cero preguntas personales",
    "/recomendador-de-juegos/?j=6&tono=risas&conocen=no",
  ],
  [
    "6 personas · amigos de confianza",
    "¿Quién es más probable?, Paranoia, Yo nunca",
    "Saca partido a conocerse bien",
    "/recomendador-de-juegos/?j=6&tono=risas&conocen=si",
  ],
  [
    "6–8 personas · confianza y atrevido",
    "Paranoia, Verdad o reto, Yo nunca",
    "Sube el tono con pase libre",
    "/recomendador-de-juegos/?j=6&tono=atrevido&conocen=si",
  ],
  [
    "8–10 personas · menos de 10 min",
    "La bomba, 3 en 5, ¿Qué prefieres?",
    "Se corta al instante sin quedar a medias",
    "/recomendador-de-juegos/?j=8&tono=risas&tiempo=rapido",
  ],
  [
    "10–12+ personas · grupo grande",
    "Palabras prohibidas, La bomba, En la frente",
    "Por equipos o todos a la vez",
    "/recomendador-de-juegos/?j=12&tono=risas&tiempo=normal",
  ],
];

const FAQS = [
  {
    question: "¿Qué criterio importa más al elegir un juego para una quedada?",
    answer:
      "El número de personas y si el grupo se conoce entre sí. Un juego para pocos se hace eterno con diez personas, y uno de preguntas de confianza se enfría si la mitad del salón se acaba de presentar.",
  },
  {
    question: "¿Cómo funciona el recomendador de juegos de El Peaje?",
    answer:
      "Marcas cuántos sois (de 1 a 12+), el ambiente (tranquilo, risas o atrevido), el tiempo disponible y si os conocéis. Con esos cuatro filtros ordena el catálogo, propone las tres mejores opciones y explica por qué encaja cada una.",
  },
  {
    question: "¿Qué juego conviene si hay niveles de timidez distintos?",
    answer:
      "Los juegos por equipos como Palabras prohibidas o los de respuesta breve como El impostor y ¿Qué prefieres? permiten participar sin acaparar miradas. Quien prefiera mirar puede leer tarjetas o llevar el marcador.",
  },
  {
    question: "¿Cuántos juegos conviene sacar en una quedada de dos horas?",
    answer:
      "Dos o tres juegos distintos rinden mejor que exprimir uno solo: uno corto para romper el hielo, uno principal de veinte o treinta minutos y rondas rápidas para cerrar.",
  },
  {
    question: "¿Qué hacemos si llega más gente en mitad de la partida?",
    answer:
      "En juegos simultáneos (Yo nunca, ¿Quién es más probable?, ¿Qué prefieres?) o de rondas breves (La bomba, 3 en 5), quien llega entra en la siguiente tarjeta. En juegos por equipos, basta equilibrar bandos al cerrar la ronda.",
  },
] as const;

export default function ElegirJuegoGrupoPage() {
  return (
    <main className="content-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(faqStructuredData("/como-elegir-juegos-para-un-grupo", FAQS)),
        }}
      />
      <div className="content-shell">
        <PageHero
          path="/como-elegir-juegos-para-un-grupo"
          kicker="Criterios prácticos · Tabla de decisión"
          title="Cómo elegir un juego según el grupo y el tiempo"
        >
          <p>
            No existe un juego perfecto para todas las quedadas: el mismo título que hace reír a ocho amigos de
            siempre se queda frío con conocidos nuevos o se alarga demasiado cuando quedan diez minutos antes de
            salir. Con cuatro datos (cuántos sois, si os conocéis, qué ambiente buscáis y cuánto tiempo tenéis) eliges en un momento.
          </p>
          <Link prefetch={false} className="primary-button" href="/recomendador-de-juegos/?j=6&tono=risas">
            Abrir el recomendador
          </Link>
        </PageHero>

        <nav className="article-related" aria-label="En esta guía">
          <a href="#tabla-decision">Tabla de decisión</a>
          <a href="#tamano">Por tamaño</a>
          <a href="#confianza">Si os conocéis o no</a>
          <a href="#energia">Por energía y tono</a>
          <a href="#tiempo">Por tiempo disponible</a>
          <a href="#ejemplos">Ejemplos reales</a>
          <a href="#faq-title">Preguntas frecuentes</a>
        </nav>

        <article className="editorial-article">
          <section className="content-section" id="tabla-decision" aria-labelledby="tabla-title">
            <div className="content-heading">
              <p className="content-kicker">Decide en quince segundos</p>
              <h2 id="tabla-title">Tabla de decisión según el grupo y el plan</h2>
            </div>
            <div className="content-prose">
              <p>
                Busca la fila más parecida a vuestro salón ahora mismo. Cada enlace abre el{" "}
                <Link prefetch={false} href="/recomendador-de-juegos">recomendador de juegos</Link> con esos filtros ya marcados para ver las tres mejores opciones y empezar desde un solo
                móvil.
              </p>
            </div>

            <div className="probability-table-wrap" tabIndex={0} role="region" aria-label="Tabla de decisión para elegir juego según el grupo">
              <table className="probability-table">
                <caption>Combinaciones habituales y acceso directo al recomendador</caption>
                <thead>
                  <tr>
                    <th scope="col">Tu situación</th>
                    <th scope="col">Qué funciona mejor</th>
                    <th scope="col">Motivo</th>
                    <th scope="col">Recomendador</th>
                  </tr>
                </thead>
                <tbody>
                  {DECISIONES.map(([escenario, mejorOpcion, porQue, href]) => (
                    <tr key={escenario}>
                      <th scope="row">{escenario}</th>
                      <td>{mejorOpcion}</td>
                      <td>{porQue}</td>
                      <td>
                        <Link prefetch={false} href={href}>
                          Ver selección →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="content-section" id="tamano" aria-labelledby="tamano-title">
            <div className="content-heading">
              <p className="content-kicker">Primer filtro</p>
              <h2 id="tamano-title">Elegir según el número de jugadores</h2>
            </div>
            <div className="content-prose">
              <p>
                El tamaño decide cuánto espera cada persona entre turno y turno. Si alguien tarda más de dos
                minutos en intervenir, desconecta y saca su propio teléfono.
              </p>

              <h3>2 personas: duelos directos y complicidad</h3>
              <p>
                Con dos jugadores funcionan los duelos rápidos y el modo cooperativo:{" "}
                <Link prefetch={false} href="/juegos/mayor-o-menor">Mayor o menor exprés</Link>,{" "}
                <Link prefetch={false} href="/juegos/el-peaje">El Peaje</Link> en Turnos rápidos,{" "}
                <Link prefetch={false} href="/juegos/que-prefieres">¿Qué prefieres?</Link>,{" "}
                <Link prefetch={false} href="/juegos/en-la-onda">En la onda</Link> y{" "}
                <Link prefetch={false} href="/juegos/verdad-o-reto">Verdad o reto</Link>. Mira{" "}
                <Link prefetch={false} href="/juegos-para-2-personas">juegos para dos personas</Link> o abre el
                recomendador para{" "}
                <Link prefetch={false} href="/recomendador-de-juegos/?j=2&tono=tranquilo">2 jugadores en tono tranquilo</Link>.
              </p>

              <h3>3 a 5 personas: mesa pequeña con turnos rápidos</h3>
              <p>
                Todos se escuchan sin gritar y el turno vuelve enseguida. Encajan bien{" "}
                <Link prefetch={false} href="/juegos/el-impostor">El impostor</Link>,{" "}
                <Link prefetch={false} href="/juegos/tres-en-cinco">3 en 5</Link>,{" "}
                <Link prefetch={false} href="/juegos/el-peaje">El Peaje</Link> (modo La patata) y{" "}
                <Link prefetch={false} href="/juegos/yo-nunca">Yo nunca</Link>. Ver selección para{" "}
                <Link prefetch={false} href="/recomendador-de-juegos/?j=4&tono=risas">4 personas en ambiente de risas</Link>.
              </p>

              <h3>6 a 8 personas: el tamaño donde encaja casi todo</h3>
              <p>
                Permite dos equipos equilibrados, dos impostores (a partir de siete) y votaciones reñidas:{" "}
                <Link prefetch={false} href="/juegos/palabras-prohibidas">Palabras prohibidas</Link>,{" "}
                <Link prefetch={false} href="/juegos/quien-es-mas-probable">¿Quién es más probable?</Link>,{" "}
                <Link prefetch={false} href="/juegos/paranoia">Paranoia</Link> y{" "}
                <Link prefetch={false} href="/juegos/la-bomba">La bomba</Link>. Prueba{" "}
                <Link prefetch={false} href="/recomendador-de-juegos/?j=6&tono=risas&tiempo=normal">6 personas para un rato medio</Link>.
              </p>

              <h3>9 a 12 o más personas: equipos o respuesta simultánea</h3>
              <p>
                Descarta turnos individuales largos y elige juegos donde participe todo el salón a la vez o por
                equipos: <Link prefetch={false} href="/juegos/la-bomba">La bomba</Link>,{" "}
                <Link prefetch={false} href="/juegos/palabras-prohibidas">Palabras prohibidas</Link>,{" "}
                <Link prefetch={false} href="/juegos/dimelo-sin-decirmelo">Dímelo sin decírmelo</Link>,{" "}
                <Link prefetch={false} href="/juegos/en-la-frente">En la frente</Link>,{" "}
                <Link prefetch={false} href="/juegos/yo-nunca">Yo nunca</Link> o{" "}
                <Link prefetch={false} href="/juegos/quien-es-mas-probable">¿Quién es más probable?</Link>. Revisa{" "}
                <Link prefetch={false} href="/juegos-para-grupos-grandes">juegos para grupos grandes</Link> o{" "}
                <Link prefetch={false} href="/recomendador-de-juegos/?j=12&tono=risas">12+ jugadores en el recomendador</Link>.
              </p>
            </div>
          </section>

          <section className="content-section" id="confianza" aria-labelledby="confianza-title">
            <div className="content-heading">
              <p className="content-kicker">Segundo filtro</p>
              <h2 id="confianza-title">¿Os conocéis todos o hay gente nueva?</h2>
            </div>
            <div className="content-prose">
              <p>
                Si vienen dos personas nuevas a un grupo de amigos, elige siempre para el nivel de confianza más
                bajo durante la primera media hora. Cuando nadie se queda fuera de las bromas internas, el grupo
                cuaja enseguida.
              </p>
              <h3>Cuando no os conocéis del todo</h3>
              <p>
                Prioriza palabras, dilemas o reloj:{" "}
                <Link prefetch={false} href="/juegos/que-prefieres">¿Qué prefieres?</Link> tranquilo,{" "}
                <Link prefetch={false} href="/juegos/el-impostor">El impostor</Link>,{" "}
                <Link prefetch={false} href="/juegos/la-bomba">La bomba</Link>,{" "}
                <Link prefetch={false} href="/juegos/en-la-frente">En la frente</Link> y{" "}
                <Link prefetch={false} href="/juegos/palabras-prohibidas">Palabras prohibidas</Link> mezclando
                equipos. Consulta{" "}
                <Link prefetch={false} href="/juegos-para-romper-el-hielo">juegos para romper el hielo</Link>,{" "}
                <Link prefetch={false} href="/juegos-para-cena-de-empresa">cena de empresa</Link> o{" "}
                <Link prefetch={false} href="/recomendador-de-juegos/?j=6&conocen=no">el recomendador sin necesidad de conocerse</Link>.
              </p>
              <h3>Cuando ya hay confianza real</h3>
              <p>
                Rinden mejor{" "}
                <Link prefetch={false} href="/juegos/quien-es-mas-probable">¿Quién es más probable?</Link>,{" "}
                <Link prefetch={false} href="/juegos/paranoia">Paranoia</Link>,{" "}
                <Link prefetch={false} href="/juegos/en-la-onda">En la onda</Link>,{" "}
                <Link prefetch={false} href="/juegos/verdad-o-reto">Verdad o reto</Link> y{" "}
                <Link prefetch={false} href="/juegos/yo-nunca">Yo nunca</Link>. Mira{" "}
                <Link prefetch={false} href="/recomendador-de-juegos/?j=6&conocen=si&tono=risas">la selección para amigos de confianza</Link>{" "}
                y <Link prefetch={false} href="/juegos-de-preguntas-para-amigos">juegos de preguntas para amigos</Link>.
              </p>
            </div>
          </section>

          <section className="content-section" id="energia" aria-labelledby="energia-title">
            <div className="content-heading">
              <p className="content-kicker">Tercer filtro</p>
              <h2 id="energia-title">Leer la energía del salón y el tono adecuado</h2>
            </div>
            <div className="content-prose">
              <ul>
                <li>
                  Tranquilo (sobremesa o charla relajada):{" "}
                  <Link prefetch={false} href="/juegos/que-prefieres">¿Qué prefieres?</Link>,{" "}
                  <Link prefetch={false} href="/juegos/en-la-onda">En la onda</Link>,{" "}
                  <Link prefetch={false} href="/juegos/el-peaje">El Peaje</Link> o{" "}
                  <Link prefetch={false} href="/juegos/yo-nunca">Yo nunca</Link> suave. Ver{" "}
                  <Link prefetch={false} href="/recomendador-de-juegos/?j=6&tono=tranquilo">opciones tranquilas</Link>.
                </li>
                <li>
                  Risas (ritmo alto y piques sanos):{" "}
                  <Link prefetch={false} href="/juegos/la-bomba">La bomba</Link>,{" "}
                  <Link prefetch={false} href="/juegos/tres-en-cinco">3 en 5</Link>,{" "}
                  <Link prefetch={false} href="/juegos/el-impostor">El impostor</Link>,{" "}
                  <Link prefetch={false} href="/juegos/en-la-frente">En la frente</Link>,{" "}
                  <Link prefetch={false} href="/juegos/palabras-prohibidas">Palabras prohibidas</Link> y{" "}
                  <Link prefetch={false} href="/juegos/dimelo-sin-decirmelo">Dímelo sin decírmelo</Link>. Ver{" "}
                  <Link prefetch={false} href="/recomendador-de-juegos/?j=6&tono=risas">ambiente de risas</Link>.
                </li>
                <li>
                  Atrevido (ligoteo y vergüenza ligera, acordado entre todos):{" "}
                  <Link prefetch={false} href="/juegos/paranoia">Paranoia</Link>,{" "}
                  <Link prefetch={false} href="/juegos/verdad-o-reto">Verdad o reto</Link>,{" "}
                  <Link prefetch={false} href="/juegos/yo-nunca">Yo nunca</Link> y{" "}
                  <Link prefetch={false} href="/juegos/quien-es-mas-probable">¿Quién es más probable?</Link>,
                  siempre con pase libre. Ver{" "}
                  <Link prefetch={false} href="/recomendador-de-juegos/?j=6&tono=atrevido&conocen=si">tono atrevido</Link>.
                </li>
              </ul>
            </div>
          </section>

          <section className="content-section" id="tiempo" aria-labelledby="tiempo-title">
            <div className="content-heading">
              <p className="content-kicker">Cuarto filtro</p>
              <h2 id="tiempo-title">Ajustar el juego al tiempo real disponible</h2>
            </div>
            <div className="content-prose">
              <p>
                Resta siempre cinco minutos al tiempo que crees tener: entre apuntar nombres y explicar reglas, un
                hueco de veinte minutos deja quince reales.
              </p>
              <ol className="quick-rules">
                <li>
                  Menos de 10 minutos: rondas que se cortan en seco en{" "}
                  <Link prefetch={false} href="/juegos/tres-en-cinco">3 en 5</Link>,{" "}
                  <Link prefetch={false} href="/juegos/la-bomba">La bomba</Link>,{" "}
                  <Link prefetch={false} href="/juegos/mayor-o-menor">Mayor o menor exprés</Link> o{" "}
                  <Link prefetch={false} href="/juegos/que-prefieres">¿Qué prefieres?</Link>. Ver{" "}
                  <Link prefetch={false} href="/juegos-rapidos-para-previas">juegos rápidos</Link> o{" "}
                  <Link prefetch={false} href="/recomendador-de-juegos/?j=6&tiempo=rapido">filtro rápido</Link>.
                </li>
                <li>
                  De 15 a 30 minutos: el bloque central para varias rondas con marcador en{" "}
                  <Link prefetch={false} href="/juegos/el-impostor">El impostor</Link>,{" "}
                  <Link prefetch={false} href="/juegos/yo-nunca">Yo nunca</Link>,{" "}
                  <Link prefetch={false} href="/juegos/quien-es-mas-probable">¿Quién es más probable?</Link>,{" "}
                  <Link prefetch={false} href="/juegos/en-la-onda">En la onda</Link> o{" "}
                  <Link prefetch={false} href="/juegos/paranoia">Paranoia</Link>. Ver{" "}
                  <Link prefetch={false} href="/recomendador-de-juegos/?j=6&tiempo=normal">duración media</Link>.
                </li>
                <li>
                  Más de 30 minutos: equipos a varias rondas en{" "}
                  <Link prefetch={false} href="/juegos/palabras-prohibidas">Palabras prohibidas</Link> o{" "}
                  <Link prefetch={false} href="/juegos/dimelo-sin-decirmelo">Dímelo sin decírmelo</Link>, o una
                  sesión completa de <Link prefetch={false} href="/juegos/verdad-o-reto">Verdad o reto</Link>. Ver{" "}
                  <Link prefetch={false} href="/recomendador-de-juegos/?j=6&tiempo=largo">partidas largas</Link>.
                </li>
              </ol>
            </div>
          </section>

          <section className="content-section editorial-grid" id="ejemplos" aria-labelledby="ejemplos-title">
            <div className="content-heading">
              <p className="content-kicker">Casos reales</p>
              <h2 id="ejemplos-title">Cuatro grupos y qué combinación elegir</h2>
            </div>
            <div className="content-prose">
              <article>
                <h3>Ocho personas con dos invitados nuevos</h3>
                <p>
                  Empieza veinte minutos con El impostor (dos impostores), pasa a Palabras prohibidas mezclando
                  equipos y cierra con La bomba. Más detalles en{" "}
                  <Link prefetch={false} href="/como-organizar-una-previa-en-casa">cómo organizar una previa</Link>.
                </p>
              </article>
              <article>
                <h3>Sobremesa familiar de nueve adultos</h3>
                <p>
                  En la frente (con packs cotidianos) y Palabras prohibidas funcionan entre generaciones; si hay sorteo
                  presencial, <Link prefetch={false} href="/juegos/amigo-invisible">Amigo invisible</Link> lo
                  resuelve en tres minutos. Ver{" "}
                  <Link prefetch={false} href="/juegos-para-navidad">juegos para Navidad</Link>.
                </p>
              </article>
              <article>
                <h3>Previa de 45 minutos con siete amigos</h3>
                <p>
                  Diez minutos de 3 en 5 al llegar, veinticinco de ¿Quién es más probable? o Paranoia y cierre
                  corto con El Peaje y{" "}
                  <Link prefetch={false} href="/castigos-para-previas">retos para previas</Link>. Para fin de año,
                  mira <Link prefetch={false} href="/juegos-para-nochevieja">juegos para Nochevieja</Link>.
                </p>
              </article>
              <article>
                <h3>Noche tranquila de dos personas</h3>
                <p>
                  Alterna En la onda en modo cooperativo con dilemas de ¿Qué prefieres? intentando adivinar la
                  elección del otro antes de votar.
                </p>
              </article>
            </div>
          </section>

          <section className="responsible-section" aria-labelledby="cambiar-title">
            <p className="content-kicker">Cambio de ritmo</p>
            <h2 id="cambiar-title">Cuándo cambiar de juego antes de que decaiga</h2>
            <p>
              Si la gente tarda en coger el móvil, nacen charlas paralelas o preguntan cuántas rondas quedan, cierra
              en el siguiente turno y cambia de mecánica (de conversación a reflejos o al revés). Si además no
              lleváis nada encima, repasa nuestra guía de{" "}
              <Link prefetch={false} href="/juegos-sin-material">juegos sin material para cualquier quedada</Link>.
            </p>
          </section>
        </article>

        <section className="content-section faq-section" aria-labelledby="faq-title">
          <div className="content-heading">
            <p className="content-kicker">Dudas frecuentes</p>
            <h2 id="faq-title">Preguntas frecuentes sobre elegir juego</h2>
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
          <Link prefetch={false} href="/juegos-sin-material">Juegos sin material</Link>
          <Link prefetch={false} href="/castigos-para-previas">Castigos y retos para previas</Link>
          <Link prefetch={false} href="/juegos">Todos los juegos</Link>
          <Link prefetch={false} href="/recomendador-de-juegos">Recomendador de juegos</Link>
        </nav>
      </div>
    </main>
  );
}
