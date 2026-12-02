import type { GameTone } from "../types";
import { QUE_PREFIERES } from "./data/dilemas";
import { DIFICILES_EXTRA, PAREJAS_CITAS_EXTRA, PAREJAS_CONVIVENCIA_EXTRA } from "./data/listas-extra";

// Positions in the source deck, starting at 1, in the editorial reading order.
export const PAREJAS_CONVIVENCIA = [6, 8, 12, 13, 17, 20, 21, 22, 24, 30, 33, 37, 39, 43, 45, 50];
export const PAREJAS_CITAS = [105, 110, 115, 116, 120, 125, 127, 128, 134, 135, 137, 138, 139, 141, 148, 150];
const DIFICILES_POSICIONES = [
  1, 2, 3, 4, 5, 7, 10, 11, 14, 15, 16, 18, 19, 25, 28, 29, 31, 32, 34, 35,
  36, 40, 41, 42, 44, 46, 48, 49, 103, 106, 107, 114, 121, 130, 144,
];

export const DILEMMA_LIST_IDS = ["parejas", "dificiles"] as const;
export type DilemmaList = (typeof DILEMMA_LIST_IDS)[number];

function editorialDeck(positions: readonly number[], extra: readonly { a: string; b: string }[], tone: GameTone) {
  return [
    ...positions.map(position => QUE_PREFIERES[position - 1]),
    ...extra.map(card => ({ ...card, tono: tone })),
  ];
}

export const CONVIVENCIA_DILEMAS = editorialDeck(PAREJAS_CONVIVENCIA, PAREJAS_CONVIVENCIA_EXTRA, "tranquilo");
export const CITAS_DILEMAS = editorialDeck(PAREJAS_CITAS, PAREJAS_CITAS_EXTRA, "atrevido");

export const DILEMMA_LISTS = {
  parejas: [...CONVIVENCIA_DILEMAS, ...CITAS_DILEMAS],
  dificiles: editorialDeck(DIFICILES_POSICIONES, DIFICILES_EXTRA, "tranquilo"),
} satisfies Record<DilemmaList, readonly { a: string; b: string; tono: GameTone }[]>;
