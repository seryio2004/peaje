import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "El Peaje es un juego de cartas con peajes gratis y sin registro para jugar online con un solo móvil. Predice la siguiente carta de la baraja francesa: si aciertas, avanzas por la ruta; si fallas, retrocedes, y al cruzar un peaje toca cumplir lo acordado por el grupo, solo, en pareja o con hasta ocho personas.",
  setup: [
    "Abrid la partida en un móvil que todos puedan ver. No hace falta baraja física: la web mezcla las 52 cartas.",
    "Elegid jugadores, modo y dificultad. Para aprender, Clásico en Fácil; para grupos de 3 a 8, La patata.",
    "Acordad qué significa cruzar un peaje antes de repartir: un punto, una pregunta breve o un reto que decida el grupo.",
  ],
  rules: [
    { title: "Mira la referencia", text: "La partida empieza con una carta visible. Es la primera referencia para decidir qué saldrá después." },
    { title: "Mayor o menor", text: "Predice si la siguiente carta tendrá un valor mayor o menor. El as es la carta más alta y un empate cuenta como fallo." },
    { title: "Color, forma y palo", text: "Las siguientes preguntas piden roja o negra, redonda o picuda (según la dificultad) y, al final, el palo exacto." },
    { title: "Avanza o retrocede", text: "Un acierto te hace avanzar por la ruta. Un fallo suma al marcador y te devuelve a la pregunta anterior." },
    { title: "Cruza el peaje", text: "Cada vez que atraviesas un peaje, en cualquier dirección, cumples lo acordado y lo confirmas para seguir." },
  ],
  tips: [
    { title: "Aprovecha las cartas extremas", text: "Con un 2 de referencia, menor es imposible; con un as, mayor. Con cartas centrales, recuerda lo que ya ha salido." },
    { title: "Peajes cortos", text: "Un buen peaje dura menos de un minuto y se cumple en la mesa. Si alguien prefiere pasar, se respeta y se sigue." },
    { title: "Un modo para cada grupo", text: "Turnos rápidos para dos personas, Cooperativo para decidir en equipo y Por puntos para comparar partidas." },
  ],
  faqs: [
    { question: "¿Cuántas personas pueden jugar a El Peaje?", answer: "De una a ocho. Hay modos para una persona, para dos con turnos y La patata, pensada para grupos de 3 a 8 que comparten un móvil." },
    { question: "¿Necesito descargar algo?", answer: "No. El Peaje se juega en el navegador del móvil o del ordenador, sin cuenta ni instalación." },
    { question: "¿Qué pasa al cruzar un peaje?", answer: "La partida se detiene hasta que lo confirmáis. Lo que significa el peaje lo decide el grupo antes de empezar: puntos, preguntas o retos breves." },
    { question: "¿Cuánto dura una partida?", answer: "Entre cinco y veinte minutos según la dificultad y los fallos. Fácil tiene tres preguntas y un peaje; Difícil, cuatro preguntas y dos peajes." },
  ],
};
