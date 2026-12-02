import type { GameMeta } from "../types";

export const meta: GameMeta = {
  slug: "quien-es-mas-probable",
  name: "¿Quién es más probable?",
  summary: "Sale una situación, el móvil cuenta «3, 2, 1» y todos señalan a la vez a quien la ven más capaz de protagonizarla. Si apuntáis los votos, hay ranking al final.",
  players: { min: 3, max: null, ideal: [5, 10] },
  tones: ["tranquilo", "risas", "atrevido"],
  durations: ["rapido", "normal"],
  minutes: [10, 25],
  needsAcquaintance: true,
  status: "playable",
  symbol: "★",
  related: ["yo-nunca", "verdad-o-reto", "que-prefieres"],
  seo: {
    title: "¿Quién es más probable? Juego online",
    description: "Juega gratis a ¿Quién es más probable? online con un solo móvil: 180 preguntas en tres tonos, cuenta atrás para señalar a la vez y ranking opcional.",
    h1: "Juega a ¿Quién es más probable? con amigos",
    kicker: "De 3 a 12+ jugadores · Gratis · Un solo móvil",
  },
  contentPages: [{
    slug: "preguntas",
    title: "Preguntas de ¿Quién es más probable?: 180 ideas",
    description: "180 preguntas originales de ¿Quién es más probable? para amigos, separadas en tranquilas, de risas y atrevidas, con trucos para que nadie se sienta señalado.",
    label: "Las 180 preguntas",
  }],
};
