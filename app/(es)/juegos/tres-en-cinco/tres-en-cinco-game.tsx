"use client";
import { useEffect, useRef, useState } from "react";
import { useCountdown } from "../../../games-shared/countdown";
import { PlayerListEditor, usePlayerList } from "../../../games-shared/player-list";
import { createDrawPile, createRng, draw, randomSeed, type DrawPile, type Rng } from "@/lib/games/shared/random";
import { GAME_TONES, TONE_LABELS, type GameTone } from "@/lib/games/types";
import { CATEGORIAS_TRES } from "@/lib/games/tres-en-cinco/data/categorias";
import {
  categoryPool, createMatch, DEFAULT_SETTINGS, FAIL_MODE_LABELS, goalLabel, isBounce, MIN_PLAYERS, playersError, POINT_GOALS,
  resolveAttempt, SECONDS_LABELS, SECONDS_OPTIONS, standings, stopMatch, timeFraction,
  type FailMode, type Match, type Settings, type TresCategory,
} from "@/lib/games/tres-en-cinco/logic";
import { beep, timeUpAlarm, unlockAudio, vibrate } from "./sound";
import styles from "./tres-en-cinco.module.css";

type Phase = "setup" | "ready" | "running" | "judge" | "final";
type LastResult = { name: string; valid: boolean; category: TresCategory; closed: boolean; next: string };

const points = (value: number) => `${value} ${value === 1 ? "punto" : "puntos"}`;

function Scores({ match }: { match: Match }) {
  return <ul className={styles.scores} aria-label="Marcador">
    {match.players.map((name, index) => <li key={name} data-active={index === match.turn}>{name} <strong>{match.scores[index]}</strong></li>)}
  </ul>;
}

export default function TresEnCincoGame() {
  const rngRef = useRef<Rng | null>(null);
  const rng = () => (rngRef.current ??= createRng(randomSeed()));
  const { players, setPlayers, ready } = usePlayerList();
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [sound, setSound] = useState(true);
  const [phase, setPhase] = useState<Phase>("setup");
  const [match, setMatch] = useState<Match | null>(null);
  const [pile, setPile] = useState<DrawPile<TresCategory> | null>(null);
  const [category, setCategory] = useState<TresCategory | null>(null);
  const [last, setLast] = useState<LastResult | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const totalMs = settings.seconds * 1000;

  const timer = useCountdown(totalMs, {
    onEnd: () => {
      if (sound) { timeUpAlarm(); vibrate([250, 80, 250]); }
      setPhase("judge");
    },
  });

  // One short tick per second while the clock runs; higher pitch in the last two.
  const secondsLeft = Math.ceil(timer.remaining / 1000);
  useEffect(() => {
    if (phase === "running" && timer.running && sound && secondsLeft > 0) beep(secondsLeft <= 2 ? 1320 : 990, 0.05, 0, 0.12);
  }, [secondsLeft, phase, timer.running, sound]);

  useEffect(() => { stageRef.current?.focus({ preventScroll: true }); }, [phase]);

  const nextCategory = (current: DrawPile<TresCategory> | null, tones: readonly GameTone[]) => {
    const result = draw(current ?? createDrawPile<TresCategory>(categoryPool(CATEGORIAS_TRES, tones), rng()), rng());
    setPile(result.pile);
    setCategory(result.item);
  };

  const error = playersError(players);

  const start = () => {
    if (error) return;
    setMatch(createMatch(players, settings));
    setLast(null);
    nextCategory(null, settings.tones);
    timer.reset(totalMs);
    setPhase("ready");
  };

  const startAttempt = () => {
    if (sound) unlockAudio();
    timer.reset(totalMs);
    timer.start();
    setPhase("running");
  };

  const verdict = (valid: boolean) => {
    if (!match || !category) return;
    timer.pause();
    const result = resolveAttempt(match, valid);
    setLast({ name: match.players[match.turn], valid, category, closed: result.newCategory, next: result.match.players[result.match.turn] });
    setMatch(result.match);
    if (result.newCategory) nextCategory(pile, match.settings.tones);
    if (sound && valid) { beep(880, 0.08); beep(1320, 0.12, 0.09); }
    setPhase(result.match.finished ? "final" : "ready");
  };

  const toggleTone = (tone: GameTone) => {
    const tones = settings.tones.includes(tone) ? settings.tones.filter(other => other !== tone) : [...settings.tones, tone];
    setSettings({ ...settings, tones: GAME_TONES.filter(other => tones.includes(other)) });
  };

  if (!ready) return <p className={styles.note}>Cargando jugadores…</p>;

  if (phase === "setup" || !match) return <div className={styles.game}>
    <PlayerListEditor players={players} onChange={setPlayers} min={MIN_PLAYERS} />
    <div className={styles.settings}>
      <fieldset className={styles.fieldset}>
        <legend>Tono de las categorías</legend>
        <div className="rec-options">{GAME_TONES.map(tone => <label className="rec-chip" key={tone}>
          <input type="checkbox" checked={settings.tones.includes(tone)} onChange={() => toggleTone(tone)} /><span>{TONE_LABELS[tone]}</span>
        </label>)}</div>
        {settings.tones.length === 0 && <p className={styles.note}>Sin tono elegido salen todas las categorías.</p>}
      </fieldset>
      <fieldset className={styles.fieldset}>
        <legend>Tiempo por turno</legend>
        <div className="rec-options">{SECONDS_OPTIONS.map(seconds => <label className="rec-chip" key={seconds}>
          <input type="radio" name="tres-seconds" checked={settings.seconds === seconds} onChange={() => setSettings({ ...settings, seconds })} /><span>{SECONDS_LABELS[seconds]}</span>
        </label>)}</div>
      </fieldset>
      <fieldset className={styles.fieldset}>
        <legend>Si no lo consigue</legend>
        <div className="rec-options">{(Object.keys(FAIL_MODE_LABELS) as FailMode[]).map(mode => <label className="rec-chip" key={mode}>
          <input type="radio" name="tres-fail" checked={settings.failMode === mode} onChange={() => setSettings({ ...settings, failMode: mode })} /><span>{FAIL_MODE_LABELS[mode]}</span>
        </label>)}</div>
      </fieldset>
      <label className={styles.fieldset}><span className="rec-label">Final de la partida</span>
        <select className={styles.select} value={settings.goal ?? "libre"} onChange={event => setSettings({ ...settings, goal: event.target.value === "libre" ? null : Number(event.target.value) as Settings["goal"] })}>
          {POINT_GOALS.map(goal => <option key={goal ?? "libre"} value={goal ?? "libre"}>{goalLabel(goal)}</option>)}
        </select>
      </label>
    </div>
    <label className={styles.toggle}><input type="checkbox" checked={sound} onChange={event => setSound(event.target.checked)} /> Sonido y vibración al acabar el tiempo</label>
    {error && <p className="gs-error" role="status">{error}</p>}
    <button type="button" className="primary-button" disabled={!!error} onClick={start}>Empezar partida</button>
  </div>;

  if (phase === "final" || match.finished) {
    const rows = standings(match);
    const winners = match.winners.map(index => match.players[index]);
    return <div className={styles.game}>
      <div className={styles.panel} ref={stageRef} tabIndex={-1} aria-live="polite">
        <h3>{winners.length === 1 ? `¡Gana ${winners[0]}!` : `Empate entre ${winners.join(" y ")}`}</h3>
        <p className={styles.note}>{match.attempts} turnos jugados.</p>
        <ol className="gs-steps">{rows.map(row => <li key={row.name}><strong>{row.name}</strong>: {points(row.score)}</li>)}</ol>
        <div className="gs-button-row">
          <button type="button" className="secondary-button" onClick={() => setPhase("setup")}>Cambiar jugadores o ajustes</button>
          <button type="button" className="primary-button" onClick={start}>Revancha</button>
        </div>
      </div>
    </div>;
  }

  const player = match.players[match.turn];
  const bounce = isBounce(match);
  const fraction = timeFraction(timer.remaining, totalMs);

  if (phase === "ready") return <div className={styles.game}>
    <Scores match={match} />
    {last && <div className={styles.result} data-valid={last.valid} role="status">
      <p><strong>{last.valid ? `¡Vale! +1 para ${last.name}.` : `No vale para ${last.name}.`}</strong>{!last.closed && ` La categoría rebota a ${last.next}.`}</p>
      {last.closed && <p className={styles.note}>Valían, por ejemplo: {last.category.ejemplos.join(", ")}.</p>}
    </div>}
    <div className={styles.stage} ref={stageRef} tabIndex={-1}>
      <p className={styles.label}>{bounce ? `Rebote · intento ${match.bounces + 1} de ${match.players.length}` : `Turno ${match.attempts + 1} · ${goalLabel(match.settings.goal)}`}</p>
      <p>Le toca a</p>
      <p className={styles.player}>{player}</p>
      {bounce && category
        ? <>
            <p className={styles.category}>{category.texto}</p>
            <p className={styles.note}>Misma categoría: no vale repetir nada de lo que ya se ha dicho.</p>
          </>
        : <p className={styles.note}>La categoría sale al pulsar y el reloj empieza a la vez: {match.settings.seconds} segundos.</p>}
      <button type="button" className={`primary-button ${styles.big}`} onClick={startAttempt}>{bounce ? `Empezar (${match.settings.seconds} s)` : "Ver categoría y empezar"}</button>
    </div>
    <button type="button" className="secondary-button" onClick={() => { setMatch(stopMatch(match)); setPhase("final"); }}>Terminar partida aquí</button>
  </div>;

  const timeUp = phase === "judge";
  return <div className={styles.game}>
    <div className={styles.stage} data-state={timeUp ? "up" : "running"} ref={stageRef} tabIndex={-1}>
      <p className={styles.label}>{player}{bounce ? " · rebote" : ""}</p>
      {category && <p className={styles.category} aria-live="polite">{category.texto}</p>}
      <div className={styles.clock} role="timer" aria-label="Segundos restantes" aria-live={timeUp ? "off" : "polite"} aria-atomic="true">
        {timeUp ? "¡Tiempo!" : secondsLeft}
      </div>
      <div className={styles.bar} aria-hidden="true"><span style={{ transform: `scaleX(${fraction})` }} /></div>
      {timeUp && <p role="alert" className={styles.note}>Se acabó el tiempo. ¿Ha dicho tres que valgan?</p>}
    </div>
    <div className={styles.verdict}>
      <button type="button" className={`primary-button ${styles.big}`} onClick={() => verdict(true)}>✓ Vale</button>
      <button type="button" className={`secondary-button ${styles.big} ${styles.fail}`} onClick={() => verdict(false)}>✕ No vale</button>
    </div>
    <p className={styles.note}>El grupo decide por mayoría. Si las tres salen antes de tiempo, pulsad «Vale» ya.</p>
  </div>;
}
