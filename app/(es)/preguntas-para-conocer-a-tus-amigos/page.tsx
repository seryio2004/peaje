import Link from "next/link";
import { faqStructuredData, pageMetadata, serializeJsonLd } from "@/lib/seo";
import PageHero from "../../page-hero";

const PATH = "/preguntas-para-conocer-a-tus-amigos";
export const metadata = pageMetadata(PATH);

type QuestionGroup = {
  id: string;
  kicker: string;
  title: string;
  lead: string;
  questions: readonly string[];
  followUps: readonly string[];
  bridgeText: string;
  bridgeLinks: readonly { href: string; label: string }[];
};

const MAPA_BLOQUES: [nivel: string, cantidad: string, cuandoUsarlo: string, juegoAfín: string][] = [
  ["Para empezar", "20 preguntas", "Al llegar, sobremesa tranquila o con caras nuevas", "¿Qué prefieres?"],
  ["Divertidas", "20 preguntas", "Grupo suelto con ganas de reírse sin apuros", "¿Quién es más probable? y Paranoia"],
  ["De recuerdos", "20 preguntas", "Amigos de hace tiempo o charlas de nostalgia buena", "Yo nunca y Verdad o reto"],
  ["Para profundizar", "20 preguntas", "Sofá, viaje largo o grupo pequeño con confianza", "Verdad o reto (solo verdades)"],
];

const QUESTION_GROUPS: readonly QuestionGroup[] = [
  {
    id: "para-empezar",
    kicker: "Nivel 1 · 20 preguntas ligeras",
    title: "Preguntas para empezar y calentar la conversación",
    lead: "Funcionan bien en los primeros veinte minutos o cuando se juntan amigos de distintos grupos. Hablan de gustos, costumbres y pequeños planes, sin pedir datos personales ni poner a nadie en un compromiso.",
    questions: [
      "¿Qué comida sencilla te alegra el día al instante aunque estés agotado?",
      "¿Cuál es el último sitio nuevo que visitaste y te apetecería recomendar?",
      "Si tuvieras una tarde entera sin recados ni pantallas, ¿en qué la gastarías?",
      "¿Eres más de planificar un viaje con mapa y horarios o de improvisar al llegar?",
      "¿Qué oficio distinto al tuyo te daría curiosidad probar durante una sola semana?",
      "¿Qué olor te transporta de golpe a un buen momento?",
      "¿Cuál es la última película, serie o libro que te dejó pensando al día siguiente?",
      "¿Prefieres una mañana tranquila de sábado o una noche larga sin mirar el reloj?",
      "¿Qué detalle pequeño hace que te sientas cómodo nada más entrar en casa de alguien?",
      "¿Tienes alguna estación del año favorita por un motivo muy concreto?",
      "¿Cuál fue la última vez que probaste algo por primera vez y te sorprendió para bien?",
      "¿Qué tarea doméstica llevas mejor y cuál dejas siempre para el final?",
      "Si pudieras aprender un instrumento o un idioma en un fin de semana, ¿cuál elegirías?",
      "¿Qué pequeño lujo cotidiano no te da ninguna pereza permitirte?",
      "¿En qué momento del día notas que te rinde más la cabeza?",
      "¿Cuál es el mejor consejo práctico que te han dado para el día a día?",
      "¿Qué ciudad o pueblo al que no has ido todavía encabeza ahora tu lista?",
      "¿Qué actividad te hace perder la noción del tiempo en cuanto empiezas?",
      "¿Qué plato te sale especialmente bien cuando cocinas para otras personas?",
      "¿Qué sonido de la calle o de la naturaleza te pone automáticamente de buen humor?",
    ],
    followUps: [
      "¿Cuándo te diste cuenta de que te gustaba tanto?",
      "¿A quién de la mesa crees que le pasaría justo lo contrario?",
      "¿Qué versión de ese plan podríamos montar nosotros algún fin de semana?",
    ],
    bridgeText: "Si estas preferencias abren debate rápido en la mesa, podéis pasar a votar entre dos opciones con",
    bridgeLinks: [
      { href: "/juegos/que-prefieres", label: "¿Qué prefieres?" },
      { href: "/juegos/que-prefieres/preguntas", label: "sus 150 dilemas" },
    ],
  },
  {
    id: "divertidas",
    kicker: "Nivel 2 · 20 preguntas con humor",
    title: "Preguntas divertidas para reírse en grupo",
    lead: "Escenarios ocurrentes, manías inofensivas e hipótesis absurdas para sacar ocurrencias sin meterse con nadie. Funcionan igual de bien en un piso lleno que en un viaje en coche.",
    questions: [
      "Si tuvieras que sobrevivir un mes comiendo un único desayuno, ¿cuál elegirías y cuánto tardarías en aborrecerlo?",
      "¿Qué norma absurda pondrías obligatoria en el transporte público si mandaras un día?",
      "Si tu vida tuviera una sintonía de entrada cada vez que llegas a un sitio, ¿qué estilo musical sonaría?",
      "¿En qué concurso de televisión crees de verdad que tendrías opciones de llegar a la final?",
      "¿Qué objeto cotidiano de hace veinte años te costaría explicar a alguien que no lo ha visto nunca?",
      "Si abrieras una cafetería o tienda de barrio, ¿qué nombre le pondrías y qué sería lo más vendido?",
      "¿Qué habilidad completamente inútil te gustaría dominar solo por ver la cara de la gente?",
      "¿Cuál es la conversación más surrealista que has escuchado sin querer en una terraza o en el metro?",
      "Si pudieras añadir un festivo nuevo al calendario español, ¿en qué mes caería y cómo se celebraría?",
      "¿Qué animal elegirías como compañero de piso si supiera respetar los turnos de limpieza?",
      "¿Qué invento doméstico todavía no existe y te resolvería la vida mañana mismo?",
      "¿En qué época histórica durarías menos de veinticuatro horas por pura falta de comodidades?",
      "Si tu grupo de amigos tuviera un lema bordado en una bandera, ¿qué frase pondría?",
      "¿Cuál es la manía más inofensiva que tienes al ordenar la maleta o la cocina?",
      "¿Qué película seria cambiaría por completo si tú fueras el protagonista desde la primera escena?",
      "¿Qué trabajo de ficción de una serie o película te parecería divertidísimo hacer un mes?",
      "Si pudieras escuchar durante cinco minutos lo que piensa un objeto de tu salón, ¿cuál elegirías?",
      "¿Qué palabra o expresión de tu zona crees que todo el país debería adoptar?",
      "¿Qué equipo de tres personas de esta mesa elegirías para montar un mueble sin instrucciones?",
      "Si mañana aparecieras en el telediario por algo completamente bueno pero rarísimo, ¿qué titular saldría?",
    ],
    followUps: [
      "¿Quién de aquí se apuntaría el primero a esa idea sin pensarlo?",
      "¿Qué fallo tonto haría que ese plan se torciera en cinco minutos?",
      "¿Qué versión aún más exagerada se te ocurre?",
    ],
    bridgeText: "Cuando las respuestas acaban nombrando a gente del corro, encaja cambiar a un juego de votos como",
    bridgeLinks: [
      { href: "/juegos/quien-es-mas-probable", label: "¿Quién es más probable?" },
      { href: "/juegos/paranoia", label: "Paranoia" },
    ],
  },
  {
    id: "de-recuerdos",
    kicker: "Nivel 3 · 20 preguntas de memoria",
    title: "Preguntas de recuerdos y anécdotas pasadas",
    lead: "Pensadas para saber cómo eran tus amigos antes de conoceros o rescatar historias compartidas que llevaban años sin salir. Generan anécdotas largas y unen mucho al grupo.",
    questions: [
      "¿Cuál es el primer viaje con amigos o en familia del que guardas un recuerdo muy claro?",
      "¿Qué verano de tu vida recordarías entero si pudieras volver a vivir una sola semana?",
      "¿Qué juego del patio del colegio o del pueblo te hacía volver a casa sin voz?",
      "¿Recuerdas qué querías ser de mayor cuando tenías ocho años y por qué?",
      "¿Cuál fue el primer concierto, partido o evento grande al que fuiste y cómo lo viviste?",
      "¿Qué merienda o comida de casa de tus abuelos echas de menos de vez en cuando?",
      "¿Qué canción suena y te devuelve al instante a un curso del instituto o de la universidad?",
      "¿Cuál es la primera impresión que tuviste de alguien de esta mesa cuando os conocisteis?",
      "¿Qué plan improvisado que parecía poca cosa terminó convirtiéndose en una de tus mejores anécdotas?",
      "¿Qué regalo de cumpleaños de hace años recuerdas todavía con más ilusión?",
      "¿Cuál fue el primer trabajo o encargo con el que ganaste tu propio dinero?",
      "¿Qué excursión escolar o campamento dejó una historia que sigues contando hoy?",
      "¿Qué costumbre de tu barrio o ciudad de cuando eras pequeño ha cambiado por completo?",
      "¿Qué profesor o entrenador te marcó para bien aunque en su momento te pareciera exigente?",
      "¿Cuál es el objeto que perdiste hace años y todavía te acuerdas de él cuando menos te lo esperas?",
      "¿Qué fotografía que no llegaste a hacer te gustaría tener guardada de algún momento vivido?",
      "¿Qué serie o programa de la tele veías religiosamente al volver de clase?",
      "¿Cuál fue la mudanza, cambio de centro o estreno de etapa que más vértigo te dio al principio?",
      "¿Qué tradición de amigos o de familia te gustaría mantener dentro de diez años?",
      "¿Qué recuerdo compartido con alguien de este grupo te sigue sacando una sonrisa sin avisar?",
    ],
    followUps: [
      "¿Cómo lo ves hoy comparado con cómo lo viviste entonces?",
      "¿Quién estaba contigo ese día y qué parte recuerda diferente?",
      "¿Qué detalle pequeño de aquel día se te ha quedado grabado?",
    ],
    bridgeText: "Si os apetece seguir sacando vivencias pasadas con una mecánica ágil de grupo, probad",
    bridgeLinks: [
      { href: "/juegos/yo-nunca", label: "Yo nunca" },
      { href: "/juegos/verdad-o-reto", label: "Verdad o reto" },
    ],
  },
  {
    id: "para-profundizar",
    kicker: "Nivel 4 · 20 preguntas de confianza",
    title: "Preguntas para profundizar sin incomodar",
    lead: "Para el tramo tranquilo de la quedada, una sobremesa sin prisas o un viaje largo. Tocan valores, cambios personales y amistad real, siempre formuladas con respeto para que cualquiera responda hasta donde quiera.",
    questions: [
      "¿Qué cualidad valoras más en una amistad cuando pasan los meses sin veros?",
      "¿Qué opinión tenías muy clara hace cinco años y hoy ves de una manera distinta?",
      "¿Cómo notas que necesitas bajar el ritmo antes de llegar a saturarte?",
      "¿Qué decisión pequeña de los últimos años ha tenido un efecto mucho mayor del que esperabas?",
      "¿Qué tipo de conversación te deja con más energía cuando termina una quedada?",
      "¿Para qué te suele costar pedir ayuda y cómo te gusta que te acompañen en un mal día?",
      "¿En qué momento del año sientes que te resulta más fácil empezar algo nuevo?",
      "¿Qué aprendizaje sacaste de un plan o proyecto que no salió como habías imaginado?",
      "¿Qué rasgo de tu forma de ser agradeces haber heredado o aprendido de tu entorno?",
      "¿Qué hace que un lugar empiece a sentirse de verdad como tu casa?",
      "¿Qué tema te gustaría entender mucho mejor dentro de tres años?",
      "¿Cuándo te sientes más orgulloso de cómo reaccionaste en una situación complicada?",
      "¿Qué costumbre te gustaría cuidar más este año aunque el calendario se complique?",
      "¿Qué gesto sencillo de un amigo te hace sentir escuchado de verdad?",
      "¿Prefieres tener pocos proyectos grandes a la vez o ir probando cosas distintas por etapas?",
      "¿Qué te ayuda a volver a centrarte cuando llevas una semana con demasiadas cosas en la cabeza?",
      "¿Qué consejo le darías a tu versión de hace cinco años en una sola frase?",
      "¿Qué tipo de planes te recargan las pilas y cuáles te cansan aunque lo pases bien?",
      "¿Qué valor te gustaría que la gente asociara contigo cuando habla de ti sin que estés delante?",
      "¿Qué conversación pendiente o plan aplazado con amigos te gustaría cumplir pronto?",
    ],
    followUps: [
      "¿Hubo algún momento concreto que te hizo verlo así?",
      "¿Qué cambiaría si le dedicaras más espacio a eso esta temporada?",
      "¿Alguien más de la mesa lo vive de forma parecida o totalmente distinta?",
    ],
    bridgeText: "Para seguir con preguntas personales con turnos claros o medir cuánto coincidís, probad",
    bridgeLinks: [
      { href: "/juegos/verdad-o-reto", label: "Verdad o reto" },
      { href: "/juegos/en-la-onda", label: "En la onda" },
    ],
  },
];

const TOTAL_PREGUNTAS = QUESTION_GROUPS.reduce((sum, group) => sum + group.questions.length, 0);

const FAQS = [
  {
    question: "¿Cuántas preguntas conviene sacar en una misma quedada?",
    answer:
      "Con cinco o diez preguntas bien elegidas suele sobrar para una hora de conversación. El objetivo no es tachar la lista, sino dejar que una buena respuesta abra historias y repreguntas del resto del grupo.",
  },
  {
    question: "¿Cómo evitar que la charla parezca un interrogatorio?",
    answer:
      "Dejad espacio tras cada respuesta, usad las repreguntas para comentar lo que acaba de contar la otra persona y no obliguéis a contestar por orden estricto de silla si alguien ya tiene una anécdota lista.",
  },
  {
    question: "¿Por qué bloque conviene empezar si hay gente que se acaba de conocer?",
    answer:
      "Arrancad por «Para empezar» o «Divertidas». Hablan de gustos cotidianos y ocurrencias que no requieren historia compartida, y dejan «De recuerdos» y «Para profundizar» para cuando ya hay confianza.",
  },
  {
    question: "¿Qué hacemos si alguien no quiere contestar una pregunta?",
    answer:
      "Acordad desde el principio la regla de pase libre: cualquiera puede decir «paso» y elegir otra pregunta del mismo bloque sin dar explicaciones. Eso hace que todo el mundo se relaje y participe más.",
  },
  {
    question: "¿En qué se diferencia esta lista de los juegos de preguntas con el móvil?",
    answer:
      "Esta página sirve para conversar a vuestro ritmo sin reglas ni marcador. Cuando queréis votación simultánea, moneda secreta, turnos barajados sin repetir o pruebas breves, nuestros juegos de preguntas os llevan el ritmo con un solo móvil.",
  },
] as const;

export default function PreguntasConocerAmigosPage() {
  return (
    <main className="content-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(faqStructuredData(PATH, FAQS)),
        }}
      />
      <div className="content-shell">
        <PageHero
          path={PATH}
          kicker={`${TOTAL_PREGUNTAS} preguntas originales · 4 niveles de confianza`}
          title="Preguntas para conocer mejor a tus amigos"
        >
          <p>
            Incluso en grupos que llevan años quedando suelen repetirse los mismos tres temas de siempre. Aquí tienes{" "}
            {TOTAL_PREGUNTAS} preguntas originales (repartidas en cuatro niveles, de lo ligero a lo profundo) junto con
            repreguntas para estirar la conversación en casa, en una sobremesa o en un viaje, sin nada que incomode.
          </p>
          <Link prefetch={false} className="primary-button" href="/juegos-de-preguntas-para-amigos">
            Ver juegos de preguntas
          </Link>
        </PageHero>

        <nav className="article-related" aria-label="En esta página">
          <a href="#como-usar">Cómo usarlas</a>
          <a href="#para-empezar">Para empezar</a>
          <a href="#divertidas">Divertidas</a>
          <a href="#de-recuerdos">De recuerdos</a>
          <a href="#para-profundizar">Para profundizar</a>
          <a href="#juegos-preguntas">Juegos del catálogo</a>
          <a href="#faq-title">Preguntas frecuentes</a>
        </nav>

        <article className="editorial-article">
          <section className="content-section" id="como-usar" aria-labelledby="como-usar-title">
            <div className="content-heading">
              <p className="content-kicker">Sin formato rígido</p>
              <h2 id="como-usar-title">Cómo usar estas preguntas en una quedada</h2>
            </div>
            <div className="content-prose">
              <p>
                Una lista larga abruma si se lee de arriba abajo como un cuestionario. Para que la charla fluya natural
                en el salón bastan tres ideas sencillas:
              </p>
              <ol className="quick-rules">
                <li>
                  Elige formato según el tamaño del grupo. Entre tres y seis personas funciona la{" "}
                  <em>ronda abierta</em>: se lee una pregunta y responden todos los que quieran antes de pasar a la
                  siguiente. A partir de siete personas conviene ir <em>por turno</em>: cada persona elige un número del
                  1 al 20 de un bloque, responde y pasa el turno a quien quiera.
                </li>
                <li>
                  Sube de nivel poco a poco. Empieza con dos o tres preguntas de «Para empezar» o
                  «Divertidas», pasa a «De recuerdos» cuando salgan las primeras anécdotas y reserva «Para profundizar»
                  para el tramo tranquilo del sofá.
                </li>
                <li>
                  Usa las repreguntas y el pase libre. Lo que de verdad te hace conocer a alguien rara
                  vez es la primera frase, sino el «¿y por qué?» que viene después. Al final de cada bloque tienes tres
                  repreguntas listas, y cualquiera puede saltar una pregunta sin justificarse.
                </li>
              </ol>
            </div>

            <div className="probability-table-wrap" tabIndex={0} role="region" aria-label="Resumen de los cuatro niveles de preguntas">
              <table className="probability-table">
                <caption>Los cuatro bloques de preguntas según el momento de la quedada</caption>
                <thead>
                  <tr>
                    <th scope="col">Nivel</th>
                    <th scope="col">Bloque</th>
                    <th scope="col">Cuándo encaja mejor</th>
                    <th scope="col">Juego que combina</th>
                  </tr>
                </thead>
                <tbody>
                  {MAPA_BLOQUES.map(([nivel, cantidad, cuandoUsarlo, juegoAfin]) => (
                    <tr key={nivel}>
                      <th scope="row">{nivel}</th>
                      <td>{cantidad}</td>
                      <td>{cuandoUsarlo}</td>
                      <td>{juegoAfin}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {QUESTION_GROUPS.map((group) => (
            <section className="content-section" id={group.id} aria-labelledby={`${group.id}-title`} key={group.id}>
              <div className="content-heading">
                <p className="content-kicker">{group.kicker}</p>
                <h2 id={`${group.id}-title`}>{group.title}</h2>
              </div>
              <div className="content-prose">
                <p>{group.lead}</p>
                <ol className="quick-rules">
                  {group.questions.map((question) => (
                    <li key={question}>{question}</li>
                  ))}
                </ol>
                <h3>Repreguntas para alargar la conversación</h3>
                <ul>
                  {group.followUps.map((followUp) => (
                    <li key={followUp}>{followUp}</li>
                  ))}
                </ul>
                <p>
                  {group.bridgeText}{" "}
                  {group.bridgeLinks.map((link, index) => (
                    <span key={link.href}>
                      {index > 0 ? " o " : ""}
                      <Link prefetch={false} href={link.href}>
                        {link.label}
                      </Link>
                    </span>
                  ))}
                  .
                </p>
              </div>
            </section>
          ))}

          <section className="content-section editorial-grid" id="juegos-preguntas" aria-labelledby="juegos-preguntas-title">
            <div className="content-heading">
              <p className="content-kicker">Cuando apetece mecánica y turnos</p>
              <h2 id="juegos-preguntas-title">Juegos de preguntas del catálogo con un solo móvil</h2>
            </div>
            <div className="content-prose">
              <article>
                <h3>
                  <Link prefetch={false} href="/juegos/quien-es-mas-probable">¿Quién es más probable?</Link>
                </h3>
                <p>
                  En lugar de responder uno a uno, todo el grupo señala a la cuenta de tres a la persona que mejor encaja
                  en la escena. Incluye 180 preguntas propias en tres tonos y marcador opcional.
                </p>
              </article>
              <article>
                <h3>
                  <Link prefetch={false} href="/juegos/paranoia">Paranoia</Link>
                </h3>
                <p>
                  Una pregunta secreta leída en el móvil, un nombre en voz alta y una moneda que decide si el grupo
                  sabe qué se preguntó o se queda con la intriga. Funciona mejor cuando ya os conocéis y basta oír un
                  nombre para que todos especulen.
                </p>
              </article>
              <article>
                <h3>
                  <Link prefetch={false} href="/juegos/verdad-o-reto">Verdad o reto</Link>
                </h3>
                <p>
                  Alterna verdades directas con retos sencillos realizables sin salir del salón y con pase libre. Podéis
                  jugar solo verdades si os apetece mantener el formato de charla con cartas barajadas.
                </p>
              </article>
              <article>
                <h3>
                  <Link prefetch={false} href="/juegos/que-prefieres">¿Qué prefieres?</Link>
                </h3>
                <p>
                  Dilemas entre dos opciones para votar y defender tu postura desde dos personas. Encaja especialmente
                  bien para abrir debate cuando todavía hay gente nueva en la mesa.
                </p>
              </article>
            </div>
          </section>

          <section className="responsible-section" aria-labelledby="cierre-preguntas-title">
            <p className="content-kicker">Más ideas para el salón</p>
            <h2 id="cierre-preguntas-title">Alterna conversación con rondas rápidas</h2>
            <p>
              Si la quedada dura más de una hora, combinar veinte minutos de estas preguntas con un juego de ritmo corto
              mantiene al grupo atento. Mira todos los{" "}
              <Link prefetch={false} href="/juegos-de-preguntas-para-amigos">juegos de preguntas para amigos</Link>,
              prueba los <Link prefetch={false} href="/juegos-sin-material">juegos sin material</Link> o deja que el{" "}
              <Link prefetch={false} href="/?j=6&tono=tranquilo">recomendador de la portada</Link> elija según cuántos
              sois.
            </p>
          </section>
        </article>

        <section className="content-section faq-section" aria-labelledby="faq-title">
          <div className="content-heading">
            <p className="content-kicker">Dudas frecuentes</p>
            <h2 id="faq-title">Preguntas frecuentes sobre esta lista</h2>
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

        <p>Si sois pocos, abrid <Link prefetch={false} href="/juegos/conversaciones-a-dos">Conversaciones a dos</Link>. Contestad a la misma pregunta por turnos y pasad el móvil a quien vaya a hablar.</p>

        <nav className="article-related" aria-label="Seguir leyendo">
          <Link prefetch={false} href="/juegos-de-preguntas-para-amigos">Juegos de preguntas para amigos</Link>
          <Link prefetch={false} href="/juegos/quien-es-mas-probable">¿Quién es más probable?</Link>
          <Link prefetch={false} href="/juegos/paranoia">Paranoia</Link>
          <Link prefetch={false} href="/juegos/verdad-o-reto">Verdad o reto</Link>
          <Link prefetch={false} href="/juegos/que-prefieres">¿Qué prefieres?</Link>
          <Link prefetch={false} href="/juegos-para-romper-el-hielo">Juegos para romper el hielo</Link>
        </nav>
      </div>
    </main>
  );
}
