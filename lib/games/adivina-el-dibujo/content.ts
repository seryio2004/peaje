import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "Quien dibuja ve una palabra en secreto, por ejemplo «Paraguas» o «Pagar el pato», y la dibuja con el dedo en la pantalla mientras el resto mira el móvil y grita respuestas. Hay un minuto por turno, 180 palabras en tres dificultades y se juega por equipos o cada uno por su cuenta. Es gratis, sin registro y con un solo móvil.",
  setup: [
    "Abrid esta página en un solo móvil y apuntad a todos los jugadores. La lista se queda guardada en el navegador para la próxima partida.",
    "Elegid modo. Por equipos hacen falta cuatro personas como mínimo y los equipos se forman alternando la lista (o al azar con «Mezclar equipos»). Cada uno por su cuenta funciona de 3 a 10 personas.",
    "Marcad las dificultades y los temas que os apetezcan. Para la primera partida, Fácil y Media con todos los temas.",
    "Elegid el tiempo por turno (60 segundos por defecto) y cuántas rondas vais a jugar.",
    "Subid el brillo: el dibujo tiene que verse desde el otro lado del sofá.",
  ],
  rules: [
    { title: "Pasa el móvil a quien dibuja", text: "La pantalla dice a quién le toca. Esa persona pulsa «Ver mi palabra» sin que nadie más mire. Si no la conoce, puede cambiarla una vez antes de empezar el reloj." },
    { title: "Dibuja sin letras ni números", text: "Se dibuja con el dedo, con cinco colores, goma, deshacer y borrar todo. No vale escribir letras, números ni la palabra; flechas y rayas para marcar movimiento, sí. Quien dibuja no habla: solo puede asentir o negar con la cabeza." },
    { title: "Adivinar a gritos", text: "Por equipos, solo adivina el equipo de quien dibuja y el rival vigila que no se escriba nada. Cada uno por su cuenta, adivinan todos a la vez y gana el turno quien lo diga primero." },
    { title: "¡Acertada! o Pasar", text: "Cuando alguien dice la palabra o algo que el grupo dé por bueno, quien dibuja pulsa «¡Acertada!». Si el dibujo no va a ningún lado, «Pasar» cierra el turno sin puntos y enseña la palabra a todos." },
    { title: "Puntos", text: "Por equipos, cada palabra acertada da un punto al equipo que dibuja. Cada uno por su cuenta, el móvil pregunta quién la ha acertado: un punto para esa persona y otro para quien dibuja, así que dibujar bien también cuenta." },
    { title: "Fin del tiempo y de la partida", text: "Si el reloj llega a cero, el turno acaba sin puntos. En cada ronda dibuja una persona de cada equipo, o todo el mundo una vez si jugáis cada uno por su cuenta. Tras la última ronda gana quien tenga más puntos; si hay empate, jugad una ronda de desempate." },
  ],
  tips: [
    { title: "Primero lo grande", text: "Empieza por la forma que se reconoce de lejos y deja los detalles para después. Para «Faro», una torre y dos rayas de luz valen más que las ventanas." },
    { title: "Parte las expresiones", text: "Los refranes salen por piezas. «Pagar el pato» es un pato y una mano con una moneda; si el equipo dice «pato», señálalo y sigue con lo siguiente." },
    { title: "El color también es una pista", text: "El rojo ayuda con «Rojo como un tomate» y el azul con «Piscina». No pierdas tiempo cambiando de color en cada trazo; úsalo cuando diga algo." },
    { title: "Borra y empieza de nuevo", text: "Si en veinte segundos nadie va por buen camino, «Borrar todo» y prueba otro dibujo. Recargar un dibujo que no se entiende casi nunca lo arregla." },
    { title: "Quien adivina, que no se calle", text: "Decid todo lo que se os ocurra, aunque sea malo. Quien dibuja usa vuestros fallos para corregir: si oye «barco» cuando es «Puerto», le basta con añadir el muelle." },
  ],
  variants: [
    { title: "Con la otra mano", text: "Quien dibuja usa la mano con la que no escribe. Sirve para igualar cuando alguien del grupo dibuja demasiado bien." },
    { title: "De un solo trazo", text: "Prohibido levantar el dedo de la pantalla. Si lo levantas, el dibujo se queda como está y solo puedes seguir hablando con la cabeza." },
    { title: "Robo", text: "Por equipos, si el reloj acaba sin acierto, el equipo rival tiene un intento para decir la palabra antes de que se enseñe. Si acierta, apuntad ese punto a mano." },
    { title: "Solo difíciles", text: "Marcad solo Difícil y Refranes y expresiones, y subid el tiempo a 90 segundos. «Camarón que se duerme se lo lleva la corriente» da para una ronda entera." },
  ],
  faqs: [
    { question: "¿Cuántas personas hacen falta para jugar a Adivina el dibujo?", answer: "Tres como mínimo jugando cada uno por su cuenta, que admite hasta 10. Por equipos hacen falta cuatro y la lista admite hasta 20 nombres, así que vale para grupos grandes." },
    { question: "¿Hace falta un móvil para cada uno?", answer: "No. Se juega con un solo móvil: quien dibuja lo sujeta en la mano o lo deja en la mesa y el resto mira la pantalla. En una tablet se dibuja con más espacio y funciona igual." },
    { question: "¿Se pueden escribir letras o números en el dibujo?", answer: "No. Ni letras, ni números, ni la palabra. Flechas, rayas de movimiento y signos de interrogación sí se suelen permitir; acordadlo antes de empezar." },
    { question: "¿Qué pasa si a quien dibuja le sale una palabra que no conoce?", answer: "En la pantalla secreta, antes de empezar el reloj, puede pulsar «Cambiar palabra» una vez por turno. Las palabras no se repiten hasta que salen todas las del tema y la dificultad elegidos." },
    { question: "¿Se guardan los dibujos en algún sitio?", answer: "No. El dibujo se ve en el resumen del turno y se borra al pasar al siguiente; no sale del móvil. Lo único que se guarda en el navegador es la lista de nombres." },
    { question: "¿Puedo jugar con papel y lápiz?", answer: "Sí. Las 180 palabras están en la lista de palabras para dibujar, ordenadas por dificultad y tema. Apuntadlas en papelitos, usad un cronómetro y una hoja por turno." },
  ],
};
