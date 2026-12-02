import type { GameMeta } from "../types";

export const meta: GameMeta = {
  slug: "el-impostor",
  name: "El impostor",
  summary: "Todos reciben la misma palabra secreta menos una persona, que no sabe cuál es. Por turnos decís una pista y después votáis quién creéis que es el impostor.",
  players: { min: 3, max: 12, ideal: [4, 8] },
  tones: ["risas"],
  durations: ["rapido", "normal"],
  minutes: [10, 25],
  needsAcquaintance: false,
  status: "playable",
  symbol: "?",
  related: ["palabras-prohibidas", "quien-es-mas-probable", "la-bomba"],
  seo: {
    title: "Juego del impostor online con un móvil",
    description: "Juega al juego del impostor online gratis con un solo móvil: reparto secreto de palabras en 12 categorías, pistas por turnos, votación y marcador. Sin registro.",
    h1: "El impostor, juego de palabras online",
    kicker: "De 3 a 12 jugadores · Gratis · Un solo móvil",
  },
  contentPages: [
    {
      slug: "palabras",
      title: "Palabras para el impostor: 360 ideas en 12 temas",
      description: "Lista de 360 palabras para jugar al impostor sin app, en 12 categorías y con una pista para el modo fácil. Consejos para elegir tema y repartirlas.",
      label: "Palabras para el impostor",
    },
    {
      slug: "que-decir",
      title: "Qué decir si eres el impostor: pistas",
      description: "Guía práctica sobre qué decir si eres el impostor: pistas por turno, palabras comodín por categoría, cómo leer a los demás y cómo defenderte al votar.",
      label: "Qué decir si eres el impostor",
    },
  ],
};
