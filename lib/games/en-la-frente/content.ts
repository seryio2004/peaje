import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "En la frente es el juego de adivinar con el móvil en la cabeza: tú no ves la palabra y el resto sí. Te la describen, la imitan o la cantan, y tú inclinas el móvil hacia abajo cuando aciertas o hacia arriba para pasar. Hay 400 palabras en 10 packs, desde comida y animales hasta lenguaje de TikTok, piso compartido o primera cita, y el móvil lleva el tiempo y el marcador de cada jugador.",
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
    { title: "Turnos y marcador", text: "El móvil pasa al siguiente jugador de la lista y el marcador acumula los aciertos de cada uno. Jugad las rondas que queráis: gana quien más palabras haya sacado." },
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
    { question: "¿Por qué el iPhone pide permiso para el movimiento?", answer: "Safari en iPhone y iPad no deja que una web lea la inclinación sin tu permiso. Al empezar el primer turno sale el aviso: si aceptas, puedes acertar y pasar inclinando el móvil. Si lo rechazas, se juega igual con los botones de la pantalla; para volver a activarlo hay que recargar la página." },
    { question: "¿Se guarda o se envía algo del sensor de movimiento?", answer: "No. La inclinación se lee solo mientras dura el turno, se interpreta en tu propio móvil para saber si es acierto o paso y se descarta al momento. No se guarda ni se envía a ningún sitio." },
    { question: "¿Se puede jugar sin inclinar el móvil?", answer: "Sí. Durante el turno hay siempre dos zonas grandes, «Paso» y «Acierto», que puede tocar quien adivina o alguien del grupo. En un ordenador valen las flechas del teclado: abajo para acierto y arriba para pasar." },
    { question: "¿Cuánto dura cada turno?", answer: "Lo elegís antes de empezar: 45, 60 o 90 segundos. Un minuto es lo más equilibrado; 45 segundos va bien con grupos grandes para que el turno vuelva antes." },
    { question: "¿Cuántos jugadores hacen falta?", answer: "Tres como mínimo: una persona adivina y al menos dos dan pistas. No hay máximo; con mucha gente, jugad por parejas o por equipos y sumad los puntos del equipo." },
    { question: "¿Qué pasa si el móvil marca un acierto que no era?", answer: "Al terminar el turno aparece la lista de palabras con su resultado. Tocad cualquiera para cambiarla de acierto a paso o al revés antes de sumar los puntos al marcador." },
  ],
};
