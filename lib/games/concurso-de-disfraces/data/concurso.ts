/** Prizes and catwalk poses of Concurso de disfraces. Valid for Carnaval, Halloween or any costume party. */
export type Prize = { readonly id: string; readonly nombre: string; readonly pista: string };

export const PREMIOS: readonly Prize[] = [
  { id: "original", nombre: "El más original", pista: "El que no habíais visto nunca" },
  { id: "gracioso", nombre: "El más gracioso", pista: "Con el que más os habéis reído al abrir la puerta" },
  { id: "casero", nombre: "El mejor hecho en casa", pista: "Cartón, cinta adhesiva y cosas del armario" },
  { id: "conseguido", nombre: "El más conseguido", pista: "El que cuida hasta los zapatos" },
  { id: "maquillaje", nombre: "El mejor maquillaje", pista: "Pintura, purpurina o un bigote bien puesto" },
  { id: "ultima-hora", nombre: "El mejor de última hora", pista: "Poco tiempo y mucha cara" },
  { id: "papel", nombre: "Quien mejor hace su papel", pista: "Habla, anda y posa como su personaje" },
  { id: "irreconocible", nombre: "El más irreconocible", pista: "A quien más os ha costado reconocer" },
  { id: "incomodo", nombre: "El más difícil de llevar", pista: "No puede sentarse, pero ahí sigue" },
];

export const POSES: readonly string[] = [
  "Entra como si llegaras tarde a tu propia boda.",
  "Saluda como la realeza desde un balcón.",
  "Avanza a cámara lenta, como en el final de una película.",
  "Posa para tres fotos sin repetir la cara.",
  "Preséntate con la voz de tu personaje.",
  "Desfila muy en serio, sin sonreír ni una vez.",
  "Explica en una frase de dónde ha salido tu disfraz.",
  "Quédate como una estatua hasta que alguien se ría.",
  "Entra como si te persiguiera un enjambre de abejas.",
  "Da las gracias por un premio que aún no has ganado.",
  "Pide la hora como lo haría tu personaje.",
  "Haz una reverencia exagerada a cada lado del salón.",
  "Camina como si el suelo estuviera recién fregado.",
  "Anuncia el tiempo de mañana metido en tu papel.",
  "Mira a alguien del jurado y convéncele solo con gestos.",
  "Enseña el mejor detalle de tu disfraz como en la teletienda.",
  "Cruza el salón intentando que nadie te reconozca.",
  "Haz el sonido que haría tu disfraz si tuviera uno.",
  "Defiende tu disfraz en diez segundos ante un jurado difícil.",
  "Entra bailando una canción que solo oyes tú.",
  "Finge que has perdido una pieza del disfraz y búscala.",
  "Contesta una llamada como si fueras tu personaje.",
  "Despídete como si te fueras a otro planeta.",
  "Muestra cómo se sienta tu personaje en una silla.",
];
