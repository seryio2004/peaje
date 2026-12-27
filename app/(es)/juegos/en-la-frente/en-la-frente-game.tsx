"use client";
import { useMatchMetrics } from "@/app/games-shared/use-match-metrics";
import { useCallback, useEffect, useReducer, useRef, useState, useSyncExternalStore } from "react";
import { CountdownDisplay, useCountdown } from "../../../games-shared/countdown";
import { PlayerListEditor, usePlayerList } from "../../../games-shared/player-list";
import { randomSeed } from "@/lib/games/shared/random";
import {
  COSTUME_PACK_ID, COUNTDOWN_SECONDS, DEFAULT_SETTINGS, gestureResult, INITIAL_STATE, MIN_PLAYERS, PACKS, reduce, settingsError, standings,
  TURN_SECONDS, turnPoints, type Result, type Settings,
} from "@/lib/games/en-la-frente/logic";
import { calibrate, createTiltState, pitchFromOrientation, updateTilt, uprightRotation, type TiltState } from "@/lib/games/en-la-frente/tilt";
import { enterImmersive, exitImmersive, keepScreenOn, motionNeedsPrompt, requestMotionAccess, type MotionAccess } from "./device";
import { foreheadSounds, unlockAudio, vibrate } from "../../../games-shared/sound";
import { FinishButton, MatchEnd } from "../../../games-shared/game-end";
import { joinNames } from "@/lib/games/yo-nunca/engine/tally";
import styles from "./en-la-frente.module.css";

/** How long the green/amber flash stays after each answer. */
const FEEDBACK_MS = 650;
const plural = (value: number, one: string, many: string) => `${value} ${value === 1 ? one : many}`;

function subscribePortrait(onChange: () => void) {
  const query = window.matchMedia("(orientation: portrait)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const isPortrait = () => window.matchMedia("(orientation: portrait)").matches;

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
  const [state, dispatch] = useReducer(reduce, INITIAL_STATE);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [useTilt, setUseTilt] = useState(true);
  const [sound, setSound] = useState(true);
  const [vibration, setVibration] = useState(true);
  const [motion, setMotion] = useState<MotionAccess>("unknown");
  const [sensorSeen, setSensorSeen] = useState(false);
  const [rotation, setRotation] = useState<0 | 90 | -90>(0);
  const [count, setCount] = useState(COUNTDOWN_SECONDS);
  // «Terminar partida» between turns: a view over the "ready" phase, so going back loses nothing.
  const [finished, setFinished] = useState(false);
  const { start: startMetrics } = useMatchMetrics("en-la-frente", finished);
  // Carnival links (?pack=carnaval) open with only the costume pack ticked.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("pack") !== "carnaval") return;
    // Reading the URL after hydration is an external sync, not derived state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSettings(current => ({ ...current, packs: [COSTUME_PACK_ID] }));
  }, []);
  const portrait = useSyncExternalStore(subscribePortrait, isPortrait, () => false);

  const rootRef = useRef<HTMLDivElement>(null);
  const focusRef = useRef<HTMLHeadingElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const phaseRef = useRef(state.phase);
  const tiltRef = useRef<TiltState>(createTiltState());
  const samplesRef = useRef<number[]>([]);
  const releaseWakeRef = useRef<() => void>(() => undefined);
  const pausedByHideRef = useRef(false);

  const { phase } = state;
  const onStage = phase === "countdown" || phase === "playing" || phase === "feedback";
  const listening = onStage && useTilt && motion === "granted";
  const player = state.players[state.turn] ?? "";
  const error = settingsError(settings, players, MIN_PLAYERS);

  const timer = useCountdown(state.settings.seconds * 1000, {
    onEnd: () => {
      if (sound) foreheadSounds.timeUp();
      if (vibration) vibrate([200, 100, 400]);
      dispatch({ type: "end", timeUp: true });
    },
  });
  const { start: startTimer, pause: pauseTimer, reset: resetTimer, running } = timer;

  useEffect(() => { phaseRef.current = phase; }, [phase]);

  // Answer from any source (tilt, touch, keyboard). The ref blocks a second answer before React re-renders.
  const answer = useCallback((result: Result) => {
    if (phaseRef.current !== "playing") return;
    phaseRef.current = "feedback";
    dispatch({ type: "answer", result });
    if (sound) (result === "acierto" ? foreheadSounds.hit : foreheadSounds.pass)();
    if (vibration) vibrate(result === "acierto" ? 70 : [30, 50, 30]);
  }, [sound, vibration]);

  const endTurn = useCallback(() => { pauseTimer(); dispatch({ type: "end", timeUp: false }); }, [pauseTimer]);

  // 3-second countdown, then the first word and the clock.
  useEffect(() => {
    if (phase !== "countdown") return;
    let left = COUNTDOWN_SECONDS;
    const id = window.setInterval(() => {
      left -= 1;
      setCount(left);
      if (left > 0) { if (sound) foreheadSounds.tick(); return; }
      window.clearInterval(id);
      tiltRef.current = createTiltState(calibrate(samplesRef.current));
      if (sound) foreheadSounds.go();
      dispatch({ type: "go" });
      resetTimer(state.settings.seconds * 1000);
      startTimer();
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, sound, resetTimer, startTimer, state.settings.seconds]);

  // Feedback flash, then the next word.
  useEffect(() => {
    if (phase !== "feedback") return;
    const id = window.setTimeout(() => dispatch({ type: "next" }), FEEDBACK_MS);
    return () => window.clearTimeout(id);
  }, [phase]);

  // Tilt sensor: only while a turn is on screen. Readings stay in memory and are discarded.
  useEffect(() => {
    if (!listening) return;
    const onOrientation = (event: DeviceOrientationEvent) => {
      const pitch = pitchFromOrientation(event.beta, event.gamma);
      if (pitch === null) return;
      setSensorSeen(true);
      setRotation(previous => uprightRotation(event.beta, event.gamma, previous));
      if (phaseRef.current === "countdown") { samplesRef.current.push(pitch); return; }
      const result = updateTilt(tiltRef.current, { beta: event.beta, gamma: event.gamma, time: event.timeStamp });
      tiltRef.current = result.state;
      if (result.gesture) answer(gestureResult(result.gesture));
    };
    window.addEventListener("deviceorientation", onOrientation);
    return () => window.removeEventListener("deviceorientation", onOrientation);
  }, [listening, answer]);

  // Keep keyboard navigation inside the turn overlay while it covers the page.
  useEffect(() => {
    if (!onStage) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Tab" && !event.altKey && !event.ctrlKey && !event.metaKey) {
        const stage = stageRef.current;
        if (!stage) return;
        const buttons = stage.querySelectorAll<HTMLButtonElement>("button:not(:disabled)");
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        const focused = document.activeElement;
        const outside = focused === stage || !stage.contains(focused);
        if (outside || focused === (event.shiftKey ? first : last)) {
          event.preventDefault();
          (event.shiftKey ? last : first)?.focus();
        }
        return;
      }
      if (event.key === "Escape") { event.preventDefault(); endTurn(); return; }
      if (phaseRef.current !== "playing") return;
      if (event.key === "ArrowDown") { event.preventDefault(); answer("acierto"); }
      if (event.key === "ArrowUp") { event.preventDefault(); answer("paso"); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onStage, answer, endTurn]);

  // While on stage: no page scroll, screen kept on, clock paused if the page is hidden (a call, another app).
  useEffect(() => {
    if (!onStage) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    stageRef.current?.focus();
    const onVisibility = () => {
      if (document.visibilityState === "hidden" && phaseRef.current !== "countdown") { pausedByHideRef.current = true; pauseTimer(); return; }
      if (document.visibilityState === "visible") {
        void keepScreenOn().then(release => { releaseWakeRef.current(); releaseWakeRef.current = release; });
        if (pausedByHideRef.current) { pausedByHideRef.current = false; startTimer(); }
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [onStage, pauseTimer, startTimer]);

  // Leaving the stage: release the screen, exit full screen and the orientation lock.
  useEffect(() => {
    if (onStage) return;
    releaseWakeRef.current();
    releaseWakeRef.current = () => undefined;
    exitImmersive();
  }, [onStage]);
  useEffect(() => () => { releaseWakeRef.current(); exitImmersive(); }, []);

  // Last five seconds: a short tick per second.
  const secondsLeft = Math.ceil(timer.remaining / 1000);
  useEffect(() => {
    if (sound && phase === "playing" && running && secondsLeft <= 5 && secondsLeft > 0) foreheadSounds.tick();
  }, [secondsLeft, phase, running, sound]);

  useEffect(() => { if (!onStage) focusRef.current?.focus(); }, [phase, onStage, finished]);

  const startTurn = async () => {
    if (sound) unlockAudio();
    samplesRef.current = [];
    setCount(COUNTDOWN_SECONDS);
    let access = motion;
    if (useTilt && access === "unknown") {
      if (motionNeedsPrompt()) {
        // iOS: the permission prompt must come straight from this tap. Full screen is not available on iPhone anyway.
        access = await requestMotionAccess();
      } else {
        void enterImmersive(rootRef.current);
        access = await requestMotionAccess();
      }
      setMotion(access);
    } else {
      void enterImmersive(rootRef.current);
    }
    void keepScreenOn().then(release => { releaseWakeRef.current(); releaseWakeRef.current = release; });
    dispatch({ type: "countdown" });
  };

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
