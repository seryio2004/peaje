import type { GameMeta } from "../types";

export const meta: GameMeta = {
  slug: "concurso-de-disfraces",
  name: "Concurso de disfraces",
  summary: "Cada disfraz desfila por el salón con una pose que le toca al azar. Luego votáis en secreto, pasando el móvil, y se abren los sobres con los premios.",
  players: { min: 3, max: 12, ideal: [5, 12] },
  tones: ["risas"],
  durations: ["normal"],
  minutes: [10, 25],
  needsAcquaintance: false,
  status: "playable",
  symbol: "★",
  materials: "un disfraz cada uno, aunque sea improvisado",
  related: ["dimelo-sin-decirmelo", "en-la-frente", "quien-es-mas-probable"],
  seo: {
    title: "Concurso de disfraces: votación con un móvil",
    description: "Organiza un concurso de disfraces en casa con un solo móvil: desfile con poses, voto secreto en nueve categorías y entrega de premios. Gratis y sin registro.",
    h1: "Concurso de disfraces con votación secreta en un solo móvil",
  },
};
