import type { GameMeta } from "../types";

export const meta: GameMeta = {
  slug: "amigo-invisible",
  name: "Amigo invisible",
  summary: "Herramienta para hacer el sorteo de amigo invisible en persona con un solo móvil, sin email ni apps. Apuntáis los nombres, marcáis exclusiones de parejas y pasáis el teléfono antes de la cena.",
  players: { min: 3, max: 20, ideal: [4, 12] },
  tones: ["tranquilo"],
  durations: ["rapido"],
  minutes: [3, 8],
  needsAcquaintance: true,
  status: "playable",
  symbol: "⊞",
  related: ["el-impostor", "que-prefieres", "en-la-frente"],
  seo: {
    title: "Sorteo de amigo invisible en persona sin email",
    description: "Sorteo de amigo invisible en persona con un solo móvil, gratis y sin email ni apps. Apuntad de 3 a 20 nombres, marcad exclusiones y pasadlo antes de cenar.",
    h1: "Sorteo de amigo invisible en persona con un solo móvil",
    kicker: "Herramienta de quedada · De 3 a 20 personas · Sin email ni app",
  },
};
