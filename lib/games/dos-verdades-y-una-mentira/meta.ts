import type { GameMeta } from "../types";

export const meta: GameMeta = {
  slug: "dos-verdades-y-una-mentira",
  name: "Dos verdades y una mentira",
  summary: "Cada persona escribe en secreto tres frases sobre su vida, dos ciertas y una inventada. El móvil las mezcla y el grupo tiene que señalar la falsa.",
  players: { min: 3, max: 10, ideal: [4, 8] },
  tones: ["tranquilo", "risas"],
  durations: ["normal"],
  minutes: [15, 40],
  needsAcquaintance: false,
  status: "playable",
  symbol: "≠",
  related: ["el-impostor", "quien-es-mas-probable", "conversaciones-a-dos"],
  seo: {
    title: "Dos verdades y una mentira: juego online",
    description: "Juega gratis a Dos verdades y una mentira con un solo móvil: escribes tres frases en secreto, el juego las mezcla y el grupo vota la falsa. Sin registro.",
    h1: "Dos verdades y una mentira para jugar con un solo móvil",
  },
};
