import type { GameMeta } from "../types";

export const meta: GameMeta = {
  slug: "paranoia",
  name: "Paranoia",
  summary: "El móvil enseña una pregunta en secreto a una persona, que responde en voz alta con el nombre de alguien del grupo. Luego, una moneda decide si se revela.",
  players: { min: 3, max: null, ideal: [4, 10] },
  tones: ["risas", "atrevido"],
  durations: ["rapido", "normal"],
  minutes: [10, 30],
  needsAcquaintance: true,
  status: "playable",
  symbol: "?",
  related: ["quien-es-mas-probable", "yo-nunca", "verdad-o-reto"],
  seo: {
    title: "Paranoia, juego online de preguntas secretas",
    description: "Juega gratis a Paranoia, el juego online de preguntas secretas con un solo móvil: 150 preguntas, un nombre en voz alta y moneda para saber si se revela.",
    h1: "Juega a Paranoia con preguntas secretas",
    kicker: "Pregunta secreta y moneda · De 3 a 12+ · Gratis",
  },
  contentPages: [{
    slug: "preguntas",
    title: "Preguntas para jugar a Paranoia: 150 ideas",
    description: "150 preguntas originales para Paranoia, de risas y atrevidas, que se responden con un nombre del grupo. Sin humillar a nadie y también para jugar sin móvil.",
    label: "Las 150 preguntas",
  }],
};
