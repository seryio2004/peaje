/**
 * Situation pages (`/juegos-para-…/`): a hand-picked selection of catalog
 * games for one common situation, each with its own reason. Pure data; the
 * route registry, sitemap and footer derive from SITUATIONS.
 *
 * Every pick must fit `players` (checked by tests/situations.test.ts), so a
 * page never recommends a game that cannot be played in that situation.
 */
export type SituationPick = { slug: string; why: string };
export type SituationBlock = { title: string; text: string };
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
  kicker: string;
  intro: string;
  /** Representative group size: every pick must admit it. */
  players: number;
  picks: readonly SituationPick[];
  blocks: readonly SituationBlock[];
  /** Rendered visibly and mirrored in FAQPage JSON-LD. 3–4. */
  faqs: readonly { question: string; answer: string }[];
};

export const SITUATIONS = [
  {
    slug: "juegos-para-2-personas",
    label: "Para 2 personas",
    title: "Juegos para 2 personas con un solo móvil",
    description: "Juegos para dos personas con un solo móvil: El Peaje, Mayor o menor exprés, ¿Qué prefieres? y Verdad o reto, con ideas para jugarlos en pareja.",
    h1: "Juegos para dos personas",
    kicker: "Por situación · En pareja",
    intro: "Con dos personas no hay corro que vote ni equipos que formar, así que funcionan los juegos en los que cada turno os enfrenta directamente o en los que la gracia está en adivinar qué responderá el otro. Estos son los del sitio que mejor aguantan con solo dos jugadores y qué ajustar en cada uno.",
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
      { title: "Adivinar al otro", text: "En ¿Qué prefieres? y en Verdad o reto podéis añadir una capa: antes de que el otro conteste, intentad adivinar su respuesta. Un punto por acierto. Así el juego sirve también para conoceros mejor." },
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
    title: "Juegos para grupos grandes con un solo móvil",
    description: "Juegos para grupos de 8, 10 o más personas con un solo móvil: La bomba, Palabras prohibidas, Yo nunca y otros en los que nadie se queda esperando.",
    h1: "Juegos para grupos grandes",
    kicker: "Por situación · 8 personas o más",
    intro: "Cuando sois diez o más, el problema no es encontrar un juego, sino que nadie se pase media hora esperando su turno. Funcionan los juegos en los que todo el grupo participa a la vez, los que se juegan por equipos y los de turnos muy rápidos. Esta selección está pensada para eso.",
    players: 10,
    picks: [
      { slug: "la-bomba", why: "El móvil cambia de manos cada pocos segundos, así que nadie se aburre. No tiene límite de jugadores: con más gente, el corro se hace más grande." },
      { slug: "palabras-prohibidas", why: "Se juega por equipos, así que el número de personas da igual: mientras uno describe, su equipo adivina y el rival vigila las palabras vetadas." },
      { slug: "quien-es-mas-probable", why: "Todos votan a la vez señalando, así que cada pregunta implica al grupo entero. Cuanta más gente, más reñidos salen los resultados." },
      { slug: "yo-nunca", why: "Cada frase la responde todo el mundo a la vez. Con un grupo grande salen más historias y nadie tiene que esperar su turno." },
      { slug: "el-impostor", why: "Hasta 12 jugadores, con la opción de dos impostores a partir de siete. La ronda de pistas es corta y el turno vuelve enseguida." },
      { slug: "dimelo-sin-decirmelo", why: "Por equipos y con restricciones al azar: mientras uno hace el ridículo, todo su equipo grita respuestas y el otro vigila." },
      { slug: "en-la-frente", why: "Una persona adivina y todas las demás dan pistas a la vez, así que el grupo entero está dentro de cada turno." },
    ],
    blocks: [
      { title: "Haced equipos", text: "A partir de doce personas cualquier juego por turnos se alarga. Formad dos equipos para Palabras prohibidas o, si tenéis dos móviles, montad dos corros de La bomba y una final con quienes queden." },
      { title: "Que el móvil se vea y se oiga", text: "Con mucha gente, que una persona haga de presentadora y lea en voz alta. En los juegos de frases, leer en alto es más rápido que pasar el móvil por toda la mesa." },
      { title: "Turnos con tiempo", text: "Fijad un límite para responder: diez segundos para una pista, treinta para una verdad. Quien se pase, pierde el turno. Mantiene el ritmo y evita que una sola persona acapare la ronda." },
    ],
    faqs: [
      { question: "¿Cuál es el mejor juego para más de 12 personas?", answer: "La bomba y Palabras prohibidas, porque no tienen límite práctico: en la primera cada turno dura segundos y en la segunda se juega por equipos." },
      { question: "¿Funciona El impostor con mucha gente?", answer: "Sí, hasta 12 jugadores. A partir de siete podéis jugar con dos impostores para que la votación esté más reñida." },
      { question: "¿Cómo evitamos que alguien se quede fuera?", answer: "Elegid juegos en los que todos respondan a la vez, como Yo nunca o ¿Quién es más probable?, y en los de pasar el móvil cambiad en cada ronda quién empieza." },
    ],
  },
  {
    slug: "juegos-para-romper-el-hielo",
    label: "Para romper el hielo",
    title: "Juegos para romper el hielo en una quedada",
    description: "Juegos para romper el hielo cuando no os conocéis todos: ¿Qué prefieres?, El impostor, La bomba y Yo nunca en tono tranquilo, con un solo móvil.",
    h1: "Juegos para romper el hielo",
    kicker: "Por situación · Gente que no se conoce",
    intro: "En una quedada con amigos de amigos, compañeros nuevos o gente de otra ciudad, el mejor juego es el que no exige saber nada de los demás y deja hablar sin presionar a nadie. Estos funcionan desde el primer minuto, aunque sea la primera vez que os veis.",
    players: 6,
    picks: [
      { slug: "que-prefieres", why: "Nadie tiene que contar nada personal: basta con votar y explicar por qué. Los empates abren conversación ellos solos." },
      { slug: "el-impostor", why: "Solo hay que decir una palabra por turno, y desconfiar de alguien que acabas de conocer resulta más divertido que incómodo." },
      { slug: "la-bomba", why: "Ritmo alto, ninguna pregunta personal y risas aseguradas cuando alguien se queda en blanco con la categoría más fácil." },
      { slug: "palabras-prohibidas", why: "Mezclad los equipos para que cada uno tenga gente que no conoce: cooperar para adivinar une más que cualquier presentación." },
      { slug: "yo-nunca", why: "En tono tranquilo las frases van de manías, viajes y anécdotas inocentes: una forma rápida de saber cosas de los demás sin interrogar a nadie." },
    ],
    blocks: [
      { title: "Empezad por lo que no expone", text: "Los primeros quince minutos, mejor juegos de palabras o de votar opciones que de preguntas personales. Cuando el grupo ya se ríe junto, podéis pasar a Yo nunca o a Verdad o reto en tono tranquilo." },
      { title: "Los nombres, lo primero", text: "Escribid todos los nombres en la lista de jugadores del juego. Salen en pantalla en cada turno y os ahorran el «perdona, ¿cómo te llamabas?»." },
      { title: "Pasar siempre está permitido", text: "Decidlo en voz alta antes de empezar: cualquiera puede saltarse una pregunta o un reto sin dar explicaciones. Con gente nueva, esa regla hace que todo el mundo se relaje." },
    ],
    faqs: [
      { question: "¿Qué juegos no necesitan conocerse?", answer: "¿Qué prefieres?, El impostor, La bomba y Palabras prohibidas funcionan igual entre desconocidos. ¿Quién es más probable? y Verdad o reto rinden más cuando el grupo ya tiene confianza." },
      { question: "¿Cuánta gente hace falta?", answer: "Con tres personas ya podéis jugar a El impostor, La bomba o Yo nunca. Palabras prohibidas necesita al menos cuatro para formar dos equipos." },
      { question: "¿Y si alguien no quiere jugar?", answer: "Que haga de presentador: lee las cartas en voz alta, lleva el marcador o controla el tiempo. Sigue dentro del grupo sin tener que responder a nada." },
    ],
  },
  {
    slug: "juegos-rapidos-para-previas",
    label: "Juegos rápidos",
    title: "Juegos rápidos para previas y ratos cortos",
    description: "Juegos rápidos para cuando queda poco antes de salir: La bomba, Mayor o menor exprés, El impostor y más, con rondas de pocos minutos y un solo móvil.",
    h1: "Juegos rápidos para previas",
    kicker: "Por situación · Poco tiempo",
    intro: "A veces la previa dura lo que tarda en llegar el último o en aparecer el taxi. Para esos ratos sirven juegos que se explican en una frase, se juegan en rondas de pocos minutos y se pueden dejar en cualquier momento sin que nada se quede a medias.",
    players: 5,
    picks: [
      { slug: "la-bomba", why: "Cada ronda dura lo que tarda en explotar la mecha. Las reglas se entienden jugando la primera." },
      { slug: "mayor-o-menor", why: "Una racha dura segundos y el récord queda guardado en el móvil. Perfecto para quien espera mientras los demás terminan de arreglarse." },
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
    title: "Juegos de preguntas para amigos con un móvil",
    description: "Juegos de preguntas para conocer mejor a tus amigos: Yo nunca, ¿Quién es más probable?, ¿Qué prefieres? y Verdad o reto, con cientos de preguntas propias.",
    h1: "Juegos de preguntas para amigos",
    kicker: "Por situación · Para conoceros mejor",
    intro: "Los juegos de preguntas son los que más conversación generan: basta una frase para que salga una anécdota que nadie conocía. En el sitio hay cinco, cada uno con su mecánica y con preguntas escritas para él en tres tonos, de tranquilo a atrevido.",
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
