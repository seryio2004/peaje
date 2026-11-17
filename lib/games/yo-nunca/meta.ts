import type { GameMeta } from "../types";

export const meta: GameMeta = {
  slug: "yo-nunca",
  name: "Yo nunca",
  summary: "El móvil saca una frase que empieza por «Yo nunca» y quien sí lo haya hecho lo reconoce. Con marcador opcional de «yo sí» para ver quién tiene más historias.",
  players: { min: 3, max: null, ideal: [4, 10] },
  tones: ["tranquilo", "risas", "atrevido"],
  durations: ["rapido", "normal"],
  minutes: [10, 30],
  needsAcquaintance: false,
  status: "playable",
  symbol: "♥",
  related: ["quien-es-mas-probable", "verdad-o-reto", "que-prefieres"],
  seo: {
    title: "Yo nunca online: frases para jugar en grupo",
    description: "Juega a Yo nunca con un solo móvil: 240 frases en tres tonos que no se repiten, marcador opcional de «yo sí», reglas, consejos y variantes para grupos.",
    h1: "Yo nunca: 240 frases en el móvil, sin repetir",
    kicker: "De 3 a 12+ jugadores · 10–30 min",
  },
  contentPages: [{
    slug: "frases",
    title: "Frases de Yo nunca: 240 ideas en tres tonos",
    description: "Lista de 240 frases de Yo nunca originales, agrupadas en tranquilas, de risas y atrevidas, con consejos para elegirlas según el grupo y escribir las vuestras.",
    label: "Las 240 frases de Yo nunca",
  }],
};
