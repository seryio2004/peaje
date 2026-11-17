import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "En ¿Quién es más probable? nadie confiesa nada: es el grupo el que decide por ti. Se lee una situación, el móvil marca la cuenta atrás y todos señalan a la vez. La gracia está en los votos que nadie esperaba y en la defensa improvisada de quien acaba con cinco dedos encima.",
  setup: [
    "Sentaos de forma que todos os veáis las manos. Con el móvil en el centro basta; una persona lee en voz alta.",
    "Elegid el tono. Si hay gente que no se conoce mucho, empezad por tranquilo: son manías y costumbres que se pueden votar por intuición.",
    "Si queréis ranking, activad «Apuntar quién sale más señalado» y escribid los nombres. Hacen falta al menos tres personas.",
  ],
  rules: [
    { title: "Leed la situación", text: "Alguien lee la tarjeta: «¿Quién es más probable que se pierda siguiendo sus propias indicaciones?». Un momento para pensar, sin comentarios." },
    { title: "Cuenta atrás", text: "Pulsad «3, 2, 1… ¡a señalar!». En «¡Señalad!» todos apuntan a la vez a una persona. No vale cambiar de dedo ni señalarse a uno mismo." },
    { title: "Recuento", text: "Quien recibe más dedos se lleva la ronda. Si lleváis ranking, tocad su nombre; si hay empate, pulsad «Empate o nadie claro»." },
    { title: "Derecho a réplica", text: "La persona elegida tiene unos segundos para defenderse o, si el grupo ha acertado, para contar la prueba." },
    { title: "Siguiente pregunta", text: "Sale otra situación. Al final, «Ver el ranking» ordena a todos por rondas ganadas, con un ejemplo de cada uno." },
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
    { question: "¿Hace falta conocerse para jugar?", answer: "Ayuda mucho. Con gente nueva, usad el tono tranquilo: las preguntas tratan de costumbres y gustos que se pueden votar por intuición sin conocer a nadie a fondo." },
    { question: "¿Para qué sirve la cuenta atrás?", answer: "Para que todos señalen a la vez. Si se vota de uno en uno, la gente se deja llevar por lo que han dicho los demás y se pierde la sorpresa." },
    { question: "¿Cómo funciona el ranking?", answer: "Es opcional. Apuntáis los nombres y, tras cada recuento, tocáis a quien ha recibido más dedos. Al terminar se ve quién ha ganado más rondas, con empates compartidos." },
    { question: "¿Cuántos jugadores hacen falta?", answer: "Desde tres, aunque con cinco o más las votaciones tienen más gracia. Con grupos muy grandes, que una sola persona lleve el ranking." },
    { question: "¿Qué hago si una pregunta incomoda a alguien?", answer: "Pulsad «Saltar»: esa tarjeta no vuelve a salir en la sesión mientras queden otras. Nadie tiene que justificar por qué prefiere no votarla." },
  ],
};
