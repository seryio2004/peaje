import type { GameMeta } from "../types";

export const meta: GameMeta = {
  slug: "palabras-prohibidas",
  name: "Palabras prohibidas",
  summary: "Por equipos, describe una palabra sin decir ninguna de las cinco vetadas antes de que acabe el tiempo. El móvil lleva el reloj, las tarjetas y el marcador.",
  players: { min: 4, max: null, ideal: [4, 12] },
  tones: ["risas"],
  durations: ["normal", "largo"],
  minutes: [20, 40],
  needsAcquaintance: false,
  status: "playable",
  symbol: "✕",
  related: ["el-impostor", "la-bomba", "que-prefieres"],
  seo: {
    title: "Palabras prohibidas online por equipos",
    description: "Juega gratis al juego de palabras prohibidas online por equipos con un solo móvil: 150 tarjetas, cuenta atrás, pases limitados y marcador sin registro.",
    h1: "Juega a Palabras prohibidas por equipos",
    kicker: "De 4 a 12+ jugadores · Gratis · Por equipos",
  },
  contentPages: [{
    slug: "tarjetas",
    title: "150 tarjetas de Palabras prohibidas para jugar",
    description: "Las 150 tarjetas de Palabras prohibidas con sus cinco palabras vetadas, listas para leer en voz alta o copiar en papel, con consejos para jugar sin pantalla.",
    label: "Tarjetas para jugar sin móvil",
  }],
};
