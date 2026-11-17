import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "La bomba es un juego rápido de categorías con una mecha oculta. Sale una categoría, quien tiene el móvil dice una palabra que encaje y lo pasa. El tic-tac se acelera, pero nadie sabe cuánto queda: cuando explota, pierde quien lo tenga en la mano. Una ronda dura menos de un minuto y se aprende en diez segundos.",
  setup: [
    "Sentaos en corro, lo bastante cerca para pasaros el móvil en la mano sin levantaros.",
    "Escribid los nombres (tres como mínimo), elegid el tipo de categorías y la mecha: corta, normal o larga.",
    "Decidid cómo se pierde: por vidas, hasta que quede una sola persona, o por puntos negativos durante un número fijo de rondas.",
  ],
  rules: [
    { title: "Enciende y di", text: "Quien empieza pulsa «Encender la mecha», dice en voz alta una palabra que encaje en la categoría y pasa el móvil a su izquierda." },
    { title: "Sin repetir", text: "No vale repetir una palabra ya dicha en la ronda. Si alguien repite o dice algo que no encaja, el grupo le devuelve el móvil hasta que diga otra." },
    { title: "La explosión", text: "La mecha dura un tiempo al azar dentro del rango elegido. Al explotar, la pantalla se pone roja, vibra y suena la explosión si el sonido está activado." },
    { title: "Quién pierde", text: "El grupo marca en pantalla quién tenía el móvil. Pierde una vida o suma una explosión, según el modo, y empieza la ronda siguiente." },
    { title: "Siguiente categoría", text: "Cada ronda trae una categoría nueva sin repetir. Si no os convence, pulsad «Otra categoría» antes de encender la mecha." },
  ],
  tips: [
    { title: "Ten dos palabras listas", text: "Mientras el móvil da la vuelta, piensa dos respuestas: si alguien dice la tuya, tienes otra y no pierdes segundos." },
    { title: "El tic-tac engaña", text: "El ritmo se acelera con el tiempo que lleva encendida, no con lo que le queda. Puede explotar con un tic-tac lento y aguantar con uno rapidísimo." },
    { title: "Pasar de verdad", text: "El móvil se entrega en la mano, sin lanzarlo. Una regla sencilla para que no acabe en el suelo cuando suena la explosión." },
    { title: "Elige la mecha según el grupo", text: "Con muchos jugadores, la mecha larga deja que el móvil dé varias vueltas. Con tres o cuatro, la corta mantiene la tensión." },
  ],
  variants: [
    { title: "Sílabas", text: "En lugar de la categoría, el grupo elige una sílaba («tra», «mon», «ble») y hay que decir palabras que la contengan." },
    { title: "Abecedario", text: "Cada respuesta tiene que empezar por la letra siguiente a la de la persona anterior. Cuando el grupo se atasca, la mecha hace el resto." },
    { title: "Por parejas", text: "Con grupos grandes, jugad por parejas que comparten vidas: cualquiera de los dos puede responder cuando el móvil llega a la pareja." },
  ],
  faqs: [
    { question: "¿Cuánto dura cada ronda de La bomba?", answer: "Depende de la mecha que elijáis: corta (10 a 30 segundos), normal (20 a 60) o larga (40 a 90). Dentro de ese rango, el momento exacto es al azar y no aparece en la pantalla." },
    { question: "¿Se puede saber cuándo va a explotar?", answer: "No. El tic-tac se acelera solo según el tiempo que lleva encendida, igual en todas las rondas, así que no da pistas sobre el momento real de la explosión." },
    { question: "¿Qué pasa si alguien dice una palabra que no vale?", answer: "El grupo decide en el momento. Si no vale, esa persona tiene que decir otra antes de pasar el móvil, y la mecha sigue corriendo." },
    { question: "¿Se puede jugar sin sonido?", answer: "Sí. Desactivad el sonido en los ajustes: la explosión se ve porque la pantalla entera cambia a rojo y, en los móviles que lo permiten, vibra." },
    { question: "¿Cuántos jugadores hacen falta?", answer: "Tres como mínimo. Con más de diez, el móvil tarda en volver a cada persona; podéis jugar por parejas o hacer dos corros." },
  ],
};
