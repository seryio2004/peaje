import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "Dímelo sin decírmelo es mímica con trampa. En cada turno, una persona tiene que hacer adivinar a su equipo todas las palabras que pueda antes de que acabe el tiempo, pero cada palabra llega con una restricción al azar: solo gestos, solo sonidos, palabras de una sílaba, de espaldas, cantando o narrando como en un documental de animales. Hay 240 palabras y expresiones en tres tonos y doce restricciones que se cumplen en cualquier salón, sin tocar a nadie y sin material.",
  setup: [
    "Abrid esta página en un solo móvil y apuntad a todos los jugadores, mínimo cuatro. Los equipos se forman alternando la lista; si preferís equipos al azar, pulsad «Mezclar equipos».",
    "Sentaos alternando equipos, para que quien actúe tenga a un rival cerca que vigile la restricción.",
    "Elegid el tono de las palabras, el tiempo por turno (60 segundos por defecto), las rondas y cuántas veces se puede pasar en cada turno.",
    "Decidid si la restricción cambia con cada palabra (más caos) o se mantiene durante todo el turno (más fácil para empezar).",
    "Despejad un hueco en el salón: se actúa de pie, sin moverse demasiado y sin tocar a nadie.",
  ],
  rules: [
    { title: "Pasa el móvil a quien actúa", text: "El móvil dice a quién le toca. Esa persona pulsa «Soy yo», comprueba que nadie más mira la pantalla y empieza el turno cuando esté lista." },
    { title: "Lee la restricción, nunca la palabra", text: "En pantalla aparecen la palabra y su restricción. Quien actúa lee en voz alta la restricción para que todos sepan cómo tiene que comunicarla; la palabra se la guarda." },
    { title: "Tu equipo adivina contra el reloj", text: "Solo adivina tu equipo, gritando todas las respuestas que quiera. Cuando alguien dice la palabra exacta, o algo que el grupo dé por bueno, pulsa «Acertada» y sale la siguiente." },
    { title: "Prohibido decirla", text: "En ningún caso se puede decir la palabra, deletrearla, decir la letra por la que empieza ni señalar algo del salón que sea la respuesta. Hacerlo anula la palabra: se pulsa «Pasar»." },
    { title: "El rival vigila", text: "El otro equipo comprueba que se cumple la restricción. Si quien actúa habla con «Solo gestos» o usa las manos con «Sin manos», la palabra no cuenta y se pasa." },
    { title: "Pasar tiene límite", text: "Si una palabra no sale, se puede pasar sin perder puntos, pero solo las veces que hayáis elegido por turno. La palabra que queda en pantalla al sonar la alarma no cuenta." },
    { title: "Rondas y victoria", text: "En cada ronda juega un turno cada equipo y quien actúa va rotando dentro del equipo. Tras la última ronda gana el equipo con más palabras acertadas; si hay empate, podéis jugar una ronda de desempate." },
  ],
  tips: [
    { title: "Primero la categoría", text: "Antes de entrar en detalles, deja claro si es una acción, un objeto, un animal o una situación. Con «Solo gestos», un gesto inicial acordado para cada tipo ahorra muchos segundos." },
    { title: "Exagera", text: "Con restricciones como «A cámara lenta» o «Solo con la cara», los gestos pequeños no se ven. Cuanto más grande y teatral, antes lo pillan." },
    { title: "Pasa pronto", text: "Si en diez segundos tu equipo no va por buen camino, pasa. Una palabra atascada se come el turno entero y la siguiente puede ser facilísima." },
    { title: "Equipo que adivina, equipo que grita", text: "Decid respuestas sin parar, aunque sean malas: quien actúa usa vuestros fallos para corregir el rumbo. Callarse a pensar es la mejor forma de perder." },
    { title: "Palabras de una sílaba", text: "Es la restricción más difícil. Tira de sonidos y palabras cortas: «sol», «mar», «pez», «tren», «sí», «no», «más». Las frases tipo «es lo que…» no sirven." },
  ],
  variants: [
    { title: "Restricción fija", text: "Elegid «La misma todo el turno» para que cada persona juegue con una sola restricción. Es la mejor forma de aprender el juego antes de pasar al caos de una restricción por palabra." },
    { title: "Todos adivinan", text: "Para grupos pequeños o muy desiguales, olvidad los equipos: quien actúa sigue rotando y cualquier persona puede adivinar. Lleváis la cuenta de quién acierta más a mano o en voz alta." },
    { title: "Ronda relámpago", text: "Última ronda a 45 segundos y sin pases. Ideal para cerrar la partida cuando el marcador está apretado." },
    { title: "Elige la restricción del rival", text: "Antes de cada turno, el equipo rival puede pedir que se vuelva a sacar la restricción una vez. Si sale una peor, mala suerte." },
  ],
  faqs: [
    { question: "¿Cuántos jugadores hacen falta para jugar a Dímelo sin decírmelo?", answer: "Cuatro como mínimo, para formar dos equipos de dos. Funciona mejor de seis a doce; con más gente los equipos son grandes, adivinan más rápido y los turnos tardan más en llegar, así que bajad a 45 segundos." },
    { question: "¿Qué restricciones hay?", answer: "Doce: solo gestos, solo sonidos, palabras de una sílaba, sin manos, de espaldas, cantando, como un anuncio, solo preguntas, palabras sueltas, a cámara lenta, solo con la cara y narrado como un documental de animales. Todas se hacen sin moverse del sitio y sin tocar a nadie." },
    { question: "¿En qué se diferencia de la mímica de toda la vida?", answer: "En la mímica clásica siempre se actúa en silencio. Aquí la forma de comunicar cambia con cada palabra: a veces puedes hablar con condiciones, a veces solo hacer ruidos, y el otro equipo vigila que la cumplas." },
    { question: "¿Qué pasa si alguien se salta la restricción?", answer: "La palabra no cuenta: se pulsa «Pasar» y sale la siguiente. Si ya no quedan pases, quien actúa sigue con la misma palabra cumpliendo la restricción." },
    { question: "¿Las palabras atrevidas son subidas de tono?", answer: "No. Son cosas de citas y ligoteo, como primera cita, ghosting, hacer ojitos o encontrarte a tu ex en el súper, pensadas para actuarse sin contacto y sin nada explícito. Si alguien no quiere, desmarcad ese tono." },
    { question: "¿Hace falta algo además del móvil?", answer: "No. El móvil reparte palabras y restricciones sin repetir, lleva el tiempo con aviso de sonido y vibración y apunta el marcador. No hay registro ni descargas." },
  ],
};
