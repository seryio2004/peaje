import type { GameMeta } from "../types";

export const meta: GameMeta = {
  slug: "verdad-o-reto",
  name: "Verdad o reto",
  summary: "El móvil sortea a quién le toca, esa persona elige verdad o reto y sale la tarjeta. Cumplir suma puntos y pasar siempre está permitido, sin dar explicaciones.",
  players: { min: 2, max: 12, ideal: [4, 8] },
  tones: ["tranquilo", "risas", "atrevido"],
  durations: ["normal", "largo"],
  minutes: [20, 45],
  needsAcquaintance: true,
  status: "playable",
  symbol: "♦",
  related: ["yo-nunca", "quien-es-mas-probable", "que-prefieres"],
  seo: {
    title: "Verdad o reto online con un solo móvil",
    description: "Juega a Verdad o reto online gratis con amigos o en pareja en un solo móvil: sorteo sin repetir, 150 verdades, 150 retos para casa y pase libre siempre.",
    h1: "Juega a Verdad o reto online",
    kicker: "De 2 a 12 jugadores · Gratis · Sin registro",
  },
  contentPages: [{
    slug: "preguntas-y-retos",
    title: "Preguntas y retos para Verdad o reto: 300 ideas",
    description: "150 preguntas de verdad y 150 retos originales para Verdad o reto, por tonos: retos de menos de un minuto, sin salir del salón ni escribir a nadie.",
    label: "Las 150 verdades y 150 retos",
  }, {
    slug: "preguntas-atrevidas",
    title: "Preguntas atrevidas de Verdad o reto",
    description: "Preguntas y retos atrevidos de Verdad o reto sobre citas, primeras impresiones y ligoteo. Leed las tarjetas en grupo o elegid el tono Atrevido en el móvil.",
    label: "Preguntas y retos atrevidos",
  }],
};
