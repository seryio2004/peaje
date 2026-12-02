import type { GameMeta } from "../types";

export const meta: GameMeta = {
  slug: "dimelo-sin-decirmelo",
  name: "Dímelo sin decírmelo",
  summary: "Sale una palabra y una restricción: solo gestos, solo sonidos, una sílaba… Hazla adivinar a tu equipo antes de que se acabe el tiempo.",
  players: { min: 4, max: null, ideal: [4, 12] },
  tones: ["tranquilo", "risas", "atrevido"],
  durations: ["normal", "largo"],
  minutes: [15, 40],
  needsAcquaintance: false,
  status: "playable",
  symbol: "≈",
  related: ["palabras-prohibidas", "en-la-frente", "tres-en-cinco"],
  seo: {
    title: "Dímelo sin decírmelo, mímica por equipos",
    description: "Juega gratis a Dímelo sin decírmelo online por equipos con un móvil: 240 palabras y 12 restricciones de mímica, gestos y sonidos contrarreloj sin registro.",
    h1: "Dímelo sin decírmelo, juega con gestos y pistas",
    kicker: "Mímica con restricciones · Por equipos · Gratis",
  },
  contentPages: [{
    slug: "palabras",
    title: "240 palabras para Dímelo sin decírmelo",
    description: "Las 240 palabras y las 12 restricciones de Dímelo sin decírmelo: mímica, sonidos y frases de una sílaba por equipos, en tono tranquilo, de risas o atrevido.",
    label: "Palabras y restricciones",
  }],
};
