import type { GameMeta } from "../types";

export const meta: GameMeta = {
  slug: "en-la-frente",
  name: "En la frente",
  summary: "Ponte el móvil en la frente sin mirar la pantalla. El grupo te da pistas y tú inclinas el móvil hacia abajo si aciertas o hacia arriba si pasas.",
  players: { min: 3, max: null, ideal: [4, 10] },
  tones: ["risas"],
  durations: ["rapido", "normal"],
  minutes: [10, 25],
  needsAcquaintance: false,
  status: "playable",
  symbol: "↑",
  related: ["palabras-prohibidas", "tres-en-cinco", "el-impostor"],
  seo: {
    title: "En la frente: adivina la palabra con el móvil",
    description: "Juega a En la frente con un solo móvil: 400 palabras en 10 packs, acierta inclinando el móvil hacia abajo, pasa hacia arriba y lleva el marcador de cada uno.",
    h1: "En la frente: adivina lo que dice tu móvil",
    kicker: "De 3 a 12+ jugadores · 10–25 min",
  },
  contentPages: [{
    slug: "palabras",
    title: "400 palabras para jugar a En la frente",
    description: "Las 400 palabras de En la frente en 10 packs, de comida y animales a lenguaje de TikTok o primera cita, para jugar con papelitos o inventar vuestros packs.",
    label: "Lista de palabras",
  }],
};
