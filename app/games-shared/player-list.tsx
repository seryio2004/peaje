"use client";
import { useCallback, useEffect, useId, useState } from "react";
import { readStored, writeStored } from "@/lib/storage";
import { cleanPlayerName, isPlayerList, normalizePlayers, playerCountError, PLAYER_LIST_MAX, PLAYER_NAME_MAX, PLAYERS_STORAGE_KEY } from "@/lib/games/shared/players";

/**
 * Player names shared by every pass-the-phone game and remembered in
 * localStorage («peaje.players.v1», listed on /cookies/). Storage is optional:
 * in private mode the list simply lives in memory.
 *
 * `ready` is false until the stored list has been read after hydration, so the
 * prerendered HTML and the first client render match.
 *
 * @example
 * const { players, setPlayers, ready } = usePlayerList();
 * if (!ready) return null;
 * return <PlayerListEditor players={players} onChange={setPlayers} min={3} max={null} />;
 */
export function usePlayerList(initial: readonly string[] = []) {
  const [players, setState] = useState<string[]>(() => normalizePlayers(initial));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const stored = readStored(PLAYERS_STORAGE_KEY, isPlayerList);
    // Reading browser storage after hydration is an external sync, not derived state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (stored) setState(normalizePlayers(stored));
    setReady(true);
  }, []);
  const setPlayers = useCallback((next: readonly string[]) => {
    const clean = normalizePlayers(next);
    setState(clean);
    writeStored(PLAYERS_STORAGE_KEY, clean);
  }, []);
  return { players, setPlayers, ready };
}

/**
 * Accessible editor: add, rename, reorder and remove players. Shows a message
 * when the count is outside [min, max] (max null = no limit).
 */
export function PlayerListEditor({ players, onChange, min = 2, max = null, english = false, label = english ? "Players" : "Jugadores" }: {
  english?: boolean;
  players: readonly string[];
  onChange: (players: string[]) => void;
  min?: number;
  max?: number | null;
  label?: string;
}) {
  const [draft, setDraft] = useState("");
  const id = useId();
  const limit = Math.min(max ?? PLAYER_LIST_MAX, PLAYER_LIST_MAX);
  const error = playerCountError(players.length, min, max, english);
  const add = () => {
    const name = cleanPlayerName(draft);
    if (!name || players.length >= limit) return;
    onChange([...players, name]);
    setDraft("");
  };
  const move = (from: number, to: number) => {
    const next = players.slice();
    [next[from], next[to]] = [next[to], next[from]];
    onChange(next);
  };
  return <fieldset className="rec-group gs-play">
    <legend>{label} ({players.length})</legend>
    {players.length > 0 && <ol className="gs-players">
      {players.map((name, index) => <li key={name + index}>
        <input aria-label={english ? `Player ${index + 1} name` : `Nombre del jugador ${index + 1}`} defaultValue={name} maxLength={PLAYER_NAME_MAX}
          onBlur={event => { const value = cleanPlayerName(event.currentTarget.value); if (value && value !== name) onChange(players.map((other, position) => position === index ? value : other)); else event.currentTarget.value = name; }} />
        <button type="button" className="gs-icon-button" aria-label={english ? `Move ${name} up` : `Subir a ${name}`} disabled={index === 0} onClick={() => move(index, index - 1)}>↑</button>
        <button type="button" className="gs-icon-button" aria-label={english ? `Remove ${name}` : `Quitar a ${name}`} onClick={() => onChange(players.filter((_, position) => position !== index))}>×</button>
      </li>)}
    </ol>}
    <form className="gs-player-add" onSubmit={event => { event.preventDefault(); add(); }}>
      <label className="sr-only" htmlFor={id}>{english ? "New player name" : "Nombre del nuevo jugador"}</label>
      <input id={id} value={draft} maxLength={PLAYER_NAME_MAX} placeholder={english ? "Name" : "Nombre"} autoComplete="off" enterKeyHint="done" onChange={event => setDraft(event.target.value)} disabled={players.length >= limit} />
      <button type="submit" className="secondary-button" disabled={!cleanPlayerName(draft) || players.length >= limit}>{english ? "Add player" : "Añadir"}</button>
    </form>
    {error && <p className="gs-error" role="status">{error}</p>}
  </fieldset>;
}
