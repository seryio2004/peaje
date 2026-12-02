"use client";

import { useEffect, useState } from "react";
import { GAME_TONES, TONE_LABELS, type GameTone } from "@/lib/games/types";
import type { TonedCard } from "@/lib/games/yo-nunca/engine/deck";
import { deckSelectionFromSearch } from "@/lib/games/yo-nunca/engine/selection";

const DEFAULT_TONES: readonly GameTone[] = ["tranquilo", "risas"];

function isTone(value: string | null | undefined): value is GameTone {
  return GAME_TONES.some(tone => tone === value);
}

export function useToneSelection<List extends string = never>(
  pool: readonly TonedCard[],
  { defaults = DEFAULT_TONES, lists }: { defaults?: readonly GameTone[]; lists?: readonly List[] } = {},
) {
  const [initial, setInitial] = useState<GameTone | List | null>();
  const [chosenTones, setTones] = useState<readonly GameTone[] | null>(null);
  useEffect(() => {
    // Like the Christmas pack, resolve the request URL after hydration.
    const selection = deckSelectionFromSearch(window.location.search, pool, lists);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setInitial(current => current === undefined ? selection : current);
  }, [pool, lists]);
  const presetTone = isTone(initial) ? initial : null;
  return {
    ready: initial !== undefined,
    tones: chosenTones ?? (presetTone ? [presetTone] : defaults),
    setTones,
    notice: chosenTones === null && presetTone ? TONE_LABELS[presetTone] : null,
    initialList: isTone(initial) ? null : initial ?? null,
  };
}

export function ListNotice({ name }: { name: string | null }) {
  if (!name) return null;
  return <p className="gs-note" role="status">Vais a jugar con la lista «{name}». Podéis cambiarla abajo.</p>;
}
