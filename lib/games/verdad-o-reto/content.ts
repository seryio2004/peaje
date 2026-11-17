import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "Verdad o reto es el clásico de las quedadas, y también el que antes se tuerce cuando las preguntas incomodan o los retos se pasan. Esta versión lo evita desde la tarjeta: verdades que buscan anécdotas, retos de menos de un minuto que se cumplen sin moverse del salón y un «Paso» que no cuesta nada. El móvil se encarga del sorteo para que nadie tenga que elegir a quién le toca.",
  setup: [
    "Escribid los nombres de quienes juegan. La lista se guarda en este navegador y sirve para el resto de juegos de la web.",
    "Elegid el tono. «Atrevido» trae citas, ex y ligoteo suave; dejadlo para cuando todo el grupo tenga confianza.",
    "Antes de empezar, decid en voz alta qué temas no se tocan. Cualquiera puede pasar en cualquier momento sin explicar por qué.",
  ],
  rules: [
    { title: "El móvil sortea", text: "Sale el nombre de quien juega. Nadie repite hasta que hayáis jugado todos, y en el cambio de vuelta nadie juega dos veces seguidas." },
    { title: "Verdad o reto", text: "Esa persona elige antes de ver la tarjeta. Una verdad cumplida vale 1 punto y un reto, 2, porque cuesta un poco más lanzarse." },
    { title: "Sale la tarjeta", text: "Las verdades se contestan con sinceridad. Los retos duran menos de un minuto y se hacen en el sitio: imitaciones, mímica, voces o pequeñas actuaciones." },
    { title: "Hecho o paso", text: "Si se cumple, «Hecho» suma los puntos. Si no apetece, «Paso»: no suma, no resta y nadie pregunta. «Otra tarjeta» cambia una que no encaja con el grupo." },
    { title: "Turno siguiente", text: "El sorteo pasa a otra persona. En «Marcador» veis los puntos, los cumplidos y los pases de cada uno." },
  ],
  tips: [
    { title: "Pasar no es perder", text: "El marcador cuenta los pases para que se vean, no para castigarlos. Si alguien pasa mucho, quizá toca bajar el tono, no presionar." },
    { title: "Verdades con historia", text: "Si una respuesta se queda en «no sé», el grupo puede pedir un ejemplo. Una vez. Luego se sigue." },
    { title: "Retos que hacen gracia a quien los hace", text: "Todos los retos de la web se cumplen en la mesa, sin tocar a nadie y sin escribir a terceros. Si inventáis alguno, que siga esas mismas reglas." },
  ],
  variants: [
    { title: "Solo verdades", text: "Para una cena tranquila: elegid siempre «Verdad» y jugad sin marcador. Funciona como una ronda de preguntas para conocerse." },
    { title: "Reto en compañía", text: "Quien saca un reto puede elegir a otra persona para hacerlo a dúo. Los dos se llevan los puntos." },
    { title: "El grupo decide", text: "Antes de mirar la tarjeta, el resto vota si la persona hará verdad o reto. Si cumple lo que le han elegido, suma un punto extra." },
  ],
  faqs: [
    { question: "¿Cómo se juega a Verdad o reto con el móvil?", answer: "Escribís los nombres, el móvil sortea quién juega, esa persona elige verdad o reto y sale la tarjeta. Tras cumplirla o pasar, el sorteo sigue con otra persona." },
    { question: "¿Qué retos hay?", answer: "Retos de menos de un minuto que se hacen en el salón: imitar, actuar, inventar un anuncio, hablar con una voz concreta. Ninguno obliga a tocar a nadie, salir de casa o escribir a terceros." },
    { question: "¿Qué pasa si alguien no quiere responder?", answer: "Pulsa «Paso» y se acabó: no suma puntos, pero tampoco hay castigo ni explicaciones. Respetar el pase es la regla que hace que el juego funcione." },
    { question: "¿Cómo se reparten los turnos?", answer: "Por sorteo y sin repetir: todos juegan una vez por vuelta antes de que nadie repita. Así no depende de quién se acuerda de quién." },
    { question: "¿Desde cuántos jugadores funciona?", answer: "Desde dos, aunque lo ideal es entre cuatro y ocho. Con más de doce, el turno tarda demasiado en volver; mejor dividirse en dos grupos." },
  ],
};
