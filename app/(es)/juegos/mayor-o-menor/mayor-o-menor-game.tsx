"use client";
import { useMatchMetrics } from "@/app/games-shared/use-match-metrics";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import PlayingCard from "../../../playing-card";
import { PlayerListEditor, usePlayerList } from "../../../games-shared/player-list";
import GameEnd from "../../../games-shared/game-end";
import { readStored, writeStored } from "@/lib/storage";
import { siteConfig } from "@/lib/config";
import { createRng, randomSeed, type Rng } from "@/lib/games/shared/random";
import {
  cardName, continueAfterMiss, endTurn, guessNext, isRecord, LAP_OPTIONS, ranking, RECORD_STORAGE_KEY,
  shareRecordText, startStreak, startTurnMatch, type Guess, type StreakState, type TurnMatch,
} from "@/lib/games/mayor-o-menor/logic";
import styles from "./mayor-o-menor.module.css";

type Mode = "menu" | "solo" | "setup" | "turns";
const GAME_URL = siteConfig.siteUrl + "/juegos/mayor-o-menor/";

function describe(state: StreakState): string {
  const last = state.last;
  if (!last) return `Carta inicial: ${cardName(state.current)}. ¿La siguiente será mayor o menor?`;
  const said = last.guess === "mayor" ? "mayor" : "menor";
  if (last.correct) return `${cardName(last.card)}: acierto. Racha de ${state.streak}.`;
  if (last.card.rank === last.reference.rank) return `${cardName(last.card)}: mismo valor que el ${cardName(last.reference)}. Empate cuenta como fallo.`;
  return `${cardName(last.card)}: dijiste ${said} y no lo era. Fallo.`;
}

export default function MayorOMenorGame() {
  const rngRef = useRef<Rng | null>(null);
  const rng = () => (rngRef.current ??= createRng(randomSeed()));
  const [mode, setMode] = useState<Mode>("menu");
  const [state, setState] = useState<StreakState | null>(null);
  const [record, setRecord] = useState(0);
  const [newRecord, setNewRecord] = useState(false);
  const [vibration, setVibration] = useState(true);
  const [laps, setLaps] = useState<number>(1);
  const [match, setMatch] = useState<TurnMatch | null>(null);
  const { start: startMetrics } = useMatchMetrics("mayor-o-menor", (mode === "solo" && !!state?.failed) || (mode === "turns" && !!match?.finished));
  const [shareNote, setShareNote] = useState("");
  const { players, setPlayers, ready } = usePlayerList();
  const tableRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = readStored(RECORD_STORAGE_KEY, isRecord);
    // Reading browser storage after hydration is an external sync, not derived state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (stored !== null) setRecord(stored);
  }, []);

  useEffect(() => { if (state?.failed) resultRef.current?.focus(); }, [state?.failed]);

  const vibrate = (pattern: number | number[]) => {
    if (!vibration) return;
    try { navigator.vibrate?.(pattern); } catch { /* Not supported: the game works without it. */ }
  };

  const startSolo = () => { startMetrics(); setState(startStreak(rng())); setNewRecord(false); setShareNote(""); setMode("solo"); };

  const guess = (choice: Guess) => {
    if (!state || state.failed) return;
    const next = guessNext(state, choice, rng());
    vibrate(next.failed ? [90, 60, 90] : 20);
    if (mode === "solo" && next.streak > record) {
      setRecord(next.streak);
      setNewRecord(true);
      writeStored(RECORD_STORAGE_KEY, next.streak);
    }
    setState(next);
  };

  const keepPlaying = () => {
    if (!state) return;
    startMetrics();
    setState(continueAfterMiss(state));
    setNewRecord(false);
    setShareNote("");
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!state || state.failed || (event.target as HTMLElement).closest("input, select, textarea")) return;
    if (event.key === "ArrowUp") { event.preventDefault(); guess("mayor"); }
    if (event.key === "ArrowDown") { event.preventDefault(); guess("menor"); }
  };

  const share = async () => {
    const text = shareRecordText(record, GAME_URL);
    try {
      if (navigator.share) { await navigator.share({ title: "Mayor o menor exprés", text }); setShareNote("Compartido."); return; }
      if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); setShareNote("Texto copiado: pégalo donde quieras."); return; }
      setShareNote(text);
    } catch (error) {
      if ((error as DOMException)?.name !== "AbortError") setShareNote(text);
    }
  };

  const startTurns = () => {
    startMetrics();
    setMatch(startTurnMatch(players, laps));
    setState(startStreak(rng()));
    setMode("turns");
  };

  const nextPlayer = () => {
    if (!match || !state) return;
    const updated = endTurn(match, state.streak);
    setMatch(updated);
    setState(continueAfterMiss(state));
    requestAnimationFrame(() => tableRef.current?.focus());
  };

  const backToMenu = () => { setMode("menu"); setState(null); setMatch(null); setShareNote(""); };

  const options = <div className={styles.options}>
    <label className="gs-toggle"><input type="checkbox" checked={vibration} onChange={event => setVibration(event.target.checked)} /> Vibrar al acertar y al fallar</label>
  </div>;

  if (mode === "menu") return <div className={styles.game}>
    <p className="gs-note" aria-live="polite">{record > 0 ? <>Tu récord en este móvil: <strong>{record}</strong> {record === 1 ? "carta" : "cartas"} seguidas.</> : "Todavía no tienes récord en este móvil."}</p>
    <div className={styles.modes}>
      <button type="button" className={styles.mode} onClick={startSolo}><strong>Jugar solo</strong><span>Racha infinita: la baraja se vuelve a mezclar cuando se acaba. Se guarda tu récord.</span></button>
      <button type="button" className={styles.mode} onClick={() => setMode("setup")}><strong>Por turnos</strong><span>Cada persona juega su racha y pasa el móvil. Ranking al terminar las vueltas.</span></button>
    </div>
    {options}
  </div>;

  if (mode === "setup") return <div className={styles.game}>
    {ready && <PlayerListEditor players={players} onChange={setPlayers} min={2} max={8} />}
    <div className={styles.options}>
      <label className={`gs-field ${styles.laps}`}><span className="rec-label">Vueltas</span>
        <select className="gs-select" value={laps} onChange={event => setLaps(Number(event.target.value))}>
          {LAP_OPTIONS.map(value => <option key={value} value={value}>{value}</option>)}
        </select>
      </label>
    </div>
    {options}
    <div className="gs-button-row">
      <button type="button" className="secondary-button" onClick={backToMenu}>Volver</button>
      <button type="button" className="primary-button" disabled={!ready || players.length < 2 || players.length > 8} onClick={startTurns}>Empezar por turnos</button>
    </div>
  </div>;

  if (!state) return null;

  if (mode === "turns" && match?.finished) {
    const rows = ranking(match.players, match.best);
    return <div className={styles.game}>
      <div className={`gs-panel ${styles.result}`} ref={resultRef} tabIndex={-1} aria-live="polite">
        <h3>{rows[0].best > 0 ? `Gana ${rows.filter(row => row.position === 1).map(row => row.name).join(" y ")}` : "Nadie ha acertado ninguna"}</h3>
        <table className="gs-table">
          <caption className="sr-only">Mejor racha de cada jugador</caption>
          <thead><tr><th scope="col">#</th><th scope="col">Jugador</th><th scope="col">Mejor racha</th></tr></thead>
          <tbody>{rows.map(row => <tr key={row.name}><td>{row.position}</td><th scope="row">{row.name}</th><td>{row.best}</td></tr>)}</tbody>
        </table>
        <div className="gs-button-row">
          <button type="button" className="secondary-button" onClick={backToMenu}>Menú</button>
          <button type="button" className="primary-button" onClick={startTurns}>Revancha</button>
        </div>
      </div>
      <GameEnd game="mayor-o-menor" players={match.players.length} />
    </div>;
  }

  const player = mode === "turns" && match ? match.players[match.turn] : null;
  const result = state.last ? (state.last.correct ? "hit" : "fail") : undefined;

  return <div className={styles.game} onKeyDown={onKeyDown}>
    <div className={styles.scoreboard}>
      {player && match ? <span>Turno de <strong>{player}</strong> · vuelta {match.lap + 1}/{match.laps}</span> : <span>Racha <strong>{state.streak}</strong></span>}
      {player ? <span>Racha <strong>{state.streak}</strong></span> : <span>Récord <strong>{record}</strong></span>}
    </div>
    <div className={`game-root ${styles.table}`} data-result={result} ref={tableRef} tabIndex={-1} aria-label="Mesa">
      <PlayingCard key={state.current.id + state.reshuffles} card={state.current} reference label="Referencia" />
      <div className={styles.pile} aria-hidden="true"><div className={styles.back}>?</div>{state.deck.length} en el mazo</div>
    </div>
    <p className={`gs-message ${styles.status}`} data-result={result} role="status">{describe(state)}</p>
    {!state.failed && <div className="gs-answers">
      <button type="button" className="secondary-button gs-pick" onClick={() => guess("mayor")} aria-keyshortcuts="ArrowUp">↑ Mayor</button>
      <button type="button" className="secondary-button gs-pick" onClick={() => guess("menor")} aria-keyshortcuts="ArrowDown">↓ Menor</button>
    </div>}
    {!state.failed && <p className="gs-note">Con teclado: flecha arriba para mayor, flecha abajo para menor. El 2 es la más baja y el as la más alta.</p>}
    {!state.failed && <button type="button" className="secondary-button" onClick={backToMenu}>{player ? "Salir de la partida" : "Volver al menú"}</button>}
    {state.failed && <div className={`gs-panel ${styles.result}`} ref={resultRef} tabIndex={-1}>
      {player && match ? <>
        <h3>{player}: racha de {state.streak}</h3>
        <p>{match.turn === match.players.length - 1 && match.lap + 1 >= match.laps ? "Era el último turno." : `Pasa el móvil a ${match.players[(match.turn + 1) % match.players.length]}. La carta que ha salido es su referencia.`}</p>
        <div className="gs-button-row">
          <button type="button" className="secondary-button" onClick={backToMenu}>Salir</button>
          <button type="button" className="primary-button" onClick={nextPlayer}>{match.turn === match.players.length - 1 && match.lap + 1 >= match.laps ? "Ver ranking" : "Siguiente jugador"}</button>
        </div>
      </> : <>
        <h3>{newRecord ? `¡Nuevo récord: ${state.streak}!` : `Racha de ${state.streak}`}</h3>
        <p>{newRecord ? "Guardado en este móvil." : `Tu récord sigue en ${record}.`}</p>
        <div className="gs-button-row">
          <button type="button" className="primary-button" onClick={keepPlaying}>Otra racha</button>
          {record > 0 && <button type="button" className="secondary-button" onClick={share}>Compartir récord</button>}
          <button type="button" className="secondary-button" onClick={backToMenu}>Menú</button>
        </div>
        {shareNote && <p className="gs-note" role="status">{shareNote}</p>}
      </>}
    </div>}
    {options}
  </div>;
}
