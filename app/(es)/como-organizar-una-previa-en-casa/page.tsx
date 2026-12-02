import Link from "next/link";
import { faqStructuredData, pageMetadata, serializeJsonLd } from "@/lib/seo";
import PageHero from "../../page-hero";

export const metadata = pageMetadata("/como-organizar-una-previa-en-casa");

const MOMENTOS: [fase: string, gente: string, ritmo: string, juegos: string][] = [
  ["Al llegar", "2–5 personas", "Goteo y saludos", "Mayor o menor, El Peaje, ¿Qué prefieres?"],
  ["Romper el hielo", "5–10 personas", "Sin exponer a nadie", "El impostor, La bomba, En la frente"],
  ["Grupo suelto", "6–12+ personas", "Risas y confianza", "Yo nunca, ¿Quién es más probable?, Paranoia"],
  ["Antes de salir", "Todo el grupo", "Rondas de 5 min", "3 en 5, La bomba, últimos dilemas"],
];

const FAQS = [
  {
    question: "¿Cuánto debería durar una previa en casa antes de salir?",
    answer:
      "Entre hora y media y dos horas y media suele ser el punto justo. Menos de una hora se queda corto si la gente llega de forma escalonada; más de tres horas hace que el grupo se acomode en el sofá y cueste arrancar hacia el plan siguiente.",
  },
  {
    question: "¿Cuántas personas caben cómodamente en un piso normal?",
    answer:
      "Cuenta los asientos reales más dos o tres plazas extra con taburetes o cojines. En un salón estándar, entre seis y diez personas se sientan en corro y se escuchan sin gritar. A partir de doce conviene dividir en dos zonas o jugar por equipos.",
  },
  {
    question: "¿Qué hacemos mientras llega el resto del grupo?",
    answer:
      "Evitad empezar un juego largo cuando aún faltan tres personas. Elegid partidas muy cortas que se puedan pausar al sonar el timbre, como Mayor o menor exprés, una ruta rápida de El Peaje o dilemas sueltos de ¿Qué prefieres?",
  },
  {
    question: "¿Qué comida funciona mejor para picar mientras se juega?",
    answer:
      "Picoteo seco que se coja con una mano y no manche la pantalla del móvil: frutos secos, patatas, aceitunas sin hueso, tacos de queso o tortilla cortada en dos puntos distintos del salón, con servilletas a mano.",
  },
  {
    question: "¿Qué juegos sirven si en la previa hay gente que no se conoce?",
    answer:
      "Empieza por dinámicas de palabras o dilemas que no pidan datos personales: ¿Qué prefieres? en tono tranquilo, El impostor, La bomba o Palabras prohibidas mezclando equipos. Deja las preguntas de confianza para cuando ya haya risas compartidas.",
  },
] as const;

export default function OrganizarPreviaPage() {
  return (
    <main className="content-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(faqStructuredData("/como-organizar-una-previa-en-casa", FAQS)),
        }}
      />
      <div className="content-shell">
        <PageHero
          path="/como-organizar-una-previa-en-casa"
          kicker="Guía de anfitrión · Quedada antes de salir"
          title="Cómo organizar una previa en casa"
        >
          <p>
            Organizar una previa en casa consiste en ahorrar líos: que haya dónde sentarse, algo sencillo
            para picar, música al volumen justo y un plan claro para pasar del salón a la calle sin retrasos.
            Aquí tienes una guía paso a paso con qué juego encaja en cada fase de la noche.
          </p>
          <Link prefetch={false} className="primary-button" href="/?j=6&tono=risas">
            Probar el recomendador
          </Link>
        </PageHero>

        <nav className="article-related" aria-label="En esta guía">
          <a href="#planificacion">Planificación</a>
          <a href="#espacio">El espacio</a>
          <a href="#picoteo">Picoteo</a>
          <a href="#musica">Música y tiempos</a>
          <a href="#juegos-por-momento">Qué juego en cada momento</a>
          <a href="#errores">Errores habituales</a>
          <a href="#faq-title">Preguntas frecuentes</a>
        </nav>

        <article className="editorial-article">
          <section className="content-section" id="planificacion" aria-labelledby="planificacion-title">
            <div className="content-heading">
              <p className="content-kicker">Antes de abrir la puerta</p>
              <h2 id="planificacion-title">Planificación sencilla: horario, aforo y avisos</h2>
            </div>
            <div className="content-prose">
              <p>
                Una previa en casa (esa quedada en el salón para juntarse, charlar y entrar en ambiente antes de
                salir) suele torcerse por improvisar sin hora o por montar una encuesta eterna en el chat. Con dos
                datos claros el día anterior se ahorran casi todos los roces: hora de llegada y hora de salida. Si
                tenéis plan a medianoche, convoca dos horas antes y avisa de que a las once y media se recogen
                abrigos.
              </p>
              <h3>Calcular el número real de personas</h3>
              <p>
                Mira cuánta gente cabe sentada en tu salón sin bloquear el paso a la cocina ni al baño. Entre seis
                y diez personas es el tamaño más cómodo para un piso estándar: todos se ven en un mismo corro y
                cualquier juego con un solo móvil fluye sin esperas. Si pasáis de doce, prepara la quedada pensando
                en equipos o en dos zonas, como detallamos en{" "}
                <Link prefetch={false} href="/juegos-para-grupos-grandes">juegos para grupos grandes</Link>.
              </p>
              <p>
                Pide confirmación directa la tarde anterior y pregunta si alguien trae acompañantes de fuera del
                grupo habitual. Saberlo de antemano te permite evitar las bromas internas durante la primera media
                hora y arrancar con un juego que incluya a todo el mundo.
              </p>
            </div>
          </section>

          <section className="content-section" id="espacio" aria-labelledby="espacio-title">
            <div className="content-heading">
              <p className="content-kicker">Poner el salón a punto</p>
              <h2 id="espacio-title">Cómo colocar sillas, mesa y abrigos</h2>
            </div>
            <div className="content-prose">
              <p>
                Diez minutos de orden dan mucho margen en un piso normal cuando entran ocho
                personas con mochilas y chaquetas:
              </p>
              <ol className="quick-rules">
                <li>
                  Cierra un corro real. Acerca las sillas del comedor y un par de taburetes para
                  formar una U abierta alrededor de la mesa baja. Así nadie se pasa la noche girando el cuello y
                  pasar un móvil de mano en mano resulta cómodo.
                </li>
                <li>
                  Despeja la mesa central. Retira velas altas, adornos frágiles y mandos. Deja
                  superficie libre para apoyar cuencos pequeños y el móvil si jugáis en mesa.
                </li>
                <li>
                  Asigna un sitio fijo para abrigos y bolsos. Una cama libre o el perchero de la
                  entrada despejado evitan que una montaña de chaquetas se coma dos plazas del sofá.
                </li>
                <li>
                  Luz cálida y un cargador a mano. Apaga el foco blanco del techo y deja lámparas
                  de pie o de mesa encendidas; el ambiente cambia enseguida. Ten un cable largo cerca del sofá
                  para el móvil que lleve los juegos.
                </li>
                <li>
                  Ventanas y descanso de vecinos. Si el edificio da a patio interior, cierra
                  ventanas cuando habléis varios a la vez y baja el volumen a partir de las once.
                </li>
              </ol>
            </div>
          </section>

          <section className="content-section" id="picoteo" aria-labelledby="picoteo-title">
            <div className="content-heading">
              <p className="content-kicker">Sin manchar ni complicarse</p>
              <h2 id="picoteo-title">Picoteo práctico para comer mientras se juega</h2>
            </div>
            <div className="content-prose">
              <p>
                El mejor criterio para la comida de una previa es la prueba de una sola mano: todo lo que obligue a
                usar cubiertos, gotee salsa o deje grasa en los dedos interrumpe los turnos y mancha la pantalla
                del móvil. Funcionan siempre frutos secos tostados, aceitunas sin hueso, patatas, picos de pan,
                dados de queso, tortilla ya cortada o fruta troceada. Si quieres algo templado sin encerrarte en la
                cocina, unas empanadillas o una pizza cortada en cuadrados pequeños antes de que llegue nadie
                cumplen de sobra.
              </p>
              <p>
                Si sois más de siete, reparte el picoteo en dos puntos distintos para evitar paseos constantes y
                deja servilletas y una bolsa de basura discreta a la vista: recoger antes de salir llevará dos
                minutos. Separa en un cuenco aparte las opciones para alergias o dietas vegetales, y acordad el
                reparto sin líos (cada invitado trae algo concreto o una compra sencilla dividida entre todos).
              </p>
            </div>
          </section>

          <section className="content-section" id="musica" aria-labelledby="musica-title">
            <div className="content-heading">
              <p className="content-kicker">Ritmo de la noche</p>
              <h2 id="musica-title">Música, conversación y cronograma orientativo</h2>
            </div>
            <div className="content-prose">
              <p>
                En una previa la música acompaña los silencios del inicio y sube el pulso al final, pero nunca debe
                competir con las voces. Regla rápida: si dos personas sentadas enfrente levantan el tono para
                entenderse, baja dos puntos el altavoz. Abre una lista colaborativa el día antes para que cada
                invitado añada tres o cuatro temas y coloca el altavoz en un rincón elevado, lejos del sofá.
              </p>
              <p>
                Para una quedada de dos horas (por ejemplo, de 21:30 a 23:30), este ritmo suele funcionar sin
                sentirse rígido: primeros 25 minutos de llegadas, música suave y partidas cortas; 30 minutos de
                rompehielos con todo el corro sentado; 40 minutos del juego principal de risas o conversación; y
                los últimos 20 minutos con aviso en voz alta, tres canciones animadas, rondas relámpago y recogida
                en tres minutos.
              </p>
            </div>
          </section>

          <section className="content-section" id="juegos-por-momento" aria-labelledby="momentos-title">
            <div className="content-heading">
              <p className="content-kicker">Un solo móvil, cuatro fases</p>
              <h2 id="momentos-title">Qué juego encaja en cada momento de la previa</h2>
            </div>
            <div className="content-prose">
              <p>
                Un juego de preguntas personales en el minuto diez suele quedar frío, y uno largo a punto de salir
                genera prisas. Esta tabla resume qué sacar según el punto en el que está el salón.
              </p>
            </div>

            <div className="probability-table-wrap" tabIndex={0} role="region" aria-label="Juegos recomendados según el momento de la previa">
              <table className="probability-table">
                <caption>Qué juego sacar según la fase de la previa</caption>
                <thead>
                  <tr>
                    <th scope="col">Momento</th>
                    <th scope="col">Grupo habitual</th>
                    <th scope="col">Qué buscas</th>
                    <th scope="col">Opciones que encajan</th>
                  </tr>
                </thead>
                <tbody>
                  {MOMENTOS.map(([fase, gente, ritmo, juegos]) => (
                    <tr key={fase}>
                      <th scope="row">{fase}</th>
                      <td>{gente}</td>
                      <td>{ritmo}</td>
                      <td>{juegos}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="content-prose">
              <h3>1. Al llegar: goteo de gente y partidas que no atan</h3>
              <p>
                Mientras llegan los rezagados necesitas algo que arranque en diez segundos y se pause al sonar el
                portero automático. Con dos o tres personas funcionan{" "}
                <Link prefetch={false} href="/juegos/mayor-o-menor">Mayor o menor exprés</Link>, una ruta rápida de{" "}
                <Link prefetch={false} href="/juegos/el-peaje">El Peaje</Link> (tienes trucos de mesa en{" "}
                <Link prefetch={false} href="/previa">El Peaje para la previa</Link>) o unos dilemas tranquilos de{" "}
                <Link prefetch={false} href="/juegos/que-prefieres">¿Qué prefieres?</Link> Si solo sois dos, mira
                los <Link prefetch={false} href="/juegos-para-2-personas">juegos para dos personas</Link>. Y para
                quien llega el último, convertidlo en turno con la regla de{" "}
                <Link prefetch={false} href="/castigos-para-previas">castigos y retos para previas</Link>.
              </p>

              <h3>2. Para romper el hielo: risas sin interrogatorios</h3>
              <p>
                Cuando ya hay cinco o seis personas (sobre todo si hay caras nuevas), abre con juegos de palabras o
                deducción que no pidan datos íntimos.{" "}
                <Link prefetch={false} href="/juegos/el-impostor">El impostor</Link> funciona bien porque
                cada persona dice solo una pista por turno;{" "}
                <Link prefetch={false} href="/juegos/la-bomba">La bomba</Link> activa el corro en segundos;{" "}
                <Link prefetch={false} href="/juegos/en-la-frente">En la frente</Link> pone a todo el salón a dar
                pistas a la vez; y{" "}
                <Link prefetch={false} href="/juegos/palabras-prohibidas">Palabras prohibidas</Link> une equipos
                mezclados enseguida. Tienes más opciones en{" "}
                <Link prefetch={false} href="/juegos-para-romper-el-hielo">juegos para romper el hielo</Link>.
              </p>

              <h3>3. Cuando el grupo ya está suelto: conversación y piques</h3>
              <p>
                Pasada la primera hora llegan las anécdotas y la confianza. Es el momento de los{" "}
                <Link prefetch={false} href="/juegos-de-preguntas-para-amigos">juegos de preguntas para amigos</Link>:{" "}
                <Link prefetch={false} href="/juegos/yo-nunca">Yo nunca</Link> en tono de risas,{" "}
                <Link prefetch={false} href="/juegos/quien-es-mas-probable">¿Quién es más probable?</Link> para
                señalar a la vez, <Link prefetch={false} href="/juegos/paranoia">Paranoia</Link> con la intriga de
                la moneda o <Link prefetch={false} href="/juegos/verdad-o-reto">Verdad o reto</Link> con pruebas
                cortas para el salón. Si preferís debate o mímica por equipos, sacad{" "}
                <Link prefetch={false} href="/juegos/en-la-onda">En la onda</Link> o{" "}
                <Link prefetch={false} href="/juegos/dimelo-sin-decirmelo">Dímelo sin decírmelo</Link>.
              </p>

              <h3>4. Para cerrar antes de salir: rondas cortas y salida puntual</h3>
              <p>
                En los últimos quince minutos elige{" "}
                <Link prefetch={false} href="/juegos-rapidos-para-previas">juegos rápidos para previas</Link> que
                se corten sin protestas cuando toque marcharse: una ronda relámpago de{" "}
                <Link prefetch={false} href="/juegos/tres-en-cinco">3 en 5</Link>, dos explosiones de{" "}
                <Link prefetch={false} href="/juegos/la-bomba">La bomba</Link> o tres últimos dilemas de{" "}
                <Link prefetch={false} href="/juegos/que-prefieres">¿Qué prefieres?</Link> Anuncia el cierre antes
                de empezar («tres rondas más y salimos») para cerrar con buen ritmo.
              </p>
            </div>
          </section>

          <section className="content-section editorial-grid" id="errores" aria-labelledby="errores-title">
            <div className="content-heading">
              <p className="content-kicker">Lo que suele fallar</p>
              <h2 id="errores-title">Errores habituales de anfitrión</h2>
            </div>
            <div className="content-prose">
              <article>
                <h3>Querer controlar cada minuto</h3>
                <p>
                  Los juegos animan la charla, no la sustituyen. Si una frase abre diez minutos de anécdotas, deja
                  el móvil boca abajo y retómalo cuando baje la conversación.
                </p>
              </article>
              <article>
                <h3>Forzar el tono atrevido antes de tiempo</h3>
                <p>
                  Arranca en tranquilo o risas, pregunta antes de subir el tono y recuerda que pasar es siempre
                  libre. Quien no quiera jugar puede leer las tarjetas o llevar la música.
                </p>
              </article>
              <article>
                <h3>Estirar un juego que ya pidió cambio</h3>
                <p>
                  Es mejor cerrar una partida cuando todavía hay risas que alargarla hasta que alguien mire su
                  móvil. Dos juegos distintos de veinte minutos suelen rendir más que uno de una hora.
                </p>
              </article>
            </div>
          </section>

          <section className="responsible-section" aria-labelledby="resumen-previa-title">
            <p className="content-kicker">Lista rápida</p>
            <h2 id="resumen-previa-title">Antes de que suene el timbre</h2>
            <p>
              Corro de sillas listo, mesa despejada, sitio para abrigos, picoteo con servilletas, música a volumen
              de charla, cargador cerca y hora de salida clara. Si dudas qué juego abrir hoy, prueba el{" "}
              <Link prefetch={false} href="/?j=6&tono=risas&tiempo=rapido">recomendador de la portada</Link> o lee{" "}
              <Link prefetch={false} href="/como-elegir-juegos-para-un-grupo">cómo elegir juego según el grupo</Link>.
            </p>
          </section>
        </article>

        <section className="content-section faq-section" aria-labelledby="faq-title">
          <div className="content-heading">
            <p className="content-kicker">Dudas frecuentes</p>
            <h2 id="faq-title">Preguntas frecuentes sobre organizar una previa</h2>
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
          <Link prefetch={false} href="/juegos-sin-material">Juegos sin material</Link>
          <Link prefetch={false} href="/como-elegir-juegos-para-un-grupo">Cómo elegir juego según el grupo</Link>
          <Link prefetch={false} href="/castigos-para-previas">Castigos y retos para previas</Link>
          <Link prefetch={false} href="/juegos">Todos los juegos</Link>
          <Link prefetch={false} href="/">Recomendador de juegos</Link>
        </nav>
      </div>
    </main>
  );
}
