import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "Juega a Verdad o reto online gratis, sin registro y con un solo móvil, tanto con amigos como en pareja. Esta versión evita el momento incómodo desde la tarjeta: 150 verdades que buscan anécdotas, 150 retos de menos de un minuto que se cumplen sin moverse del salón y un botón «Paso» que no cuesta nada, mientras el móvil sortea los turnos sin repetir.",
  setup: [
    "Escribid los nombres de quienes juegan. La lista se guarda en este navegador y sirve para el resto de juegos de la web.",
    "Elegid el tono. «Atrevido» trae citas, ex y ligoteo suave; dejadlo para cuando todo el grupo tenga confianza.",
    "Antes de empezar, decid en voz alta qué temas no se tocan. Cualquiera puede pasar en cualquier momento sin explicar por qué.",
  ],
  rules: [
    { title: "El móvil sortea", text: "Sale el nombre de quien juega. Nadie repite hasta que hayáis jugado todos, y en el cambio de vuelta nadie juega dos veces seguidas." },
    { title: "Verdad o reto", text: "Esa persona elige antes de ver la tarjeta. Una verdad cumplida vale 1 punto y un reto, 2, porque cuesta un poco más lanzarse." },
    { title: "Sale la tarjeta", text: "Las verdades se contestan con sinceridad (por ejemplo, cuál es la captura de pantalla más random que guardas). Los retos duran menos de un minuto y se hacen en el sitio: vender un cojín como en la teletienda, narrar la mesa como un documental o hacer un unboxing imaginario." },
    { title: "Hecho o paso", text: "Si se cumple, «Hecho» suma los puntos. Si no apetece, «Paso»: no suma, no resta y nadie pregunta. «Otra tarjeta» cambia una que no encaja con el grupo." },
    { title: "Turno siguiente", text: "El sorteo pasa a otra persona. En «Marcador» veis los puntos, los cumplidos y los pases de cada uno, y «Terminar partida» cierra con el ranking final." },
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
    { question: "¿Cómo se juega a Verdad o reto online con un solo móvil?", answer: "Escribís los nombres, elegís el tono y el móvil sortea quién juega en cada turno. Esa persona elige verdad o reto, sale la tarjeta y tras cumplirla o pasar el sorteo continúa con el resto. Gratis y sin registro." },
    { question: "¿Qué retos podemos hacer sin salir del salón?", answer: "Todos los retos duran menos de un minuto y se cumplen en casa sin material: narrar la mesa como un documental, imitar cómo se ríe cada uno, vender un cojín como en la teletienda o hacer un unboxing imaginario. Ninguno obliga a tocar a nadie ni a escribir a terceros." },
    { question: "¿Cómo puedo saltarme una pregunta o un reto?", answer: "Pulsa «Paso» y se acabó: no suma puntos, pero tampoco hay castigo ni explicaciones. También podéis pulsar «Otra tarjeta» si una pregunta no encaja con el grupo." },
    { question: "¿Se puede jugar a Verdad o reto en pareja?", answer: "Sí, admite desde dos hasta doce jugadores. En pareja conviene empezar por el tono tranquilo o de risas y subir al atrevido (citas, ex y ligoteo suave) solo si apetece a los dos." },
    { question: "¿Cómo se reparten los turnos en el juego?", answer: "Por sorteo y sin repetir: todos juegan una vez por vuelta antes de que nadie repita, y en el cambio de vuelta nadie juega dos veces seguidas." },
  ],
};
