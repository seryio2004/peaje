import Link from "next/link";
import { faqStructuredData, pageMetadata, serializeJsonLd } from "@/lib/seo";
import PageHero from "../../../../page-hero";

const PATH = "/juegos/el-impostor/que-decir";
export const metadata = pageMetadata(PATH);

const FASES_RONDA: [fase: string, queSabes: string, objetivo: string, ejemplo: string][] = [
  [
    "Turnos 1 y 2 (abrir)",
    "Solo la categoría (y la pista en modo fácil)",
    "Dar un rasgo amplio que encaje con muchas palabras del tema",
    "En Comida: «casero» o «compartir»",
  ],
  [
    "Turnos 3 a 5 (mitad)",
    "Dos o tres pistas reales de los civiles",
    "Buscar el punto medio sin copiar ninguna palabra ya dicha",
    "Si dicen «verano» y «frío»: «cuchara» o «terraza»",
  ],
  [
    "Últimos turnos",
    "Casi toda la mesa ya ha acotado el campo",
    "Concretar lo justo para parecer seguro y preparar tu respuesta final",
    "Si dicen «pared» y «cristal» en Deportes: «pareja»",
  ],
  [
    "Segunda vuelta",
    "Tu pista anterior y el giro de toda la ronda",
    "Afinar en la misma línea sin contradecir lo que dijiste antes",
    "De «convivencia» a «etiqueta» en Piso compartido",
  ],
];

const COMODINES_CATEGORIA: [
  categoria: string,
  palabrasReales: string,
  comodinesSeguros: string,
  evitarAlAbrir: string,
][] = [
  [
    "Comida",
    "Tortilla de patatas, Croqueta, Paella, Pizza, Flan",
    "Casero, compartir, sobremesa, antojo, clásico",
    "Horno, dulce, cuchara, frío",
  ],
  [
    "Grupo de WhatsApp",
    "Audio de siete minutos, Encuesta, Sticker, En visto, Bizum pendiente",
    "Chat, aviso, pereza, costumbre, grupo",
    "Audio, foto, borrar, enlace",
  ],
  [
    "Piso compartido",
    "Turno de limpieza, Balda de la nevera, Tupper etiquetado, Ducha fría",
    "Convivencia, acuerdo, paciencia, rutina, reparto",
    "Nevera, baño, alquiler, llave",
  ],
  [
    "Objetos de casa",
    "Sofá, Persiana, Lámpara, Espejo, Tendedero, Mando a distancia",
    "Diario, rincón, práctico, orden, habitación",
    "Cocina, enchufe, cama, agua",
  ],
  [
    "Profesiones",
    "Panadero, Dentista, Veterinario, Arquitecto, Programador",
    "Oficio, paciencia, horario, clientes, detalle",
    "Bata, pantalla, obra, uniforme",
  ],
  [
    "Deportes",
    "Fútbol, Pádel, Natación, Escalada, Petanca, Bolos",
    "Reglas, ritmo, puntería, esfuerzo, práctica",
    "Pelota, agua, red, nieve",
  ],
  [
    "Animales",
    "Gato, Tortuga, Pulpo, Pingüino, Búho, Jirafa",
    "Hábitat, instinto, curioso, silencioso, ágil",
    "Mar, alas, pelo, mascota",
  ],
  [
    "Vídeos de TikTok",
    "POV, Storytime, Unboxing, Tutorial, ASMR, Tier list",
    "Algoritmo, pantalla, moda, comentarios, rápido",
    "Baile, receta, maquillaje, gato",
  ],
  [
    "Tecnología",
    "Cargador, Contraseña, Wifi, Modo avión, Captura de pantalla",
    "Ajuste, acceso, aviso, pantalla, fallo",
    "Cable, cámara, papel, enchufe",
  ],
  [
    "Primera cita",
    "Red flag, Silencio incómodo, Dividir la cuenta, Ghosting, Soft launch",
    "Nervios, detalle, señal, impresión, momento",
    "Ex, ticket, mensaje, café",
  ],
];

const FAQS = [
  {
    question: "¿Qué digo si soy el impostor y me toca hablar el primero?",
    answer:
      "Usa una sola palabra que encaje con al menos la mitad de la categoría sin comprometerte con un rasgo físico concreto. Por ejemplo, «casero» en Comida, «convivencia» en Piso compartido o «práctico» en Objetos de casa te dejan margen para ajustar en la segunda vuelta.",
  },
  {
    question: "¿Qué palabras comodín conviene evitar al jugar de impostor?",
    answer:
      "Huye de palabras tan vacías que sirven para cualquier categoría (como «cosa», «bueno», «normal» o «típico») y de los sinónimos literales de la pista anterior. Ambas cantan al momento porque no demuestran ningún vínculo real con la palabra secreta.",
  },
  {
    question: "¿Cuántas palabras puede tener una pista en El impostor?",
    answer:
      "En las reglas estándar es una sola palabra por turno, sin derivados evidentes de la palabra secreta ni gestos. Soltar tu palabra sin justificarte ni añadir explicaciones es la forma más natural de pasar desapercibido.",
  },
  {
    question: "¿Cómo me defiendo si empiezan a señalarme en la votación?",
    answer:
      "Conecta tu pista en una sola frase con la de otro jugador que haya parecido convincente y pregunta con calma por la pista más rara de la ronda. Dar explicaciones largas o ponerte a la defensiva suele concentrar los votos sobre ti.",
  },
  {
    question: "¿Si me descubren como impostor pierdo la ronda automáticamente?",
    answer:
      "No. En nuestra versión de El impostor, antes de enseñar la palabra secreta tienes una última oportunidad de decir en voz alta cuál crees que es. Si aciertas escuchando las pistas de la ronda, te llevas los 2 puntos igualmente.",
  },
] as const;

export default function ImpostorQueDecirPage() {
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
          kicker="Guía práctica de El impostor · Pistas y estrategia"
          title="Qué decir si eres el impostor en el juego de palabras"
        >
          <p>
            Te pasan el móvil, tocas la pantalla y aparece «Eres el impostor». Solo sabes la categoría y en diez
            segundos te toca decir una palabra que convenza a toda la mesa. Aquí tienes qué decir según tu turno,
            palabras comodín sacadas de nuestras categorías reales, cómo leer las pistas de los demás y cómo salir
            airoso de la votación.
          </p>
          <Link prefetch={false} className="primary-button" href="/juegos/el-impostor">
            Jugar a El impostor
          </Link>
        </PageHero>

        <nav className="article-related" aria-label="En esta guía">
          <a href="#por-turno">Pistas según tu turno</a>
          <a href="#escuchar">Cómo escuchar a los demás</a>
          <a href="#comodines">Comodines por categoría</a>
          <a href="#detectar">Cómo detectar al impostor</a>
          <a href="#defenderse">Cómo defenderte al votar</a>
          <a href="#faq-title">Preguntas frecuentes</a>
        </nav>

        <article className="editorial-article">
          <section className="content-section" id="por-turno" aria-labelledby="por-turno-title">
            <div className="content-heading">
              <p className="content-kicker">Estrategia por fase</p>
              <h2 id="por-turno-title">Cómo dar una pista sin saber la palabra según tu turno</h2>
            </div>
            <div className="content-prose">
              <p>
                El error más habitual cuando te toca ser el impostor es jugar igual en el primer turno que en el
                sexto. La cantidad de información cambia por completo a medida que avanza la ronda: lo que te salva
                al principio suena sospechosamente vago al final, y lo que te hace encajar al cerrar es una trampa si
                abres a ciegas.
              </p>
            </div>

            <div className="probability-table-wrap" tabIndex={0} role="region" aria-label="Qué decir según la fase de la ronda">
              <table className="probability-table">
                <caption>Cómo adaptar tu pista en cada fase de la ronda</caption>
                <thead>
                  <tr>
                    <th scope="col">Momento</th>
                    <th scope="col">Qué sabes</th>
                    <th scope="col">Objetivo</th>
                    <th scope="col">Ejemplo práctico</th>
                  </tr>
                </thead>
                <tbody>
                  {FASES_RONDA.map(([fase, queSabes, objetivo, ejemplo]) => (
                    <tr key={fase}>
                      <th scope="row">{fase}</th>
                      <td>{queSabes}</td>
                      <td>{objetivo}</td>
                      <td>{ejemplo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="content-prose">
              <h3>1. Si hablas primero o segundo: abre un paraguas creíble</h3>
              <p>
                Abrir sin haber escuchado a nadie es el turno más temido, pero también tiene una ventaja: los civiles
                saben que abrir es difícil y perdonan una pista algo amplia si suena natural. Busca un rasgo que
                compartan muchas palabras de la categoría sin encerrarte en una sola subfamilia.
              </p>
              <p>
                Por ejemplo, en la categoría Comida de nuestra{" "}
                <Link prefetch={false} href="/juegos/el-impostor/palabras">lista de 360 palabras</Link> conviven
                Tortilla de patatas, Croqueta, Gazpacho, Helado, Sandía y Tostada. Si dices «horno» y la palabra es
                Gazpacho, quedas fuera en el segundo turno. Si dices «compartir» o «mesa», encaja con casi cualquier
                plato y nadie te mirará raro todavía.
              </p>

              <h3>2. Si hablas en mitad de la ronda: cruza dos pistas sin copiarlas</h3>
              <p>
                Con dos o tres pistas encima de la mesa ya puedes descartar la mayor parte de la categoría. Tu objetivo
                es decir una palabra que conecte con las pistas anteriores desde otro ángulo. Imagina que la categoría
                es Comida y los dos primeros jugadores dicen «verano» y «frío»: podría ser Gazpacho, Helado o Sandía.
                No digas «calor» ni «fresco» (suena a eco); di «refrescante» o «terraza», que encajan con las tres
                opciones y parecen pensadas desde la palabra real.
              </p>

              <h3>3. Si cierras la ronda: afina y prepara tu respuesta final</h3>
              <p>
                Cuando ya han hablado cuatro o cinco personas, dar un comodín genérico llama muchísimo la atención.
                Arriésgate un punto más hacia el objeto concreto que dibujan las pistas. En Deportes, si has oído
                «raqueta», «pared» y «cristal», ya sabes casi seguro que es «Pádel»: decir «pareja» o «pista» te
                integra en el grupo y, si aun así te acusan, ya tienes lista tu respuesta para robar la ronda.
              </p>

              <h3>4. Si hay segunda vuelta: sigue tu propio hilo</h3>
              <p>
                Si la mesa pide una segunda ronda de pistas antes de votar, recuerda lo que dijiste en la primera para
                no contradecirte. Si en Piso compartido abriste con «convivencia» y luego todos apuntaron hacia la
                nevera («tapa», «nombre», «desaparecer», pistas típicas de «Tupper etiquetado» o «Yogur desaparecido»),
                estrecha con «nevera» o «comida» para demostrar que seguías el mismo camino desde el principio.
              </p>
            </div>
          </section>

          <section className="content-section" id="escuchar" aria-labelledby="escuchar-title">
            <div className="content-heading">
              <p className="content-kicker">Lectura de mesa</p>
              <h2 id="escuchar-title">Cómo escuchar las pistas de los demás sin delatarte</h2>
            </div>
            <div className="content-prose">
              <p>
                Un buen impostor gana la ronda mientras hablan los demás, no en los cinco segundos de su turno. Escuchar
                con atención te da cuatro señales claras en cada partida:
              </p>
              <ol className="quick-rules">
                <li>
                  Fíjate en cuánto afinan los demás. Si los civiles sueltan pistas muy concretas (en Tecnología:
                  «cámara», «cuadrados», «menú» apuntan a «Código QR»), la palabra es fácil de identificar y debes
                  acotar rápido. Si todos hablan de forma abstracta (en Primera cita: «pausa», «tensión», «carta»
                  apuntan a «Silencio incómodo»), tienes permiso para mantenerte en sensaciones y contextos.
                </li>
                <li>
                  Aprovecha la pista demasiado generosa. Casi siempre hay un jugador inocente que quiere demostrar que sabe la
                  palabra y suelta una pista muy concreta. En Profesiones, alguien que dice «madrugar» y otro que
                  dice «harina» te entregan «Panadero» en bandeja; en Música, «cinco» y «líneas» apuntan directo a
                  «Pentagrama».
                </li>
                <li>
                  Aprovecha la pista del modo fácil sin repetirla. Si jugáis con el modo fácil de{" "}
                  <Link prefetch={false} href="/juegos/el-impostor">El impostor</Link>, el móvil te muestra una frase
                  orientativa (por ejemplo, «Tiembla cuando mueves el plato» para «Flan» o «La torre crece hasta que
                  alguien cede» para «Platos en el fregadero»). Nunca repitas palabras literales de esa frase: úsala
                  como filtro silencioso para confirmar lo que dicen los demás.
                </li>
                <li>
                  Cuida el ritmo y los gestos. Mirar hacia arriba pensando demasiado tiempo, asentir con exageración
                  cuando una pista te descoloca o responder en medio segundo como si llevaras la palabra escrita te
                  delatan antes que tu propia pista. Mantén una pausa parecida a la del resto (tres o cuatro segundos)
                  y mira a quien tiene el turno.
                </li>
              </ol>
            </div>
          </section>

          <section className="content-section" id="comodines" aria-labelledby="comodines-title">
            <div className="content-heading">
              <p className="content-kicker">Palabras comodín</p>
              <h2 id="comodines-title">Palabras comodín por categoría (y trampas que evitar)</h2>
            </div>
            <div className="content-prose">
              <p>
                No existe una palabra comodín universal que sirva para todo el juego: decir «bueno», «normal», «típico»
                o «cosa» te señala al instante porque vale para cualquier carta del mundo. Un <strong>comodín útil</strong>{" "}
                pertenece al vocabulario real de la categoría, pero encaja con al menos media docena de palabras de esa
                lista.
              </p>
              <p>
                Esta tabla está sacada directamente de las categorías y palabras que incluye nuestro juego (puedes ver
                las doce completas en la{" "}
                <Link prefetch={false} href="/juegos/el-impostor/palabras">lista de palabras para el impostor</Link>).
              </p>
            </div>

            <div className="probability-table-wrap" tabIndex={0} role="region" aria-label="Palabras comodín por categoría real de El impostor">
              <table className="probability-table">
                <caption>Comodines seguros y pistas arriesgadas en diez categorías reales</caption>
                <thead>
                  <tr>
                    <th scope="col">Categoría</th>
                    <th scope="col">Ejemplos reales del juego</th>
                    <th scope="col">Comodines seguros</th>
                    <th scope="col">Evita al abrir</th>
                  </tr>
                </thead>
                <tbody>
                  {COMODINES_CATEGORIA.map(([categoria, palabrasReales, comodinesSeguros, evitarAlAbrir]) => (
                    <tr key={categoria}>
                      <th scope="row">{categoria}</th>
                      <td>{palabrasReales}</td>
                      <td>{comodinesSeguros}</td>
                      <td>{evitarAlAbrir}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="content-prose">
              <h3>Cuatro tipos de pista que te hunden aunque suenen seguras</h3>
              <p>
                A veces el problema no es la palabra que eliges, sino cómo suena dentro de la ronda. Evita estos cuatro
                fallos frecuentes:
              </p>
              <ul>
                <li>
                  Decir comodines vacíos como «importante», «grande», «famoso» o «típico». Cuando el grupo lleva tres
                  rondas jugadas, cualquiera reconoce esas palabras como señal de alarma.
                </li>
                <li>
                  Repetir con un sinónimo la pista del turno anterior. Si alguien dice «teclas» (en Música, pensando en
                  «Piano») y tú sueltas «teclado» o «pulsar», parece que te has limitado a reciclar su idea.
                </li>
                <li>
                  Añadir explicaciones a tu pista. En El impostor se dice una sola palabra: soltar «bueno, depende de
                  cómo lo mires» o «creo que se entiende» dispara las sospechas antes de que hable el siguiente.
                </li>
                <li>
                  Arriesgar con un rasgo muy cerrado en el primer turno solo por parecer decidido. Si sueltas «amarillo»
                  o «playa» en Animales y la palabra resulta ser «Pingüino» o «Búho», no hay forma de salvarlo al votar.
                </li>
              </ul>
            </div>
          </section>

          <section className="content-section editorial-grid" id="detectar" aria-labelledby="detectar-title">
            <div className="content-heading">
              <p className="content-kicker">Cuando eres civil</p>
              <h2 id="detectar-title">Cómo detectar al impostor (y dar buenas pistas sin regalar nada)</h2>
            </div>
            <div className="content-prose">
              <article>
                <h3>Da pistas de nivel medio</h3>
                <p>
                  Tu pista tiene que confirmar al resto de civiles que conoces la palabra sin entregársela al impostor.
                  Si la palabra es «Búho» (Animales), «animal» es inútil y «ulular» la regala; «girar» o «noche»
                  demuestran que estás dentro sin ponerlo en bandeja.
                </p>
              </article>
              <article>
                <h3>Caza a quien repite con retraso</h3>
                <p>
                  Fíjate en quien responde mirando siempre a la pista más obvia de dos turnos atrás. Si en Vida
                  universitaria salen «madrugada» y «estudiar» («Examen») y el siguiente dice «dormir» en vez de abrir
                  un ángulo nuevo como «nota» o «papel», apunta su nombre.
                </p>
              </article>
              <article>
                <h3>Compara la primera vuelta con la segunda</h3>
                <p>
                  El impostor suele quedar expuesto en la segunda vuelta: si alguien dio un comodín amplio al principio
                  y en la segunda vuelta sigue igual de abstracto mientras todos afinan, probablemente sigue sin saber
                  qué palabra hay en mesa.
                </p>
              </article>
              <article>
                <h3>No castigues al que abre ni te pases de listo</h3>
                <p>
                  Quien habla primero suele sonar cauto porque no quiere regalar la ronda; juzga el contenido de su
                  pista, no su posición. Y evita bromas privadas que solo entiende una persona del grupo: confundes a los
                  demás civiles y regalas empates.
                </p>
              </article>
            </div>
          </section>

          <section className="content-section" id="defenderse" aria-labelledby="defenderse-title">
            <div className="content-heading">
              <p className="content-kicker">Hora de señalar</p>
              <h2 id="defenderse-title">Cómo defenderte en la votación (y aprovechar la última oportunidad)</h2>
            </div>
            <div className="content-prose">
              <p>
                Cuando terminan las pistas llega el debate rápido antes de contar hasta tres y señalar. Muchos
                impostores que han dado pistas decentes pierden la ronda justo aquí por hablar demasiado o ponerse a la
                defensiva. Cuatro movimientos que funcionan mejor:
              </p>
              <ol className="quick-rules">
                <li>
                  Apóyate en una pista ajena en una sola frase. Si te preguntan por qué dijiste «rutina» en Objetos de
                  casa, enlázala con la pista más convincente de la mesa: «lo dije por lo mismo que ha dicho Marta con
                  “mañana”, es algo que tocas cada día al levantarte». Corto, coherente y sin justificarte de más.
                </li>
                <li>
                  Pregunta con calma por la pista más rara. En lugar de acusar al azar cuando te señalan, devuelve una
                  duda razonable: «a mí me ha chocado “ruido”, ¿por qué lo has elegido?». Si un civil se traba
                  explicando una pista rebuscada, los dedos se reparten y puede salir un empate.
                </li>
                <li>
                  Recuerda el valor del empate. En las reglas de{" "}
                  <Link prefetch={false} href="/juegos/el-impostor">El impostor</Link>, si empatan dos personas se vota
                  solo entre ellas; si el empate se repite, el grupo no llega a acuerdo y el impostor gana la ronda. No
                  necesitas convencer a todo el salón: te basta con dividir a la mesa.
                </li>
                <li>
                  Si te pillan, aprovecha la respuesta final. Antes de revelar la palabra secreta, tienes una
                  oportunidad de decirla en voz alta. Revisa mentalmente las dos pistas más específicas de la ronda,
                  compáralas con la categoría y di la opción más directa que encaje con ambas: acertar te da los 2
                  puntos aunque todos te hayan señalado.
                </li>
              </ol>
            </div>
          </section>

          <section className="responsible-section" aria-labelledby="practica-title">
            <p className="content-kicker">A la mesa</p>
            <h2 id="practica-title">Pruébalo en la siguiente ronda con un solo móvil</h2>
            <p>
              La mejor manera de coger soltura como impostor es rotar el primer turno y probar categorías distintas, de
              las más concretas (Comida o Animales) a las más abstractas (Grupo de WhatsApp o Primera cita). Abre{" "}
              <Link prefetch={false} href="/juegos/el-impostor">El impostor online</Link> para repartir papeles en un
              solo móvil, repasa las{" "}
              <Link prefetch={false} href="/juegos/el-impostor/palabras">360 palabras por categorías</Link> o busca
              otros <Link prefetch={false} href="/juegos-para-romper-el-hielo">juegos para romper el hielo</Link>.
            </p>
          </section>
        </article>

        <section className="content-section faq-section" aria-labelledby="faq-title">
          <div className="content-heading">
            <p className="content-kicker">Dudas frecuentes</p>
            <h2 id="faq-title">Preguntas frecuentes sobre jugar de impostor</h2>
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
          <Link prefetch={false} href="/juegos/el-impostor">Jugar a El impostor</Link>
          <Link prefetch={false} href="/juegos/el-impostor/palabras">360 palabras para el impostor</Link>
          <Link prefetch={false} href="/juegos/palabras-prohibidas">Palabras prohibidas</Link>
          <Link prefetch={false} href="/juegos-para-romper-el-hielo">Juegos para romper el hielo</Link>
          <Link prefetch={false} href="/juegos">Todos los juegos</Link>
        </nav>
      </div>
    </main>
  );
}
