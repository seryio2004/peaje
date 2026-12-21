import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "Cada persona escribe en el móvil tres frases sobre su vida, dos ciertas y una inventada, y marca cuál es la falsa sin que nadie lo vea. El juego cambia el orden, las enseña como A, B y C, y el resto tiene que señalar la mentira. Se juega gratis, sin registro y con un solo móvil, de 3 a 10 personas.",
  setup: [
    "Escribid los nombres de 3 a 10 personas en el orden en que os vais a pasar el móvil.",
    "Elegid una o dos vueltas. En cada vuelta todo el mundo escribe sus frases una vez.",
    "Pulsad «Empezar partida» y dad el móvil a la primera persona de la lista.",
  ],
  rules: [
    { title: "Escribe tus tres frases en secreto", text: "Cuando salga tu nombre, pulsa «Soy yo: escribir mis frases». Escribe dos cosas ciertas sobre ti y una inventada, y marca cuál es la mentira. Si te quedas en blanco, «Dame una idea» te propone un punto de partida, como «Lo más justo que has llegado a una puerta de embarque»." },
    { title: "El móvil las desordena", text: "Al pulsar «Mezclar y enseñar al grupo», el juego cambia el orden de las tres frases y las muestra como A, B y C. El orden en que las escribiste no da ninguna pista." },
    { title: "Lee en voz alta y aguanta las preguntas", text: "Lee las tres frases. El resto puede preguntarte por cualquiera de ellas y tú contestas como si todas fueran verdad. Quien narra no vota." },
    { title: "El grupo señala una", text: "Os ponéis de acuerdo en cuál es la inventada, la marcáis y pulsáis «Revelar la mentira». Si no hay forma de convencer a todo el mundo, se decide a mano alzada." },
    { title: "Un punto por turno", text: "Si el grupo acierta, el punto es para el grupo. Si falla, es para quien ha mentido. Después el móvil pasa a la siguiente persona y, al terminar las vueltas, sale el marcador final." },
  ],
  tips: [
    { title: "Cambia un detalle, no toda la historia", text: "La mentira que mejor aguanta es una anécdota real con un dato cambiado: el año, la ciudad o quién estaba contigo. Cuando te pregunten, el resto de la historia te sale de memoria." },
    { title: "Guarda la verdad más rara para despistar", text: "Tu dato más difícil de creer funciona mejor como verdad. Si de verdad te quitaron un tarro de miel en un control de equipaje, escríbelo: el grupo irá a por esa frase." },
    { title: "Escribe las tres con el mismo tamaño", text: "Si dos frases tienen diez palabras y la tercera treinta, todo el mundo mira la distinta. Dales la misma longitud y el mismo nivel de detalle, con un nombre o un número en cada una." },
    { title: "Cuidado con quien te conoce", text: "Tu hermana o tu compañero de piso saben dónde pasaste el verano. Con gente de confianza, tira de temas de antes de conoceros: el colegio, la infancia o un trabajo de verano." },
  ],
  variants: [
    { title: "Las tres del mismo tema", text: "Antes de cada vuelta, el grupo elige un tema de los de «Dame una idea» (viajes, manías, infancia, trabajo o estudios, comida o primeras veces) y las tres frases tienen que ir de eso. Cuesta más esconder la mentira." },
    { title: "Solo tres preguntas", text: "Para que los turnos no se alarguen, el grupo puede hacer como mucho tres preguntas a quien narra antes de votar. Pensad bien a qué frase se las dedicáis." },
    { title: "Voto con los dedos", text: "Contad hasta tres y que cada uno levante uno, dos o tres dedos para la frase A, B o C. Marcad en el móvil la que tenga más dedos." },
  ],
  faqs: [
    { question: "¿Cuántas personas pueden jugar y cuánto dura una partida?", answer: "De 3 a 10. Cada turno suele llevar entre dos y cuatro minutos con las preguntas incluidas, así que una vuelta con seis personas ronda el cuarto de hora. Con dos vueltas cada uno escribe sus frases dos veces." },
    { question: "¿Qué hago si no se me ocurre nada que escribir?", answer: "Pulsa «Dame una idea». El juego te propone un punto de partida concreto, como «Un mote que te pusieron en el colegio», sacado de 96 ideas sobre viajes, manías, infancia, trabajo o estudios, comida y primeras veces. Puedes pedir otra las veces que quieras." },
    { question: "¿Y si el grupo no se pone de acuerdo en qué frase señalar?", answer: "Votad a mano alzada y marcad la que tenga más votos. Si hay empate, decide la persona a la que le toca narrar después, que así también tiene algo en juego." },
    { question: "¿Se guardan las frases en algún sitio?", answer: "No. Las frases solo están en la pestaña mientras dura el turno y se borran al pasar al siguiente; no se envían a ningún servidor. El navegador solo recuerda la lista de nombres, para que no tengáis que escribirla otra vez." },
  ],
};
