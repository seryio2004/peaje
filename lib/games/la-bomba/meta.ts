import type { GameMeta } from "../types";

export const meta: GameMeta = {
  slug: "la-bomba",
  name: "La bomba",
  summary: "Pasa el móvil mientras dices palabras de una categoría. La mecha está oculta y nadie sabe cuándo explotará: a quien le pille, pierde una vida.",
  players: { min: 3, max: null, ideal: [4, 10] },
  tones: ["risas"],
  durations: ["rapido"],
  minutes: [5, 15],
  needsAcquaintance: false,
  status: "playable",
  symbol: "✹",
  related: ["palabras-prohibidas", "el-impostor", "mayor-o-menor"],
  seo: {
    title: "La bomba, juego de palabras contrarreloj",
    description: "Juega gratis a La bomba, juego de palabras online con un solo móvil: categorías en tres tonos, temporizador oculto y vidas o puntos sin registro.",
    h1: "La bomba, el juego de pasar el móvil",
    kicker: "De 3 a 12+ jugadores · Gratis · Temporizador oculto",
  },
  contentPages: [{
    slug: "categorias",
    title: "90 categorías para jugar a La bomba",
    description: "Lista de 90 categorías para La bomba, tranquilas, de risas y atrevidas, con muchas respuestas posibles y consejos para elegirlas según el grupo.",
    label: "Categorías para La bomba",
  }],
};
