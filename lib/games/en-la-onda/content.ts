import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "En la onda va de comprobar si pensáis igual sin decirlo. El móvil enseña una escala entre dos extremos, por ejemplo de «cringe» a «aura», y un punto secreto que solo ve quien da la pista. Esa persona dice una sola cosa en voz alta y el resto mueve la aguja hasta donde cree que está el objetivo. Cuanto más cerca, más puntos. Se juega en cooperativo desde dos personas o por equipos desde cuatro.",
  setup: [
    "Abrid esta página en un solo móvil y escribid los nombres. El orden de la lista marca a quién le toca dar la pista.",
    "Elegid modo: cooperativo, para sumar entre todos y batir vuestro récord, o por equipos, con los nombres repartidos por orden (A, B, A, B…).",
    "En cooperativo, elegid 5, 8 o 10 rondas. Por equipos, a cuántos puntos se juega y si el rival puede robar un punto diciendo «izquierda» o «derecha».",
    "Marcad los tonos de las escalas: tranquilas para gente que se conoce poco, de risas para un grupo con confianza y atrevidas para hablar de citas y ex.",
  ],
  rules: [
    { title: "El objetivo secreto", text: "El móvil pasa a quien da la pista. Al tocar «Ver», solo esa persona ve el semicírculo con la diana: una franja de 4 puntos en el centro, rodeada de las de 3 y 2." },
    { title: "Una sola pista", text: "Dice en voz alta una cosa, persona, lugar o situación que, para ella, esté justo en ese punto de la escala. No vale decir números, porcentajes ni sinónimos de los extremos." },
    { title: "Tapar y entregar", text: "Pulsa «Tapar y dar el móvil al grupo». Desde ese momento la diana desaparece de la pantalla y quien ha dado la pista no puede añadir nada, ni con gestos." },
    { title: "Mover la aguja", text: "El resto debate y coloca la aguja con el deslizador o con los botones de ajuste fino. Cuando estéis de acuerdo, pulsad «Fijar la aguja»." },
    { title: "Izquierda o derecha", text: "Por equipos, si está activado, el equipo rival dice si cree que el objetivo está a la izquierda o a la derecha de la aguja. Si acierta, se lleva 1 punto." },
    { title: "Revelado y puntos", text: "Aparece la diana: 4 puntos si la aguja cae en el centro, 3 o 2 en las franjas de alrededor y 0 fuera. Después le toca dar la pista a la siguiente persona." },
    { title: "Final", text: "En cooperativo, la partida acaba tras las rondas elegidas y se compara con vuestro récord de la sesión. Por equipos, gana quien llegue antes a la meta con los mismos turnos jugados; si hay empate, se sigue." },
  ],
  tips: [
    { title: "Piensa en tu grupo, no en ti", text: "La mejor pista no es la más exacta, sino la que tu grupo colocaría donde tú quieres. Si todos conocéis a alguien del grupo que siempre llega tarde, úsalo." },
    { title: "Los extremos ayudan", text: "Cuando el objetivo está casi en un borde, busca algo que sea lo más extremo posible. Cuando está en el centro, busca algo que genere debate." },
    { title: "Debatid en voz alta", text: "El grupo puede discutir todo lo que quiera antes de fijar la aguja. Quien ha dado la pista se divierte más callado, mirando cómo se equivocan." },
    { title: "Si no sale nada, cambia", text: "Con «otra escala» sale una escala y un objetivo nuevos sin gastar turno. Mejor eso que dar una pista a medias." },
    { title: "Rival con estrategia", text: "Por equipos, el rival acierta más cuando la aguja se ha quedado en mitad de un debate largo: suele ser señal de que el equipo dudaba hacia un lado." },
  ],
  variants: [
    { title: "Pista de nombres del grupo", text: "Las pistas solo pueden ser personas presentes. Funciona de maravilla con escalas como «Main character ↔ NPC» o «Organiza el plan ↔ Aparece y ya», siempre en buen plan." },
    { title: "Pista en tres palabras", text: "La pista tiene que ser una frase de tres palabras exactas. Obliga a afinar y da respuestas muy creativas." },
    { title: "Sin móvil a la vista", text: "Para jugar sin pantalla, una persona dibuja la escala en un papel, marca el objetivo tapándolo con la mano y el grupo señala con un boli. Las escalas están en la lista completa." },
  ],
  faqs: [
    { question: "¿Se puede jugar a En la onda entre dos personas?", answer: "Sí. En el modo cooperativo os turnáis: uno da la pista y el otro mueve la aguja, y sumáis puntos juntos para batir vuestro récord en 5, 8 o 10 rondas." },
    { question: "¿Cómo se puntúa?", answer: "La diana tiene tres franjas: 4 puntos en el centro, 3 a cada lado y 2 un poco más allá. Si la aguja cae fuera, 0. Por equipos, el rival puede sumar 1 punto acertando si el objetivo está a la izquierda o a la derecha." },
    { question: "¿Qué tipo de pistas valen?", answer: "Cualquier cosa que se entienda: una comida, un lugar, una situación, un personaje o alguien del grupo. No valen números, porcentajes ni sinónimos de los extremos de la escala." },
    { question: "¿Puede verse el objetivo mientras el grupo adivina?", answer: "No. La diana solo existe en pantalla mientras la mira quien da la pista. Al tapar, desaparece y no vuelve hasta que el grupo fija la aguja." },
    { question: "¿Se guarda el récord?", answer: "El récord del grupo se recuerda mientras tengáis la página abierta, para que podáis jugar varias partidas seguidas. No se guarda nada al cerrarla." },
  ],
};
