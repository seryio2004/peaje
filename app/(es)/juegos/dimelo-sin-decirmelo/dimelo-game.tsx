"use client";
import { useMatchMetrics } from "@/app/games-shared/use-match-metrics";
import { useEffect, useRef, useState } from "react";
import { CountdownDisplay, useCountdown } from "../../../games-shared/countdown";
import PassDevice from "../../../games-shared/pass-device";
import GameEnd from "../../../games-shared/game-end";
import { PlayerListEditor, usePlayerList } from "../../../games-shared/player-list";
import { createDrawPile, createRng, draw, randomSeed, type DrawPile, type Rng } from "@/lib/games/shared/random";
import { GAME_TONES, TONE_LABELS, type GameTone } from "@/lib/games/types";
import { PALABRAS_DIMELO } from "@/lib/games/dimelo-sin-decirmelo/data/palabras";
import { RESTRICCIONES_DIMELO } from "@/lib/games/dimelo-sin-decirmelo/data/restricciones";
import {
  addRound, answer, canPass, createMatch, currentActor, DEFAULT_SETTINGS, EMPTY_TURN, finishTurn, MIN_PLAYERS, PASS_OPTIONS, passesLabel,
  playersError, RESTRICTION_MODE_LABELS, ROUND_OPTIONS, shuffleForTeams, splitTeams, stopMatch, teamLabel, TURN_SECONDS, wordPool,
  type Answer, type DimeloWord, type Match, type Restriction, type RestrictionMode, type Settings, type TurnStats,
} from "@/lib/games/dimelo-sin-decirmelo/logic";
import { beep, lowBuzzer, unlockAudio, vibrate } from "../../../games-shared/sound";
import styles from "./dimelo.module.css";

type Phase = "setup" | "handoff" | "playing" | "summary" | "final";
type Piles = { words: DrawPile<DimeloWord>; rules: DrawPile<Restriction> };

const points = (value: number) => `${value} ${value === 1 ? "punto" : "puntos"}`;

function Scores({ match, active }: { match: Match; active?: number }) {
  return <ul className="gs-scoreline" aria-label="Marcador">
    {match.teams.map((_, index) => <li key={index} data-active={index === active}>{teamLabel(index)} <strong>{match.scores[index]}</strong></li>)}
  </ul>;
}

function RuleCard({ rule }: { rule: Restriction }) {
  return <div className={styles.rule}>
    <p className={styles.ruleLabel}>Restricción · dila en voz alta</p>
    <p className={styles.ruleName}>{rule.nombre}</p>
    <p className={styles.ruleText}>{rule.instruccion}</p>
  </div>;
}

export default function DimeloGame() {
  const rngRef = useRef<Rng | null>(null);
  const rng = () => (rngRef.current ??= createRng(randomSeed()));
  const { players, setPlayers, ready } = usePlayerList();
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [sound, setSound] = useState(true);
  const [phase, setPhase] = useState<Phase>("setup");
  const [match, setMatch] = useState<Match | null>(null);
  const { start: startMetrics } = useMatchMetrics("dimelo-sin-decirmelo", phase !== "setup" && (phase === "final" || !!match?.finished));
  const [piles, setPiles] = useState<Piles | null>(null);
  const [word, setWord] = useState<DimeloWord | null>(null);
  const [rule, setRule] = useState<Restriction | null>(null);
  const [stats, setStats] = useState<TurnStats>(EMPTY_TURN);
  const [lastTurn, setLastTurn] = useState<{ team: number; actor: string; stats: TurnStats; timeUp: boolean } | null>(null);
  const [turnKey, setTurnKey] = useState(0);
  const focusRef = useRef<HTMLDivElement>(null);
  const error = playersError(players);

  const timer = useCountdown(settings.seconds * 1000, {
    onEnd: () => {
      if (sound) { lowBuzzer(); vibrate([200, 100, 200, 100, 400]); }
      endTurn(true);
    },
  });

  const secondsLeft = Math.ceil(timer.remaining / 1000);
  useEffect(() => {
    if (phase === "playing" && timer.running && sound && secondsLeft <= 5 && secondsLeft > 0) beep(1200, { duration: 0.06, volume: 0.12 });
  }, [secondsLeft, phase, timer.running, sound]);

  useEffect(() => { focusRef.current?.focus({ preventScroll: true }); }, [phase]);

  /** Draws the next word (and a restriction if needed) from the current piles. */
  const drawNext = (current: Piles, newRule: boolean) => {
    const nextWord = draw(current.words, rng());
    let rules = current.rules;
    if (newRule) {
      const nextRule = draw(current.rules, rng());
      rules = nextRule.pile;
      setRule(nextRule.item);
    }
    setWord(nextWord.item);
    setPiles({ words: nextWord.pile, rules });
  };

  /** Prepares the hand-off: in «turno» mode the restriction is decided now so the actor sees it before starting. */
  const prepareHandoff = (current: Piles, mode: RestrictionMode) => {
    if (mode === "turno") {
      const nextRule = draw(current.rules, rng());
      setRule(nextRule.item);
      setPiles({ ...current, rules: nextRule.pile });
    } else {
      setPiles(current);
    }
    setWord(null);
    setTurnKey(key => key + 1);
    setPhase("handoff");
  };

  const start = () => {
    if (error) return;
    startMetrics();
    const fresh: Piles = {
      words: createDrawPile<DimeloWord>(wordPool(PALABRAS_DIMELO, settings.tones), rng()),
      rules: createDrawPile<Restriction>(RESTRICCIONES_DIMELO, rng()),
    };
    setMatch(createMatch(players, settings));
    setLastTurn(null);
    prepareHandoff(piles && phase === "final" ? { ...fresh, words: piles.words } : fresh, settings.restrictionMode);
  };

  const startTurn = () => {
    if (!piles || !match) return;
    if (sound) unlockAudio();
    setStats(EMPTY_TURN);
    drawNext(piles, match.settings.restrictionMode === "palabra");
    timer.reset(match.settings.seconds * 1000);
    timer.start();
    setPhase("playing");
  };

  function endTurn(timeUp = false) {
    if (!match) return;
    timer.pause();
    setLastTurn({ team: match.team, actor: currentActor(match), stats, timeUp });
    setMatch(finishTurn(match, stats));
    setWord(null);
    setPhase("summary");
  }

  const respond = (kind: Answer) => {
    if (!word || !rule || !match || !piles) return;
    const next = answer(stats, word, rule, kind, match.settings);
    if (next === stats) return;
    setStats(next);
    if (sound && kind === "acertada") beep(1046, { duration: 0.08 });
    drawNext(piles, match.settings.restrictionMode === "palabra");
  };

  const toggleTone = (tone: GameTone) => {
    const tones = settings.tones.includes(tone) ? settings.tones.filter(other => other !== tone) : [...settings.tones, tone];
    setSettings({ ...settings, tones: GAME_TONES.filter(other => tones.includes(other)) });
  };

  if (!ready) return <p className="gs-note">Cargando jugadores…</p>;

  if (phase === "setup" || !match) {
    const preview = splitTeams(players);
    return <div className={styles.game}>
      <PlayerListEditor players={players} onChange={setPlayers} min={MIN_PLAYERS} />
      {players.length >= 2 && <div className={styles.teams} aria-live="polite">
        {preview.map((team, index) => <div key={index} className={styles.team}>
          <p className="gs-label">{teamLabel(index)}</p>
          <p>{team.join(", ") || "—"}</p>
        </div>)}
      </div>}
      <p className="gs-note">Los equipos se forman alternando la lista: sentaos así para que cada equipo tenga un rival al lado que vigile la restricción.</p>
      <button type="button" className="secondary-button" disabled={players.length < 2} onClick={() => setPlayers(shuffleForTeams(players, rng()))}>Mezclar equipos al azar</button>
      <div className="gs-settings">
        <fieldset className="gs-field">
          <legend>Tono de las palabras</legend>
          <div className="rec-options">{GAME_TONES.map(tone => <label className="rec-chip" key={tone}>
            <input type="checkbox" checked={settings.tones.includes(tone)} onChange={() => toggleTone(tone)} /><span>{TONE_LABELS[tone]}</span>
          </label>)}</div>
          {settings.tones.length === 0 && <p className="gs-note">Sin tono elegido salen todas las palabras.</p>}
        </fieldset>
        <fieldset className="gs-field">
          <legend>Tiempo por turno</legend>
          <div className="rec-options">{TURN_SECONDS.map(seconds => <label className="rec-chip" key={seconds}>
            <input type="radio" name="dimelo-seconds" checked={settings.seconds === seconds} onChange={() => setSettings({ ...settings, seconds })} /><span>{seconds} s</span>
          </label>)}</div>
        </fieldset>
        <fieldset className="gs-field">
          <legend>Restricción</legend>
          <div className="rec-options">{(Object.keys(RESTRICTION_MODE_LABELS) as RestrictionMode[]).map(mode => <label className="rec-chip" key={mode}>
            <input type="radio" name="dimelo-mode" checked={settings.restrictionMode === mode} onChange={() => setSettings({ ...settings, restrictionMode: mode })} /><span>{RESTRICTION_MODE_LABELS[mode]}</span>
          </label>)}</div>
        </fieldset>
        <label className="gs-field"><span className="rec-label">Rondas</span>
          <select className="gs-select" value={settings.rounds} onChange={event => setSettings({ ...settings, rounds: Number(event.target.value) })}>
            {ROUND_OPTIONS.map(rounds => <option key={rounds} value={rounds}>{rounds} rondas</option>)}
          </select>
        </label>
        <label className="gs-field"><span className="rec-label">Pases por turno</span>
          <select className="gs-select" value={settings.passes ?? "libre"} onChange={event => setSettings({ ...settings, passes: event.target.value === "libre" ? null : Number(event.target.value) })}>
            {PASS_OPTIONS.map(passes => <option key={passes ?? "libre"} value={passes ?? "libre"}>{passesLabel(passes)}</option>)}
          </select>
        </label>
      </div>
      <label className="gs-toggle"><input type="checkbox" checked={sound} onChange={event => setSound(event.target.checked)} /> Sonido y vibración al acabar el tiempo</label>
      {error && <p className="gs-error" role="status">{error}</p>}
      <button type="button" className="primary-button gs-start" disabled={!!error} onClick={start}>Empezar partida</button>
    </div>;
  }

  if (phase === "final" || match.finished) {
    const winners = match.winners.map(teamLabel);
    return <div className={styles.game}>
      <div className="gs-panel" ref={focusRef} tabIndex={-1} aria-live="polite">
        <h3>{winners.length === 1 ? `¡Gana el ${winners[0]}!` : "¡Empate!"}</h3>
        {lastTurn && <p className="gs-note">Último turno: {lastTurn.actor} ({teamLabel(lastTurn.team)}), {points(lastTurn.stats.correct)}.</p>}
        <ol className="gs-steps">{match.teams.map((team, index) => <li key={index}><strong>{teamLabel(index)}</strong> ({team.join(", ")}): {points(match.scores[index])}</li>)}</ol>
        <div className="gs-button-row">
          <button type="button" className="secondary-button" onClick={() => { setMatch(addRound(match)); if (piles) prepareHandoff(piles, match.settings.restrictionMode); }}>{winners.length === 1 ? "Una ronda más" : "Ronda de desempate"}</button>
          <button type="button" className="secondary-button" onClick={() => setPhase("setup")}>Cambiar equipos o ajustes</button>
          <button type="button" className="primary-button" onClick={start}>Revancha</button>
        </div>
      </div>
      <GameEnd game="dimelo-sin-decirmelo" players={match.teams.flat().length} tones={settings.tones} />
    </div>;
  }

  const actor = currentActor(match);
  const team = teamLabel(match.team);

  if (phase === "handoff") return <div className={styles.game}>
    <Scores match={match} active={match.team} />
    <div className={`gs-label ${styles.roundInfo}`} ref={focusRef} tabIndex={-1} aria-live="polite">Ronda {match.round + 1} de {match.settings.rounds} · le toca al {team}</div>
    <PassDevice key={turnKey} to={actor} onDone={startTurn} revealLabel="Soy yo: estoy listo" doneLabel={`Empezar turno (${match.settings.seconds} s)`}
      hint={`Solo tú miras la pantalla. Tu equipo (${team}) adivina; el otro vigila que cumplas la restricción.`}>
      {match.settings.restrictionMode === "turno" && rule
        ? <><RuleCard rule={rule} /><p className="gs-note">Esta restricción vale para todo el turno. Léela en voz alta antes de empezar.</p></>
        : <p className="gs-note">Cada palabra trae su propia restricción. Lee en voz alta la restricción (nunca la palabra) y haz que tu equipo la adivine.</p>}
      <p className="gs-note">Prohibido decir la palabra, deletrearla o señalar algo del salón que sea la respuesta. Si te la saltas, pulsa «Pasar».</p>
    </PassDevice>
    <button type="button" className="secondary-button" onClick={() => { setMatch(stopMatch(match)); setPhase("final"); }}>Terminar partida aquí</button>
  </div>;

  if (phase === "summary" && lastTurn) return <div className={styles.game}>
    <div className="gs-panel" ref={focusRef} tabIndex={-1} aria-live="assertive">
      <h3>{lastTurn.timeUp ? "¡Tiempo!" : "Fin del turno."} {teamLabel(lastTurn.team)}: +{points(lastTurn.stats.correct)}</h3>
      <p className="gs-note">{lastTurn.actor} ha hecho adivinar {lastTurn.stats.correct} y ha pasado {lastTurn.stats.passes}. La palabra que tenía en pantalla al acabar no cuenta.</p>
      {lastTurn.stats.log.length > 0 && <ul className="gs-log" aria-label="Palabras del turno">
        {lastTurn.stats.log.map((entry, index) => <li key={index} data-answer={entry.answer}>{entry.palabra} <small>({entry.restriccion})</small><span className="sr-only">: {entry.answer === "acertada" ? "acertada" : "pasada"}</span></li>)}
      </ul>}
      <Scores match={match} />
      <button type="button" className="primary-button" onClick={() => piles && prepareHandoff(piles, match.settings.restrictionMode)}>Siguiente: {actor} ({team})</button>
    </div>
  </div>;

  return <div className={styles.game}>
    <div className={styles.topbar}>
      <span>{team} · {actor}</span>
      <CountdownDisplay remaining={timer.remaining} />
    </div>
    {!timer.running && <p className="gs-note" role="status">En pausa: la palabra está oculta.</p>}
    {timer.running && rule && word && <div className={`gs-cardface ${styles.card}`} ref={focusRef} tabIndex={-1} aria-live="polite" aria-atomic="true">
      <RuleCard rule={rule} />
      <p className={styles.wordLabel}>Palabra · no la digas</p>
      <p className="gs-cardface-word gs-deal" key={word.texto}>{word.texto}</p>
    </div>}
    <div className="gs-answers" hidden={!timer.running}>
      <button type="button" className="primary-button gs-hit" onClick={() => respond("acertada")}>✓ Acertada (+1)</button>
      <button type="button" className="secondary-button" disabled={!canPass(stats, match.settings)} onClick={() => respond("pasar")}>
        Pasar{match.settings.passes === null ? "" : ` (${Math.max(0, match.settings.passes - stats.passes)})`}
      </button>
    </div>
    <p className="gs-message" aria-live="polite">{points(stats.correct)} en este turno · {stats.passes} {stats.passes === 1 ? "pase" : "pases"}</p>
    <div className="gs-button-row">
      <button type="button" className="secondary-button" onClick={timer.running ? timer.pause : timer.start}>{timer.running ? "Pausa" : "Seguir"}</button>
      <button type="button" className="secondary-button" onClick={() => endTurn()}>Acabar turno ya</button>
    </div>
  </div>;
}
