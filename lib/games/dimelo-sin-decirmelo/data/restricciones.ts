/**
 * Dímelo sin decírmelo: 12 restricciones. Todas se cumplen en un salón, sin
 * tocar a nadie, sin moverse del sitio de forma peligrosa y sin material.
 * `voz` indica si la restricción permite hablar (con condiciones).
 */
export const RESTRICCIONES_DIMELO = [
  { id: "solo-gestos", nombre: "Solo gestos", instruccion: "Mímica pura: ni palabras ni sonidos.", voz: false },
  { id: "solo-sonidos", nombre: "Solo sonidos", instruccion: "Ruidos y onomatopeyas, sin palabras y con las manos quietas.", voz: false },
  { id: "una-silaba", nombre: "Palabras de una sílaba", instruccion: "Puedes hablar, pero solo con palabras de una sílaba: sol, pan, tren, mar…", voz: true },
  { id: "sin-manos", nombre: "Sin manos", instruccion: "Habla y muévete como quieras, pero con las manos a la espalda.", voz: true },
  { id: "de-espaldas", nombre: "De espaldas", instruccion: "Date la vuelta: tu equipo solo te oye. Puedes hablar.", voz: true },
  { id: "cantando", nombre: "Cantando", instruccion: "Todo lo que digas tiene que ser cantado, con la melodía que quieras.", voz: true },
  { id: "anuncio", nombre: "Como un anuncio", instruccion: "Véndelo como en un anuncio de la tele, con voz de locutor.", voz: true },
  { id: "solo-preguntas", nombre: "Solo preguntas", instruccion: "Solo puedes hablar haciendo preguntas a tu equipo.", voz: true },
  { id: "palabras-sueltas", nombre: "Palabras sueltas", instruccion: "Una palabra cada vez y espera a que tu equipo diga algo antes de la siguiente.", voz: true },
  { id: "camara-lenta", nombre: "A cámara lenta", instruccion: "Mímica sin voz y todo a cámara lenta, como en una repetición.", voz: false },
  { id: "solo-la-cara", nombre: "Solo con la cara", instruccion: "Solo caras y muecas: sin voz y sin mover las manos.", voz: false },
  { id: "documental", nombre: "Documental de animales", instruccion: "Nárralo en voz baja como en un documental de naturaleza.", voz: true },
] as const;
