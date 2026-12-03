import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "Conversaciones a dos es un juego de cartas con 150 preguntas abiertas para jugar gratis, sin registro y con un solo móvil. En cada carta sale una pregunta para responder en voz alta por turnos, pensada para conoceros mejor en pareja o en un grupo pequeño de hasta seis personas.",
  setup: [
    "Elegid cuántas personas vais a jugar, de 2 a 6, para que el móvil reparta los turnos en orden.",
    "Escoged el nivel del mazo: «Para romper el hielo» si acabáis de conoceros, «Más a fondo» para valores y recuerdos o «En pareja» si ya estáis juntos.",
    "Acordad quién es la persona 1 y en qué sentido os pasaréis el móvil. Pulsad «Sacar primera carta» para empezar.",
  ],
  rules: [
    { title: "Sale una pregunta para todos", text: "Quien tenga el móvil lee la carta en voz alta, por ejemplo «¿Qué plato de tu casa echarías más de menos si te mudaras mañana a otro país?», y responde primero." },
    { title: "Pasad el móvil en orden", text: "Al terminar de hablar, pulsad «He respondido» y entregad el móvil a la siguiente persona. En la misma carta os toca responder a todos por turno." },
    { title: "Pasar turno sin dar explicaciones", text: "Si una pregunta no te apetece o prefieres escuchar antes que hablar, toca «Pasar turno». La carta sigue en pantalla para quien vaya detrás." },
    { title: "Saltar carta o cambiar de tema", text: "Si a nadie le encaja la pregunta, pulsad «Saltar carta». Sale otra nueva al instante y empieza la siguiente persona en el orden." },
    { title: "Siguiente carta y cierre", text: "Cuando todos han tenido turno, el juego saca otra pregunta y rota quién habla primero. Con «Terminar partida» veis cuántas respuestas habéis dado en voz alta, y podéis volver a la misma carta con «Seguir jugando» o empezar «Otra ronda»." },
  ],
  tips: [
    { title: "Preguntad antes de pasar el móvil", text: "Si alguien suelta una anécdota buena, hacedle una pregunta corta antes de tocar «He respondido». Diez cartas bien estiradas dan para toda una noche." },
    { title: "Subid de nivel poco a poco", text: "Incluso en pareja o entre amigos de años, empezar con cuatro o cinco cartas de «Para romper el hielo» suelta la conversación antes de pasar a «Más a fondo» o «En pareja»." },
    { title: "Usad «Pasar turno» con naturalidad", text: "Saltar una carta o pasar el turno no corta el ritmo ni resta nada. Saber que cualquiera puede pasar hace que el resto conteste más tranquilo." },
    { title: "Buscad un sitio donde os oigáis bien", text: "Funciona mucho mejor en un sofá, en una cena tranquila en casa o en un viaje en tren que en un local con ruido donde hay que repetir cada frase." },
  ],
  variants: [
    { title: "Adivina antes de que responda", text: "Cuando jugáis dos personas que ya os conocéis, quien escucha intenta acertar primero qué va a contestar la otra. Luego la persona de turno cuenta la respuesta real y comparáis." },
    { title: "Cinco cartas y cambio de nivel", text: "Pactad cinco cartas en «Para romper el hielo», cinco en «Más a fondo» y cinco en «En pareja» cambiando el nivel desde «Cambiar ajustes». Así la charla sube de ritmo sin atascarse." },
    { title: "Elegir la pregunta para el otro", text: "En vez de responder a la primera que salga, quien lee puede tocar «Saltar carta» una vez hasta encontrar una pregunta que le dé curiosidad hacerle a la otra persona." },
  ],
  faqs: [
    { question: "¿Sirve para una primera cita o solo para parejas que llevan tiempo?", answer: "Sirve para los dos momentos. Si estáis quedando por primera vez, elegid «Para romper el hielo» o «Más a fondo»; el nivel «En pareja» está escrito para dos personas que ya comparten relación y recuerdos juntos." },
    { question: "¿Qué diferencia hay entre «Pasar turno» y «Saltar carta»?", answer: "«Pasar turno» cede la palabra a la siguiente persona manteniendo la misma pregunta en pantalla, por si el resto sí quiere contestarla. «Saltar carta» descarta la pregunta para todos y saca una nueva al momento." },
    { question: "¿Se puede jugar entre amigos y cuántas personas caben?", answer: "Sí, admite de 2 a 6 jugadores. Con 3 o 4 amigos en casa o en una sobremesa el ritmo va muy bien porque todos responden a la misma pregunta y quien empieza va rotando en cada carta." },
    { question: "¿Se repiten las preguntas si jugamos varias rondas?", answer: "No hasta que terminéis las 50 cartas del nivel elegido. La web guarda en esta pestaña qué cartas han salido ya para no repetirlas si recargáis o empezáis otra ronda." },
    { question: "¿Queda guardada en algún sitio nuestra conversación?", answer: "No. Aquí no se escribe ni se graba nada: las respuestas se dicen en voz alta y el móvil solo recuerda en tu navegador qué cartas ya han salido en la sesión." },
  ],
};
