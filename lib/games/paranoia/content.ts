import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "Paranoia es el juego de preguntas secretas online con moneda para jugar gratis, sin registro y con un solo móvil. Una persona lee a solas una pregunta del estilo «¿Quién de aquí tendría la villain era más corta?», la tapa y responde en voz alta con el nombre de alguien del grupo. Después el móvil lanza una moneda: si sale cara se revela la pregunta y si sale cruz queda en secreto, salvo que la persona nombrada gaste un comodín.",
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
    { question: "¿Cómo se juega a Paranoia online con un solo móvil y moneda?", answer: "Quien tiene el turno lee la pregunta en secreto, la tapa y dice en voz alta el nombre de alguien del grupo. Se marca ese nombre y el móvil tira una moneda: cara revela la pregunta; cruz la deja en secreto. Gratis y sin registro." },
    { question: "¿Las preguntas de Paranoia incomodan o señalan defectos?", answer: "No. Las 150 preguntas son de risas o de ligoteo ligero (citas, crush, villain eras y despistes). Ninguna trata sobre el físico, la salud, el origen ni nada que pueda herir a quien sale nombrado." },
    { question: "¿Para qué sirven los comodines en el juego de la pregunta secreta?", answer: "Cuando sale cruz, la persona nombrada puede gastar uno de sus comodines (cero, uno o dos por partida) para obligar a revelar la pregunta." },
    { question: "¿Se puede ver después una pregunta que quedó en secreto?", answer: "No. Si sale cruz y no se usa comodín, la pregunta desaparece y no se guarda en ningún sitio. Al terminar solo se repasan las preguntas reveladas." },
    { question: "¿Cuántos jugadores hacen falta para jugar a Paranoia?", answer: "Tres como mínimo para tener siempre a quién nombrar; entre cuatro y diez es lo más ágil con un solo móvil." },
  ],
};
