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
    title: "En la frente, adivina la palabra con el móvil",
    description: "Juego del móvil en la frente gratis y sin registro: 400 palabras en 10 packs para adivinar con pistas, acierta inclinando el móvil o con botones.",
    h1: "En la frente, adivina la palabra con pistas",
    kicker: "Móvil en la frente · De 3 a 12+ jugadores · Gratis",
  },
  contentPages: [{
    slug: "palabras",
    title: "400 palabras para jugar a En la frente",
    description: "Las 400 palabras de En la frente en 10 packs, de comida y animales a lenguaje de TikTok o primera cita, para jugar con papelitos o inventar vuestros packs.",
    label: "Lista de palabras",
  }],
};
