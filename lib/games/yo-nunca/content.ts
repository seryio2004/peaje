import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "Yo nunca funciona por confesión, no por pregunta: sale una frase y cada cual decide si se da por aludido. Aquí el móvil pone las frases (240, en tres tonos, sin repetir hasta agotarlas) y vosotros ponéis las caras de culpabilidad. Se aprende en diez segundos y sirve igual para amigos de siempre que para gente que acaba de conocerse.",
  setup: [
    "Elegid el tono antes de sacar la primera frase: tranquilo si hay gente nueva, risas para vergüenzas pequeñas y atrevido solo si todo el grupo tiene confianza.",
    "Decidid cómo lleváis la cuenta: con los cinco dedos de una mano o con el marcador de «yo sí» de la web, apuntando los nombres.",
    "Poned el móvil en el centro o que lo lea una persona en voz alta. No hace falta pasarlo: nadie tiene que ver nada en secreto.",
  ],
  rules: [
    { title: "Se lee la frase", text: "Quien tenga el móvil lee la tarjeta en voz alta, por ejemplo «Yo nunca he buscado las gafas llevándolas puestas»." },
    { title: "Quien lo haya hecho, lo reconoce", text: "Baja un dedo o toca su nombre en el marcador. Si nadie se da por aludido, la frase pasa sin más." },
    { title: "La historia es voluntaria", text: "Quien reconoce algo puede contar qué pasó, pero no está obligado. Decir «sí, y no pienso explicarlo» también vale." },
    { title: "Siguiente frase", text: "Con «Siguiente» sale otra; «Saltar» descarta una que no encaja con el grupo y «Anterior» vuelve atrás si alguien no la oyó." },
    { title: "Fin de la ronda", text: "Jugando con dedos, termina cuando alguien se queda sin ninguno. Con el marcador, cuando queráis: «Ver el marcador» enseña quién acumula más «yo sí»." },
  ],
  tips: [
    { title: "Saltad sin culpa", text: "Si una frase solo puede referirse a una persona de la mesa, saltadla. El juego va de reconocer cosas, no de señalar a nadie." },
    { title: "Mezclad tonos", text: "Tranquilo y risas juntos dan un ritmo cómodo: una frase para contar algo y otra para reírse de uno mismo." },
    { title: "Una pregunta de seguimiento, como mucho", text: "Si alguien cuenta una historia, una pregunta para tirar del hilo está bien. Un interrogatorio, no." },
    { title: "Las que mejor funcionan", text: "Las frases que han hecho la mitad del grupo, más o menos. Si nadie baja el dedo o lo bajan todos, no hay conversación." },
  ],
  variants: [
    { title: "Quien menos, explica", text: "Al ver el marcador, quien tenga menos «yo sí» cuenta una anécdota que no haya salido. Así el que ha confesado menos también participa." },
    { title: "Frase propia cada cinco", text: "Cada cinco tarjetas, la persona de turno inventa una frase propia. Vale cualquier cosa que no haya hecho ella misma." },
    { title: "Por parejas", text: "En grupos grandes, jugad por parejas: la pareja suma un «yo sí» si cualquiera de los dos lo ha hecho, y deben ponerse de acuerdo en quién lo cuenta." },
  ],
  faqs: [
    { question: "¿Cómo se juega a Yo nunca con el móvil?", answer: "Elegís el tono, pulsáis «Sacar la primera frase» y alguien la lee en voz alta. Quien la haya hecho lo reconoce, con un dedo o tocando su nombre en el marcador, y se pasa a la siguiente." },
    { question: "¿Se repiten las frases?", answer: "No hasta que se acaben las del tono elegido. La web recuerda en esta pestaña las que ya han salido, así que si recargáis o cambiáis de tono primero salen las nuevas." },
    { question: "¿Qué tiene el tono atrevido?", answer: "Citas, ligoteo, ex y mensajes que mejor no haber enviado. Es vergüenza ligera para adultos, sin nada explícito, y conviene usarlo solo si todo el grupo está cómodo." },
    { question: "¿Hay que contar la historia?", answer: "No. Reconocerlo es suficiente y cualquiera puede callarse los detalles. Las mejores rondas salen cuando contar es una opción, no una obligación." },
    { question: "¿Cuántas personas pueden jugar?", answer: "Desde tres. Con más de diez, el marcador sigue funcionando, pero conviene que una sola persona lea y toque los nombres para no eternizar cada frase." },
  ],
};
