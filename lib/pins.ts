import { GAMES, giftDraw, contentPagePath, gamePath } from "./games";
import { PALABRAS_DIBUJO } from "./games/adivina-el-dibujo/data/palabras";
import { QUESTIONS } from "./games/conversaciones-a-dos/data/preguntas";
import { PALABRAS_DIMELO } from "./games/dimelo-sin-decirmelo/data/palabras";
import { IMPOSTOR_CATEGORIES } from "./games/el-impostor/logic";
import { EN_LA_FRENTE_PACKS } from "./games/en-la-frente/data/packs";
import { ESCALAS } from "./games/en-la-onda/data/escalas";
import { CATEGORIAS_BOMBA } from "./games/la-bomba/data/categorias";
import { TARJETAS } from "./games/palabras-prohibidas/data/tarjetas";
import { PREGUNTAS_PARANOIA } from "./games/paranoia/data/preguntas";
import { QUE_PREFIERES } from "./games/que-prefieres/data/dilemas";
import { QUIEN_ES_MAS_PROBABLE } from "./games/quien-es-mas-probable/data/preguntas";
import { CATEGORIAS_TRES } from "./games/tres-en-cinco/data/categorias";
import { RETOS } from "./games/verdad-o-reto/data/retos";
import { VERDADES } from "./games/verdad-o-reto/data/verdades";
import { YO_NUNCA } from "./games/yo-nunca/data/frases";
import { PIN_ORDER, PIN_ORDER_EN, PIN_TOPICS, type PinTopic } from "./pinterest-order";
import { DILEMMA_LISTS } from "./games/que-prefieres/lists";
import { englishDecks } from "./translations/catalog-en/decks";
import { ENGLISH_CATALOG_PAGES } from "./english-catalog-routes";
import { SITE_PAGES } from "./site-routes";

export const PINTEREST_ORIGIN = "https://elpejae.com";
export const PIN_FEED_PATH = "/pinterest.xml";
export const PIN_FEED_PATH_EN = "/pinterest-en.xml";
export const PIN_TOPIC_FEEDS: Readonly<Record<string, { topic: PinTopic; title: string; description: string; link: string }>> = {
  "/pinterest/parejas.xml": {
    topic: "parejas",
    title: "El Peaje · Juegos para parejas",
    description: "Juegos, preguntas y dilemas para jugar en pareja o entre dos con un solo móvil.",
    link: "/juegos-para-parejas-en-casa/",
  },
  "/pinterest/fiestas.xml": {
    topic: "fiestas",
    title: "El Peaje · Juegos para fiestas en casa",
    description: "Juegos rápidos, por equipos y de palabras para fiestas en casa con un solo móvil.",
    link: "/juegos-para-fiestas-en-casa/",
  },
  "/pinterest/preguntas.xml": {
    topic: "preguntas",
    title: "El Peaje · Preguntas y dilemas para amigos",
    description: "Preguntas de Yo nunca, ¿Qué prefieres?, Paranoia y Verdad o reto para jugar con amigos.",
    link: "/juegos-de-preguntas-para-amigos/",
  },
};
export const PIN_FEED_PATHS = [PIN_FEED_PATH, PIN_FEED_PATH_EN, ...Object.keys(PIN_TOPIC_FEEDS)] as const;
export const PIN_IMAGE_DIR = "/pinterest/images/";

type PinCopy = { title: string; description: string };
type PinEntry = typeof PIN_ORDER[number] | typeof PIN_ORDER_EN[number];
type PinPath = Exclude<PinEntry, `${string}#${string}`>;
type PinVariant = Extract<PinEntry, `${string}#${string}`>;

// List counts come from the same decks that the Spanish pages render.
// «/en» is here because its page title is almost the one on the /en/games pins.
const listCopy: Partial<Record<PinPath, readonly [string, string]>> = {
  "/juegos/el-impostor/palabras": [
    `${IMPOSTOR_CATEGORIES.reduce((sum, pack) => sum + pack.words.length, 0)} palabras para El impostor`,
    "De croqueta a gazpacho. Cada palabra tiene una pista para quien quiera jugar en modo fácil.",
  ],
  "/juegos/yo-nunca/frases": [
    `${YO_NUNCA.length} frases de Yo nunca para amigos`,
    "Del «jajaja» con cara seria a los cinco minutos más de sueño. Leed por turnos y contad quién lo ha hecho.",
  ],
  "/juegos/quien-es-mas-probable/preguntas": [
    `${QUIEN_ES_MAS_PROBABLE.length} preguntas de ¿Quién es más probable?`,
    "Leed una pregunta y señalad a la persona del grupo que encaje. Hay preguntas tranquilas, de risas y atrevidas.",
  ],
  "/juegos/que-prefieres/preguntas": [
    `${QUE_PREFIERES.length} preguntas de ¿Qué prefieres?`,
    "¿Dormir con calcetines o con un pie fuera de la sábana? Elegid una opción y comparad los votos.",
  ],
  "/juegos/verdad-o-reto/preguntas-y-retos": [
    `${VERDADES.length} preguntas y ${RETOS.length} retos para Verdad o reto`,
    "Leed las tarjetas por turnos. Los retos duran menos de un minuto y se pueden hacer en el salón.",
  ],
  "/juegos/palabras-prohibidas/tarjetas": [
    `${TARJETAS.length} tarjetas de Palabras prohibidas`,
    "Describid la palabra de la tarjeta sin usar las pistas vetadas. Podéis copiar las tarjetas o jugar con el móvil.",
  ],
  "/juegos/la-bomba/categorias": [
    `${CATEGORIAS_BOMBA.length} categorías para jugar a La bomba`,
    "Decid una palabra de la categoría y pasad el móvil antes de que suene la bomba.",
  ],
  "/juegos/tres-en-cinco/categorias": [
    `${CATEGORIAS_TRES.length} categorías para jugar a 3 en 5`,
    "Decid tres respuestas de la categoría antes de que se agoten los cinco segundos. Cada tarjeta trae ejemplos.",
  ],
  "/juegos/en-la-frente/palabras": [
    `${EN_LA_FRENTE_PACKS.reduce((sum, pack) => sum + pack.palabras.length, 0)} palabras para jugar a En la frente`,
    "Elegid un tema como comida o animales. Quien lleva el móvil en la frente adivina la palabra con las pistas del grupo.",
  ],
  "/juegos/en-la-onda/escalas": [
    `${ESCALAS.length} escalas para jugar a En la onda`,
    "Cada escala trae ejemplos de pistas. Dad una y dejad que el equipo decida dónde colocar la aguja.",
  ],
  "/juegos/paranoia/preguntas": [
    `${PREGUNTAS_PARANOIA.length} preguntas para jugar a Paranoia`,
    "Susurrad la pregunta y decid la respuesta en voz alta. La moneda decide si el resto se entera de lo que se preguntó.",
  ],
  "/juegos/dimelo-sin-decirmelo/palabras": [
    `${PALABRAS_DIMELO.length} palabras para Dímelo sin decírmelo`,
    "Haced mímica por equipos con las restricciones de la lista. El equipo tiene que acertar la palabra antes de que acabe el turno.",
  ],
  "/juegos/adivina-el-dibujo/palabras": [
    `${PALABRAS_DIBUJO.length} palabras para dibujar y adivinar`,
    "De «Paraguas» a «Pagar el pato», en tres dificultades. Dibujad en papel con un minuto por turno o en la pizarra del móvil.",
  ],
  "/juegos/conversaciones-a-dos/preguntas": [
    `${Object.values(QUESTIONS).reduce((sum, questions) => sum + questions.length, 0)} preguntas para conocerse en pareja`,
    "Elegid un nivel y leed una pregunta por turno. Podéis saltar cualquiera y seguir hablando de la que os dé conversación.",
  ],
  // This pin predates the catalogue expansion. Keep its published copy.
  "/en/games": [
    "Party games to play with friends",
    "Browse seven free group games for one phone, including Truth or Dare, Most Likely To, Couples Questions and Name 3 in 5 Seconds, each with 120 prompts.",
  ],
  "/en": [
    "What should we play? Three picks for your group",
    "Set how many of you there are, the mood and the time, and you get three games. Six people who don't know each other well get Would You Rather, Never Have I Ever and Imposter. Free on one phone.",
  ],
};

// Second pins for pages that already have one. Each opens with a real entry of the
// page, so the pin is not a copy of the first one with another picture.
const impostorWords = IMPOSTOR_CATEGORIES.reduce((sum, pack) => sum + pack.words.length, 0);
const conversationQuestions = Object.values(QUESTIONS).reduce((sum, questions) => sum + questions.length, 0);
const coupleCards = englishDecks["couples-questions"];
const coupleTotal = Object.values(coupleCards).reduce((sum, questions) => sum + questions.length, 0);
const VARIANT_COPY: Record<PinVariant, readonly [string, string]> = {
  "/juegos-para-nochevieja#2": [
    "Juegos para Nochevieja: qué jugar antes y después de las uvas",
    "Antes de las doce, 3 en 5 o La bomba, que se cortan en cuanto salen los cuartos. Después de las campanadas, Yo nunca, ¿Quién es más probable? o Paranoia. Gratis y con un solo móvil.",
  ],
  "/juegos/amigo-invisible#2": [
    "Sorteo de amigo invisible para Reyes, en persona y sin email",
    "Apuntad de 3 a 20 nombres, marcad qué parejas no se regalan y elegid Reyes como fecha. Luego pasad el móvil: cada uno mantiene pulsado su nombre para ver a quién regala.",
  ],
  "/juegos-para-parejas-en-casa#san-valentin": [
    "Juegos para San Valentín en casa con un solo móvil",
    "Plan para dos el 14 de febrero sin salir del piso: Conversaciones a dos, ¿Qué prefieres? para parejas, En la onda en cooperativo y Verdad o reto sin material.",
  ],
  "/juegos/que-prefieres/preguntas-para-parejas#san-valentin": [
    "¿Qué prefieres en San Valentín: sorpresa un martes o detallazo?",
    `Uno de los ${DILEMMA_LISTS.parejas.length} dilemas para parejas: ¿una sorpresa pequeña un martes cualquiera o un detallazo pensado durante meses? Votad en secreto con un solo móvil.`,
  ],
  "/juegos/conversaciones-a-dos/preguntas#san-valentin": [
    "Preguntas para parejas en San Valentín sin parecer una entrevista",
    "Cartas del nivel «En pareja» para responder por turnos el 14 de febrero, como «¿Qué detalle pequeño mío notas siempre aunque yo crea que pasa desapercibido?».",
  ],
  "/juegos-para-fiestas-en-casa#carnaval": [
    "Juegos para una fiesta de Carnaval en casa con amigos",
    "Sin quitarse el disfraz ni leer tarjetas largas: En la frente con profesiones y animales, Dímelo sin decírmelo por equipos y 3 en 5 antes de salir.",
  ],
  "/juegos/en-la-frente/palabras#carnaval": [
    "Palabras para jugar a En la frente en Carnaval",
    "Payaso, mago, astronauta o mimo: los packs de Profesiones y Animales funcionan en fiestas de disfraces incluso con música alta, usando un solo móvil.",
  ],
  "/juegos/el-impostor#carnaval": [
    "El impostor en Carnaval: palabras de disfraces y chirigotas",
    "¿Disfraz, chirigota o pasacalles? El pack de Carnaval trae 30 palabras con pista para jugar en una fiesta de disfraces. Gratis, de 3 a 12 personas y con un solo móvil.",
  ],
  "/juegos/la-bomba#carnaval": [
    "La bomba en Carnaval: categorías de disfraces y confeti",
    "Decid en voz alta dulces típicos de Carnaval o cosas que se caen de un disfraz antes de que explote la mecha. El pack de Carnaval añade 20 categorías en tres tonos.",
  ],
  "/juegos/tres-en-cinco#carnaval": [
    "3 en 5 en Carnaval: Di 3 accesorios que llevas en un disfraz",
    "Peluca, antifaz o capa. El pack de Carnaval suma 20 categorías con ejemplos para jugar a 3 en 5 en una fiesta de disfraces, con turnos de cinco segundos y un solo móvil.",
  ],
  "/juegos/yo-nunca#carnaval": [
    "Yo nunca en Carnaval: frases de disfraces y purpurina",
    "«Yo nunca he guardado confeti en un bolsillo y lo he encontrado semanas después» es una de las 40 frases del pack de Carnaval, en tonos tranquilo, risas y atrevido.",
  ],
  "/juegos/en-la-frente#carnaval": [
    "En la frente en Carnaval: 40 disfraces para adivinar",
    "Ponte el móvil en la frente y adivina «Momia», «Turista con chanclas» o «Sábana con dos agujeros» con las pistas del grupo. El pack Disfraces se juega gratis desde tres personas.",
  ],
  "/juegos/que-prefieres#carnaval": [
    "¿Qué prefieres? en Carnaval: disfraz a mano o comprado",
    "¿Ir de fiesta con un disfraz hecho a mano o con uno comprado en dos minutos? El pack de Carnaval trae 30 dilemas en tres tonos para votar en secreto en un solo móvil.",
  ],
  "/juegos/yo-nunca/frases#2": [
    "Yo nunca he mandado un audio de tres minutos para decir «vale»",
    `Es una de las ${YO_NUNCA.length} frases de Yo nunca, en tres tonos. Leed una por turno y que cuente la historia quien lo haya hecho.`,
  ],
  "/juegos/que-prefieres/preguntas#2": [
    "¿Ser quien siempre lleva cargador o quien siempre lo pide?",
    `Está entre los ${QUE_PREFIERES.length} dilemas de ¿Qué prefieres? Cada uno vota y el móvil enseña cómo se ha partido el grupo.`,
  ],
  "/juegos/quien-es-mas-probable/preguntas#2": [
    "¿Quién es más probable que siga usando la misma contraseña desde 2014?",
    `Una de las ${QUIEN_ES_MAS_PROBABLE.length} preguntas de ¿Quién es más probable? Leed la pregunta, esperad la cuenta atrás y señalad todos a la vez.`,
  ],
  "/juegos/verdad-o-reto/preguntas-y-retos#2": [
    "Verdad o reto: ¿qué historia hay detrás de tu fondo de pantalla?",
    `${VERDADES.length} verdades y ${RETOS.length} retos que se cumplen sin salir del salón, como imitar a alguien con mucho aura entrando en una sala. Pasar siempre está permitido.`,
  ],
  "/juegos-para-2-personas#2": [
    "Juegos para dos con un solo móvil, al mejor de tres",
    "El peaje se juega como un duelo, en ¿Qué prefieres? la gracia está en adivinar qué elegirá el otro y En la onda va en cooperativo para batir vuestro récord.",
  ],
  "/juegos/el-impostor/palabras#2": [
    "Palabras para El impostor, cada una con su pista",
    `${impostorWords} palabras con una pista para el modo fácil: «Tiene sombrero pero no cabeza» es champiñón. Hay temas como comida, profesiones, piso compartido o primera cita.`,
  ],
  "/juegos/conversaciones-a-dos/preguntas#2": [
    "Preguntas para conocerse en pareja, en tres niveles",
    "Para romper el hielo, más a fondo y en pareja. Una de ellas: «¿Qué comida de otro país te gustaría aprender a preparar desde cero?». Cualquier pregunta se puede saltar.",
  ],
  "/juegos/que-prefieres/preguntas-para-parejas#2": [
    "¿Qué prefieres en pareja: ligar solo por audios o solo con memes?",
    `${DILEMMA_LISTS.parejas.length} dilemas para jugar en pareja, como el domingo en pijama o la terraza en un quinto sin ascensor. Antes de votar, intentad adivinar qué elegirá el otro.`,
  ],
  "/juegos-rapidos-para-previas#2": [
    "Juegos rápidos para el rato antes de salir",
    "En 3 en 5 cada turno dura cinco segundos, una ronda de La bomba acaba cuando explota la mecha y una racha de Mayor o menor dura segundos. Podéis parar cuando llegue el taxi.",
  ],
  "/juegos/paranoia/preguntas#2": [
    "¿Quién de aquí le pone nombre a todas sus plantas?",
    `Una de las ${PREGUNTAS_PARANOIA.length} preguntas de Paranoia. Se susurra, se responde con un nombre en voz alta y la moneda decide si el resto se entera de la pregunta.`,
  ],
  "/juegos/palabras-prohibidas/tarjetas#2": [
    "Describe «helado» sin decir frío, verano ni cucurucho",
    `Una de las ${TARJETAS.length} tarjetas de Palabras prohibidas, cada una con cinco palabras vetadas. Se juega por equipos y el rival vigila que no se te escape ninguna.`,
  ],
  "/juegos/la-bomba/categorias#2": [
    "La bomba: excusas para no bajar la basura hoy",
    `Una de las ${CATEGORIAS_BOMBA.length} categorías de La bomba. Decid una respuesta y pasad el móvil: la mecha está oculta y nadie sabe cuándo explota.`,
  ],
  "/preguntas-para-conocer-a-tus-amigos#2": [
    "¿Qué olor te transporta de golpe a un buen momento?",
    "Una de las 80 preguntas para conocer a tus amigos, repartidas en cuatro bloques: para calentar, divertidas, de recuerdos y para profundizar sin incomodar.",
  ],
  "/recomendador-de-juegos#2": [
    "¿A qué jugamos siendo seis amigos y con media hora?",
    "Marcad cuántos sois, el ambiente, el tiempo y si os conocéis, y salen tres juegos para un solo móvil. Seis de confianza en tono atrevido: ¿Quién es más probable?, Verdad o reto y En la onda.",
  ],
  "/juegos/conversaciones-a-dos#2": [
    "¿Qué plato de tu casa echarías más de menos si te mudaras mañana a otro país?",
    `Una de las ${conversationQuestions} preguntas de Conversaciones a dos, en tres niveles: para romper el hielo, más a fondo y en pareja. Una pregunta por turno en un solo móvil, y cualquiera se puede saltar.`,
  ],
  "/juegos/en-la-onda#2": [
    "En la onda: ¿el brunch está infravalorado o sobrevalorado?",
    `Quien da la pista ve un punto secreto en la escala y dice una sola cosa, como «el brunch». El resto mueve la aguja para acertar. ${ESCALAS.length} escalas, en cooperativo desde dos o por equipos desde cuatro.`,
  ],
  "/juegos-para-despedidas-de-soltera-y-soltero#2": [
    "¿Quién de aquí daría el discurso de boda que haría llorar a todo el mundo?",
    "Una de las preguntas de Paranoia para despedidas. Junto a ¿Quién es más probable?, Palabras prohibidas por equipos y Dímelo sin decírmelo, para la sobremesa o la casa rural con un solo móvil.",
  ],
  "/juegos-para-grupos-grandes#2": [
    "Juegos para diez o más personas sin que nadie espere su turno",
    "En La bomba el móvil cambia de manos cada pocos segundos, Palabras prohibidas y Dímelo sin decírmelo van por equipos y en ¿Quién es más probable? señala todo el mundo a la vez.",
  ],
  "/en/games/would-you-rather/questions#2": [
    "Would you rather never hit a red light or never wait in a grocery store line?",
    `One of ${englishDecks["would-you-rather"].length} Would You Rather questions. Everyone votes in secret, the phone shows the split and the minority explains.`,
  ],
  "/en/games/never-have-i-ever/questions#2": [
    "Never have I ever pulled a door that clearly said push for more than two seconds",
    `One of ${englishDecks["never-have-i-ever"].length} Never Have I Ever prompts. Hold up five fingers, read a card aloud and drop one if you have done it.`,
  ],
  "/en/games/truth-or-dare/questions-and-dares#2": [
    "Truth or dare: what small thing are you oddly competitive about?",
    `${englishDecks["truth-or-dare"].Truth.length} truths and ${englishDecks["truth-or-dare"].Dare.length} dares you can do without leaving the living room. Passing is always allowed.`,
  ],
  "/en/games/imposter/words#2": [
    "Imposter game words: everyone gets the word except one",
    `${englishDecks.imposter.length} secret words, like lighthouse, laundromat and hammock. Everyone sees the word except the imposter, who has to bluff through the clues.`,
  ],
  "/en/games/most-likely-to/questions#2": [
    "Who's most likely to lose their keys while holding them?",
    `One of ${englishDecks["most-likely-to"].length} Most Likely To questions. Read it aloud, run the three-second countdown and point at the same time.`,
  ],
  "/en/couples-games-at-home#valentines": [
    "Valentine's Day games for couples at home on one phone",
    "Three games for two on February 14 with no sign-up: secret votes in Would You Rather, quick living-room rounds of Truth or Dare, and Never Have I Ever stories.",
  ],
  "/en/games/would-you-rather/questions#valentines": [
    "Would you rather plan every stop on a trip or pick on the day?",
    `A Valentine's Day date-night dilemma from our ${englishDecks["would-you-rather"].length} Would You Rather questions. Guess what your partner picks before revealing the vote.`,
  ],
  "/en/party-games-for-adults#2": [
    "Who's most likely to keep their phone at 4% battery all day?",
    `One of ${englishDecks["most-likely-to"].length} Most Likely To prompts in our party games for adults, next to Imposter, Never Have I Ever and Truth or Dare. One shared phone, no apps, nothing explicit.`,
  ],
  "/en/house-party-games#2": [
    "House party games you can start before everyone has arrived",
    "Late arrivals join Never Have I Ever or Most Likely To on the next card, and Imposter quiets a noisy living room for two minutes. One phone, no cards, no pens.",
  ],
  "/en/couples-games-at-home#2": [
    "Would you rather live next door to your best friend or your parents?",
    "A two-player question from our couples games at home. Vote in secret on one phone and guess your partner's pick before the reveal, then try Truth or Dare or Never Have I Ever for two.",
  ],
  "/en/icebreaker-games#2": [
    "Icebreaker games for people who just met, with no personal questions",
    "Start with Would You Rather or one round of Imposter: everyone reacts to a shared dilemma or a secret word instead of answering questions about themselves. Free on one phone.",
  ],
  "/en/games#2": [
    "Five party games for one phone, 120 cards each",
    "Would You Rather, Never Have I Ever, Truth or Dare, Imposter and Most Likely To, free in the browser with no sign-up. The quick picker sorts them by group size, mood and time.",
  ],
  "/en/games/couples-questions/questions#valentines": [
    "Valentine's Day questions for couples who are staying in",
    `Which of our dates would you happily repeat exactly as it was? It's one of ${coupleCards["For Couples"].length} questions written for couples, in a list of ${coupleTotal}. You both answer each one, and either of you can skip.`,
  ],
  "/en/games/five-second-rule/categories#valentines": [
    "Name 3 Valentine's Day gifts that would go badly",
    `Kitchen appliances count, and so does a gym membership if the group agrees. The list has ${englishDecks["five-second-rule"].length} categories for the 5 second game, with romantic movies and terrible pickup lines among them.`,
  ],
  "/en/games/most-likely-to#2": [
    "Most Likely To: three seconds to think, then everyone points at once",
    "The countdown stops the room copying the first finger that goes up. Read out who's most likely to still have Christmas lights up in March, wait for the phone to say Point now, then ask for one piece of evidence.",
  ],
  "/en/games/couples-questions#valentines": [
    "A Valentine's Day game for two that doesn't need a restaurant",
    "Pick the For Couples level and take turns on one phone after dinner. You both answer the same question out loud, any card can be skipped and nobody keeps score. Free, with no account.",
  ],
  "/en/games/imposter#2": [
    "Imposter game clues that don't hand over the word",
    "If the word is Lighthouse, coast is a fair clue, while tall tower with a lamp on top gives it to the imposter. Everyone else knows the word. For 3 to 12 people passing one phone.",
  ],
  "/en/games/would-you-rather#2": [
    "Would You Rather with secret votes, so nobody follows the loudest person",
    "Pass the phone round and tap an option without showing the screen. Show votes gives the percentage on each side, then someone from the minority explains. For two people or a whole room, with no names to enter.",
  ],
  "/en/games/five-second-rule#2": [
    "Name 3 pizza toppings in five seconds",
    "Pepperoni, mushrooms and cheese all count if you say them before the clock hits zero. Miss it and the category goes to the next player with a fresh clock. For 2 to 10 players on one phone.",
  ],
  "/en/games/couples-questions/questions#2": [
    "What's a food you refused to eat as a kid and now order on purpose?",
    `One of ${coupleCards.Icebreakers.length} icebreaker questions that work on a first date or with people who met an hour ago. The same list goes on to deeper questions and a level for couples, ${coupleTotal} in all.`,
  ],
  "/en/games/never-have-i-ever#2": [
    "Never Have I Ever rules: five fingers, and zero means you're out",
    "Your hand keeps the score, so late arrivals hold up five fingers and join on the next card. To keep everyone in, play twenty cards and see who has the most fingers left.",
  ],
  "/en/couples-games-at-home#3": [
    "Date night games for two: draw ten cards, then stop",
    "Would You Rather, Truth or Dare and Never Have I Ever all work with two players and one phone. If one of you is cooking or driving, the other can read from the plain question lists.",
  ],
  "/en/games/truth-or-dare#2": [
    "Truth or Dare with a Pass button on every card",
    "Pick a pile, answer or act it out, or tap Pass with no penalty. If everyone keeps choosing truths, add a house rule: after two in a row, your next turn has to be a dare.",
  ],
  "/en/games/most-likely-to/questions#3": [
    "Who's most likely to send a screenshot to the person it is about?",
    `The list has plenty on phone habits, from 99 unread emails to five-minute voice notes. There are ${englishDecks["most-likely-to"].length} Most Likely To questions to read aloud and answer by pointing.`,
  ],
  "/en/games/five-second-rule/categories#2": [
    "Name 3 terrible names for a goldfish",
    `Then try things a dog would say if it could talk, or lies people tell on a Monday morning. ${englishDecks["five-second-rule"].length} categories for the 5 second game, to read aloud or play with the timer.`,
  ],
  "/en/games/would-you-rather/questions#3": [
    "Would you rather give up garlic forever or give up onions forever?",
    `Ask it while someone is cooking. The ${englishDecks["would-you-rather"].length} Would You Rather questions also make you choose between a kitchen with no fridge and one with no oven, or unripe fruit and burnt cookies.`,
  ],
  "/en/icebreaker-games#3": [
    "Would you rather give up playlists or podcasts for a year?",
    "An icebreaker with an easy answer: shy guests vote first and explain only if they want to. With ten or more people, read the question aloud and vote with raised hands.",
  ],
  "/en/games/imposter/words#3": [
    "Easy Imposter words for a first round: Popcorn, Umbrella, Penguin",
    `Start with words everyone can picture, so new players have only the clues to think about. ${englishDecks.imposter.length} words to use in person: tell everyone except the imposter, then go round with one clue each.`,
  ],
  "/en/games/never-have-i-ever/questions#3": [
    "Never have I ever typed a long reply, deleted all of it, and sent 'sounds good'",
    `Ask who the message was for, because that's usually the better story. ${englishDecks["never-have-i-ever"].length} Never Have I Ever questions, with a good run of them about phones, group chats and video calls.`,
  ],
  "/en/games/couples-questions#2": [
    "A question game in three levels, from first date to long-term couple",
    `Icebreakers, Go Deeper and For Couples have ${coupleCards.Icebreakers.length} questions each. The first two also work with friends, up to six players, and everyone answers a card before the next one comes out.`,
  ],
  "/en/party-games-for-adults#3": [
    "Party games for adults: what to play first and when to switch",
    "Start with Imposter or Most Likely To while everyone is still at the table, then move to Would You Rather when the room splits into smaller chats. Stop each game while people are still laughing.",
  ],
  "/en/games/truth-or-dare/questions-and-dares#3": [
    "Truth: which everyday adult skill do you still secretly look up online?",
    `Or take the dare and act out losing a battle with a fitted bedsheet. ${englishDecks["truth-or-dare"].Truth.length} truths and ${englishDecks["truth-or-dare"].Dare.length} dares to read from one page, all playable in the room you're in.`,
  ],
  "/en/games/would-you-rather/questions#4": [
    "Would you rather teleport only to places you know or fly at jogging speed?",
    `Both powers come with a catch, so leave a minute to argue after the vote. Another from the ${englishDecks["would-you-rather"].length}: pause time for ten minutes once a day, or rewind any conversation by thirty seconds.`,
  ],
  "/en/house-party-games#3": [
    "House party games for more than eight people in one living room",
    "Pick one reader for Most Likely To or Never Have I Ever, so the phone stays put and the whole room answers at once. Keep Truth or Dare for later, after two quick rounds.",
  ],
  "/en/games/most-likely-to/questions#4": [
    "Who's most likely to say they are not hungry and then eat half your fries?",
    `Read it out while you wait for the food. The ${englishDecks["most-likely-to"].length} Most Likely To questions also ask who burns water while boiling pasta and who orders dessert before checking the main courses.`,
  ],
  "/en/games/five-second-rule/categories#3": [
    "Name 3 red flags on a first date",
    `The dating categories work better once everyone has warmed up on pizza toppings and board games. There are ${englishDecks["five-second-rule"].length} in the list, with polite ways to end a date for whoever needs them.`,
  ],
  "/en/games/couples-questions/questions#3": [
    "What's a risk you didn't take that you still wonder about?",
    `Give people a moment, because the first thing that comes to mind is rarely the real answer. It's one of ${coupleCards["Go Deeper"].length} Go Deeper questions, for friends or couples who already know the basics.`,
  ],
  "/en/games/imposter/words#4": [
    "Harder Imposter words: Matinee, Observatory, Gondola",
    `Someone who needs a second to place Matinee can look guilty without being the imposter. Pick from ${englishDecks.imposter.length} words, share yours with everyone but one player and vote out loud after the clues.`,
  ],
  "/en/games/never-have-i-ever/questions#4": [
    "Never have I ever gotten lost in a city I have lived in for years",
    `It splits the table into people with a sense of direction and people who still need the map to get home. ${englishDecks["never-have-i-ever"].length} Never Have I Ever questions, including missed stops and wrong exits.`,
  ],
  "/en/games/truth-or-dare/questions-and-dares#4": [
    "Truth: which person in this room would be the worst roommate, and why?",
    `Save it for a group that already knows each other, and don't let anyone skip the why. Several of the ${englishDecks["truth-or-dare"].Truth.length} truths are about the people in the room, and there are ${englishDecks["truth-or-dare"].Dare.length} dares too.`,
  ],
  "/en/games/would-you-rather/questions#5": [
    "Would you rather live in a cabin in the mountains or an apartment by the beach?",
    `Vote in secret, then ask the smaller side to explain. The ${englishDecks["would-you-rather"].length} Would You Rather questions have more for people who travel, like a slow camper van along the coast or a sleeper train across a continent.`,
  ],
  "/en/games/imposter#3": [
    "What to say when you're the imposter and don't know the word",
    "Listen to the clues before yours, then say something vague like summer or weekend without hesitating. Pausing gives you away faster than a weak clue. Start each round with a different person to keep it fair.",
  ],
  "/en/games/most-likely-to/questions#5": [
    "Who's most likely to start a podcast that lasts exactly three episodes?",
    `Best with friends who have some history, because someone will ask for evidence. The ${englishDecks["most-likely-to"].length} Most Likely To questions run from lost keys to getting voted off a reality show on day one.`,
  ],
  "/en/games/five-second-rule#3": [
    "5 second game for a big group: two teams and one phone",
    "Set the game to 2 players and let each team send a different person to the phone every turn. Teammates can't help once the clock is running. Name three things before zero to score the point.",
  ],
};

// Variants that land on a specific seasonal section of their target page.
const VARIANT_ANCHORS: Partial<Record<PinVariant, string>> = {
  "/juegos-para-parejas-en-casa#san-valentin": "san-valentin",
  "/juegos-para-fiestas-en-casa#carnaval": "carnaval",
};
// Carnival pins open the game with its Carnival deck already selected.
const VARIANT_PACKS: Partial<Record<PinVariant, string>> = {
  "/juegos/el-impostor#carnaval": "carnaval",
  "/juegos/la-bomba#carnaval": "carnaval",
  "/juegos/tres-en-cinco#carnaval": "carnaval",
  "/juegos/yo-nunca#carnaval": "carnaval",
  "/juegos/que-prefieres#carnaval": "carnaval",
  "/juegos/en-la-frente#carnaval": "carnaval",
};

const catalog = new Map<string, PinCopy>(Object.entries(SITE_PAGES));
for (const page of ENGLISH_CATALOG_PAGES) catalog.set(page.en.slice(0, -1), page);

// Keep the original game summaries and list descriptions in the published feed.
for (const game of [...GAMES, giftDraw]) {
  catalog.set(gamePath(game.slug), { title: game.seo.title, description: game.summary });
  for (const page of game.contentPages ?? []) {
    catalog.set(contentPagePath(game.slug, page.slug), page);
  }
}

export const PINS = [...PIN_ORDER, ...PIN_ORDER_EN].map((entry: PinEntry) => {
  const [path, variant] = entry.split("#") as [PinPath, string | undefined];
  const page = catalog.get(path);
  if (!page) throw new Error(`Unknown Pinterest destination: ${path}`);
  const [title, description] = variant ? VARIANT_COPY[entry as PinVariant] : listCopy[path] ?? [page.title, page.description];
  const slug = path.slice(1).replaceAll("/", "--") + (variant ? "--" + variant : "");
  const url = new URL(path + "/", PINTEREST_ORIGIN);
  // The first pin of a page keeps the bare URL as GUID; Pinterest already has those.
  const guid = url.href + (variant ? "#" + variant : "");
  url.search = new URLSearchParams({
    utm_source: "pinterest",
    utm_medium: "social",
    utm_campaign: slug,
  }).toString();
  const pack = variant ? VARIANT_PACKS[entry as PinVariant] : undefined;
  if (pack) url.searchParams.set("pack", pack);
  const anchor = variant ? VARIANT_ANCHORS[entry as PinVariant] : undefined;
  if (anchor) url.hash = anchor;
  return {
    path,
    variant,
    topic: PIN_TOPICS[entry],
    language: path === "/en" || path.startsWith("/en/") ? "en" : "es",
    slug,
    title,
    description,
    guid,
    url: url.href,
    image: `${PIN_IMAGE_DIR}${slug}.png`,
  };
});

export type Pin = (typeof PINS)[number];
