"use client";
import { useMatchMetrics } from "@/app/games-shared/use-match-metrics";
import { useEffect, useRef, useState } from "react";
import PassDevice from "../../../games-shared/pass-device";
import GameEnd from "../../../games-shared/game-end";
import { PlayerListEditor, usePlayerList } from "../../../games-shared/player-list";
import { ESCALAS } from "@/lib/games/en-la-onda/data/escalas";
import {
  clampDial, COOP_ROUND_OPTIONS, createOndaMatch, currentGiver, describePosition, drawTarget, isOver, maxCoopScore, playTurn, pointsLabel,
  rivalTeam, scalePool, settingsError, TEAM_GOAL_OPTIONS, TEAM_MIN_PLAYERS, verdict, winningTeam,
  type OndaMatch, type OndaMode, type Scale, type Side, type TurnResult,
} from "@/lib/games/en-la-onda/logic";
import { createDrawPile, createRng, draw, randomSeed, type DrawPile, type Rng } from "@/lib/games/shared/random";
import { GAME_TONES, TONE_LABELS, type GameTone } from "@/lib/games/types";
import Dial from "./dial";
import styles from "./en-la-onda.module.css";

type Phase = "clue" | "guess" | "rival" | "reveal" | "over";
type Card = { scale: Scale; target: number };
const TEAM_NAMES = ["Equipo A", "Equipo B"] as const;
const NUDGES = [-5, -1, 1, 5] as const;

/** Moves focus to the heading of each new step, so keyboard and screen reader users follow along. */
function useStepFocus(key: string) {
  const ref = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    ref.current?.focus();
  }, [key]);
  return ref;
}

/** En la onda: one person sees a secret point on a scale, gives a clue and the group places the needle. */
export default function EnLaOndaGame() {
  const { players, setPlayers, ready } = usePlayerList();
  const [mode, setMode] = useState<OndaMode>("cooperativo");
  const [rounds, setRounds] = useState<number>(COOP_ROUND_OPTIONS[1]);
  const [goal, setGoal] = useState<number>(TEAM_GOAL_OPTIONS[0]);
  const [rivalGuess, setRivalGuess] = useState(true);
  const [tones, setTones] = useState<GameTone[]>(["tranquilo", "risas"]);

  const [match, setMatch] = useState<OndaMatch | null>(null);
  const [phase, setPhase] = useState<Phase>("clue");
  const { start: startMetrics } = useMatchMetrics("en-la-onda", phase === "over");
  const [card, setCard] = useState<Card | null>(null);
  const [needle, setNeedle] = useState(50);
  const [result, setResult] = useState<TurnResult | null>(null);
  /** Best cooperative score of this visit, per number of rounds. Not stored. */
  const [records, setRecords] = useState<Record<number, number>>({});
  const [newRecord, setNewRecord] = useState(false);
  const rngRef = useRef<Rng | null>(null);
  const pileRef = useRef<DrawPile<Scale> | null>(null);
  const headingRef = useStepFocus(`${match ? match.turnsPlayed : "setup"}:${phase}`);

  const rng = () => (rngRef.current ??= createRng(randomSeed()));
  const nextCard = (): Card => {
    if (!pileRef.current) pileRef.current = createDrawPile(scalePool(ESCALAS, tones), rng());
    const next = draw(pileRef.current, rng());
    pileRef.current = next.pile;
    return { scale: next.item, target: drawTarget(rng()) };
  };
  const startTurn = () => { setCard(nextCard()); setNeedle(50); setResult(null); setPhase("clue"); };

  const settings = { mode, players, rounds, goal, rivalGuess };
  const error = ready ? settingsError(settings) : null;
  const start = () => {
    if (settingsError(settings)) return;
    startMetrics();
    pileRef.current = null;
    setMatch(createOndaMatch(settings));
    setNewRecord(false);
    startTurn();
  };

  if (!ready) return null;

  if (!match || !card) {
    const toggleTone = (tone: GameTone) => setTones(current => current.includes(tone) ? current.filter(other => other !== tone) : [...current, tone]);
    return <div className={styles.game}>
      <p className="gs-lead">Quien da la pista ve en secreto un punto de la escala y dice algo que, para él, esté justo ahí. El resto coloca la aguja. Cuanto más cerca, más puntos.</p>
      <PlayerListEditor players={players} onChange={setPlayers} min={mode === "equipos" ? TEAM_MIN_PLAYERS : 2} label="Quién juega" />
      <fieldset className="gs-field">
        <legend>Modo</legend>
        <div className={styles.choices}>
          <label className={styles.choice}><input type="radio" name="onda-mode" checked={mode === "cooperativo"} onChange={() => setMode("cooperativo")} /><span><strong>Cooperativo</strong> Todo el grupo suma junto e intenta batir su récord. Desde 2 personas.</span></label>
          <label className={styles.choice}><input type="radio" name="onda-mode" checked={mode === "equipos"} onChange={() => setMode("equipos")} /><span><strong>Por equipos</strong> Dos equipos por turnos. Desde {TEAM_MIN_PLAYERS} personas.</span></label>
        </div>
      </fieldset>
      {mode === "cooperativo"
        ? <fieldset className="gs-field">
            <legend>Rondas</legend>
            <div className="rec-options">{COOP_ROUND_OPTIONS.map(option => <label key={option} className="rec-chip"><input type="radio" name="onda-rounds" checked={rounds === option} onChange={() => setRounds(option)} /><span>{option} rondas</span></label>)}</div>
          </fieldset>
        : <>
            <fieldset className="gs-field">
              <legend>Se gana al llegar a</legend>
              <div className="rec-options">{TEAM_GOAL_OPTIONS.map(option => <label key={option} className="rec-chip"><input type="radio" name="onda-goal" checked={goal === option} onChange={() => setGoal(option)} /><span>{option} puntos</span></label>)}</div>
            </fieldset>
            <label className="gs-toggle"><input type="checkbox" checked={rivalGuess} onChange={event => setRivalGuess(event.target.checked)} /> El equipo rival adivina «izquierda o derecha» (+1)</label>
            {players.length >= TEAM_MIN_PLAYERS && <p className="gs-note">Equipos por orden de la lista: {TEAM_NAMES[0]}, posiciones impares; {TEAM_NAMES[1]}, pares. Usad ↑ para recolocar.</p>}
          </>}
      <fieldset className="gs-field">
        <legend>Escalas</legend>
        <div className="rec-options">{GAME_TONES.map(tone => <label key={tone} className="rec-chip"><input type="checkbox" checked={tones.includes(tone)} onChange={() => toggleTone(tone)} /><span>{TONE_LABELS[tone]} ({ESCALAS.filter(escala => escala.tono === tone).length})</span></label>)}</div>
        {tones.length === 0 && <p className="gs-note">Sin ninguna marcada, salen escalas de todos los tonos.</p>}
      </fieldset>
      <button type="button" className="primary-button gs-start" disabled={!!error} onClick={start}>Empezar la partida</button>
    </div>;
  }

  const giver = currentGiver(match);
  const teams = match.teams;
  const guessers = giver.team === null ? "El grupo" : TEAM_NAMES[giver.team];
  const rival = giver.team === null ? null : rivalTeam(giver.team);
  const turnKey = `${match.turnsPlayed}`;

  const resolve = (guess: Side | null) => {
    const played = playTurn(match, { scale: card.scale, target: card.target, needle, rivalGuess: guess });
    setMatch(played.match);
    setResult(played.result);
    if (!played.match.teams && isOver(played.match)) {
      const best = records[played.match.settings.rounds] ?? -1;
      setNewRecord(played.match.scores[0] > best);
      if (played.match.scores[0] > best) setRecords(current => ({ ...current, [played.match.settings.rounds]: played.match.scores[0] }));
    }
    setPhase("reveal");
  };

  const scoreboard = <div className={styles.scoreboard} aria-label="Marcador">
    {teams
      ? teams.map((members, index) => <p key={index} data-active={giver.team === index && phase !== "over"}><strong>{TEAM_NAMES[index]}</strong> <span>{match.scores[index]}</span><small>{members.join(", ")}</small></p>)
      : <p><strong>Ronda {Math.min(match.turnsPlayed + (phase === "reveal" || phase === "over" ? 0 : 1), match.settings.rounds)} de {match.settings.rounds}</strong> <span>{match.scores[0]}</span><small>puntos del grupo · máximo {maxCoopScore(match.settings.rounds)}{records[match.settings.rounds] !== undefined ? ` · récord ${records[match.settings.rounds]}` : ""}</small></p>}
    {teams && <p className={styles.goal}>Se juega a {match.settings.goal}</p>}
  </div>;

  if (phase === "over") {
    const winner = winningTeam(match);
    const rounds = match.settings.rounds;
    return <div className={styles.game}>
      {scoreboard}
      <section className="gs-panel" aria-labelledby="onda-final">
        <h3 id="onda-final" ref={headingRef} tabIndex={-1}>Fin de la partida</h3>
        <p className="gs-lead" role="status">{teams && winner !== null
          ? `Gana el ${TEAM_NAMES[winner]} (${teams[winner].join(", ")}) por ${match.scores[winner]} a ${match.scores[winner === 0 ? 1 : 0]}.`
          : `Habéis sumado ${pointsLabel(match.scores[0])} de ${maxCoopScore(rounds)} posibles.${newRecord ? " ¡Nuevo récord del grupo!" : ` Vuestro récord en ${rounds} rondas sigue en ${records[rounds]}.`}`}</p>
        <ol className={styles.history}>
          {match.history.map((turn, index) => <li key={index}><span>{turn.scale.izquierda} ↔ {turn.scale.derecha}</span><span>{turn.giver}: {pointsLabel(turn.points)}{turn.rival?.correct ? " · rival +1" : ""}</span></li>)}
        </ol>
      </section>
      <div className={styles.row}>
        <button type="button" className="primary-button" onClick={start}>Otra partida</button>
        <button type="button" className="secondary-button" onClick={() => { setMatch(null); setCard(null); }}>Cambiar ajustes</button>
      </div>
      <GameEnd game="en-la-onda" players={match.settings.players.length} tones={tones} />
    </div>;
  }

  return <div className={styles.game}>
    {scoreboard}

    {phase === "clue" && <PassDevice key={turnKey} to={giver.name} revealLabel="Soy yo: ver el objetivo" doneLabel="Tapar y dar el móvil al grupo"
      hint={giver.team === null ? "Te toca dar la pista. Que nadie más mire la pantalla." : `Te toca dar la pista para el ${TEAM_NAMES[giver.team]}. Que nadie más mire.`}
      onDone={() => setPhase("guess")}>
      <div className={styles.secret}>
        <Dial scale={card.scale} target={card.target} />
        <p className="sr-only">El objetivo está en el {card.target} de 100, {describePosition(card.target, card.scale)}.</p>
        <p className={styles.instructions}>Di en voz alta una pista que, para ti, esté en ese punto entre <strong>{card.scale.izquierda}</strong> y <strong>{card.scale.derecha}</strong>. Una cosa, persona o situación: sin números ni sinónimos de los extremos.</p>
        <button type="button" className="secondary-button gs-small" onClick={() => setCard(nextCard())}>No se me ocurre nada: otra escala</button>
      </div>
    </PassDevice>}

    {phase === "guess" && <section className="gs-panel" aria-labelledby="onda-guess">
      <h3 id="onda-guess" ref={headingRef} tabIndex={-1}>{guessers}: ¿dónde está la pista de {giver.name}?</h3>
      <p className="gs-note">{giver.name} ya ha dicho su pista y no puede ayudar. Debatid y colocad la aguja.</p>
      <Dial scale={card.scale} needle={needle} />
      <NeedleControl value={needle} onChange={setNeedle} scale={card.scale} />
      <button type="button" className="primary-button" onClick={() => teams && match.settings.rivalGuess ? setPhase("rival") : resolve(null)}>Fijar la aguja</button>
    </section>}

    {phase === "rival" && rival !== null && <section className="gs-panel" aria-labelledby="onda-rival">
      <h3 id="onda-rival" ref={headingRef} tabIndex={-1}>{TEAM_NAMES[rival]}: ¿izquierda o derecha?</h3>
      <p className="gs-note">¿El objetivo está a la izquierda o a la derecha de la aguja? Si acertáis, +1 para vuestro equipo.</p>
      <Dial scale={card.scale} needle={needle} />
      <div className={styles.row}>
        <button type="button" className="secondary-button" onClick={() => resolve("izquierda")}>← A la izquierda</button>
        <button type="button" className="secondary-button" onClick={() => resolve("derecha")}>A la derecha →</button>
      </div>
    </section>}

    {phase === "reveal" && result && <section className="gs-panel" aria-labelledby="onda-reveal">
      <h3 id="onda-reveal" ref={headingRef} tabIndex={-1}>{verdict(result.points)}</h3>
      <Dial scale={card.scale} target={result.target} needle={result.needle} animateTarget />
      <div className={styles.result} role="status" aria-live="polite">
        <p className={styles.points} data-points={result.points}>+{pointsLabel(result.points)}{result.team !== null ? ` para el ${TEAM_NAMES[result.team]}` : ""}</p>
        <p>El objetivo estaba en el {result.target} ({describePosition(result.target, card.scale)}) y la aguja quedó en el {result.needle}.</p>
        {result.rival && result.team !== null && <p>{TEAM_NAMES[rivalTeam(result.team)]} dijo «{result.rival.guess}»: {result.rival.correct ? "¡acierto, +1!" : "fallo, sin punto."}</p>}
      </div>
      <button type="button" className="primary-button" onClick={() => isOver(match) ? setPhase("over") : startTurn()}>{isOver(match) ? "Ver el resultado final" : `Siguiente: le toca a ${currentGiver(match).name}`}</button>
    </section>}

    {/* Leaving sits apart, on the right (UI-06), and asks first once there are points to lose */}
    <button type="button" className={`secondary-button gs-small ${styles.leave}`} onClick={() => {
      if (match.turnsPlayed > 0 && !window.confirm("¿Salir de la partida? Se pierden los puntos de esta partida.")) return;
      setMatch(null); setCard(null);
    }}>Salir de la partida</button>
  </div>;
}

/** Native range slider (arrow keys, Home/End) plus large ± buttons for touch. */
function NeedleControl({ value, onChange, scale }: { value: number; onChange: (value: number) => void; scale: Pick<Scale, "izquierda" | "derecha"> }) {
  const set = (next: number) => onChange(clampDial(next));
  return <div className={styles.control}>
    <label className="sr-only" htmlFor="onda-needle">Posición de la aguja, de «{scale.izquierda}» (0) a «{scale.derecha}» (100)</label>
    <input id="onda-needle" className={styles.range} type="range" min={0} max={100} step={1} value={value}
      aria-valuetext={`${value} de 100, ${describePosition(value, scale)}`}
      onChange={event => set(Number(event.target.value))} />
    <div className={styles.nudges}>
      {NUDGES.map(step => <button key={step} type="button" className={styles.nudge} onClick={() => set(value + step)} disabled={(step < 0 && value <= 0) || (step > 0 && value >= 100)}
        aria-label={`Mover ${Math.abs(step)} hacia «${step < 0 ? scale.izquierda : scale.derecha}»`}>{step < 0 ? (step === -5 ? "«" : "‹") : (step === 5 ? "»" : "›")}</button>)}
    </div>
    <p className={styles.value} aria-hidden="true">{value}</p>
  </div>;
}
