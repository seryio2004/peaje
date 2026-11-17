import type { GameMeta } from "../types";

export const meta: GameMeta = {
  slug: "en-la-onda",
  name: "En la onda",
  summary: "Una escala entre dos extremos, como «cringe» y «aura», y un punto secreto que solo ve una persona. Da una pista y el grupo mueve la aguja para acertar.",
  players: { min: 2, max: null, ideal: [4, 10] },
  tones: ["tranquilo", "risas", "atrevido"],
  durations: ["normal"],
  minutes: [10, 30],
  needsAcquaintance: true,
  status: "playable",
  symbol: "◠",
  related: ["que-prefieres", "quien-es-mas-probable", "el-impostor"],
  seo: {
    title: "En la onda: juego de escalas y pistas online",
    description: "Juega a En la onda con un solo móvil: 150 escalas como «cringe ↔ aura», un objetivo secreto, una pista y una aguja. Cooperativo o por equipos, desde 2.",
    h1: "En la onda: ¿pensáis lo mismo?",
    kicker: "De 2 a 12+ jugadores · 10–30 min",
  },
  contentPages: [{
    slug: "escalas",
    title: "Escalas para En la onda: 150 ideas",
    description: "150 escalas originales para jugar a En la onda: de «infravalorado» a «sobrevalorado», de «cringe» a «aura» y de «beige flag» a «red flag», con ideas de pistas.",
    label: "Las 150 escalas",
  }],
};
