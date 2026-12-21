"use client";
/**
 * Client pieces shared by the four phrase games (imported from the other three
 * game folders): the deck hook with session memory, tone chooser, card,
 * navigation, player score buttons and ranking.
 */
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { readStored, writeStored } from "@/lib/storage";
import { createRng, randomSeed, type Rng } from "@/lib/games/shared/random";
import { GAME_TONES, TONE_LABELS, type GameTone } from "@/lib/games/types";
import {
  canGoBack, changeTones, countByTone, createDeck, currentCard, deckProgress, DECK_MEMORY_KEY, isDeckMemoryStore,
  nextCard, previousCard, rememberDeck, skipCard, type Deck, type TonedCard,
} from "@/lib/games/yo-nunca/engine/deck";
import type { RankedPlayer } from "@/lib/games/yo-nunca/engine/tally";
import styles from "./deck.module.css";

/** One random generator per mounted game, created on first use (never during render). */
export function useRng(): () => Rng {
  const ref = useRef<Rng | null>(null);
  return useCallback(() => {
    if (!ref.current) ref.current = createRng(randomSeed());
    return ref.current;
  }, []);
}

function readMemory() {
  return readStored(DECK_MEMORY_KEY, isDeckMemoryStore, "session");
}

/**
 * A deck of cards of the chosen tones. Seen and skipped cards are remembered in
 * sessionStorage («peaje.cartas-vistas.v1», under `memoryKey`) so a reload or a
 * change of tone does not deal the same cards first. Storage is optional.
 */
export function useCardDeck<T extends TonedCard>(memoryKey: string, pool: readonly T[]) {
  const [deck, setDeck] = useState<Deck | null>(null);
  // Cards shown since the last start(), for the end-of-match summary (deck.seen also holds earlier sessions).
  const [played, setPlayed] = useState<readonly number[]>([]);
  const rng = useRng();
  const commit = useCallback((next: Deck, fresh = false) => {
    setDeck(next);
    const shown = currentCard(next);
    setPlayed(list => fresh ? [shown] : list.includes(shown) ? list : [...list, shown]);
    writeStored(DECK_MEMORY_KEY, rememberDeck(readMemory(), memoryKey, next), "session");
  }, [memoryKey]);
  const start = useCallback((tones: readonly GameTone[]) => {
    commit(createDeck(pool, tones, rng(), readMemory()?.[memoryKey] ?? {}), true);
  }, [commit, memoryKey, pool, rng]);
  const index = deck ? currentCard(deck) : null;
  return {
    deck,
    index,
    card: index === null ? null : pool[index],
    progress: deck ? deckProgress(deck, pool) : null,
    /** Different cards shown since start(), without the ones the group skipped. */
    played: deck ? played.filter(index => !deck.skipped.includes(index)).length : 0,
    canGoBack: deck ? canGoBack(deck) : false,
    start,
    next: () => { if (deck) commit(nextCard(deck, pool, rng())); },
    previous: () => { if (deck) commit(previousCard(deck)); },
    skip: () => { if (deck) commit(skipCard(deck, pool, rng())); },
    setTones: (tones: readonly GameTone[]) => { if (deck) commit(changeTones(deck, pool, tones, rng())); },
    stop: () => setDeck(null),
  };
}

/**
 * End-of-match line about what is left in the deck. Both nouns used are
 * feminine (frase, pregunta), hence «esas».
 */
export function freshCardsNote(deck: ReturnType<typeof useCardDeck>, one: string, many: string): string {
  const unseen = deck.progress ? deck.progress.totalOfTones - deck.progress.seenOfTones : 0;
  return unseen > 0
    ? `${unseen === 1 ? `Queda 1 ${one}` : `Quedan ${unseen} ${many}`} de estos tonos sin salir. La próxima ronda empieza por esas.`
    : `Ya han salido todas las ${many} de estos tonos. La próxima ronda las vuelve a barajar.`;
}

/** Multi-select of tones with the number of cards of each. At least one stays checked. */
export function ToneChooser({ pool, value, onChange, legend = "Tono" }: { pool: readonly TonedCard[]; value: readonly GameTone[]; onChange: (tones: GameTone[]) => void; legend?: string }) {
  const counts = countByTone(pool);
  const available = GAME_TONES.filter(tone => counts[tone] > 0);
  const hintId = useId();
  return <fieldset className="rec-group">
    <legend>{legend}</legend>
    <div className="rec-options" aria-describedby={hintId}>
      {available.map(tone => {
        const checked = value.includes(tone);
        return <label className="rec-chip" key={tone}>
          <input type="checkbox" checked={checked} disabled={checked && value.length === 1}
            onChange={() => onChange(checked ? value.filter(other => other !== tone) : available.filter(other => other === tone || value.includes(other)))} />
          <span>{TONE_LABELS[tone]} · {counts[tone]}</span>
        </label>;
      })}
    </div>
    <p className="rec-note" id={hintId}>Puedes mezclar tonos. «Atrevido» es ligoteo y vergüenza ligera, nada subido de tono.</p>
  </fieldset>;
}

/**
 * Big card. Takes the focus when it appears (the button that opened it is gone)
 * and its text is announced when it changes.
 */
/**
 * `dealKey` changes with every new card or turn: the text is dealt in again (.gs-deal),
 * so a tap on «Siguiente» visibly lands even when two phrases look alike.
 */
export function PhraseCard({ label, tone, children, hint, dealKey }: { label: string; tone?: GameTone; children: ReactNode; hint?: ReactNode; dealKey?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { ref.current?.focus({ preventScroll: false }); }, []);
  return <div className={`gs-cardface ${styles.card}`} ref={ref} tabIndex={-1} role="group" aria-roledescription="tarjeta" aria-label={label}>
    <div className={`gs-label ${styles.cardTop}`} aria-hidden="true"><span>{label}</span>{tone && <span>{TONE_LABELS[tone]}</span>}</div>
    <div aria-live="polite" aria-atomic="true"><div key={dealKey} className="gs-deal">{children}</div></div>
    {hint && <p className={styles.cardHint}>{hint}</p>}
  </div>;
}

/** «Anterior · Saltar · Siguiente» plus the card counter. */
export function DeckNav({ deck, nextLabel = "Siguiente", skipLabel = "Saltar", onNext, extraHint }: { deck: ReturnType<typeof useCardDeck>; nextLabel?: string; skipLabel?: string; onNext?: () => void; extraHint?: string }) {
  if (!deck.progress) return null;
  const { number, total, round, seenOfTones, totalOfTones } = deck.progress;
  return <>
    <div className={styles.nav}>
      <button type="button" className="secondary-button" onClick={deck.previous} disabled={!deck.canGoBack}>← Anterior</button>
      <button type="button" className="secondary-button" onClick={deck.skip} title="No vuelve a salir mientras queden otras">{skipLabel}</button>
      <button type="button" className="primary-button" onClick={onNext ?? deck.next}>{nextLabel} →</button>
    </div>
    <p className={styles.counter}>
      Tarjeta {number} de {total}{round > 1 ? ` · vuelta ${round}` : ""} · vistas {seenOfTones}/{totalOfTones}{extraHint ? " · " + extraHint : ""}
    </p>
  </>;
}

/** Buttons with a counter per player. `pressed` marks players already counted for the current card. */
export function PlayerScoreButtons({ players, points, pressed, onToggle, label, unit = "pt" }: { players: readonly string[]; points: (name: string) => number; pressed?: (name: string) => boolean; onToggle: (name: string) => void; label: string; unit?: string }) {
  return <ul className={styles.players} aria-label={label}>
    {players.map(name => <li key={name}>
      <button type="button" className={styles.playerButton} aria-pressed={pressed ? pressed(name) : undefined} onClick={() => onToggle(name)}>
        <span>{name}</span><span aria-label={`${points(name)} ${unit}`}>{points(name)}</span>
      </button>
    </li>)}
  </ul>;
}

/** Final or running ranking. `detail` adds a line under each player. */
export function Ranking({ ranked, unit, detail }: { ranked: readonly RankedPlayer[]; unit: (points: number) => string; detail?: (name: string) => string | null }) {
  return <ol className={styles.ranking}>
    {ranked.map(entry => {
      const extra = detail?.(entry.name);
      return <li key={entry.name} data-top={entry.rank === 1 && entry.points > 0}>
        <span className={styles.rank}>{entry.rank}.</span><span>{entry.name}</span><span className={styles.rankPoints}>{unit(entry.points)}</span>
        {extra && <span className={styles.rankDetail}>{extra}</span>}
      </li>;
    })}
  </ol>;
}

/** Labelled checkbox used for optional features (scoreboard, ranking). */
export function Toggle({ checked, onChange, children }: { checked: boolean; onChange: (checked: boolean) => void; children: ReactNode }) {
  return <label className="gs-toggle"><input type="checkbox" checked={checked} onChange={event => onChange(event.target.checked)} />{children}</label>;
}

/** «Cambiar el tono» during the game, without losing the session memory. `aside` shares its row (for «Terminar partida»). */
export function ToneSwitcher({ pool, deck, aside }: { pool: readonly TonedCard[]; deck: ReturnType<typeof useCardDeck>; aside?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  if (!deck.deck) return null;
  return <div>
    <div className="gs-game-foot">
      <button type="button" className="secondary-button gs-small" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {open ? "Cerrar" : "Cambiar el tono"}
      </button>
      {aside}
    </div>
    {open && <div id={id} className={`gs-panel ${styles.drawer}`}>
      <ToneChooser pool={pool} value={deck.deck.tones} onChange={deck.setTones} legend="Tono de las próximas tarjetas" />
    </div>}
  </div>;
}

/** Ref that receives the focus when the element mounts (give the element tabIndex={-1}). */
export function useFocusOnMount<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => { ref.current?.focus(); }, []);
  return ref;
}
