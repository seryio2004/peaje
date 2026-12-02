import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "Aquí podéis jugar a Yo nunca online con amigos gratis, sin registro y con un solo móvil: 240 frases originales en tres tonos que no se repiten hasta acabar el mazo. El juego funciona por confesión, no por pregunta: sale una frase y quien sí lo haya hecho lo reconoce bajando un dedo o en el marcador opcional.",
  setup: [
    "Elegid el tono antes de sacar la primera frase: tranquilo si hay gente nueva, risas para vergüenzas pequeñas y atrevido solo si todo el grupo tiene confianza.",
    "Decidid cómo lleváis la cuenta: con los cinco dedos de una mano o con el marcador de «yo sí» de la web, apuntando los nombres.",
    "Poned el móvil en el centro o que lo lea una persona en voz alta. No hace falta pasarlo: nadie tiene que ver nada en secreto.",
  ],
  rules: [
    { title: "Se lee la frase", text: "Quien tenga el móvil lee la tarjeta en voz alta, por ejemplo «Yo nunca he dicho “ya salgo” con el pijama todavía puesto»." },
    { title: "Quien lo haya hecho, lo reconoce", text: "Baja un dedo o toca su nombre en el marcador. Si nadie se da por aludido, la frase pasa sin más." },
    { title: "La historia es voluntaria", text: "Quien reconoce algo puede contar qué pasó, pero no está obligado. Decir «sí, y no pienso explicarlo» también vale." },
    { title: "Siguiente frase", text: "Con «Siguiente» sale otra; «Saltar» descarta una que no encaja con el grupo y «Anterior» vuelve atrás si alguien no la oyó." },
    { title: "Fin de la ronda", text: "Jugando con dedos, termina cuando alguien se queda sin ninguno. Si no, cuando queráis: «Terminar partida» cuenta las frases que han salido y, con marcador, quién acumula más «yo sí»." },
  ],
  tips: [
    { title: "Saltad sin culpa", text: "Si una frase solo puede referirse a una persona de la mesa, saltadla. El juego va de reconocer cosas, no de señalar a nadie." },
    { title: "Mezclad tonos", text: "Tranquilo y risas juntos dan un ritmo cómodo: una frase para contar algo y otra para reírse de uno mismo." },
    { title: "Una pregunta de seguimiento, como mucho", text: "Si alguien cuenta una historia, una pregunta para tirar del hilo está bien. Un interrogatorio, no." },
    { title: "Las que mejor funcionan", text: "Las frases que han hecho la mitad del grupo, más o menos. Si nadie baja el dedo o lo bajan todos, no hay conversación." },
  ],
  variants: [
    { title: "Quien menos, explica", text: "Al terminar la partida, quien tenga menos «yo sí» cuenta una anécdota que no haya salido. Así el que ha confesado menos también participa." },
    { title: "Frase propia cada cinco", text: "Cada cinco tarjetas, la persona de turno inventa una frase propia. Vale cualquier cosa que no haya hecho ella misma." },
    { title: "Por parejas", text: "En grupos grandes, jugad por parejas: la pareja suma un «yo sí» si cualquiera de los dos lo ha hecho, y deben ponerse de acuerdo en quién lo cuenta." },
  ],
  faqs: [
    { question: "¿Cómo se juega a Yo nunca online con un solo móvil?", answer: "Elegís el tono, pulsáis «Sacar la primera frase» y alguien la lee en voz alta. Quien la haya hecho lo reconoce bajando un dedo o tocando su nombre en el marcador opcional. Es gratis y funciona en el navegador sin registro." },
    { question: "¿Son frases o preguntas en Yo nunca nunca?", answer: "Son afirmaciones que empiezan por «Yo nunca he…», aunque mucha gente las busca como preguntas de Yo nunca. Nadie tiene que interrogar a nadie: basta con reconocer si te ha pasado." },
    { question: "¿Cómo puedo saltarme una frase que no encaja?", answer: "Pulsad «Saltar» para pasar a otra tarjeta al instante. Y si alguien prefiere no reconocer algo ni contar la historia, tampoco tiene que dar explicaciones." },
    { question: "¿Se repiten las frases al jugar online?", answer: "No hasta que se acaben las del tono elegido. La web recuerda en esta pestaña las que ya han salido, así que si recargáis o cambiáis de tono primero salen las nuevas." },
    { question: "¿Qué tiene el tono atrevido?", answer: "Citas, ligoteo, ex y mensajes que mejor no haber enviado. Es vergüenza ligera para adultos, sin nada explícito, y conviene usarlo solo si todo el grupo está cómodo." },
    { question: "¿Cuántas personas pueden jugar a Yo nunca?", answer: "Desde tres amigos y sin límite superior. Con más de diez, el marcador sigue funcionando, pero conviene que una sola persona lea y toque los nombres para mantener el ritmo." },
  ],
};
