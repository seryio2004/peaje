import type { GameMeta } from "../types";

export const meta: GameMeta = {
  slug: "amigo-invisible",
  name: "Amigo invisible",
  summary: "Haced el sorteo de amigo invisible en un solo móvil, sin registro, correos ni apps. Marcad exclusiones para parejas y pasadlo para ver en secreto a quién regaláis.",
  players: { min: 3, max: 20, ideal: [4, 12] },
  tones: ["tranquilo"],
  durations: ["rapido"],
  minutes: [3, 8],
  needsAcquaintance: true,
  status: "playable",
  symbol: "⊞",
  related: ["el-impostor", "que-prefieres", "en-la-frente"],
  seo: {
    title: "Amigo invisible online: sorteo con un solo móvil",
    description: "Haz el sorteo de amigo invisible online con un solo móvil, sin registro, correos ni apps. Añade exclusiones de parejas, pasa el móvil y saca ideas de regalo.",
    h1: "Sorteo de amigo invisible online con un solo móvil",
    kicker: "De 3 a 20 personas · Sin registro ni correos · Gratis",
  },
};
