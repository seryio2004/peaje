import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "Un concurso de disfraces para montar en el salón sin papeletas ni jurado. El móvil llama a cada participante a desfilar con una pose, después pasa de mano en mano para que votéis en secreto y al final abre los sobres premio a premio. Gratis, sin registro y para 3 a 12 personas, en Carnaval, Halloween o un cumpleaños de disfraces.",
  setup: [
    "Escribid los nombres de quienes vais disfrazados, en el orden en que os vais a pasar el móvil.",
    "Elegid de uno a cinco premios, como «El más original» o «El mejor de última hora».",
    "Dejad libre un trozo de salón para el desfile. Si tenéis prisa, quitad el desfile y pasad directos a votar.",
  ],
  rules: [
    { title: "Desfilad de uno en uno", text: "El móvil dice a quién le toca y le da una pose, como «Saluda como la realeza desde un balcón» o «Anuncia el tiempo de mañana metido en tu papel». El resto mira y toma nota mental." },
    { title: "Votad en secreto", text: "Cuando salga tu nombre, coge el móvil y elige a una persona para cada premio. Tu nombre no aparece en tu papeleta, así que nadie puede votarse." },
    { title: "Abrid los sobres", text: "Con todos los votos dentro, dejad el móvil en la mesa. Cada premio se anuncia por separado: pulsáis «Abrir el sobre» y sale quién gana y con cuántos votos." },
    { title: "Los empates comparten premio", text: "Si dos disfraces tienen los mismos votos, ganan los dos. No hay segunda vuelta." },
    { title: "El gran premio", text: "Al final se suman los votos de todas las categorías. Quien más tenga se lleva el gran premio, aunque no haya ganado ningún sobre." },
  ],
  tips: [
    { title: "Meted un premio que no dependa del dinero", text: "Con «El mejor hecho en casa» o «El mejor de última hora», quien ha venido con una sábana y dos agujeros compite de verdad contra un disfraz comprado." },
    { title: "Haced el concurso pronto", text: "A las dos horas de fiesta faltan bigotes y medio maquillaje está en el sofá. Mejor votar cuando acabe de llegar la última persona." },
    { title: "Tened algo que entregar", text: "Un gorro ridículo, la última croqueta o elegir la música durante media hora. Con cualquier cosa hay discurso de agradecimiento." },
  ],
  variants: [
    { title: "Disfraces de grupo", text: "Si venís en parejas o en grupo, escribid el nombre del grupo («Los fantasmas») en lugar de los nombres sueltos. Cada grupo desfila junto y vota de acuerdo." },
    { title: "Disfraz en cinco minutos", text: "Nadie viene disfrazado: poned cinco minutos en el reloj y que cada uno se apañe con lo que haya por casa. Votad «El más original», «El más gracioso» y «El mejor de última hora»." },
    { title: "Pasarela con música", text: "Cada persona elige la canción con la que entra. La pose del móvil se hace al llegar al final del pasillo." },
  ],
  faqs: [
    { question: "¿Qué categorías de premios hay?", answer: "Nueve: el más original, el más gracioso, el mejor hecho en casa, el más conseguido, el mejor maquillaje, el mejor de última hora, quien mejor hace su papel, el más irreconocible y el más difícil de llevar. Podéis usar entre una y cinco por concurso." },
    { question: "¿Se puede ver a quién ha votado cada uno?", answer: "No. El móvil tapa tu papeleta antes de pasar a la siguiente persona y en la gala solo enseña quién gana y con cuántos votos. Los votos no se envían a ningún servidor y desaparecen al cerrar la página." },
    { question: "¿Pueden votar los que no van disfrazados?", answer: "Los que están en la lista votan y también pueden recibir votos. Si alguien viene sin disfraz, dadle cinco minutos y algo del armario, o que presente el desfile leyendo las poses." },
    { question: "¿Qué pasa si somos más de doce?", answer: "Apuntaos por parejas o por grupos: cada nombre de la lista puede ser un grupo que desfila y vota junto. Así caben 24 personas con doce parejas." },
  ],
};
