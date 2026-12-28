"use client";
import { useState } from "react";
import { ENGLISH_GAME_SLUGS, englishGameModel } from "@/lib/english-catalog-routes";
import {
  canPass, MAX_TEAMS, MIN_TEAMS, PASS_OPTIONS, ROUND_GOALS, standings, TURN_SECONDS, turnPoints,
  type Settings, type Standing,
} from "@/lib/games/palabras-prohibidas/logic";
import {
  MIN_PLAYERS, standings as playerStandings, turnPoints as hits, TURN_SECONDS as HEADS_UP_SECONDS,
} from "@/lib/games/en-la-frente/logic";
import { randomSeed } from "@/lib/games/shared/random";
import { gameCopy } from "@/lib/translations/catalog-en/content";
import { englishDecks } from "@/lib/translations/catalog-en/decks";
import { CountdownDisplay } from "../games-shared/countdown";
import GameEnd from "../games-shared/game-end";
import { useMatchMetrics } from "../games-shared/use-match-metrics";
import { useForbiddenTurn } from "../games-shared/use-forbidden-turn";
import { useForeheadTurn } from "../games-shared/use-forehead-turn";
import cards from "../(es)/juegos/palabras-prohibidas/palabras-prohibidas.module.css";
import words from "../(es)/juegos/en-la-frente/en-la-frente.module.css";

const range = (min: number, max: number) => Array.from({ length: max - min + 1 }, (_, i) => min + i);
const points = (n: number) => `${n} ${Math.abs(n) === 1 ? "point" : "points"}`;

function NumberChoice({ label, options, value, onChange }: {
  label: string; options: readonly number[]; value: number; onChange: (value: number) => void;
}) {
  return <label className="gs-field">
    <span className="rec-label">{label}</span>
    <select className="gs-select" value={value} onChange={event => onChange(Number(event.target.value))}>
      {options.map(option => <option key={option}>{option}</option>)}
    </select>
  </label>;
}

function Scores({ rows, active }: { rows: Standing[]; active?: string }) {
  return <ul className="gs-scoreline" aria-label="Scores">
    {rows.map(row => <li key={row.name} data-active={row.name === active}>{row.name} <strong>{row.score}</strong></li>)}
  </ul>;
}

function FinalScore({ slug, rows, again, settings }: {
  slug: "forbidden-words" | "heads-up"; rows: Standing[]; again: () => void; settings: () => void;
}) {
  const winners = rows.filter(row => row.position === 1).map(row => row.name);
  return <>
    <h3 className="gs-big" role="status">{winners.length === 1 ? `${winners[0]} wins` : `Tie between ${new Intl.ListFormat("en").format(winners)}`}</h3>
    <Scores rows={rows} />
    <div className="gs-button-row">
      <button className="primary-button" onClick={again}>Play again</button>
      <button className="secondary-button" onClick={settings}>Change settings</button>
    </div>
    <GameEnd game={slug} players={slug === "heads-up" ? rows.length : undefined} englishGames={ENGLISH_GAME_SLUGS.map(englishGameModel)} />
  </>;
}

const outcomes = { acierto: "Correct", prohibida: "Foul", pasar: "Pass" };

export function ForbiddenWords() {
  const [teamCount, setTeamCount] = useState(MIN_TEAMS);
  const [settings, setSettings] = useState<Settings>({ passes: 2, seconds: 60, goal: { kind: "rondas", target: 2 } });
  const teams = Array.from({ length: teamCount }, (_, index) => "Team " + String.fromCharCode(65 + index));
  const {
    alerts, setAlerts, phase, setPhase, match, card, stats, lastTurn, focusRef, timer,
    start, startTurn, endTurn, respond, finishNow,
  } = useForbiddenTurn("forbidden-words", englishDecks["forbidden-words"], teams, settings);

  if (!match || phase === "setup") return <div className="gs-play">
    <p className="gs-lead">Choose at least two people per team. One gives clues and the others guess. Ask a rival to check the card.</p>
    <div className="gs-settings">
      <NumberChoice label="Teams" options={range(MIN_TEAMS, MAX_TEAMS)} value={teamCount} onChange={setTeamCount} />
      <NumberChoice label="Seconds per turn" options={TURN_SECONDS} value={settings.seconds} onChange={seconds => setSettings({ ...settings, seconds })} />
      <NumberChoice label="Passes per turn" options={PASS_OPTIONS} value={settings.passes} onChange={passes => setSettings({ ...settings, passes })} />
      <NumberChoice label="Rounds" options={ROUND_GOALS} value={settings.goal.target} onChange={target => setSettings({ ...settings, goal: { kind: "rondas", target } })} />
    </div>
    <label className="gs-toggle"><input type="checkbox" checked={alerts} onChange={event => setAlerts(event.target.checked)} /> Sound and vibration</label>
    <button className="primary-button gs-start" onClick={start}>Start game</button>
  </div>;

  const team = match.teams[match.team];
  const rows = standings(match);
  if (match.finished) return <div className="gs-play" ref={focusRef} tabIndex={-1}>
    <FinalScore slug="forbidden-words" rows={rows} again={start} settings={() => setPhase("setup")} />
  </div>;

  if (phase === "summary" && lastTurn) return <div className="gs-panel" ref={focusRef} tabIndex={-1}>
    <h3>{lastTurn.timeUp ? "Time’s up." : "Turn over."} {lastTurn.team} earned {points(turnPoints(stats))}</h3>
    <ul className="gs-log" aria-label="Cards played">{stats.log.map((entry, i) =>
      <li key={i} data-answer={entry.answer}>{entry.palabra} · {outcomes[entry.answer]}</li>)}</ul>
    <Scores rows={rows} />
    <button className="primary-button" onClick={() => setPhase("handoff")}>Pass to {team}</button>
  </div>;

  if (phase === "handoff") return <div className="gs-pass" ref={focusRef} tabIndex={-1}>
    <Scores rows={rows} active={team} />
    <p className="gs-pass-to">{match.tiebreak ? "Tiebreak" : `Round ${match.round + 1} of ${settings.goal.target}`} · Pass to</p>
    <p className="gs-pass-name">{team}</p>
    <p className="gs-pass-hint">Only the clue giver and the checker should see the card. The clock starts when you tap.</p>
    <button className="primary-button" onClick={startTurn}>Start turn ({settings.seconds} s)</button>
    <button className="secondary-button" onClick={finishNow}>End game</button>
  </div>;

  return <div className="gs-play" ref={focusRef} tabIndex={-1}>
    <div className={cards.topbar}>
      <span>{team} · {points(turnPoints(stats))} this turn</span>
      <CountdownDisplay remaining={timer.remaining} label="Time left" />
    </div>
    {timer.running && card ? <>
      <div className={`gs-cardface ${cards.card}`} aria-live="polite" aria-atomic="true">
        <p className="gs-cardface-word gs-deal" key={card.palabra}>{card.palabra}</p>
        <p className="gs-label">Don’t say</p>
        <ul className={cards.forbidden}>{card.prohibidas.map(word => <li key={word}>{word}</li>)}</ul>
      </div>
      <div className="gs-answers">
        <button className="primary-button gs-hit gs-wide" onClick={() => respond("acierto")}>Correct (+1)</button>
        <button className="secondary-button gs-miss" onClick={() => respond("prohibida")}>Foul (−1)</button>
        <button className="secondary-button" disabled={!canPass(stats, settings)} onClick={() => respond("pasar")}>Pass ({settings.passes - stats.passes})</button>
      </div>
    </> : <p role="status">Paused. Your card is hidden.</p>}
    <div className="gs-button-row">
      <button className="secondary-button" onClick={timer.running ? timer.pause : timer.start}>{timer.running ? "Pause" : "Resume"}</button>
      <button className="secondary-button" onClick={() => endTurn()}>End turn</button>
    </div>
  </div>;
}

const packs = englishDecks["heads-up"];

export function HeadsUp() {
  const [players, setPlayers] = useState(4);
  const [seconds, setSeconds] = useState(60);
  const [selected, setSelected] = useState(() => packs.map(pack => pack.id));
  const wordCount = packs.reduce((sum, pack) => sum + (selected.includes(pack.id) ? pack.palabras.length : 0), 0);
  const {
    state, dispatch, phase, player, finished, setFinished, rootRef, stageRef, focusRef, timer,
    useTilt, setUseTilt, sound, setSound, vibration, setVibration, motion, sensorSeen, rotation, portrait,
    count, startTurn, endTurn, answer,
  } = useForeheadTurn();
  const metrics = useMatchMetrics("heads-up", finished);
  const start = () => {
    metrics.start();
    setFinished(false);
    dispatch({ type: "start", seed: randomSeed(), packs, settings: { packs: selected, seconds },
      players: range(1, players).map(number => `Player ${number}`) });
  };
  if (phase === "setup") return <div className={words.game} ref={rootRef}>
    <div className="gs-settings">
      <NumberChoice label="Players" options={range(MIN_PLAYERS, gameCopy["heads-up"].players.max)} value={players} onChange={setPlayers} />
      <NumberChoice label="Seconds per turn" options={HEADS_UP_SECONDS} value={seconds} onChange={setSeconds} />
    </div>
    <fieldset className="gs-field">
      <legend>Word packs ({wordCount} words)</legend>
      <div className={words.packs}>{packs.map(pack => <label key={pack.id} className={words.pack}>
        <input type="checkbox" checked={selected.includes(pack.id)} onChange={event =>
          setSelected(event.target.checked ? [...selected, pack.id] : selected.filter(id => id !== pack.id))} />
        {pack.nombre}
      </label>)}</div>
      {selected.length === 0 && <p role="status">Choose at least one pack.</p>}
    </fieldset>
    <fieldset className="gs-field">
      <legend>Turn controls</legend>
      <label className="gs-toggle"><input type="checkbox" checked={useTilt} onChange={event => setUseTilt(event.target.checked)} /> Tilt the phone to score or pass</label>
      <label className="gs-toggle"><input type="checkbox" checked={sound} onChange={event => setSound(event.target.checked)} /> Sound</label>
      <label className="gs-toggle"><input type="checkbox" checked={vibration} onChange={event => setVibration(event.target.checked)} /> Vibration</label>
      <p className="gs-note">You can always tap Correct or Pass. Tilt controls may need motion access.</p>
    </fieldset>
    <button className="primary-button gs-start" disabled={!selected.length} onClick={start}>Start game</button>
  </div>;

  const rows = playerStandings(state.players, state.scores);
  if (finished) return <div className={words.game} ref={rootRef}>
    <h3 ref={focusRef} tabIndex={-1} className="gs-label">Final scores</h3>
    <FinalScore slug="heads-up" rows={rows} again={start} settings={() => { setFinished(false); dispatch({ type: "setup" }); }} />
  </div>;

  if (phase === "ready") return <div className={words.game} ref={rootRef}>
    <div className={`gs-pass ${words.handoff}`}>
      <h3 ref={focusRef} tabIndex={-1}>Round {state.round + 1} · Pass to <span className={words.playerName}>{player}</span></h3>
      <p className="gs-pass-hint">You have three seconds to hold the phone sideways against your forehead. Face the screen toward your friends.</p>
      {useTilt && motion !== "denied" && motion !== "unsupported" && <p>Tilt down for Correct or up for Pass. Return to the middle after each word.</p>}
      {useTilt && motion === "denied" && <p role="status">Motion access is off. Use the buttons this turn.</p>}
      <p>Friends can tap the left side to pass and the right side to score.</p>
      <button className="primary-button" onClick={startTurn}>Start turn</button>
      <button className="secondary-button" onClick={() => setFinished(true)}>End game</button>
    </div>
    <Scores rows={rows} active={player} />
  </div>;

  if (phase === "summary") return <div className={words.game} ref={rootRef}>
    <div className="gs-panel">
      <h3 ref={focusRef} tabIndex={-1}>{state.timeUp ? "Time’s up." : "Turn over."} {player}</h3>
      <p role="status">{points(hits(state.log))} · {state.log.length - hits(state.log)} passed</p>
      {state.log.length > 0 && <p className="gs-note">Tap a word to switch between Correct and Pass before saving.</p>}
      <ul className={words.log}>{state.log.map((entry, index) => <li key={index}>
        <button data-result={entry.result} onClick={() => dispatch({ type: "toggle", index })}>
          {entry.palabra} · {entry.result === "acierto" ? "Correct" : "Pass"}
        </button>
      </li>)}</ul>
      <button className="primary-button" onClick={() => dispatch({ type: "nextPlayer" })}>Save and pass to {state.players[(state.turn + 1) % players]}</button>
    </div>
  </div>;

  const result = phase === "feedback" ? state.last : null;
  return <div className={words.game} ref={rootRef}>
    <div ref={stageRef} className={words.stage} data-result={result ?? undefined} role="dialog" aria-modal="true" aria-label={`${player}’s turn`} tabIndex={-1}>
      <div className={words.stageBar}>
        <span>{player} · {points(hits(state.log))}</span>
        {phase !== "countdown" && <CountdownDisplay remaining={timer.remaining} label="Time left" />}
        <button className={words.stop} onClick={endTurn}>{phase === "countdown" ? "Cancel" : "End turn"}</button>
        {useTilt && !sensorSeen && phase === "playing" && <p className={words.sensorNote}>No motion detected. Tap Correct or Pass.</p>}
      </div>
      {phase === "countdown" ? <div className={words.countdown} aria-live="assertive">
        <p>Phone to forehead</p><p className={words.countNumber}>{count}</p><p>Screen facing the group</p>
      </div> : <>
        <div className={words.zones}>
          <button className={words.zonePass} disabled={phase !== "playing"} onClick={() => answer("paso")}>Pass</button>
          <button className={words.zoneHit} disabled={phase !== "playing"} onClick={() => answer("acierto")}>Correct</button>
        </div>
        <div className={words.wordBox} data-rotate={portrait ? rotation : 0} aria-live="polite">
          {result ? <p className={words.feedback}>{result === "acierto" ? "Correct" : "Pass"}</p>
            : <p className={words.word} key={state.word?.palabra}>{state.word?.palabra}</p>}
        </div>
      </>}
    </div>
  </div>;
}
