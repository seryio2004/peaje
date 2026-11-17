import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "¿Qué prefieres? no tiene ganadores: tiene bandos. Dos opciones con su pega, una votación rápida y, de repente, media mesa defendiendo la montaña como si le fuera la vida en ello. Aquí cada voto es un toque en la pantalla y, al terminar, el móvil enseña el reparto para que la minoría tenga que explicarse.",
  setup: [
    "Elegid el tono: tranquilo para conoceros, risas para dilemas absurdos o atrevido para citas y ligoteo suave.",
    "Decidid cómo votáis: pasando el móvil para que cada cual toque su opción o a mano alzada, con una persona tocando por todos.",
    "No hace falta apuntar nombres: el voto es anónimo y solo cuenta cuántos hay en cada lado.",
  ],
  rules: [
    { title: "Leed el dilema", text: "En pantalla salen dos opciones grandes. Quien tenga el móvil las lee en voz alta, sin dar su opinión todavía." },
    { title: "Votad con un toque", text: "Cada persona toca la opción que prefiere, una sola vez. Si alguien se equivoca, «Quitar el último voto» lo deshace." },
    { title: "Mirad el reparto", text: "«Ver el reparto» enseña los votos y el porcentaje de cada opción, y si ha habido unanimidad, empate o un grupo partido en dos." },
    { title: "La minoría se explica", text: "Quien haya quedado en el lado pequeño tiene una frase para defenderse. En empate, habla primero quien leyó el dilema." },
    { title: "Siguiente dilema", text: "Pasad al siguiente. El contador de abajo lleva la cuenta de los dilemas votados y de cuántos han estado muy reñidos." },
  ],
  tips: [
    { title: "Votad antes de hablar", text: "Si alguien dice lo que va a elegir antes de votar, arrastra a los demás. Primero se toca, luego se discute." },
    { title: "Pedid el porqué", text: "La respuesta es lo de menos. Lo interesante es la razón, y muchas veces es una historia que nadie conocía." },
    { title: "En pareja, adivinad", text: "Antes de tocar, intentad adivinar qué va a elegir la otra persona. Es la forma más rápida de descubrir cuánto os conocéis." },
  ],
  variants: [
    { title: "Contra la mayoría", text: "Cada cual apunta en papel su elección. Quien queda en minoría suma un punto; al final, quien menos tiene es quien mejor lee al grupo." },
    { title: "El dilema imposible", text: "Cada cinco dilemas, alguien inventa uno propio con dos opciones igual de buenas o igual de malas. Gana el que deja el grupo más partido." },
    { title: "Cambio de bando", text: "Tras ver el reparto, la mayoría tiene treinta segundos para convencer a alguien de la minoría. Si lo consigue, se repite la votación." },
  ],
  faqs: [
    { question: "¿Se puede jugar a ¿Qué prefieres? entre dos personas?", answer: "Sí. Con dos, el reparto es casi siempre unanimidad o empate, así que lo divertido es adivinar la respuesta del otro antes de votar." },
    { question: "¿El voto es secreto?", answer: "Los recuentos se ocultan hasta pulsar «Ver el reparto», así nadie se deja llevar. Si pasáis el móvil, cada persona vota sin que los demás vean qué toca." },
    { question: "¿Qué pasa si no me gusta ninguna opción?", answer: "Esa es la gracia: hay que elegir la menos mala. Si un dilema no encaja con el grupo, pulsad «Saltar» y no volverá a salir en esta sesión." },
    { question: "¿Cuánto dura una partida?", answer: "Lo que queráis. Una tanda de diez dilemas con cinco personas dura unos diez minutos, contando las defensas de la minoría." },
  ],
};
