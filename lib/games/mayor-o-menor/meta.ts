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
    title: "Mayor o menor, juego de cartas online",
    description: "Juega gratis a Mayor o menor, juego de cartas online con baraja francesa: adivina la siguiente carta, encadena tu racha y bate tu récord solo o en grupo.",
    h1: "Mayor o menor exprés, adivina la siguiente carta",
    kicker: "Baraja francesa · De 1 a 8 jugadores · Gratis",
  },
};
