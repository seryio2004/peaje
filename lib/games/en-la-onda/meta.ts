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
    title: "En la onda, juego de escalas y pistas online",
    description: "Juega gratis a En la onda online con un solo móvil: 150 escalas de extremos, objetivo oculto, una pista y una aguja. Cooperativo o por equipos sin registro.",
    h1: "En la onda, adivina en qué punto de la escala",
    kicker: "Escalas y pistas · De 2 a 12+ jugadores · Gratis",
  },
  contentPages: [{
    slug: "escalas",
    title: "Escalas para En la onda: 150 ideas",
    description: "150 escalas originales para jugar a En la onda: de «infravalorado» a «sobrevalorado», de «cringe» a «aura» y de «beige flag» a «red flag», con ideas de pistas.",
    label: "Las 150 escalas",
  }],
};
