import { GAME_TONES, type GameTone } from "../../types";
import type { TonedCard } from "./deck";

export function deckSelectionFromSearch<List extends string>(
  search: string,
  pool: readonly TonedCard[],
  lists: readonly List[] = [],
): GameTone | List | null {
  const requested = new URLSearchParams(search).get("tono");
  return lists.find(list => list === requested)
    ?? GAME_TONES.find(tone => tone === requested && pool.some(card => card.tono === tone))
    ?? null;
}
