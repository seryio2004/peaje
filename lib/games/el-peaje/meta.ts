import type { GameMeta } from "../types";

export const meta: GameMeta = {
  slug: "el-peaje",
  name: "El Peaje",
  summary: "Predice cartas de una baraja francesa para avanzar por una ruta con peajes: si fallas, retrocedes. Seis modos para jugar de 1 a 8 personas.",
  players: { min: 1, max: 8, ideal: [2, 6] },
  tones: ["tranquilo", "risas"],
  durations: ["rapido", "normal"],
  minutes: [5, 20],
  needsAcquaintance: false,
  status: "playable",
  symbol: "♠",
  playPath: "/jugar",
  related: ["mayor-o-menor", "la-bomba", "el-impostor"],
  seo: {
    title: "El Peaje, juego de cartas con peajes",
    description: "El Peaje es el juego de cartas con peajes gratis y sin registro: predice cartas de la baraja francesa, avanza por la ruta y juega en 6 modos con un móvil.",
    h1: "El Peaje, juego de cartas con peajes",
    kicker: "52 cartas · De 1 a 8 jugadores · Gratis",
  },
};
