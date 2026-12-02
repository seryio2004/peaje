import type { GameMeta } from "../types";

export const meta: GameMeta = {
  slug: "tres-en-cinco",
  name: "3 en 5",
  summary: "Sale una categoría y tienes cinco segundos para decir tres cosas que encajen. Parece fácil hasta que todo el grupo te mira.",
  players: { min: 2, max: null, ideal: [3, 10] },
  tones: ["tranquilo", "risas", "atrevido"],
  durations: ["rapido", "normal"],
  minutes: [5, 20],
  needsAcquaintance: false,
  status: "playable",
  symbol: "5",
  related: ["la-bomba", "palabras-prohibidas", "dimelo-sin-decirmelo"],
  seo: {
    title: "Juego de 5 segundos online: 3 en 5",
    description: "Juega gratis al juego de 5 segundos online con un solo móvil: 3 en 5 trae 150 categorías, cuenta atrás, rebotes y marcador para decir tres cosas a tiempo.",
    h1: "3 en 5, di tres cosas en cinco segundos",
    kicker: "Juego de 5 segundos · De 2 a 12+ jugadores · Gratis",
  },
  contentPages: [{
    slug: "categorias",
    title: "150 categorías para jugar a 3 en 5",
    description: "Las 150 categorías de 3 en 5, tranquilas, de risas y atrevidas, con respuestas de ejemplo y consejos para jugar al reto de tres cosas en cinco segundos.",
    label: "Categorías de 3 en 5",
  }],
};
