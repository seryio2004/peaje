import type { GameMeta } from "../types";

export const meta: GameMeta = {
  slug: "adivina-el-dibujo",
  name: "Adivina el dibujo",
  summary: "Una persona ve la palabra en secreto y la dibuja con el dedo en la pizarra del móvil. El resto grita respuestas antes de que se acabe el minuto.",
  players: { min: 3, max: null, ideal: [4, 10] },
  tones: ["tranquilo", "risas"],
  durations: ["normal", "largo"],
  minutes: [15, 40],
  needsAcquaintance: false,
  status: "playable",
  symbol: "✎",
  related: ["dimelo-sin-decirmelo", "palabras-prohibidas", "en-la-frente"],
  seo: {
    title: "Adivina el dibujo: dibujar y adivinar con amigos",
    description: "Juega gratis a Adivina el dibujo con un solo móvil: pizarra táctil, 180 palabras para dibujar en tres dificultades, reloj y marcador por equipos, sin registro.",
    h1: "Adivina el dibujo, el juego de dibujar en el móvil",
  },
  contentPages: [{
    slug: "palabras",
    title: "Palabras para dibujar y adivinar: 180 ideas",
    description: "180 palabras para dibujar y adivinar por dificultad: objetos, acciones, lugares, refranes y cine. Para jugar con papel y lápiz o en la pizarra del móvil.",
    label: "Palabras para dibujar",
  }],
};
