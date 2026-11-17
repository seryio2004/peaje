import type { GameMeta } from "../types";

export const meta: GameMeta = {
  slug: "mayor-o-menor",
  name: "Mayor o menor exprés",
  summary: "Adivina si la siguiente carta será mayor o menor y encadena la racha más larga. Solo, con tu récord guardado, o por turnos con ranking.",
  players: { min: 1, max: 8, ideal: [1, 4] },
  tones: ["tranquilo"],
  durations: ["rapido"],
  minutes: [3, 10],
  needsAcquaintance: false,
  status: "playable",
  symbol: "♣",
  related: ["el-peaje", "la-bomba", "que-prefieres"],
  seo: {
    title: "Mayor o menor exprés: juego de cartas online",
    description: "Juega a Mayor o menor en el móvil: adivina la siguiente carta, encadena la racha más larga y bate tu récord, solo o por turnos. Reglas y probabilidades.",
    h1: "Mayor o menor: el juego de cartas de la racha",
    kicker: "De 1 a 8 jugadores · 3–10 min",
  },
};
