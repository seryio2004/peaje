import type { GameMeta } from "../types";

export const meta: GameMeta = {
  slug: "que-prefieres",
  name: "¿Qué prefieres?",
  summary: "Dos opciones en pantalla y ninguna perfecta: cada persona vota con un toque y el móvil enseña cómo se ha partido el grupo. Va igual de bien en pareja que en grupo.",
  players: { min: 2, max: null, ideal: [2, 8] },
  tones: ["tranquilo", "risas", "atrevido"],
  durations: ["rapido", "normal"],
  minutes: [5, 20],
  needsAcquaintance: false,
  status: "playable",
  symbol: "⇄",
  related: ["yo-nunca", "quien-es-mas-probable", "el-impostor"],
  seo: {
    title: "¿Qué prefieres? Dilemas para votar en grupo",
    description: "Juega a ¿Qué prefieres? en el móvil: 150 dilemas en tres tonos, votación con un toque por persona y reparto en porcentajes. Para pareja, grupo o viaje.",
    h1: "¿Qué prefieres? Vota el dilema y mira el reparto",
    kicker: "De 2 a 12+ jugadores · 5–20 min",
  },
  contentPages: [{
    slug: "preguntas",
    title: "Preguntas de ¿Qué prefieres?: 150 dilemas",
    description: "150 preguntas de ¿Qué prefieres? originales y equilibradas: dilemas tranquilos para conocerse, absurdos para reír y atrevidos de citas y ligoteo suave.",
    label: "Los 150 dilemas",
  }],
};
