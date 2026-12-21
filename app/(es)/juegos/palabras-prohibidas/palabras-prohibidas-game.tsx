"use client";
import { useMatchMetrics } from "@/app/games-shared/use-match-metrics";
import { useEffect, useRef, useState } from "react";
import { CountdownDisplay, useCountdown } from "../../../games-shared/countdown";
import GameEnd from "../../../games-shared/game-end";
import { createDrawPile, createRng, draw, randomSeed, type DrawPile, type Rng } from "@/lib/games/shared/random";
import { PLAYER_NAME_MAX } from "@/lib/games/shared/players";
import { TARJETAS } from "@/lib/games/palabras-prohibidas/data/tarjetas";
import {
  answer, canPass, createMatch, DEFAULT_SETTINGS, defaultTeamName, EMPTY_TURN, finishTurn, goalLabel, MAX_TEAMS, MIN_TEAMS,
  PASS_OPTIONS, POINT_GOALS, ROUND_GOALS, standings, stopMatch, teamsError, TURN_SECONDS, turnPoints,
  type Answer, type Goal, type Match, type Settings, type TabooCard, type TurnStats,
} from "@/lib/games/palabras-prohibidas/logic";
import { beep, descendingAlarm, unlockAudio, vibrate } from "../../../games-shared/sound";
import styles from "./palabras-prohibidas.module.css";

type Phase = "setup" | "handoff" | "playing" | "summary" | "final";
const GOALS: { value: string; goal: Goal; label: string }[] = [
  ...POINT_GOALS.map(target => ({ value: "p" + target, goal: { kind: "puntos", target } as Goal, label: `Hasta ${target} puntos` })),
  ...ROUND_GOALS.map(target => ({ value: "r" + target, goal: { kind: "rondas", target } as Goal, label: `${target} rondas` })),
];
const count = (value: number, one: string, many: string) => `${value} ${Math.abs(value) === 1 ? one : many}`;
const tally = (stats: TurnStats) => `${count(stats.correct, "acierto", "aciertos")} · ${count(stats.taboo, "prohibida", "prohibidas")} · ${count(stats.passes, "pase", "pases")}`;
const goalValue = (goal: Goal) => (goal.kind === "puntos" ? "p" : "r") + goal.target;

function Scores({ match, active }: { match: Match; active?: number }) {
  return <ul className="gs-scoreline" aria-label="Marcador">
    {match.teams.map((team, index) => <li key={team} data-active={index === active}>{team} <strong>{match.scores[index]}</strong></li>)}
  </ul>;
}

export default function PalabrasProhibidasGame() {
  const rngRef = useRef<Rng | null>(null);
  const rng = () => (rngRef.current ??= createRng(randomSeed()));
  const [teams, setTeams] = useState<string[]>(["", ""]);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [alerts, setAlerts] = useState(true);
  const [phase, setPhase] = useState<Phase>("setup");
  const [match, setMatch] = useState<Match | null>(null);
  const { start: startMetrics } = useMatchMetrics("palabras-prohibidas", phase !== "setup" && (phase === "final" || !!match?.finished));
  const [pile, setPile] = useState<DrawPile<TabooCard> | null>(null);
  const [card, setCard] = useState<TabooCard | null>(null);
  const [stats, setStats] = useState<TurnStats>(EMPTY_TURN);
  const [lastTurn, setLastTurn] = useState<{ team: string; stats: TurnStats; timeUp: boolean } | null>(null);
  const focusRef = useRef<HTMLDivElement>(null);
  const error = teamsError(teams);

  const timer = useCountdown(settings.seconds * 1000, {
    onEnd: () => {
      if (alerts) { descendingAlarm(); vibrate([200, 100, 200, 100, 400]); }
      endTurn(true);
    },
  });

  // Last five seconds: one short beep per second.
  const secondsLeft = Math.ceil(timer.remaining / 1000);
  useEffect(() => {
    if (phase === "playing" && timer.running && alerts && secondsLeft <= 5 && secondsLeft > 0) beep(1200, { duration: 0.06, volume: 0.12 });
  }, [secondsLeft, phase, timer.running, alerts]);

  useEffect(() => { focusRef.current?.focus(); }, [phase]);

  const nextCard = (current = pile) => {
    const base = current ?? createDrawPile(TARJETAS, rng());
    const result = draw(base, rng());
    setPile(result.pile);
    setCard(result.item);
  };

  const start = () => {
    if (error) return;
    startMetrics();
    setMatch(createMatch(teams, settings));
    setLastTurn(null);
    setPhase("handoff");
  };

  const startTurn = () => {
    if (alerts) unlockAudio();
    setStats(EMPTY_TURN);
    nextCard();
    timer.reset(settings.seconds * 1000);
    timer.start();
    setPhase("playing");
  };

  const endTurn = (timeUp = false) => {
    if (!match) return;
    timer.pause();
    const updated = finishTurn(match, stats);
    setLastTurn({ team: match.teams[match.team], stats, timeUp });
    setMatch(updated);
    setCard(null);
    setPhase("summary");
  };

  const respond = (kind: Answer) => {
    if (!card || !match) return;
    const next = answer(stats, card, kind, match.settings);
    if (next === stats) return;
    setStats(next);
    if (alerts && kind === "prohibida") vibrate(120);
    nextCard();
  };

  const finishNow = () => { if (match) { setMatch(stopMatch(match)); setPhase("final"); } };

  if (phase === "setup") return <div className={styles.game}>
    <fieldset className="gs-field">
      <legend>Equipos ({teams.length})</legend>
      {teams.map((team, index) => <div className={styles.teamRow} key={index}>
        <input aria-label={`Nombre del equipo ${index + 1}`} value={team} placeholder={defaultTeamName(index)} maxLength={PLAYER_NAME_MAX} autoComplete="off"
          onChange={event => setTeams(teams.map((other, position) => position === index ? event.target.value : other))} />
        <button type="button" className="gs-icon-button" aria-label={`Quitar ${team || defaultTeamName(index)}`} disabled={teams.length <= MIN_TEAMS}
          onClick={() => setTeams(teams.filter((_, position) => position !== index))}>×</button>
      </div>)}
      <button type="button" className="secondary-button" disabled={teams.length >= MAX_TEAMS} onClick={() => setTeams([...teams, ""])}>Añadir equipo</button>
      <p className="gs-note">Sentaos alternando equipos: quien describe tiene al lado a un rival que vigila las prohibidas.</p>
    </fieldset>
    <div className="gs-settings">
      <fieldset className="gs-field">
        <legend>Tiempo por turno</legend>
        <div className="rec-options">{TURN_SECONDS.map(seconds => <label className="rec-chip" key={seconds}>
          <input type="radio" name="pp-seconds" checked={settings.seconds === seconds} onChange={() => setSettings({ ...settings, seconds })} /><span>{seconds} s</span>
        </label>)}</div>
      </fieldset>
      <label className="gs-field"><span className="rec-label">Pases por turno</span>
        <select className="gs-select" value={settings.passes} onChange={event => setSettings({ ...settings, passes: Number(event.target.value) })}>
          {PASS_OPTIONS.map(passes => <option key={passes} value={passes}>{passes === 0 ? "Sin pases" : passes}</option>)}
        </select>
      </label>
      <label className="gs-field"><span className="rec-label">Final de la partida</span>
        <select className="gs-select" value={goalValue(settings.goal)} onChange={event => setSettings({ ...settings, goal: GOALS.find(option => option.value === event.target.value)?.goal ?? settings.goal })}>
          {GOALS.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </label>
    </div>
    <label className="gs-toggle"><input type="checkbox" checked={alerts} onChange={event => setAlerts(event.target.checked)} /> Avisar con sonido y vibración al acabar el tiempo</label>
    {error && <p className="gs-error" role="status">{error}</p>}
    <button type="button" className="primary-button gs-start" disabled={!!error} onClick={start}>Empezar partida</button>
  </div>;

  if (!match) return null;

  if (phase === "final" || match.finished) {
    const rows = standings(match);
    const winners = match.winners.map(index => match.teams[index]);
    return <div className={styles.game}>
      <div className="gs-panel" ref={focusRef} tabIndex={-1} aria-live="polite">
        <h3>{winners.length === 1 ? `¡Gana ${winners[0]}!` : `Empate entre ${winners.join(" y ")}`}</h3>
        {lastTurn && <p className="gs-note">Último turno: {lastTurn.team}, {count(turnPoints(lastTurn.stats), "punto", "puntos")}.</p>}
        <ol className="gs-steps">{rows.map(row => <li key={row.name}><strong>{row.name}</strong>: {row.score} {Math.abs(row.score) === 1 ? "punto" : "puntos"}</li>)}</ol>
        <div className="gs-button-row">
          <button type="button" className="secondary-button" onClick={() => setPhase("setup")}>Cambiar equipos</button>
          <button type="button" className="primary-button" onClick={start}>Revancha</button>
        </div>
      </div>
      <GameEnd game="palabras-prohibidas" />
    </div>;
  }

  const team = match.teams[match.team];

  if (phase === "handoff") return <div className={styles.game}>
    <Scores match={match} active={match.team} />
    <div className="gs-pass" ref={focusRef} tabIndex={-1} aria-live="polite">
      <p className="gs-pass-to">Ronda {match.round + 1} · {goalLabel(match.settings.goal)}{match.tiebreak ? " · desempate" : ""}</p>
      <p>Le toca a</p>
      <p className="gs-pass-name">{team}</p>
      <p className="gs-pass-hint">Dejad el móvil boca abajo hasta que quien describe esté listo. La tarjeta solo aparece al empezar, y un rival se pone a su lado para vigilar.</p>
      <button type="button" className="primary-button" onClick={startTurn}>Empezar turno ({match.settings.seconds} s)</button>
      <button type="button" className="secondary-button" onClick={finishNow}>Terminar partida aquí</button>
    </div>
  </div>;

  if (phase === "summary" && lastTurn) {
    const points = turnPoints(lastTurn.stats);
    return <div className={styles.game}>
      <div className="gs-panel" ref={focusRef} tabIndex={-1} aria-live="assertive">
        <h3>{lastTurn.timeUp ? "¡Tiempo!" : "Fin del turno."} {lastTurn.team}: {points > 0 ? "+" : ""}{points} {Math.abs(points) === 1 ? "punto" : "puntos"}</h3>
        <p className="gs-note">{tally(lastTurn.stats)}. La tarjeta que tenías en la mano al acabar no cuenta.</p>
        {lastTurn.stats.log.length > 0 && <ul className="gs-log" aria-label="Tarjetas del turno">
          {lastTurn.stats.log.map((entry, index) => <li key={index} data-answer={entry.answer}>{entry.palabra}<span className="sr-only">: {entry.answer === "acierto" ? "acierto" : entry.answer === "prohibida" ? "prohibida dicha" : "pasada"}</span></li>)}
        </ul>}
        <Scores match={match} />
        <button type="button" className="primary-button" onClick={() => setPhase("handoff")}>Pasar el móvil a {team}</button>
      </div>
    </div>;
  }

  return <div className={styles.game}>
    <div className={styles.topbar}>
      <span>{team} · ronda {match.round + 1}</span>
      <CountdownDisplay remaining={timer.remaining} />
    </div>
    {!timer.running && <p className="gs-message" role="status">En pausa: la tarjeta está oculta.</p>}
    {card && timer.running && <div className={`gs-cardface ${styles.card}`} ref={focusRef} tabIndex={-1} aria-live="polite" aria-atomic="true">
      <p className="gs-cardface-word gs-deal" key={card.palabra}>{card.palabra}</p>
      <p className="gs-label" id="pp-prohibidas">No puedes decir</p>
      <ul className={`${styles.forbidden} gs-deal`} key={card.palabra} aria-labelledby="pp-prohibidas">{card.prohibidas.map(word => <li key={word}>{word}</li>)}</ul>
    </div>}
    <div className="gs-answers" hidden={!timer.running}>
      <button type="button" className="primary-button gs-hit gs-wide" onClick={() => respond("acierto")}>✓ Acierto (+1)</button>
      <button type="button" className="secondary-button gs-miss" onClick={() => respond("prohibida")}>✕ Prohibida dicha (−1)</button>
      <button type="button" className="secondary-button" disabled={!canPass(stats, match.settings)} onClick={() => respond("pasar")}>Pasar ({match.settings.passes - stats.passes})</button>
    </div>
    <p className="gs-message" aria-live="polite">{tally(stats)} · {count(turnPoints(stats), "punto", "puntos")} en este turno</p>
    <div className="gs-button-row">
      <button type="button" className="secondary-button" onClick={timer.running ? timer.pause : timer.start}>{timer.running ? "Pausa" : "Seguir"}</button>
      <button type="button" className="secondary-button" onClick={() => endTurn()}>Acabar turno ya</button>
    </div>
  </div>;
}
