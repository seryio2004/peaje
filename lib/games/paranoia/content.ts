import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "Paranoia es el juego de la pregunta que solo ve una persona. El móvil le enseña en secreto algo como «¿Quién de aquí tendría la villain era más corta?», la tapa y responde en voz alta con un nombre del grupo. Después, una moneda decide si la pregunta se revela o se queda en secreto para siempre. La persona nombrada puede gastar un comodín para obligar a descubrirla.",
  setup: [
    "Sentaos en corro y abrid esta página en un solo móvil. Hacen falta al menos tres personas.",
    "Escribid los nombres: el orden de la lista es el orden en el que se lee la pregunta.",
    "Elegid el tono de las preguntas: de risas, atrevidas (ligoteo, citas y ex, nunca nada explícito) o las dos.",
    "Decidid cuántos comodines tiene cada persona por partida: ninguno, uno o dos.",
  ],
  rules: [
    { title: "Pregunta en secreto", text: "El móvil pasa a quien le toca. Al tocar «Leer la pregunta», solo esa persona la ve. Todas se responden con el nombre de alguien del grupo." },
    { title: "Tapar y responder", text: "Pulsa «Tapar y decir el nombre»: la pregunta desaparece de la pantalla y dice en voz alta un nombre de los presentes, sin explicar nada." },
    { title: "Marcar el nombre", text: "En el móvil se marca a quién ha nombrado. No vale nombrarse a uno mismo." },
    { title: "La moneda", text: "El móvil lanza una moneda al azar. Si sale cara, la pregunta se enseña a todo el grupo. Si sale cruz, se queda en secreto y nadie la vuelve a ver." },
    { title: "El comodín", text: "Si sale cruz, la persona nombrada puede gastar uno de sus comodines para obligar a revelar la pregunta. Cuando se le acaban, toca quedarse con la duda." },
    { title: "Siguiente turno", text: "El móvil pasa a la siguiente persona de la lista. Quien no quiera responder puede pulsar «Paso este turno» o pedir otra pregunta, sin dar explicaciones." },
  ],
  tips: [
    { title: "Cara de póquer", text: "La gracia está en no delatar la pregunta con la cara. Di el nombre con calma, aunque por dentro te estés riendo." },
    { title: "Nombres repartidos", text: "Si una persona sale siempre, cambiad al tono de risas o repartid más. El juego es divertido cuando todos acaban nombrados alguna vez." },
    { title: "Comodín en el momento justo", text: "El comodín vale más cuando la reacción de quien ha respondido es sospechosa. Gastarlo a la primera deja sin munición para el resto de la partida." },
    { title: "Cero dramas", text: "Las preguntas son para reírse, no para señalar a nadie. Si alguna no encaja con vuestro grupo, pedid otra: no se gasta turno." },
  ],
  variants: [
    { title: "Sin moneda", text: "Para un grupo con mucha confianza: la pregunta solo se revela si quien la ha leído quiere contarla. La intriga dura más." },
    { title: "Paranoia por susurro", text: "Sin móvil: una persona susurra una pregunta a la de su derecha, que responde en voz alta. Se decide con una moneda real si se cuenta la pregunta." },
    { title: "Ronda de revancha", text: "Quien más veces ha sido nombrado elige el tono de la siguiente ronda y empieza leyendo." },
  ],
  faqs: [
    { question: "¿Cómo se juega a Paranoia con un solo móvil?", answer: "Una persona lee la pregunta en secreto, la tapa y responde en voz alta con un nombre. El grupo marca el nombre y el móvil lanza una moneda: cara, se revela la pregunta; cruz, se queda en secreto." },
    { question: "¿Las preguntas de Paranoia son ofensivas?", answer: "No. Son de risas o de ligoteo suave: villain eras, primeras citas, crush y ex. Ninguna habla del físico, el origen, la salud ni nada que pueda hacer daño a la persona nombrada." },
    { question: "¿Para qué sirve el comodín?", answer: "Si sale cruz, la persona nombrada puede gastar un comodín para obligar a revelar la pregunta. Cada persona tiene los que elijáis al empezar: ninguno, uno o dos por partida." },
    { question: "¿Se puede ver después la pregunta que quedó en secreto?", answer: "No. Cuando sale cruz y nadie gasta comodín, la pregunta no vuelve a aparecer y la partida no la guarda en ningún sitio. Al final solo se muestran las que se revelaron." },
    { question: "¿Cuántos jugadores hacen falta?", answer: "Tres como mínimo, para que siempre haya a quién nombrar. Entre cuatro y diez es lo ideal; con más, el turno tarda en volver a cada persona." },
  ],
};
