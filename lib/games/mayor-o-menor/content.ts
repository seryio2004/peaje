import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "Mayor o menor exprés es un juego de cartas online gratis con baraja francesa: ves una carta de referencia y adivinas si la siguiente será mayor o menor. Cada acierto alarga tu racha y el primer fallo la corta; la baraja de 52 cartas se mezcla sola y vuelve a mezclarse al agotarse, para jugar solo con tu récord o por turnos con un solo móvil.",
  setup: [
    "Elige «Jugar solo» para perseguir tu récord, que se guarda en este móvil, o «Por turnos» para competir con el grupo.",
    "Por turnos, escribid los nombres (de 2 a 8) y elegid cuántas vueltas jugáis: en cada vuelta cada persona juega una racha.",
    "Sin móvil también se juega: una baraja francesa sin comodines, mezclada, con la primera carta boca arriba como referencia.",
  ],
  rules: [
    { title: "Predice", text: "Antes de ver la siguiente carta, elige si será mayor o menor que la de referencia." },
    { title: "Valores", text: "El 2 es la carta más baja y el as la más alta: J = 11, Q = 12, K = 13 y A = 14. El palo no cuenta." },
    { title: "Empate es fallo", text: "Si sale una carta del mismo valor, cuenta como fallo, dijeras mayor o menor." },
    { title: "Racha", text: "Si aciertas, la carta nueva pasa a ser la referencia y sigues. Al fallar, la carta que te ha cortado la racha es la primera referencia del siguiente turno." },
    { title: "Ranking por turnos", text: "Cuenta la mejor racha de cada persona. Tras la última vuelta, gana quien tenga la más larga; si hay empate, se comparte el puesto." },
  ],
  tips: [
    { title: "Lee los extremos", text: "Con un 2 o un 3 de referencia, di mayor; con una K o un as, menor. El riesgo de verdad está entre el 6 y el 10." },
    { title: "Cuenta lo que ha salido", text: "Las cartas no vuelven al mazo hasta que se acaba. Si han salido muchas altas, las bajas ganan peso: el contador del mazo te dice cuántas quedan." },
    { title: "El 8 es la moneda al aire", text: "Con un 8 y la baraja entera, mayor y menor tienen 24 cartas a favor cada uno. Ahí decide lo que recuerdes de las cartas anteriores." },
    { title: "Turnos cortos para grupos", text: "Con seis u ocho personas, una vuelta basta: cada racha dura menos de un minuto y nadie se queda esperando." },
  ],
  variants: [
    { title: "Racha compartida", text: "Todo el grupo decide cada carta por votación a mano alzada. ¿Hasta dónde llegáis juntos antes del primer fallo?" },
    { title: "Anuncia tu racha", text: "Antes de su turno, cada persona anuncia cuántas cartas va a acertar. Si lo consigue, suma un punto extra en vuestra libreta." },
    { title: "As bajo", text: "Para cambiar las cuentas, jugad con el as como carta más baja. Hay que hacerlo en una baraja de verdad: la web lo trata siempre como alto." },
  ],
  faqs: [
    { question: "¿Cómo se juega a Mayor o menor con baraja francesa?", answer: "Empiezas con una carta visible y predices si la siguiente tendrá valor mayor o menor. El 2 es la carta más baja y el as la más alta (vale 14); el palo no importa y el juego es gratis y sin registro." },
    { question: "¿Qué pasa si sale la misma carta al adivinar?", answer: "Un empate cuenta como fallo, dijeras mayor o menor. Con la baraja francesa entera, quedan tres cartas del mismo valor que pueden cortar la racha." },
    { question: "¿Dónde se guarda mi récord de Mayor o menor online?", answer: "Solo en tu navegador mediante almacenamiento local, sin cuentas ni servidores. Si borras los datos del sitio, el récord vuelve a cero." },
    { question: "¿Cuántos pueden jugar por turnos y en qué se diferencia de El Peaje?", answer: "De 2 a 8 personas con un solo móvil, con ranking de mejores rachas. Mayor o menor exprés es una racha sin final; El Peaje añade preguntas de color y palo, retrocesos y peajes." },
  ],
};
