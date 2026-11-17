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
    title: "El Peaje: juego online gratis de cartas para grupos",
    description: "Juega a El Peaje online y gratis, sin registro: predice cartas, supera peajes y elige entre seis modos para 1 a 8 personas con un solo móvil.",
    h1: "El Peaje: juego de cartas online gratis",
    kicker: "52 cartas · de 1 a 8 jugadores",
  },
};
