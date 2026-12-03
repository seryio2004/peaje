import type { GameMeta } from "../types";

export const meta: GameMeta = {
  slug: "conversaciones-a-dos",
  name: "Conversaciones a dos",
  summary: "Una pregunta abierta en pantalla y turno para cada persona con un solo móvil. Vale para conoceros en pareja o charlar en grupos de hasta seis.",
  players: { min: 2, max: 6, ideal: [2, 4] },
  tones: ["tranquilo"],
  durations: ["rapido", "normal"],
  minutes: [5, 25],
  needsAcquaintance: false,
  status: "playable",
  symbol: "❞",
  related: ["que-prefieres", "en-la-onda", "verdad-o-reto"],
  seo: {
    title: "Conversaciones a dos: preguntas para parejas",
    description: "Juega gratis a Conversaciones a dos online con un solo móvil: 150 preguntas abiertas en tres niveles para conocerse en pareja o entre amigos, sin registro.",
    h1: "Conversaciones a dos, juego de preguntas para parejas",
    kicker: "De 2 a 6 jugadores · Gratis · Un solo móvil",
  },
  contentPages: [{
    slug: "preguntas",
    title: "Preguntas para conocerse en pareja: 150 ideas",
    description: "150 preguntas abiertas para conocerse en pareja o con amigos en tres niveles: romper el hielo, preguntas profundas y en pareja. Leedlas o abrid el juego.",
    label: "Preguntas para conocerse en pareja",
  }],
};
