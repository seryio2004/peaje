"use client";
import { useMatchMetrics } from "@/app/games-shared/use-match-metrics";
import { useEffect, useState } from "react";
import { CountdownDisplay } from "../../../games-shared/countdown";
import { PlayerListEditor, usePlayerList } from "../../../games-shared/player-list";
import { randomSeed } from "@/lib/games/shared/random";
import {
  COSTUME_PACK_ID, DEFAULT_SETTINGS, MIN_PLAYERS, PACKS, settingsError, standings,
  TURN_SECONDS, turnPoints, type Result, type Settings,
} from "@/lib/games/en-la-frente/logic";
import { useForeheadTurn } from "../../../games-shared/use-forehead-turn";
import { FinishButton, MatchEnd } from "../../../games-shared/game-end";
import { joinNames } from "@/lib/games/yo-nunca/engine/tally";
import styles from "./en-la-frente.module.css";

const plural = (value: number, one: string, many: string) => `${value} ${value === 1 ? one : many}`;

function Scoreboard({ players, scores, active }: { players: readonly string[]; scores: readonly number[]; active?: string }) {
  return <table className="gs-table">
    <caption>Marcador</caption>
    <thead><tr><th scope="col">#</th><th scope="col">Jugador</th><th scope="col">Aciertos</th></tr></thead>
    <tbody>{standings(players, scores).map(row => <tr key={row.name} data-active={row.name === active}>
      <td>{row.position}</td><th scope="row">{row.name}</th><td>{row.score}</td>
    </tr>)}</tbody>
  </table>;
}

export default function EnLaFrenteGame() {
  const { players, setPlayers, ready } = usePlayerList();
  const {
    state, dispatch, phase, player, finished, setFinished, rootRef, stageRef, focusRef, timer,
    useTilt, setUseTilt, sound, setSound, vibration, setVibration, motion, sensorSeen, rotation, portrait,
    count, startTurn, endTurn, answer,
  } = useForeheadTurn();
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const { start: startMetrics } = useMatchMetrics("en-la-frente", finished);
  // Carnival links (?pack=carnaval) open with only the costume pack ticked.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("pack") !== "carnaval") return;
    // Reading the URL after hydration is an external sync, not derived state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSettings(current => ({ ...current, packs: [COSTUME_PACK_ID] }));
  }, []);
  const error = settingsError(settings, players, MIN_PLAYERS);

  const startMatch = () => {
    if (error) return;
    startMetrics();
    dispatch({ type: "start", players, settings, seed: randomSeed() });
  };

  if (!ready) return <div className={styles.game}><p className="gs-note">Cargando el juego…</p></div>;

  if (phase === "setup") {
    const allSelected = settings.packs.length === PACKS.length;
    const togglePack = (id: string) => setSettings({ ...settings, packs: settings.packs.includes(id) ? settings.packs.filter(pack => pack !== id) : [...settings.packs, id] });
    return <div className={styles.game} ref={rootRef}>
      <PlayerListEditor players={players} onChange={setPlayers} min={MIN_PLAYERS} max={null} label="Quién juega (por turnos)" />
      <fieldset className="gs-field">
        <legend>Packs de palabras ({settings.packs.length} de {PACKS.length})</legend>
        <div className={styles.packs}>{PACKS.map(pack => <label className={styles.pack} key={pack.id}>
          <input type="checkbox" checked={settings.packs.includes(pack.id)} onChange={() => togglePack(pack.id)} />
          <span>{pack.nombre}</span>
        </label>)}</div>
        <button type="button" className="secondary-button" onClick={() => setSettings({ ...settings, packs: allSelected ? [] : PACKS.map(pack => pack.id) })}>
          {allSelected ? "Quitar todos" : "Marcar todos"}
        </button>
      </fieldset>
      <fieldset className="gs-field">
        <legend>Duración del turno</legend>
        <div className="rec-options">{TURN_SECONDS.map(seconds => <label className="rec-chip" key={seconds}>
          <input type="radio" name="elf-seconds" checked={settings.seconds === seconds} onChange={() => setSettings({ ...settings, seconds })} /><span>{seconds} s</span>
        </label>)}</div>
      </fieldset>
      <fieldset className="gs-field">
        <legend>Opciones</legend>
        <label className="gs-toggle"><input type="checkbox" checked={useTilt} onChange={event => setUseTilt(event.target.checked)} /> Acertar y pasar inclinando el móvil</label>
        <label className="gs-toggle"><input type="checkbox" checked={sound} onChange={event => setSound(event.target.checked)} /> Sonidos</label>
        <label className="gs-toggle"><input type="checkbox" checked={vibration} onChange={event => setVibration(event.target.checked)} /> Vibración</label>
        <p className="gs-note">Abajo es acierto y arriba es pasar. Los botones «Acierto» y «Paso» están siempre en pantalla, y en el ordenador valen las flechas ↓ y ↑. En iPhone el navegador pide permiso para el movimiento al empezar el primer turno; la inclinación no se guarda ni se envía.</p>
        {motion === "denied" && <p className={styles.warning} role="status">El permiso de movimiento está denegado: se juega con los botones. Para activarlo, recarga la página y acepta el aviso.</p>}
      </fieldset>
      {error && <p className="gs-error" role="status">{error}</p>}
      <button type="button" className="primary-button gs-start" disabled={!!error} onClick={startMatch}>Empezar partida</button>
    </div>;
  }

  if (phase === "ready" && finished) {
    const best = Math.max(0, ...state.scores);
    const winners = best ? state.players.filter((_, index) => state.scores[index] === best) : [];
    const turns = state.round * state.players.length + state.turn;
    const guessed = state.scores.reduce((total, score) => total + score, 0);
    const pending = state.turn > 0 ? state.players.slice(state.turn) : [];
    return <div className={styles.game} ref={rootRef}>
      <MatchEnd game="en-la-frente" players={state.players.length}
        title={winners.length === 1 ? `Gana ${winners[0]} con ${plural(best, "acierto", "aciertos")}` : winners.length ? `Empate a ${plural(best, "acierto", "aciertos")}: ${joinNames(winners)}` : "Nadie ha acertado todavía"}
        summary={`${plural(turns, "turno", "turnos")} de ${state.settings.seconds} s y ${plural(guessed, "palabra acertada", "palabras acertadas")} en total.${pending.length ? ` ${pending.length === 1 ? "Se queda" : "Se quedan"} sin turno en esta ronda: ${joinNames(pending)}.` : ""}`}
        onAgain={() => { setFinished(false); startMetrics(); dispatch({ type: "start", players: state.players, settings: state.settings, seed: randomSeed() }); }}
        onBack={() => setFinished(false)}
        onSettings={() => { setFinished(false); dispatch({ type: "setup" }); }}>
        {turns > 0 && <Scoreboard players={state.players} scores={state.scores} />}
      </MatchEnd>
    </div>;
  }

  if (phase === "ready") return <div className={styles.game} ref={rootRef}>
    <div className={`gs-pass ${styles.handoff}`}>
      <p className="gs-pass-to">Ronda {state.round + 1} · {state.settings.seconds} s</p>
      <h3 ref={focusRef} tabIndex={-1} aria-live="polite">Le toca adivinar a <span className={styles.playerName}>{player}</span></h3>
      <ol className={styles.steps}>
        <li>Pulsa «Empezar turno» y ponte el móvil en la frente, en horizontal y con la pantalla hacia el grupo.</li>
        <li>Inclínalo <strong>hacia abajo</strong> si aciertas y <strong>hacia arriba</strong> para pasar. Vuelve al centro entre palabra y palabra.</li>
        <li>Sin sensor o sin permiso, tocad «Acierto» o «Paso» en la pantalla.</li>
      </ol>
      {motion === "denied" && useTilt && <p className={styles.warning} role="status">Sin permiso de movimiento: este turno se juega con los botones.</p>}
      <button type="button" className="primary-button" onClick={() => void startTurn()}>Empezar turno</button>
    </div>
    <Scoreboard players={state.players} scores={state.scores} active={player} />
    <div className="gs-game-foot">
      <button type="button" className="secondary-button gs-small" onClick={() => dispatch({ type: "setup" })}>Cambiar ajustes</button>
      <FinishButton onClick={() => setFinished(true)} />
    </div>
  </div>;

  if (phase === "summary") {
    const points = turnPoints(state.log);
    const nextPlayer = state.players[(state.turn + 1) % state.players.length];
    const entries = state.log.map((entry, index) => ({ ...entry, index }));
    const list = (result: Result) => entries.filter(entry => entry.result === result);
    return <div className={styles.game} ref={rootRef}>
      <div className="gs-panel">
        <h3 ref={focusRef} tabIndex={-1}>{state.timeUp ? "¡Tiempo!" : "Turno terminado."} {player}: {plural(points, "acierto", "aciertos")}</h3>
        <p className="gs-note" aria-live="polite">{plural(list("acierto").length, "palabra acertada", "palabras acertadas")} y {plural(list("paso").length, "pasada", "pasadas")}. Si el móvil se equivocó, toca una palabra para cambiarla antes de seguir.</p>
        {(["acierto", "paso"] as const).map(result => <section key={result} aria-label={result === "acierto" ? "Acertadas" : "Pasadas"}>
          <h4 className={styles.listTitle} data-result={result}>{result === "acierto" ? "Acertadas" : "Pasadas"} ({list(result).length})</h4>
          {list(result).length === 0 ? <p className="gs-note">Ninguna.</p> : <ul className={styles.log}>
            {list(result).map(entry => <li key={entry.index}>
              <button type="button" data-result={entry.result} onClick={() => dispatch({ type: "toggle", index: entry.index })}
                aria-label={`${entry.palabra}: ${entry.result === "acierto" ? "acertada" : "pasada"}. Cambiar a ${entry.result === "acierto" ? "pasada" : "acertada"}`}>
                {entry.palabra}
              </button>
            </li>)}
          </ul>}
        </section>)}
        <button type="button" className="primary-button" onClick={() => dispatch({ type: "nextPlayer" })}>Sumar y pasar el móvil a {nextPlayer}</button>
      </div>
      <Scoreboard players={state.players} scores={state.scores} active={player} />
    </div>;
  }

  // On stage: countdown, word and feedback flash. Covers the page (and goes full screen where allowed).
  const rotate = portrait && rotation !== 0 ? rotation : 0;
  const result = phase === "feedback" ? state.last : null;
  return <div className={styles.game} ref={rootRef}>
    <div ref={stageRef} className={styles.stage} data-phase={phase} data-result={result ?? undefined} role="dialog" aria-modal="true" aria-label={`Turno de ${player}`} tabIndex={-1}>
      <div className={styles.stageBar}>
        <span>{player} · {plural(turnPoints(state.log), "acierto", "aciertos")}</span>
        {phase !== "countdown" && <CountdownDisplay remaining={timer.remaining} />}
        <button type="button" className={styles.stop} onClick={endTurn}>{phase === "countdown" ? "Cancelar" : "Terminar turno"}</button>
        {useTilt && !sensorSeen && phase === "playing" && <p className={styles.sensorNote}>{motion === "denied" ? "Sin permiso de movimiento" : "Sin sensor de movimiento"}: tocad Acierto o Paso.</p>}
      </div>

      {phase === "countdown" ? <div className={styles.countdown} aria-live="assertive">
        <p>Ponte el móvil en la frente</p>
        <p className={styles.countNumber}>{count}</p>
        <p>Pantalla hacia el grupo, en horizontal</p>
      </div> : <>
        <div className={styles.zones}>
          <button type="button" className={styles.zonePass} disabled={phase !== "playing"} onClick={() => answer("paso")}><span aria-hidden="true">↑</span> Paso</button>
          <button type="button" className={styles.zoneHit} disabled={phase !== "playing"} onClick={() => answer("acierto")}><span aria-hidden="true">↓</span> Acierto</button>
        </div>
        <div className={styles.wordBox} data-rotate={rotate} aria-live="polite" aria-atomic="true">
          {result
            ? <p className={styles.feedback}>{result === "acierto" ? "¡Acierto!" : "Paso"}</p>
            : <p className={styles.word} key={state.word?.palabra}>{state.word?.palabra}</p>}
        </div>
      </>}
    </div>
  </div>;
}
