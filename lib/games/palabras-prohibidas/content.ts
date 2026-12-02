import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "Palabras prohibidas es un juego de palabras prohibidas online por equipos para jugar gratis, sin registro y con un solo móvil. Tienes que describir una palabra a tu equipo antes de que acabe el tiempo sin decir ninguna de las cinco palabras vetadas de la tarjeta. El móvil lleva la cuenta atrás, reparte las 150 tarjetas sin repetir y apunta el marcador.",
  setup: [
    "Formad de 2 a 4 equipos con nombre y sentaos alternando: así quien describe siempre tiene al lado a alguien del otro equipo.",
    "Elegid el tiempo por turno (45, 60 o 90 segundos), cuántos pases hay y cómo termina: a un número de puntos o tras unas rondas.",
    "Cuando le toque a un equipo, el móvil espera boca abajo. Quien describe lo coge, pulsa «Empezar turno» y la primera tarjeta aparece en ese momento.",
  ],
  rules: [
    { title: "Describe contrarreloj", text: "Durante el turno, una persona describe tantas tarjetas como pueda y su equipo intenta adivinarlas en voz alta." },
    { title: "Sin decir las prohibidas", text: "No se puede decir la palabra de la tarjeta, ninguna de las cinco prohibidas ni partes o derivados de ellas. Tampoco vale señalar objetos, hacer mímica o traducir." },
    { title: "Botones del turno", text: "«Acierto» suma un punto y saca otra tarjeta. «Prohibida dicha» resta un punto: la pulsa quien describe o el rival que vigila. «Pasar» no puntúa y tiene un límite por turno." },
    { title: "Fin del turno", text: "Al acabar el tiempo suena una alarma, vibra el móvil y aparece el resumen. La tarjeta que estaba en pantalla no cuenta. El móvil pasa al siguiente equipo." },
    { title: "Fin de la partida", text: "Se comprueba al cerrar cada ronda, para que todos los equipos jueguen los mismos turnos. Si dos equipos empatan en cabeza, se juega otra ronda de desempate." },
  ],
  tips: [
    { title: "Empieza por la categoría", text: "«Es un animal», «es algo de la cocina»: centra a tu equipo en dos palabras antes de entrar en detalles." },
    { title: "Usa frases para completar", text: "«Más vale tarde que…» o «Quien mucho abarca…» sacan palabras de refranes y canciones sin rozar las prohibidas." },
    { title: "Pasa pronto", text: "Si en diez o quince segundos no avanzáis, gasta un pase. Con un minuto da tiempo a cinco o seis tarjetas si no os atascáis." },
    { title: "Rotad dentro del equipo", text: "Que describa una persona distinta en cada turno de vuestro equipo. Quien adivina mucho no siempre describe bien, y al revés." },
  ],
  variants: [
    { title: "Solo mímica", text: "Una ronda en la que no se puede hablar. Las prohibidas dejan de importar; los aciertos se marcan igual." },
    { title: "Una sola palabra", text: "Ronda final: quien describe solo puede decir una palabra por tarjeta. Pasar se vuelve casi obligatorio." },
    { title: "Sin pases", text: "Para grupos con experiencia: poned los pases a cero. Cada tarjeta difícil hay que sacarla como sea." },
    { title: "Con tarjetas en papel", text: "Si no queréis usar el móvil, tenéis las 150 tarjetas en una lista para leerlas o copiarlas, y un reloj de cocina hace de cuenta atrás." },
  ],
  faqs: [
    { question: "¿Cuántos jugadores hacen falta para jugar a Palabras prohibidas por equipos?", answer: "Cuatro como mínimo, en dos equipos de dos. Funciona con doce o más usando un solo móvil, gratis y sin registro; con muchos, haced tres o cuatro equipos para que los turnos lleguen antes." },
    { question: "¿Qué cuenta como decir una palabra prohibida?", answer: "Decirla entera, una parte reconocible o un derivado: si «cocina» está prohibida, «cocinero» también. Lo decide el rival que vigila, y se pulsa «Prohibida dicha»." },
    { question: "¿Se pierden puntos al pasar una tarjeta?", answer: "No. Pasar no suma ni resta, pero tiene límite: elegís de cero a tres pases por turno al preparar la partida." },
    { question: "¿Qué pasa si se acaba el tiempo a mitad de una tarjeta?", answer: "Esa tarjeta no cuenta para nadie y no vuelve a salir hasta que se hayan usado todas. El turno termina y el móvil pasa al siguiente equipo." },
    { question: "¿Cuándo termina la partida de Palabras prohibidas online?", answer: "Al cerrar la ronda en la que un equipo llega a los puntos acordados (10, 20 o 30) o tras el número de rondas elegido. También podéis terminarla a mano entre turnos." },
  ],
};
