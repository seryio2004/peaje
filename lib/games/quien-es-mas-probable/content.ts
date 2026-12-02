import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "¿Quién es más probable? es un juego online de señalar entre amigos para jugar gratis, sin registro y con un solo móvil. Sale una situación en pantalla, el móvil marca la cuenta atrás y todos apuntan a la vez a quien ven más capaz de protagonizarla, con ranking opcional para ver quién acaba con más dedos encima.",
  setup: [
    "Sentaos de forma que todos os veáis las manos. Con el móvil en el centro basta; una persona lee en voz alta.",
    "Elegid el tono. Si hay gente que no se conoce mucho, empezad por tranquilo: son manías y costumbres que se pueden votar por intuición.",
    "Si queréis ranking, activad «Apuntar quién sale más señalado» y escribid los nombres. Hacen falta al menos tres personas.",
  ],
  rules: [
    { title: "Leed la situación", text: "Alguien lee la tarjeta: «¿Quién es más probable que se pierda siguiendo sus propias indicaciones?». Un momento para pensar, sin comentarios." },
    { title: "Cuenta atrás", text: "Pulsad el botón de cuenta atrás y, cuando salga el aviso de señalar, todos apuntan a la vez a una persona. No vale cambiar de dedo ni señalarse a uno mismo." },
    { title: "Recuento", text: "Quien recibe más dedos se lleva la ronda. Si lleváis ranking, tocad su nombre; si hay empate, pulsad «Empate o nadie claro»." },
    { title: "Derecho a réplica", text: "La persona elegida tiene unos segundos para defenderse o, si el grupo ha acertado, para contar la prueba." },
    { title: "Siguiente pregunta", text: "Sale otra situación. Cuando queráis parar, «Terminar partida» ordena a todos por rondas ganadas, con un ejemplo de cada uno." },
  ],
  tips: [
    { title: "Votad situaciones, no defectos", text: "Las preguntas de la web hablan de despistes, manías y costumbres. Si improvisáis alguna, que no apunte a algo que a alguien le duela." },
    { title: "Con gente nueva", text: "Quien no conoce a nadie puede votar por la primera impresión. Suele dar los resultados más divertidos, siempre que la situación sea amable." },
    { title: "Ojo con los votos en bloque", text: "Si siempre gana la misma persona, cambiad de tono o saltad preguntas: el ranking es una broma, no un veredicto." },
  ],
  variants: [
    { title: "Pronóstico con puntos", text: "Antes de la cuenta atrás, cada cual dice en voz baja quién cree que va a ganar. Quien acierta, suma un punto apuntado en papel." },
    { title: "Votación con los ojos cerrados", text: "Para grupos tímidos: todos cierran los ojos al señalar y solo quien lee mira el resultado y lo anuncia." },
    { title: "Dos finalistas", text: "Si hay empate, las dos personas empatadas tienen diez segundos cada una para convencer al grupo, y se vuelve a votar solo entre ellas." },
  ],
  faqs: [
    { question: "¿Cómo se juega a ¿Quién es más probable? online con amigos?", answer: "Leed en voz alta la situación que sale en el móvil, pulsad la cuenta atrás y señalad todos a la vez al terminar el «3, 2, 1». Es gratis, sin registro y basta un solo móvil en el centro." },
    { question: "¿Hace falta conocerse para jugar a este juego de señalar?", answer: "Ayuda mucho con amigos de confianza, pero con gente nueva funciona bien el tono tranquilo: son costumbres y manías que se pueden votar por intuición sin saber nada íntimo." },
    { question: "¿Para qué sirve la cuenta atrás del móvil?", answer: "Para que todos señalen en el mismo segundo. Si se vota de uno en uno, el grupo se deja arrastrar por el primero que habla y se pierde la sorpresa." },
    { question: "¿Cómo funciona el ranking y cuántos jugadores caben?", answer: "El ranking es opcional: apuntáis los nombres y tocáis a quien recibe más dedos en cada ronda. Funciona desde tres personas y sin límite superior; con cinco o más los votos dan más juego." },
    { question: "¿Qué hacemos si una pregunta incomoda a alguien?", answer: "Pulsad «Saltar» y pasa a la siguiente tarjeta sin repetirla en esa sesión. Nadie tiene que justificar por qué prefiere no votarla." },
  ],
};
