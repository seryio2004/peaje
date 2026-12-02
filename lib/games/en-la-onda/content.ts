import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "En la onda es un juego de escalas y pistas online gratis, sin registro y con un solo móvil. En cada turno aparece una escala entre dos extremos (como «cringe» y «aura») y un punto secreto que solo ve quien da la pista: esa persona dice una sola cosa en voz alta y el grupo coloca la aguja donde cree que está el objetivo. Se juega en cooperativo desde dos personas o por equipos desde cuatro.",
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
    { title: "Pista de nombres del grupo", text: "Las pistas solo pueden ser personas presentes. Funciona muy bien con escalas como «Main character ↔ NPC» o «Organiza el plan ↔ Aparece y ya», siempre en buen plan." },
    { title: "Pista en tres palabras", text: "La pista tiene que ser una frase de tres palabras exactas. Obliga a afinar y saca pistas inesperadas." },
    { title: "Sin móvil a la vista", text: "Para jugar sin pantalla, una persona dibuja la escala en un papel, marca el objetivo tapándolo con la mano y el grupo señala con un boli. Las escalas están en la lista completa." },
  ],
  faqs: [
    { question: "¿Cómo se juega a este juego de la aguja con escalas y pistas?", answer: "Quien da la pista mira el objetivo oculto en secreto, dice una única pista y tapa la diana. El resto mueve la aguja por la escala y fija su respuesta para sumar 4, 3 o 2 puntos según la cercanía. Gratis y con un solo móvil." },
    { question: "¿Se puede jugar a En la onda entre dos personas?", answer: "Sí. En modo cooperativo os turnáis dando la pista y moviendo la aguja para sumar puntos juntos y batir vuestro récord en 5, 8 o 10 rondas." },
    { question: "¿Qué pistas valen y cuáles están prohibidas?", answer: "Vale cualquier referencia concreta: una comida, un lugar, una película o alguien del grupo. No valen números, porcentajes ni sinónimos directos de los extremos de la escala." },
    { question: "¿Puede verse el objetivo mientras el grupo debate?", answer: "No. La diana solo aparece mientras la mira quien da la pista; al tapar desaparece por completo hasta que el grupo fija la aguja." },
    { question: "¿Cómo funciona la puntuación por equipos?", answer: "Al centro corresponden 4 puntos, 3 a las franjas contiguas y 2 a las exteriores. Además, el equipo rival puede sumar 1 punto si acierta si el objetivo real está a la izquierda o a la derecha de la aguja." },
  ],
};
