import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "3 en 5 es el reto de decir tres cosas de una categoría en cinco segundos. Suena facilísimo hasta que sale «Di 3 sabores de helado», tienes a todo el grupo mirándote y tu cabeza solo encuentra «chocolate». El móvil enseña la categoría, lleva una cuenta atrás enorme y apunta los puntos; el grupo hace de jurado. Hay 150 categorías en tres tonos: tranquilo para empezar, risas para cuando el grupo ya está suelto y atrevido para hablar de citas, crushes y ex sin pasarse.",
  setup: [
    "Abrid esta página en un solo móvil y apuntad los nombres en el orden en que estáis sentados. La lista se guarda para la próxima partida.",
    "Elegid el tono de las categorías (podéis mezclar varios), el tiempo por turno y qué pasa cuando alguien falla: rebote a la siguiente persona o categoría nueva.",
    "Si alguien juega por primera vez, empezad con 7 o 10 segundos y bajad a los 5 clásicos en la segunda partida.",
    "Decidid el final: hasta 5, 10 o 15 puntos, o sin límite hasta que paréis vosotros.",
    "El móvil va pasando de mano en mano, o se queda en el centro de la mesa y lo maneja quien tenga más cerca.",
  ],
  rules: [
    { title: "La categoría sale con el reloj", text: "Quien tiene el turno pulsa «Ver categoría y empezar». La categoría y la cuenta atrás aparecen a la vez, así que nadie tiene tiempo extra para pensar." },
    { title: "Tres respuestas en voz alta", text: "Hay que decir tres cosas que encajen antes de que el reloj llegue a cero. No vale repetir la misma idea con otras palabras ni decir algo que no existe." },
    { title: "El grupo hace de jurado", text: "Al acabar el tiempo, el resto decide por mayoría y pulsa «Vale» o «No vale». Si las tres salen antes, se puede pulsar «Vale» sin esperar. En caso de duda, gana la respuesta: es un juego, no un examen." },
    { title: "Un punto por acierto", text: "Cada «Vale» suma un punto a quien tenía el turno y sale una categoría nueva para la siguiente persona. Fallar no resta puntos." },
    { title: "El rebote", text: "Con el rebote activado, si alguien falla, la misma categoría pasa a la siguiente persona, que ya la conoce pero no puede repetir nada de lo que se ha dicho. Si toda la mesa falla, sale otra." },
    { title: "Pasar sin dar explicaciones", text: "Si a alguien no le apetece una categoría, dice «paso» y el grupo pulsa «No vale». No hace falta justificarse ni pagar nada por ello." },
    { title: "Final de la partida", text: "Gana quien llega primero a los puntos elegidos. Sin límite, se juega hasta que alguien pulse «Terminar partida aquí» y gana quien vaya primero; los empates se comparten." },
  ],
  tips: [
    { title: "Lo obvio gana", text: "Con cinco segundos no hay tiempo para ser original. Di lo primero que te venga, aunque sea lo más típico: «Di 3 frutas de verano» se gana con sandía, melón y cerezas, no buscando la fruta perfecta." },
    { title: "Empieza a hablar ya", text: "El bloqueo llega cuando esperas a tener las tres pensadas. Suelta la primera nada más leer y las otras dos suelen venir solas." },
    { title: "Aprovecha el rebote", text: "Mientras otra persona lo intenta, piensa tus tres respuestas. Si falla, tú ya tienes ventaja, pero escucha bien para no repetir ninguna de las suyas." },
    { title: "Jurado generoso", text: "Las categorías de risas y atrevidas no tienen respuestas exactas. Si la respuesta es graciosa y encaja más o menos, que valga: el juego va de reírse, no de discutir." },
    { title: "Mezclad tonos", text: "Tranquilo y risas juntos funcionan con casi cualquier grupo. Dejad el atrevido para cuando todo el mundo esté cómodo y quitadlo si alguien lo prefiere." },
  ],
  variants: [
    { title: "Modo novato", text: "Elegid 10 segundos y el modo «Sale otra categoría». Es perfecto para gente que no se conoce o para quien juega en un idioma que no es el suyo." },
    { title: "Duelo a dos", text: "Con dos jugadores y el rebote activado, cada fallo pasa la pelota al rival. Jugad a 10 puntos y la partida dura lo que tarda en hacerse la cena." },
    { title: "Por parejas", text: "Juntaos de dos en dos y apuntad cada pareja como un jugador. La pareja se reparte las respuestas: una dice dos y la otra completa la tercera." },
    { title: "Categoría inventada", text: "Cuando alguien gane un punto, puede inventar en voz alta la categoría de la siguiente persona en lugar de usar la del móvil. Solo vale si tiene muchas respuestas fáciles." },
  ],
  faqs: [
    { question: "¿Cuántas personas hacen falta para jugar a 3 en 5?", answer: "Desde dos. Con dos se juega en duelo con rebote; de tres a diez es lo ideal porque el resto del grupo hace de jurado. Con más gente, jugad por parejas para que los turnos lleguen antes." },
    { question: "¿Quién decide si una respuesta vale?", answer: "El grupo, por mayoría, en cuanto acaba el tiempo. Una respuesta vale si encaja en la categoría, no repite otra y se ha dicho antes del cero. Si hay dudas, mejor darla por buena y seguir." },
    { question: "¿Y si cinco segundos son muy pocos?", answer: "Elegid 7 o 10 segundos al preparar la partida. Los cinco segundos son el reto clásico, pero con gente nueva o categorías difíciles es mejor empezar con más margen." },
    { question: "¿Qué pasa si alguien falla?", answer: "Depende de lo que elijáis. Con el rebote, la misma categoría pasa a la siguiente persona, que no puede repetir lo ya dicho; si nadie la consigue, sale otra. Sin rebote, sale una categoría nueva directamente." },
    { question: "¿Las categorías atrevidas son subidas de tono?", answer: "No. Hablan de primeras citas, apps para ligar, crushes, ex y mensajes que no debiste mandar, siempre en plan vergüenza ligera. Si alguien prefiere no jugarlas, desmarcad ese tono." },
    { question: "¿Hace falta algo además del móvil?", answer: "No. El móvil enseña la categoría, lleva la cuenta atrás con sonido y vibración opcionales y apunta los puntos. No hay registro ni descargas, y la lista de jugadores solo se guarda en tu navegador." },
  ],
};
