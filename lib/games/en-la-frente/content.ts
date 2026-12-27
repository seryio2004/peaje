import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "En la frente es el juego del móvil en la frente online, gratis y sin registro: tú sujetas la pantalla hacia el grupo sin mirarla y los demás te dan pistas describiendo, imitando o cantando. Inclina el móvil hacia abajo cuando aciertes o hacia arriba para pasar. Hay 440 palabras en 11 packs (comida, animales, disfraces, lenguaje de TikTok, piso compartido, primera cita y más) con temporizador y marcador.",
  setup: [
    "Abrid esta página en un solo móvil, con el volumen y el brillo altos.",
    "Apuntad los nombres de quienes van a jugar (mínimo tres); se recuerdan para la próxima vez.",
    "Elegid uno o varios packs de palabras y la duración del turno: 45, 60 o 90 segundos.",
    "Decidid si se juega con la inclinación del móvil o tocando la pantalla. En iPhone, el navegador pedirá permiso para usar el movimiento al empezar el primer turno.",
    "Sentaos en corro de forma que quien adivina tenga a todo el grupo delante.",
  ],
  rules: [
    { title: "Móvil en la frente", text: "Quien adivina pulsa «Empezar turno» y se coloca el móvil en la frente, en horizontal y con la pantalla hacia el grupo. Hay tres segundos de cuenta atrás antes de que salga la primera palabra." },
    { title: "Pistas sin decir la palabra", text: "El resto describe, imita, tararea o hace mímica, todos a la vez si quieren. Vale cualquier pista menos decir la palabra, una parte de ella o traducirla a otro idioma." },
    { title: "Abajo es acierto", text: "Cuando aciertas, inclina el móvil hacia abajo, como si asintieras: la pantalla se pone verde, suma un punto y aparece la siguiente palabra." },
    { title: "Arriba es pasar", text: "Si te atascas, inclínalo hacia arriba, mirando al techo: la pantalla se pone naranja y salta a otra palabra. Pasar no resta, pero esa palabra ya no cuenta." },
    { title: "Vuelve al centro entre palabra y palabra", text: "Después de cada gesto hay que devolver el móvil a la posición recta para que el siguiente cuente. Así un movimiento brusco no marca dos veces." },
    { title: "Fin del turno y repaso", text: "Al acabar el tiempo se ve la lista de aciertos y pases. Si el sensor se equivocó, tocad la palabra para corregirla antes de sumar los puntos." },
    { title: "Turnos y marcador", text: "El móvil pasa al siguiente jugador de la lista y el marcador acumula los aciertos de cada uno. Jugad las rondas que queráis: gana quien más palabras haya sacado. Entre dos turnos, «Terminar partida» enseña el marcador final." },
  ],
  tips: [
    { title: "Pistas cortas y muchas", text: "Funciona mejor una lluvia de pistas de dos palabras que una explicación larga. Si una no entra, cambiad de enfoque: dónde se usa, cómo suena, quién lo diría." },
    { title: "Pasa pronto", text: "Si en cinco segundos no tienes ni idea, pasa. Una palabra atascada cuesta más que tres fáciles." },
    { title: "Mímica para los packs de redes", text: "En Lenguaje de TikTok o Momentos cringe, imitar la situación suele ir más rápido que describirla: haced el gesto, el tono de voz o el baile." },
    { title: "Gesto claro y firme", text: "Inclina la cabeza con decisión, como un sí muy marcado, y vuelve al centro. Si el sensor no responde bien, cambiad a los botones: el juego funciona igual." },
    { title: "Pantalla bloqueada en vertical", text: "Si tenéis el giro de pantalla bloqueado, la palabra se gira sola cuando el móvil lo permite; si no, desbloquead el giro o leed la palabra en vertical, que sale en letra grande." },
  ],
  variants: [
    { title: "Por parejas", text: "Uno adivina y su pareja da las pistas; el resto del grupo solo mira y vigila. Gana la pareja que más acierte en dos turnos, uno de cada." },
    { title: "Solo mímica", text: "Nadie puede hablar ni hacer sonidos: todas las pistas son gestos. Elegid packs con palabras visuales, como Animales, Deportes o Profesiones." },
    { title: "Pack sorpresa", text: "Marcad todos los packs y no digáis cuál sale: quien adivina no sabe si la palabra es una comida o algo del grupo de WhatsApp, lo que lo hace más difícil." },
  ],
  faqs: [
    { question: "¿Cómo se juega a adivinar la palabra en la frente con el móvil?", answer: "Apuntáis los nombres, elegís uno o varios packs y quien adivina se pone el móvil en la frente con la pantalla hacia el grupo. Los demás dan pistas sin decir la palabra y se inclina abajo para acertar o arriba para pasar. Gratis y sin registro." },
    { question: "¿Por qué el iPhone pide permiso para el sensor de movimiento?", answer: "Safari en iPhone y iPad exige permiso para leer la inclinación del dispositivo. Si aceptas, puedes marcar aciertos y pases inclinando el móvil; si lo rechazas, se juega igual tocando los botones en pantalla." },
    { question: "¿Se guarda o se envía algo del sensor de movimiento?", answer: "No. La inclinación se lee solo mientras dura el turno para distinguir acierto y pase y se descarta al instante en tu móvil. Nada se guarda ni se envía a ningún servidor." },
    { question: "¿Se puede jugar al móvil en la frente sin inclinar la pantalla?", answer: "Sí. Durante todo el turno hay dos botones grandes de «Paso» y «Acierto» en pantalla, y en ordenador funcionan las flechas arriba y abajo del teclado." },
    { question: "¿Cuántos jugadores hacen falta y cuánto dura cada turno?", answer: "Tres como mínimo y sin máximo (con grupos grandes podéis hacer equipos). Los turnos duran 45, 60 o 90 segundos, y al terminar se puede corregir cualquier palabra antes de sumar puntos." },
  ],
};
