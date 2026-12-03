import type { GameMeta } from "../types";

export const meta: GameMeta = {
  slug: "que-prefieres",
  name: "¿Qué prefieres?",
  summary: "Dos opciones en pantalla y ninguna perfecta: cada persona vota con un toque y el móvil enseña cómo se ha partido el grupo. Va igual de bien en pareja que en grupo.",
  players: { min: 2, max: null, ideal: [2, 8] },
  tones: ["tranquilo", "risas", "atrevido"],
  durations: ["rapido", "normal"],
  minutes: [5, 20],
  needsAcquaintance: false,
  status: "playable",
  symbol: "⇄",
  related: ["conversaciones-a-dos", "yo-nunca", "quien-es-mas-probable", "el-impostor"],
  seo: {
    title: "¿Qué prefieres? Juego online de dilemas",
    description: "Juega gratis a ¿Qué prefieres? online con un solo móvil: 150 dilemas en tres tonos, votación anónima con un toque y porcentajes para pareja o amigos.",
    h1: "Juega a ¿Qué prefieres? en pareja o con amigos",
    kicker: "De 2 a 12+ jugadores · Gratis · Un solo móvil",
  },
  contentPages: [{
    slug: "preguntas",
    title: "Preguntas de ¿Qué prefieres?: 150 dilemas",
    description: "150 preguntas de ¿Qué prefieres? originales y equilibradas: dilemas tranquilos para conocerse, absurdos para reír y atrevidos de citas y ligoteo suave.",
    label: "Los 150 dilemas",
  }, {
    slug: "preguntas-para-parejas",
    title: "Preguntas de ¿Qué prefieres? para parejas",
    description: "Dilemas de ¿Qué prefieres? para dos sobre convivencia, citas y planes. Elegid una opción y probad a adivinar qué votaría vuestra pareja.",
    label: "Preguntas para parejas",
  }, {
    slug: "preguntas-dificiles",
    title: "Preguntas difíciles de ¿Qué prefieres?",
    description: "Dilemas difíciles de ¿Qué prefieres? sobre rutinas, recuerdos y decisiones sociales. Votad entre dos opciones reñidas y comparad vuestros motivos.",
    label: "Preguntas difíciles",
  }, {
    slug: "preguntas-graciosas",
    title: "Preguntas graciosas de ¿Qué prefieres?",
    description: "Todos los dilemas del tono Risas de ¿Qué prefieres? para votar con amigos. Elegid entre situaciones absurdas, despistes y pequeñas vergüenzas.",
    label: "Preguntas graciosas",
  }],
};
