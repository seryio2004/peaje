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
    title: "Paranoia: el juego de la pregunta secreta",
    description: "Juega a Paranoia con un solo móvil: 150 preguntas secretas, un nombre dicho en voz alta y una moneda que decide si el grupo se entera. Con comodines.",
    h1: "Paranoia: ¿por qué ha dicho tu nombre?",
    kicker: "De 3 a 12+ jugadores · 10–30 min",
  },
  contentPages: [{
    slug: "preguntas",
    title: "Preguntas para jugar a Paranoia: 150 ideas",
    description: "150 preguntas originales para Paranoia, de risas y atrevidas, que se responden con un nombre del grupo. Sin humillar a nadie y también para jugar sin móvil.",
    label: "Las 150 preguntas",
  }],
};
