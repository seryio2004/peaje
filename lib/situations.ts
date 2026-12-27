/**
 * Situation pages (`/juegos-para-…/`): a hand-picked selection of catalog
 * games for one common situation, each with its own reason. Pure data; the
 * route registry, sitemap and footer derive from SITUATIONS.
 *
 * Every pick must fit `players` (checked by tests/situations.test.ts), so a
 * page never recommends a game that cannot be played in that situation.
 */
export type SituationPack = "navidad" | "carnaval";
export type SituationPick = { slug: string; why: string; pack?: SituationPack };
export type SituationBlock = { title: string; text: string };
type SeasonalSection = SituationBlock & {
  id: string;
  links: readonly { game: string; contentPage?: string; pack?: SituationPack }[];
};
export type Situation = {
  /** URL segment at the root: `/<slug>/`. Never change once published. */
  slug: string;
  /** Short link text for navigation and breadcrumbs. */
  label: string;
  /** Unique `<title>`, ≤ 49 characters (« | El Peaje» is appended). */
  title: string;
  /** Unique meta description, 120–165 characters. */
  description: string;
  h1: string;
  intro: string;
  /** Representative group size: every pick must admit it. */
  players: number;
  picks: readonly SituationPick[];
  giftDrawLinkText?: string;
  blocks: readonly SituationBlock[];
  seasonal?: readonly SeasonalSection[];
  /** Rendered visibly and mirrored in FAQPage JSON-LD. 3–4. */
  faqs: readonly { question: string; answer: string }[];
};

export const SITUATIONS = [
  {
    slug: "juegos-para-2-personas",
    label: "Para 2 personas",
    title: "Juegos para 2 personas con un solo móvil",
    description: "Juegos para 2 personas con un solo móvil, gratis y sin registro: El Peaje, Mayor o menor, ¿Qué prefieres?, En la onda y Verdad o reto para jugar a dos.",
    h1: "Juegos para dos personas con un solo móvil",
    intro: "Para 2 personas con un solo móvil no hay corro que vote ni equipos que formar: aquí funcionan los duelos en el mismo teléfono y los juegos de adivinar qué elegirá el otro. Todos se juegan gratis y sin registro desde el navegador.",
    players: 2,
    picks: [
      { slug: "el-peaje", why: "Os turnáis para predecir cartas sobre la ruta y quien falla retrocede. Las partidas son cortas, así que da para jugar al mejor de tres." },
      { slug: "mayor-o-menor", why: "Turnos alternos con la misma baraja y ranking al final. Es el más fácil de explicar: en diez segundos ya estáis jugando." },
      { slug: "que-prefieres", why: "En pareja la gracia no es la mayoría, sino adivinar qué elegirá el otro antes de votar. El tono atrevido da mucho juego en una cita." },
      { slug: "verdad-o-reto", why: "Admite dos jugadores. Con tan poca gente conviene empezar en tranquilo y subir de tono solo si a los dos os apetece." },
      { slug: "en-la-onda", why: "Uno da la pista y el otro coloca la aguja: en pareja se juega en cooperativo para batir vuestro récord y descubrir si pensáis igual." },
    ],
    blocks: [
      { title: "Convertidlo en un duelo", text: "Con dos personas lo que más engancha es llevar la cuenta. Jugad al mejor de tres o de cinco partidas, y que quien pierda elija el siguiente juego o la siguiente canción." },
      { title: "Adivinar al otro", text: "En ¿Qué prefieres? y en Verdad o reto podéis añadir una regla extra: antes de que el otro conteste, intentad adivinar su respuesta. Un punto por acierto. Así el juego sirve también para conoceros mejor." },
      { title: "Qué no funciona con dos", text: "El impostor, ¿Quién es más probable?, Yo nunca y La bomba necesitan al menos tres personas: con dos no hay a quién votar ni a quién pasar el móvil. Guardadlos para cuando llegue más gente." },
    ],
    faqs: [
      { question: "¿Se puede jugar a El Peaje entre dos?", answer: "Sí. El Peaje admite de 1 a 8 jugadores. En la página de modos de juego tenéis cuál conviene según cuántos sois y cuánto queréis que dure." },
      { question: "¿Qué juego va mejor para una cita?", answer: "¿Qué prefieres? en tono atrevido: los dilemas son de ligoteo y citas, nunca explícitos, y cada respuesta da pie a conversar. Si preferís algo con más ritmo, Mayor o menor exprés es rápido y competitivo." },
      { question: "¿Hace falta un móvil para cada uno?", answer: "No. Todos los juegos del sitio se juegan con un solo móvil, que dejáis en el centro o que os vais pasando." },
    ],
  },
  {
    slug: "juegos-para-grupos-grandes",
    label: "Para grupos grandes",
    title: "Juegos para grupos grandes con un móvil",
    description: "Juegos para grupos grandes de adultos en casa con un solo móvil, gratis y sin materiales: opciones para 10 o más personas por equipos o todos a la vez.",
    h1: "Juegos para grupos grandes de adultos",
    intro: "En una quedada con 8, 10 o más personas en casa, el reto no es encontrar tema, sino que nadie espere media hora su turno. Estos juegos para grupos grandes de adultos funcionan gratis, sin materiales y con un solo móvil: por equipos, de respuesta simultánea o de turnos relámpago.",
    players: 10,
    picks: [
      { slug: "la-bomba", why: "El móvil cambia de manos cada pocos segundos, así que nadie se aburre. No tiene límite de jugadores: con más gente, el corro se hace más grande." },
      { slug: "palabras-prohibidas", why: "Se juega por equipos, así que el número de personas da igual: mientras uno describe, su equipo adivina y el rival vigila las palabras vetadas." },
      { slug: "quien-es-mas-probable", why: "Todos votan a la vez señalando, así que cada pregunta implica al grupo entero. Cuanta más gente, más reñidos salen los resultados." },
      { slug: "yo-nunca", why: "Cada frase la responde todo el mundo a la vez. Con un grupo grande salen más historias y nadie tiene que esperar su turno." },
      { slug: "el-impostor", why: "Hasta 12 jugadores, con la opción de dos impostores a partir de siete. La ronda de pistas es corta y el turno vuelve enseguida." },
      { slug: "dimelo-sin-decirmelo", why: "Por equipos y con restricciones al azar: mientras uno hace el ridículo, todo su equipo grita respuestas y el otro vigila." },
      { slug: "en-la-frente", why: "Una persona adivina y todas las demás dan pistas a la vez, así que el grupo entero está dentro de cada turno." },
      { slug: "en-la-onda", why: "En modo por equipos, una persona da la pista, todo su equipo debate dónde colocar la aguja y el rival puede sumar un punto acertando izquierda o derecha." },
      { slug: "adivina-el-dibujo", why: "Por equipos admite toda la lista: una persona dibuja con el dedo en el móvil, su equipo grita respuestas y el rival vigila que no escriba letras. Cada turno dura un minuto." },
    ],
    blocks: [
      { title: "Haced equipos", text: "A partir de doce personas cualquier juego por turnos se alarga. Formad dos equipos para Palabras prohibidas o el modo por equipos de En la onda; si tenéis dos móviles, montad dos corros de La bomba y una final con quienes queden." },
      { title: "Que el móvil se vea y se oiga", text: "Con mucha gente, que una persona haga de presentadora y lea en voz alta. En los juegos de frases, leer en alto es más rápido que pasar el móvil por toda la mesa." },
      { title: "Turnos con tiempo", text: "Fijad un límite para responder: diez segundos para una pista, treinta para una verdad. Quien se pase, pierde el turno. Mantiene el ritmo y evita que una sola persona acapare la ronda." },
    ],
    faqs: [
      { question: "¿A qué podemos jugar siendo diez o más personas en casa?", answer: "La bomba, Palabras prohibidas, En la frente y Dímelo sin decírmelo no tienen límite práctico: o cada turno dura segundos o se juega por equipos. También sirven Yo nunca y ¿Quién es más probable?, porque todos responden a la vez." },
      { question: "¿Funciona El impostor con grupos grandes?", answer: "Sí, hasta 12 jugadores con un solo móvil. A partir de siete podéis activar dos impostores para que la votación esté más reñida." },
      { question: "¿Cómo evitamos que alguien se quede fuera en un grupo grande?", answer: "Elegid juegos de respuesta simultánea, como Yo nunca o ¿Quién es más probable?, o repartid equipos mezclados en Palabras prohibidas. En los de pasar el móvil, cambiad quién empieza en cada ronda." },
    ],
  },
  {
    slug: "juegos-para-romper-el-hielo",
    label: "Para romper el hielo",
    title: "Juegos para romper el hielo entre adultos",
    description: "Juegos para romper el hielo entre adultos en casa con un solo móvil: dinámicas gratis y sin preguntas incómodas para conocer gente en persona sin forzar.",
    h1: "Juegos para romper el hielo en una quedada",
    intro: "Cuando se juntan amigos de amigos, compañeros nuevos o gente que no se conoce, los mejores juegos para romper el hielo entre adultos en casa no piden datos personales ni ponen a nadie en un compromiso. Funcionan gratis y con un solo móvil para conocer gente en persona desde el primer minuto.",
    players: 6,
    picks: [
      { slug: "que-prefieres", why: "Nadie tiene que contar nada personal: basta con votar y explicar por qué. Los empates abren conversación ellos solos." },
      { slug: "el-impostor", why: "Solo hay que decir una palabra por turno, y desconfiar de alguien que acabas de conocer resulta más divertido que incómodo." },
      { slug: "la-bomba", why: "Ritmo alto, ninguna pregunta personal y siempre cae alguna risa cuando alguien se queda en blanco con la categoría más fácil." },
      { slug: "palabras-prohibidas", why: "Mezclad los equipos para que cada uno tenga gente que no conoce: cooperar para adivinar une más que cualquier presentación." },
      { slug: "yo-nunca", why: "En tono tranquilo las frases van de móvil, series, costumbres de casa y pequeñas manías: una forma rápida de saber cosas de los demás sin interrogar a nadie." },
      { slug: "dos-verdades-y-una-mentira", why: "Cada uno escribe tres cosas de su vida y el resto adivina la inventada. Salen anécdotas reales sin que nadie haga una pregunta personal." },
    ],
    blocks: [
      { title: "Conocer gente en persona sin interrogatorios", text: "Los primeros quince minutos, mejor juegos de palabras o de votar opciones que de preguntas personales. Cuando el grupo ya se ríe junto, podéis pasar a Yo nunca o a Verdad o reto en tono tranquilo." },
      { title: "Los nombres, lo primero", text: "Escribid todos los nombres en la lista de jugadores del juego. Salen en pantalla en cada turno y os ahorran el «perdona, ¿cómo te llamabas?»." },
      { title: "Pasar siempre está permitido", text: "Decidlo en voz alta antes de empezar: cualquiera puede saltarse una pregunta o un reto sin dar explicaciones. Con gente nueva, esa regla hace que todo el mundo se relaje." },
    ],
    faqs: [
      { question: "¿Qué juegos sirven si no nos conocemos?", answer: "¿Qué prefieres?, El impostor, La bomba y Palabras prohibidas funcionan igual entre desconocidos porque se basan en palabras y opiniones cotidianas. ¿Quién es más probable? y Verdad o reto rinden más cuando ya hay confianza." },
      { question: "¿Cuánta gente hace falta para estos rompehielos?", answer: "Con dos personas ya funciona ¿Qué prefieres?; desde tres podéis jugar a El impostor, La bomba o Yo nunca, y con cuatro ya formáis dos equipos en Palabras prohibidas." },
      { question: "¿Y si alguien nuevo prefiere no participar todavía?", answer: "Puede llevar el móvil: lee las cartas en voz alta, apunta el marcador o vigila las palabras prohibidas. Sigue dentro del grupo sin tener que responder a nada." },
    ],
  },
  {
    slug: "juegos-rapidos-para-previas",
    label: "Juegos rápidos",
    title: "Juegos rápidos para previas y quedadas",
    description: "Juegos rápidos para previas y ratos de 5 minutos con amigos en casa: rondas cortas gratis, sin registro y con un solo móvil que se paran cuando toque salir.",
    h1: "Juegos rápidos para jugar antes de salir",
    intro: "Cuando la previa dura lo que tarda el último en llegar o en aparecer el taxi, hacen falta juegos rápidos para previas de 5 minutos. Son partidas de rondas cortas para amigos en casa, gratis y con un solo móvil, que se explican en una frase y se paran en seco al salir.",
    players: 5,
    picks: [
      { slug: "la-bomba", why: "Cada ronda dura lo que tarda en explotar la mecha. Las reglas se entienden jugando la primera." },
      { slug: "mayor-o-menor", why: "Una racha dura segundos y el récord queda guardado en el móvil. Sirve para quien espera mientras los demás terminan de arreglarse." },
      { slug: "el-impostor", why: "Una ronda completa, con pistas y votación, se resuelve en pocos minutos y siempre deja ganas de jugar otra." },
      { slug: "que-prefieres", why: "Cada dilema se vota en segundos. Podéis parar cuando llegue el taxi sin dejar ninguna partida a medias." },
      { slug: "el-peaje", why: "Una ruta corta se termina en pocos minutos y se juega igual solo que en grupo, por si alguien llega antes que el resto." },
      { slug: "tres-en-cinco", why: "Cada turno dura cinco segundos, literalmente. Es el juego de esta lista que mejor cabe en el rato que tarda el ascensor." },
    ],
    blocks: [
      { title: "Decidid antes cuándo se acaba", text: "Poned un final claro: tres rondas, hasta que llegue alguien o hasta que termine la canción. Así nadie protesta cuando toca irse." },
      { title: "Sin preparación", text: "Ninguno necesita material ni registro. La lista de jugadores se queda guardada en el móvil, así que la segunda vez empezáis con un toque." },
      { title: "Si llega más gente", text: "En los juegos de rondas cortas, quien llega tarde entra en la ronda siguiente sin esperar a que termine una partida larga." },
    ],
    faqs: [
      { question: "¿Cuál es el juego más rápido?", answer: "Mayor o menor exprés: una racha dura segundos y se puede jugar solo. En grupo, La bomba, porque cada ronda termina en cuanto explota la mecha." },
      { question: "¿Cuántas personas hacen falta?", answer: "Mayor o menor exprés y El Peaje se pueden jugar en solitario; ¿Qué prefieres? necesita dos personas, y La bomba y El impostor, al menos tres." },
      { question: "¿Podemos dejar una partida a medias?", answer: "Sí. Son juegos de rondas cortas: cerrad cuando queráis y la próxima vez empezad de cero sin haber perdido nada." },
    ],
  },
  {
    slug: "juegos-de-preguntas-para-amigos",
    label: "Juegos de preguntas",
    title: "Juegos de preguntas para amigos",
    description: "Juegos de preguntas para amigos online, gratis y con un solo móvil: Yo nunca, ¿Quién es más probable?, ¿Qué prefieres?, Verdad o reto y Paranoia.",
    h1: "Juegos de preguntas para jugar con amigos",
    intro: "Los juegos de preguntas para amigos online convierten una frase corta en diez minutos de anécdotas. Aquí reunimos cinco mecánicas gratis y con un solo móvil para grupos o fiestas en casa, con cientos de preguntas divertidas en tres tonos (tranquilo, risas y atrevido).",
    players: 6,
    picks: [
      { slug: "yo-nunca", why: "240 frases en tres tonos. Quien lo ha hecho lo reconoce y, si quiere, cuenta la historia. El marcador opcional dice quién tiene más." },
      { slug: "quien-es-mas-probable", why: "180 situaciones para señalar a la vez. Es el que más risas da en un grupo que se conoce bien, porque los votos dicen lo que piensan de ti." },
      { slug: "que-prefieres", why: "150 dilemas sin respuesta perfecta. El móvil enseña cómo se ha partido el grupo y la discusión empieza sola." },
      { slug: "verdad-o-reto", why: "150 verdades y 150 retos que se cumplen en el salón. Cumplir suma puntos y pasar siempre está permitido." },
      { slug: "paranoia", why: "La pregunta solo la lee una persona y responde con un nombre en voz alta. La intriga de no saber qué te han preguntado hace el resto." },
    ],
    blocks: [
      { title: "Qué juego elegir", text: "Si sois muchos, Yo nunca y ¿Quién es más probable?, porque responde todo el mundo a la vez. Si sois pocos o vais en pareja, ¿Qué prefieres? y Verdad o reto, que dan más tiempo a cada respuesta." },
      { title: "Subid el tono poco a poco", text: "Empezad en tranquilo y pasad a risas cuando el grupo esté cómodo. El tono atrevido va de ligoteo, citas y ex, nunca explícito: activadlo solo si todo el mundo está de acuerdo." },
      { title: "También sin móvil", text: "Cada juego tiene su lista completa en una página aparte, para leerla en voz alta si preferís dejar el móvil en el bolsillo. Las tenéis enlazadas más abajo." },
    ],
    faqs: [
      { question: "¿Se repiten las preguntas?", answer: "No en la misma sesión: cada partida baraja la lista y los juegos recuerdan qué preguntas han salido ya hasta cerrar la pestaña." },
      { question: "¿Qué incluye el tono atrevido?", answer: "Preguntas de ligoteo, citas, ex y mensajes que no debiste mandar. Es sugerente como mucho, nunca explícito, y cualquiera puede pasar sin dar explicaciones." },
      { question: "¿Puedo jugar sin el móvil?", answer: "Sí. Las listas completas de cada juego están publicadas en su página para leerlas en voz alta o elegir las que más os gusten." },
    ],
  },
  {
    slug: "juegos-para-navidad",
    giftDrawLinkText: "Antes de jugar en familia, haced el sorteo de amigo invisible →",
    label: "Para Navidad",
    title: "Juegos para Navidad en casa",
    description: "Juegos divertidos para Navidad y Nochebuena en casa con un solo móvil, gratis y sin registro: sobremesa en familia para todas las edades adultas.",
    h1: "Juegos para Navidad en familia con un móvil",
    intro: "En Nochebuena, Navidad o Reyes se juntan en la misma mesa varias generaciones de adultos, así que funcionan los juegos para Navidad en familia que se explican en medio minuto y se juegan sentados en la sobremesa navideña. Todos son gratis, sin registro y con un solo móvil.",
    players: 8,
    picks: [
      { slug: "en-la-frente", why: "Una persona se pone el móvil en la frente y el resto de la mesa da pistas a la vez. Se entiende en dos segundos y funciona igual de bien entre abuelos y nietos adultos." },
      { slug: "el-impostor", pack: "navidad", why: "Solo hay que decir una palabra por turno y votar quién disimula. No pide preguntas incómodas e incluye un pack de Navidad con vocabulario de estas fechas." },
      { slug: "palabras-prohibidas", why: "Mezclad generaciones en dos equipos para describir sin decir las palabras vetadas. Quien no quiera pasar el móvil puede vigilar las tarjetas del equipo rival." },
      { slug: "la-bomba", pack: "navidad", why: "El móvil corre alrededor de la mesa diciendo cosas de una categoría antes de que explote la mecha. En tono tranquilo o con las categorías navideñas todo el mundo tiene respuestas." },
      { slug: "tres-en-cinco", pack: "navidad", why: "Cinco segundos para soltar tres cosas de un tema sencillo (también en versión navideña): con toda la familia mirando nadie recuerda ni tres frutas." },
      { slug: "que-prefieres", pack: "navidad", why: "En tono tranquilo o con los dilemas de Navidad abre debates ligeros en toda la mesa sin pedir nada personal." },
    ],
    blocks: [
      { title: "Mezclad edades en los equipos", text: "En Palabras prohibidas o al repartir turnos, evitad el clásico «jóvenes contra mayores». Juntar abuelos, padres y primos en el mismo equipo iguala las referencias y evita que media mesa se quede callada." },
      { title: "Que una persona lleve el móvil", text: "Si a alguien mayor le cuesta leer la pantalla pequeña o no quiere tocar botones con prisa, dejad que otra persona lea en voz alta y lleve los puntos. En En la frente o La bomba basta con oír la pista." },
      { title: "Quedaos en tono tranquilo o de risas", text: "Dejad el tono atrevido para otro plan y empezad por categorías cotidianas o por el modo Navidad. Así nadie se siente fuera de lugar ni tiene que saltarse medio mazo." },
    ],
    faqs: [
      { question: "¿Qué juegos funcionan con abuelos y varias generaciones de adultos?", answer: "En la frente, Palabras prohibidas, y La bomba o 3 en 5 en tono tranquilo: se basan en palabras y cultura cotidiana, no en jerga de redes, y las reglas caben en una frase." },
      { question: "¿Podemos jugar si somos más de diez a la mesa?", answer: "Sí. Palabras prohibidas funciona por equipos sin límite práctico, y En la frente, La bomba, 3 en 5 y ¿Qué prefieres? admiten doce o más personas con un solo móvil." },
      { question: "¿Hace falta preparar tarjetas o imprimir algo?", answer: "No. Todos se juegan desde el navegador con un solo móvil. Si preferís dejar la pantalla aparte, cada juego enlaza a su lista completa de palabras y categorías para leerla en voz alta." },
      { question: "¿Los juegos tienen preguntas de Navidad?", answer: "El impostor, La bomba, 3 en 5, Yo nunca y ¿Qué prefieres? tienen un modo Navidad con palabras, categorías, frases o dilemas de estas fechas." },
    ],
  },
  {
    slug: "juegos-para-nochevieja",
    giftDrawLinkText: "Antes de las uvas y de jugar, haced el sorteo de amigo invisible →",
    label: "Para Nochevieja",
    title: "Juegos para Nochevieja con amigos",
    description: "Juegos para Nochevieja con amigos en casa, gratis y con un solo móvil: rondas cortas antes de las campanadas y juegos de grupo para después de las uvas.",
    h1: "Juegos para Nochevieja antes y después de las uvas",
    intro: "La noche del 31 tiene dos tiempos muy distintos: el rato antes de las doce, cuando nadie quiere empezar nada largo por no perderse las campanadas, y la madrugada de después. Estos juegos para Nochevieja con amigos en casa cubren todo fin de año gratis y con un solo móvil.",
    players: 8,
    picks: [
      { slug: "tres-en-cinco", pack: "navidad", why: "Encaja en los últimos veinte minutos antes de las doce: turnos de cinco segundos, con pack de Navidad opcional, que se cortan en seco en cuanto salen los cuartos en la tele." },
      { slug: "la-bomba", pack: "navidad", why: "Rondas cortas con mecha oculta y categorías navideñas o generales para calentar la mesa antes de las uvas o reactivar al grupo de madrugada." },
      { slug: "el-impostor", pack: "navidad", why: "De 3 a 12 personas y con opción de dos impostores si sois siete o más. Una ronda entera dura pocos minutos y podéis activar las palabras de Navidad para variar." },
      { slug: "yo-nunca", pack: "navidad", why: "Para después de las campanadas: 240 frases en tres tonos, más las del pack navideño, para hacer balance del año que acaba y sacar historias." },
      { slug: "quien-es-mas-probable", why: "Todo el grupo señala a la vez tras la cuenta atrás. Con amigos que se conocen bien es el juego que más debate genera sobre cómo será el año nuevo." },
      { slug: "paranoia", why: "Una pregunta secreta, un nombre dicho en voz alta y una moneda que decide si se desvela o no. Cuando ya es tarde y hay confianza, mantiene a todo el salón atento." },
    ],
    blocks: [
      { title: "Antes de las doce, rondas cortas", text: "A partir de las once y media evitad partidas largas o con mucho recuento: elegid 3 en 5 o La bomba, que se paran en cuanto toca repartir las uvas y ponerse frente al reloj." },
      { title: "Subid el ritmo después de las campanadas", text: "Con el año ya estrenado y la mesa recogida, cambiad a Yo nunca, ¿Quién es más probable? o Paranoia. Empezad por el tono de risas y pasad al atrevido solo si le apetece a todo el grupo." },
      { title: "Una sola persona lleva la pantalla", text: "Si hay música de fondo o el salón está lleno, elegid a quien lea en voz alta y conectad el móvil a un cargador cerca del sofá para no quedaros sin batería a las dos de la mañana." },
    ],
    faqs: [
      { question: "¿Qué juego conviene diez minutos antes de las campanadas?", answer: "3 en 5 o La bomba: cada turno dura segundos y podéis parar la partida justo cuando empiezan los cuartos sin dejar nada a medias." },
      { question: "¿Qué jugamos si somos más de diez amigos en Nochevieja?", answer: "La bomba, 3 en 5, Yo nunca, ¿Quién es más probable? y Paranoia no tienen límite de jugadores. El impostor llega hasta doce personas con dos impostores." },
      { question: "¿Se puede subir el tono conforme avanza la noche?", answer: "Sí. Yo nunca, ¿Quién es más probable? y 3 en 5 tienen tres tonos (tranquilo, risas y atrevido) y Paranoia tiene risas y atrevido. El tono atrevido es de ligoteo y vergüenza ligera, nunca explícito, y siempre se puede pasar." },
      { question: "¿Hay preguntas especiales para estas fiestas?", answer: "Sí: El impostor, La bomba, 3 en 5, Yo nunca y ¿Qué prefieres? tienen un modo Navidad para diciembre y fin de año, además de sus listas habituales." },
    ],
  },
  {
    slug: "juegos-para-cena-de-empresa",
    giftDrawLinkText: "Antes de jugar en la cena, haced el amigo invisible sin email →",
    label: "Para cena de empresa",
    title: "Juegos para la cena de empresa",
    description: "Juegos divertidos para la cena de empresa con un solo móvil, gratis y sin registro: dinámicas de palabras, equipos y dilemas ligeros sin incomodar.",
    h1: "Juegos para la cena de empresa sin preparar",
    intro: "En una cena de Navidad de empresa se mezclan departamentos, recién llegados y responsables que apenas coinciden a diario. Estos juegos para la cena de empresa y dinámicas de mesa se basan en palabras, equipos y dilemas ligeros: gratis, sin preguntas incómodas y con un solo móvil.",
    players: 10,
    picks: [
      { slug: "palabras-prohibidas", why: "Juego por equipos que mezcla departamentos en un minuto. Nadie habla de su vida privada: todo gira en torno a explicar palabras sin decir las cinco vetadas." },
      { slug: "el-impostor", pack: "navidad", why: "Cada persona solo dice una pista breve por turno, sin preguntas personales ni protagonismo forzado. Incluye palabras de Navidad para cenas de diciembre." },
      { slug: "que-prefieres", pack: "navidad", why: "En tono tranquilo o con los dilemas navideños plantea debates cotidianos para votar y comentar sin comprometer a nadie, tanto para cuatro como para una mesa larga." },
      { slug: "en-la-frente", why: "Quien quiera sale voluntario con el móvil en la frente y el resto da pistas a la vez. Genera risas rápidas sin señalar ni exponer a ningún compañero." },
      { slug: "la-bomba", pack: "navidad", why: "Solo hay que decir palabras de una categoría (general o de Navidad) antes de que explote la mecha. En tono tranquilo es ágil e impersonal." },
      { slug: "tres-en-cinco", pack: "navidad", why: "Cinco segundos para nombrar tres cosas de un tema cotidiano o navideño en tono tranquilo. Es breve y entra bien entre plato y postre." },
    ],
    blocks: [
      { title: "Participación siempre voluntaria", text: "Avisad antes de empezar de que cualquiera puede mirar, llevar el marcador o pasar turno sin dar explicaciones. Quien no quiera hablar delante de toda la mesa participa igual haciendo de juez en Palabras prohibidas." },
      { title: "Nada de preguntas personales", text: "Evitad Verdad o reto, Paranoia o ¿Quién es más probable?, que pueden resultar incómodos delante de jefes o gente nueva. En juegos con selector de ambiente, dejad marcado solo el tono tranquilo o de risas." },
      { title: "Mesas largas y equipos mezclados", text: "Si sois más de doce, dividid la mesa en dos grupos o jugad por equipos mezclando gente que no trabaja junta a diario. Diez o quince minutos bastan: mejor parar cuando todos se lo pasan bien que alargarlo." },
    ],
    faqs: [
      { question: "¿Qué juegos de oficina no ponen a nadie en un aprieto?", answer: "Palabras prohibidas, El impostor, En la frente, La bomba, 3 en 5 y ¿Qué prefieres? en tono tranquilo: ninguno pide confesiones personales ni retos físicos." },
      { question: "¿Qué juegos conviene evitar en una cena de empresa?", answer: "Los de confesiones o señalamiento directo como Verdad o reto, Paranoia, Yo nunca o ¿Quién es más probable? funcionan mejor con amigos de confianza que en un entorno laboral." },
      { question: "¿Cómo jugamos si somos quince o veinte compañeros?", answer: "Formad dos o tres equipos en Palabras prohibidas, o dividid la mesa larga en dos corros independientes con un móvil cada uno para La bomba o El impostor." },
      { question: "¿Necesitamos descargar una app o crear cuentas?", answer: "No. Se abren directamente en el navegador de un solo móvil, gratis y sin registro, así que podéis empezar en el restaurante en menos de un minuto." },
    ],
  },
  {
    slug: "juegos-para-fiestas-en-casa",
    label: "Para fiestas en casa",
    title: "Juegos para fiestas de adultos en casa",
    description: "Juegos para fiestas de adultos en casa con un solo móvil: opciones por equipos, palabras y preguntas para el salón, sin material ni preparativos.",
    h1: "Juegos para fiestas en casa con un solo móvil",
    intro: "En una fiesta en casa hay música de fondo, gente de pie en el salón y grupos que se van mezclando a lo largo de la noche. Aquí no valen reglas largas ni tableros que ocupen toda la mesa: funcionan los juegos visuales, por equipos o de respuesta simultánea que arrancan en segundos con un solo móvil.",
    players: 8,
    picks: [
      { slug: "en-la-frente", why: "Funciona incluso con música de fondo y gente de pie en el salón: quien adivina se coloca el móvil en la frente y el resto da pistas a gritos o con gestos sin tener que leer nada en voz baja." },
      { slug: "dimelo-sin-decirmelo", why: "Por equipos y pensado para cuando el volumen de la fiesta sube: entre mímica, sonidos y restricciones absurdas mantiene al salón entero mirando aunque haya ruido." },
      { slug: "palabras-prohibidas", why: "Divide el piso en dos equipos con marcador en pantalla: funciona cuando sois seis, ocho o más y queréis un pique sano en el sofá o alrededor de la mesa." },
      { slug: "la-bomba", why: "Rondas cortas con mecha oculta para juntar a la gente que anda repartida entre la cocina y el salón: en treinta segundos ya está todo el corro en marcha." },
      { slug: "el-impostor", why: "De 3 a 12 personas, con opción de dos impostores desde siete: baja un poco el volumen para pensar pistas y votar en corro sin necesidad de espacio extra." },
      { slug: "quien-es-mas-probable", why: "Todos señalan a la vez al llegar a uno, así que funciona de pie o sentados y permite que quien acaba de entrar al salón se sume en la siguiente pregunta." },
      { slug: "yo-nunca", why: "240 frases en tres tonos para cuando la fiesta se sienta en círculo en el sofá y pasa del jaleo a contar anécdotas, siempre con la opción de saltar cualquier frase." },
      { slug: "adivina-el-dibujo", why: "La gente se arremolina alrededor de la pantalla mientras alguien dibuja «Hacer cola» o «Rojo como un tomate» con el dedo. Va por equipos o cada uno por su cuenta hasta diez personas." },
      { slug: "concurso-de-disfraces", why: "Para fiestas de disfraces: cada persona desfila con una pose al azar, el móvil pasa para votar en secreto y se abren los sobres con premios como «El mejor de última hora»." },
    ],
    blocks: [
      { title: "Elegid según el ruido y el espacio", text: "Si hay música alta o media fiesta está de pie, priorizad juegos visuales o de gritar pistas como En la frente y Dímelo sin decírmelo. Cuando todos quepan en el sofá o alrededor de la mesa, cambiad a El impostor, Yo nunca o ¿Quién es más probable?" },
      { title: "De tres o cuatro personas a un salón lleno", text: "En una reunión pequeña de tres o cuatro amigos en casa rinden mejor El impostor, La bomba o dos parejas en Palabras prohibidas. Si pasáis de diez, jugad por equipos o montad dos corros con dos móviles." },
      { title: "Cero preparación y sin mover muebles", text: "Todos los juegos se abren en el navegador sin cartas, sin papel y sin tener que despejar el salón. Las pruebas se resuelven hablando o con gestos en el sitio, para no molestar a los vecinos ni tener que recoger nada al acabar." },
    ],
    seasonal: [
      { id: "carnaval", title: "Juegos para una fiesta de Carnaval en casa", text: "En una fiesta de disfraces en casa nadie quiere estropearse el maquillaje ni quitarse la máscara para leer tarjetas largas. Para jugar en Carnaval entre adultos, lo más práctico son las rondas de gestos y turnos rápidos con un solo móvil. Empezad por el Concurso de disfraces, con desfile, voto secreto y premios como «El más original» o «El mejor de última hora». En la frente trae un pack Disfraces («Pirata», «Momia» o «Sábana con dos agujeros») y deja dar pistas metidos en el personaje. Si sois cuatro o más, pasad a Dímelo sin decírmelo con restricciones como «Solo gestos» o «A cámara lenta». El impostor, La bomba, 3 en 5, Yo nunca y ¿Qué prefieres? traen además un pack de Carnaval: palabras como «Disfraz» o «Chirigota», categorías como «Dulces típicos de Carnaval» y dilemas como disfraz hecho a mano contra disfraz comprado.", links: [
        { game: "concurso-de-disfraces" },
        { game: "en-la-frente", pack: "carnaval" },
        { game: "dimelo-sin-decirmelo" },
        { game: "el-impostor", pack: "carnaval" },
        { game: "la-bomba", pack: "carnaval" },
        { game: "tres-en-cinco", pack: "carnaval" },
        { game: "yo-nunca", pack: "carnaval" },
        { game: "que-prefieres", pack: "carnaval" },
      ] },
    ],
    faqs: [
      { question: "¿Qué juegos funcionan mejor en una fiesta en casa con ruido?", answer: "En la frente, Dímelo sin decírmelo y ¿Quién es más probable?: se basan en gestos, pistas rápidas o señalar a la vez, así que no obligan a bajar la música ni a leer párrafos largos." },
      { question: "¿Qué jugamos si en la fiesta somos solo tres o cuatro personas?", answer: "Con tres personas funcionan muy bien El impostor, La bomba y Yo nunca; al llegar a cuatro ya podéis formar dos equipos en Palabras prohibidas o Dímelo sin decírmelo." },
      { question: "¿Sirven estos juegos para fiestas temáticas de adultos, como Carnaval?", answer: "Sí. El Concurso de disfraces está hecho para eso: desfile, voto secreto y premios. Dímelo sin decírmelo, En la frente y Palabras prohibidas dan mucho juego por equipos, y El impostor, La bomba, 3 en 5, Yo nunca y ¿Qué prefieres? tienen un pack de Carnaval con palabras, categorías y dilemas de la fiesta." },
      { question: "¿Hace falta algún material o instalar una app en todos los móviles?", answer: "No. Basta con un solo móvil conectado al navegador, gratis y sin registro. Si preferís jugar sin pantalla, tenéis las listas completas de palabras y frases y nuestra guía de juegos sin material." },
    ],
  },
  {
    slug: "juegos-para-cumpleanos-de-adultos",
    label: "Para cumpleaños",
    title: "Juegos para cumpleaños de adultos",
    description: "Juegos para un cumpleaños de adultos en casa con un solo móvil: rondas cortas para mezclar invitados, sumar a quien llega tarde e implicar al anfitrión.",
    h1: "Juegos para un cumpleaños de adultos en casa",
    intro: "En un cumpleaños de adultos rara vez llega todo el mundo a la vez y casi siempre coinciden grupos distintos: amigos de toda la vida, compañeros de trabajo y parejas. Esta selección reúne juegos de rondas cortas con un solo móvil para mezclar a los invitados sin forzar a nadie, dar protagonismo a quien cumple años y sumar al vuelo a quien entra tarde por la puerta.",
    players: 8,
    picks: [
      { slug: "quien-es-mas-probable", why: "Con amigos de distintas etapas del anfitrión, señalar a la vez genera anécdotas cruzadas y pone a quien cumple años en el centro sin tener que preparar un cuestionario." },
      { slug: "en-la-frente", why: "Que estrene la ronda quien cumple años con el móvil en la frente mientras todo el salón da pistas a la vez. Es la forma más rápida de juntar a los invitados y arrancar risas." },
      { slug: "el-impostor", why: "Mezcla sin esfuerzo a gente del trabajo, de la universidad y del barrio: nadie necesita saber nada privado del grupo, basta con dar una pista corta y descubrir quién disimula." },
      { slug: "tres-en-cinco", why: "Turnos de cinco segundos para decir tres cosas de una categoría. Al durar tan poco, quien acaba de llegar al cumpleaños se sienta y entra en el turno siguiente sin esperar." },
      { slug: "palabras-prohibidas", why: "Formad dos equipos mezclando a los distintos grupos de invitados. Cooperar contra el reloj rompe el hielo entre conocidos y desconocidos en dos rondas." },
      { slug: "paranoia", why: "Para la segunda parte de la noche, cuando ya se han mezclado todos: pregunta en secreto, nombre en voz alta y la moneda decide si el grupo se entera o se queda con la intriga." },
      { slug: "yo-nunca", why: "Todo el mundo responde a la vez en cada frase, así que nadie espera turno. Empezad en tono tranquilo o de risas para abrir conversación entre invitados que acaban de conocerse." },
    ],
    blocks: [
      { title: "Cómo incorporar a quien llega tarde", text: "En un cumpleaños la gente llega escalonada. Empezad con juegos de rondas cortas como 3 en 5, En la frente o Yo nunca: quien llega media hora después se sienta y entra en la siguiente tarjeta sin cortar la partida ni tener que aprender diez reglas." },
      { title: "Implicar al anfitrión sin agobiarlo", text: "Ceded el primer turno a quien cumple años (por ejemplo, saliendo primero en En la frente o eligiendo el tono de la ronda), pero rotad enseguida el protagonismo para que el anfitrión también juegue y no haga de animador toda la noche." },
      { title: "Mezclar grupos de amigos distintos", text: "Si coinciden compañeros de oficina, amigos del colegio y parejas, evitad empezar por preguntas muy privadas. Arrancad con Palabras prohibidas por equipos mezclados o con El impostor, y dejad ¿Quién es más probable? o Paranoia para después de la tarta." },
    ],
    seasonal: [
      { id: "cumpleanos-de-18", title: "A qué jugar en un cumpleaños de 18 años", text: "En una fiesta de 18 años suelen juntarse amigos del instituto, gente del barrio y algún familiar, así que encajan mejor los juegos para un cumpleaños de 18 años con marcador y sin penalizaciones incómodas. Para empezar mientras llega el grupo, 3 en 5 funciona desde dos personas con cinco segundos en categorías como «Di 3 nombres absurdos para un grupo de WhatsApp de amigos» o «Di 3 cosas que te dice tu madre cuando sales de casa». Al llegar a cuatro o más, formad equipos mezclados en Palabras prohibidas para describir tarjetas como «Pasaporte» sin decir «viajar», «país» ni «frontera» contra el reloj. Cuando ya estéis todos sentados alrededor de quien cumple 18, sacad ¿Quién es más probable? con preguntas como «¿Quién es más probable que tenga 14.000 fotos en el móvil y ninguna impresa?» o «¿Quién es más probable que se choque con una farola mientras graba un trend?».", links: [
        { game: "tres-en-cinco" },
        { game: "palabras-prohibidas" },
        { game: "quien-es-mas-probable" },
      ] },
    ],
    faqs: [
      { question: "¿Qué juegos funcionan cuando los invitados del cumpleaños no se conocen entre sí?", answer: "El impostor, Palabras prohibidas, En la frente y 3 en 5: ninguno exige conocer la historia de los demás y permiten mezclar equipos desde el primer minuto." },
      { question: "¿Cómo sumamos a amigos que llegan a mitad del cumpleaños?", answer: "En 3 en 5, Yo nunca, ¿Quién es más probable? y En la frente se añaden al vuelo en la siguiente tarjeta. En El impostor o Palabras prohibidas basta con incluir su nombre al terminar la ronda, que dura pocos minutos." },
      { question: "¿Qué juego ponemos después de la tarta o las velas?", answer: "¿Quién es más probable? o Paranoia en tono de risas: aprovechan que todo el grupo ya está sentado junto y con confianza para alargar la sobremesa sin moverse del sitio." },
      { question: "¿Hace falta preparar preguntas personalizadas sobre quien cumple años?", answer: "No. Todos los juegos traen cientos de palabras, categorías y preguntas listas para usar en un solo móvil, gratis y sin descargas." },
    ],
  },
  {
    slug: "juegos-para-parejas-en-casa",
    label: "Para parejas en casa",
    title: "Juegos para parejas en casa con un móvil",
    description: "Juegos divertidos para parejas en casa con un solo móvil: dilemas, retos, cartas y escalas para una cita, un fin de semana o San Valentín, sin material.",
    h1: "Juegos para parejas en casa",
    intro: "Para una cita en casa, una noche tranquila de sofá o un plan distinto en San Valentín no hace falta comprar cartas ni descargar aplicaciones. Estos son los siete juegos del catálogo que funcionan entre dos con un solo móvil, ordenados para empezar conversando y subir el ritmo o el pique según os apetezca.",
    players: 2,
    picks: [
      { slug: "conversaciones-a-dos", why: "Sacad una pregunta sobre recuerdos o planes y responded los dos a la misma carta." },
      { slug: "que-prefieres", why: "Buen punto de partida para una cita o una noche en casa: 150 dilemas en tres tonos. En pareja, jugad a acertar qué elegirá el otro antes de votar y sumad un punto por cada acierto." },
      { slug: "verdad-o-reto", why: "150 verdades y 150 retos que se cumplen sin salir del salón. Empezad en tranquilo o risas y pasad al atrevido solo si os apetece: es de ligoteo y vergüenza ligera, nunca explícito, y siempre se puede pasar." },
      { slug: "en-la-onda", why: "Un juego cooperativo para comprobar cuánta sintonía tenéis: uno ve el punto exacto en una escala y da una pista, y el otro mueve la aguja para acercarse lo máximo posible." },
      { slug: "tres-en-cinco", why: "Cinco segundos para soltar tres cosas bajo presión: cosas que se pierden entre los cojines del sofá, apps que abres al despertar o frases de abuela. Calienta la noche con risas rápidas antes de pasar a preguntas más largas." },
      { slug: "el-peaje", why: "Si os apetece pique con cartas, jugad mano a mano en la ruta con peajes: al cruzar cada peaje podéis usar pequeñas prendas o preguntas rápidas pactadas entre los dos." },
      { slug: "mayor-o-menor", why: "Duelo rápido de cartas por turnos alternos para desempatar quién elige la película o quién prepara la cena: se aprende en diez segundos y guarda el marcador." },
    ],
    blocks: [
      { title: "Orden recomendado para una noche en casa", text: "Arrancad con dos rondas rápidas de 3 en 5 o Mayor o menor exprés para soltaros, seguid con ¿Qué prefieres? o En la onda para conversar y descubrir gustos, y dejad Verdad o reto para el tramo final de la noche." },
      { title: "Cómo adaptarlo a una cita o a San Valentín", text: "Tanto en una primera cita como en una cena de San Valentín en casa, cambiad el objetivo de puntuar por el de conoceros: en ¿Qué prefieres? explicad el porqué de cada elección y en Verdad o reto usad el botón «Paso» sin dar explicaciones." },
      { title: "Sin material y con un solo móvil en medio", text: "No hace falta comprar barajas ni abrir la web en dos teléfonos. Dejad un único móvil apoyado entre los dos en la mesa o el sofá y alternad quién lee en voz alta cada tarjeta." },
      { title: "Si se suma otra pareja (plan de cuatro)", text: "Cuando una cena en pareja se convierte en quedada de cuatro, tenéis el salto hecho: Palabras prohibidas y Dímelo sin decírmelo permiten jugar pareja contra pareja, y El impostor abre la partida desde tres personas." },
    ],
    seasonal: [
      { id: "san-valentin", title: "Juegos para San Valentín en pareja en casa", text: "Si montáis un plan para dos el 14 de febrero sin salir del piso, podéis empezar con Conversaciones a dos. Sacad una carta del nivel «En pareja» y responded por turnos. Si os apetece adivinar qué elegiría la otra persona, abrid la lista de ¿Qué prefieres? para parejas y probad el dilema de la sorpresa pequeña un martes cualquiera frente al detallazo pensado durante meses. Seguid en cooperativo con En la onda en escalas como de «Romántico» a «Cursi» o de «Detalle tierno» a «Detalle agobiante» para comprobar cuánta sintonía tenéis. Para cerrar, abrid Verdad o reto con pruebas cortas de salón como «Describe tu cita perfecta en tres frases y con música de película de fondo», siempre con el botón de pasar a mano.", links: [
        { game: "conversaciones-a-dos" },
        { game: "conversaciones-a-dos", contentPage: "preguntas" },
        { game: "que-prefieres" },
        { game: "que-prefieres", contentPage: "preguntas-para-parejas" },
        { game: "en-la-onda" },
        { game: "verdad-o-reto" },
      ] },
    ],
    faqs: [
      { question: "¿Qué juego elegir para una primera cita en casa?", answer: "¿Qué prefieres? en tono tranquilo o de risas y En la onda: generan conversación enseguida sin obligar a contestar preguntas demasiado personales, y os dejan ver si pensáis parecido." },
      { question: "¿Qué incluye el tono atrevido en los juegos para parejas?", answer: "Preguntas de ligoteo, primeras impresiones, citas y pequeñas anécdotas comprometidas, siempre aptas y sin contenido explícito. Además, pasar turno está permitido en cualquier momento sin dar explicaciones." },
      { question: "¿Sirve esta selección para una noche de San Valentín en casa?", answer: "Sí. Combinar ¿Qué prefieres?, En la onda y Verdad o reto en una misma noche da para más de una hora de plan sin preparar nada, y si queréis un duelo rápido podéis cerrar con El Peaje." },
      { question: "¿Podemos jugar también si nos juntamos dos parejas?", answer: "Sí. Todos los juegos de esta página admiten cuatro personas, y al ser cuatro también podéis abrir Palabras prohibidas o Dímelo sin decírmelo para enfrentaros pareja contra pareja." },
    ],
  },
  {
    slug: "juegos-para-despedidas-de-soltera-y-soltero",
    label: "Para despedidas",
    title: "Juegos para despedidas de soltera y soltero",
    description: "Juegos para despedida de soltera, soltero o mixta con un solo móvil: preguntas, retos ligeros y partidas por equipos para sobremesa o casa rural, gratis.",
    h1: "Juegos para despedidas de soltera y soltero con un móvil",
    intro: "En una despedida de soltera, de soltero o mixta suelen coincidir amigos del colegio, de la universidad, del trabajo y familia que se ven por primera vez en la sobremesa o en una casa rural. Esta selección reúne juegos gratis y con un solo móvil para poner a quien se casa en el centro con preguntas, mímica y retos de vergüenza ligera, sin imprimir tarjetas ni incomodar a nadie.",
    players: 8,
    picks: [
      { slug: "quien-es-mas-probable", why: "180 preguntas con cuenta atrás para señalar a la vez. Preguntas como «¿Quién es más probable que vaya a una boda y vuelva con un número nuevo?» arrancan anécdotas de quien se casa y ponen de acuerdo a amigos de distintas etapas." },
      { slug: "paranoia", why: "Una persona lee la pregunta en secreto, dice en voz alta un nombre del grupo y una moneda decide si se desvela. Trae 150 preguntas, entre ellas «¿Quién de aquí daría el discurso de boda que haría llorar a todo el mundo?» o «¿Quién de aquí saldría de una boda con cinco amigos nuevos?»." },
      { slug: "verdad-o-reto", why: "150 verdades y 150 retos de menos de un minuto que se cumplen en el salón, como dar un discurso de despedida a un ex imaginario o hacer un desfile desde la puerta. Funciona de 2 a 12 personas, da vergüenza ligera sin pasarse y siempre permite pasar turno." },
      { slug: "palabras-prohibidas", why: "Por equipos y sin preguntas personales: mezclad amigos del trabajo, del pueblo y de la universidad para describir 150 tarjetas como «Maleta» o «Pasaporte» sin decir las cinco palabras vetadas mientras el equipo rival vigila." },
      { slug: "dimelo-sin-decirmelo", why: "240 palabras y 12 restricciones («Solo gestos», «Cantando», «Como un anuncio») para partir el salón de la casa rural en dos equipos. Quien se casa puede estrenar la primera ronda y el resto grita respuestas a la vez." },
      { slug: "yo-nunca", why: "240 frases en tres tonos para que responda toda la mesa al mismo tiempo. En tono de risas o atrevido sirve para sacar historias que solo conocía una parte del grupo, con marcador opcional de «yo sí»." },
    ],
    blocks: [
      { title: "Una ronda dedicada a quien se casa", text: "Antes de empezar con el móvil, pactad una regla sencilla: cada vez que salga el nombre de quien se casa en ¿Quién es más probable? o Paranoia, el grupo cuenta en diez segundos la anécdota que justifica el voto. También podéis darle el primer turno en Verdad o reto o en Dímelo sin decírmelo para abrir la noche sin montar un cuestionario aparte." },
      { title: "Mezclar grupos que no se conocen en la casa rural", text: "El primer rato suele haber dos o tres corrillos separados. Empezad por Palabras prohibidas o Dímelo sin decírmelo mezclando amigos de distintas etapas en cada equipo: competir contra el reloj une al grupo en dos rondas. Dejad Paranoia y el tono atrevido de Verdad o reto para la sobremesa o la noche, cuando ya hay confianza." },
      { title: "Retos y vergüenza ligera, sin pasarse de la raya", text: "Todo el catálogo se juega con puntos, marcador y pruebas cortas de salón, sin penalizaciones ni retos callejeros que incomoden a quien se casa. Recordad antes de empezar que cualquiera puede pulsar «Paso» en Verdad o reto o saltarse una frase en Yo nunca sin dar explicaciones." },
    ],
    faqs: [
      { question: "¿Qué juegos funcionan si en la despedida no nos conocemos todos?", answer: "Palabras prohibidas y Dímelo sin decírmelo por equipos mezclados: se basan en describir palabras y hacer mímica, no en conocer la vida privada de los demás. En cuanto el grupo entra en calor, pasad a Yo nunca en tono de risas o a ¿Quién es más probable?" },
      { question: "¿Sirven para una despedida de soltera, de soltero o mixta?", answer: "Sí. Ningún juego depende del tipo de grupo ni asume roles cerrados: funcionan igual en una despedida de soltera, de soltero o conjunta, tanto en un piso como en la sobremesa de una casa rural." },
      { question: "¿Qué jugamos si somos más de diez o doce personas?", answer: "Palabras prohibidas y Dímelo sin decírmelo se juegan por equipos sin límite práctico, y ¿Quién es más probable?, Paranoia y Yo nunca admiten grupos grandes con un solo móvil. Si pasáis de doce, dejad Verdad o reto (que admite hasta doce) o dividid la mesa en dos corros." },
      { question: "¿Se puede jugar solo con retos ligeros y puntos, sin penalizaciones incómodas?", answer: "Sí. Todos los juegos llevan marcador o rondas libres y los retos de Verdad o reto se cumplen en menos de un minuto dentro del salón, con la opción de pasar turno en cualquier momento. Si queréis sortear pruebas extra entre rondas, tenéis también la tabla de retos para previas." },
    ],
  },
] as const satisfies readonly Situation[];

export type SituationSlug = (typeof SITUATIONS)[number]["slug"];
export type SituationPath = `/${SituationSlug}`;

export function situationPath(slug: SituationSlug): SituationPath {
  return `/${slug}`;
}
export function getSituation(slug: SituationSlug): Situation {
  const situation = SITUATIONS.find(candidate => candidate.slug === slug);
  if (!situation) throw new Error("Unknown situation: " + slug);
  return situation;
}
/** Situations whose picks include the game, for links from its page. */
export function situationsForGame(gameSlug: string): (typeof SITUATIONS)[number][] {
  return SITUATIONS.filter(situation => (situation.picks as readonly SituationPick[]).some(pick => pick.slug === gameSlug));
}
