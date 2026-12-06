"use client";
import { useMatchMetrics } from "@/app/games-shared/use-match-metrics";
import { useEffect, useRef, useState } from "react";
import PassDevice from "../../../games-shared/pass-device";
import GameEnd from "../../../games-shared/game-end";
import { PlayerListEditor, usePlayerList } from "../../../games-shared/player-list";
import { PREGUNTAS_PARANOIA } from "@/lib/games/paranoia/data/preguntas";
import {
  canUseWildcard, COIN_FLIP_MS, coinLabel, createParanoiaMatch, DEFAULT_WILDCARDS, finishTurn, flipCoin, isRevealed, mostNamed, nameOptions,
  PARANOIA_MIN_PLAYERS, questionPool, spendWildcard, WILDCARD_OPTIONS, type Coin, type ParanoiaMatch, type Question,
} from "@/lib/games/paranoia/logic";
import { createDrawPile, createRng, draw, randomSeed, type DrawPile, type Rng } from "@/lib/games/shared/random";
import { TONE_LABELS, type GameTone } from "@/lib/games/types";
import { ListNotice, useToneSelection } from "../yo-nunca/tone-selection";
import styles from "./paranoia.module.css";

type Phase = "read" | "name" | "flip" | "result" | "over";
const PARANOIA_TONES: readonly GameTone[] = ["risas", "atrevido"];
const DEFAULT_TONES: readonly GameTone[] = ["risas"];
const wildcardsLabel = (count: number) => count === 0 ? "sin comodines" : count === 1 ? "1 comodín" : `${count} comodines`;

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

const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * Paranoia. The question lives only in React state while it is secret: it is
 * rendered inside PassDevice (unmounted when covered) and again only if the
 * coin or a wildcard reveals it. It is dropped when the turn ends.
 */
export default function ParanoiaGame() {
  const { players, setPlayers, ready } = usePlayerList();
  const { tones, setTones, notice, ready: toneReady } = useToneSelection(PREGUNTAS_PARANOIA, { defaults: DEFAULT_TONES });
  const [wildcardsEach, setWildcardsEach] = useState<number>(DEFAULT_WILDCARDS);

  const [match, setMatch] = useState<ParanoiaMatch | null>(null);
  const [phase, setPhase] = useState<Phase>("read");
  const { start: startMetrics } = useMatchMetrics("paranoia", phase === "over");
  const [question, setQuestion] = useState<Question | null>(null);
  const [named, setNamed] = useState<number | null>(null);
  const [coin, setCoin] = useState<Coin | null>(null);
  const [wildcardUsed, setWildcardUsed] = useState(false);
  /** Only questions that were revealed to everyone; secret ones are never kept. */
  const [revealedLog, setRevealedLog] = useState<string[]>([]);
  const rngRef = useRef<Rng | null>(null);
  const pileRef = useRef<DrawPile<Question> | null>(null);
  const timerRef = useRef<number | null>(null);
  const headingRef = useStepFocus(`${match ? match.turnsPlayed : "setup"}:${phase}`);

  useEffect(() => () => { if (timerRef.current !== null) window.clearTimeout(timerRef.current); }, []);

  const rng = () => (rngRef.current ??= createRng(randomSeed()));
  const nextQuestion = (): Question => {
    if (!pileRef.current) pileRef.current = createDrawPile(questionPool(PREGUNTAS_PARANOIA, tones), rng());
    const next = draw(pileRef.current, rng());
    pileRef.current = next.pile;
    return next.item;
  };
  const resetTurn = () => { setQuestion(nextQuestion()); setNamed(null); setCoin(null); setWildcardUsed(false); setPhase("read"); };

  const start = () => {
    if (players.length < PARANOIA_MIN_PLAYERS) return;
    startMetrics();
    pileRef.current = null;
    setMatch(createParanoiaMatch(players, wildcardsEach));
    setRevealedLog([]);
    resetTurn();
  };
  const leave = () => { setMatch(null); setQuestion(null); setNamed(null); setCoin(null); };

  if (!ready) return null;

  if (!match || !question) {
    const toggleTone = (tone: GameTone) => setTones(tones.includes(tone) ? tones.filter(other => other !== tone) : [...tones, tone]);
    return <div className={styles.game}>
      <p className="gs-lead">El móvil enseña una pregunta a una sola persona, que responde en voz alta con un nombre del grupo. Después, una moneda decide si todos se enteran de qué iba.</p>
      <PlayerListEditor players={players} onChange={setPlayers} min={PARANOIA_MIN_PLAYERS} label="Quién juega" />
      <ListNotice name={notice} />
      <fieldset className="gs-field">
        <legend>Preguntas</legend>
        <div className="rec-options">{PARANOIA_TONES.map(tone => <label key={tone} className="rec-chip"><input type="checkbox" checked={tones.includes(tone)} onChange={() => toggleTone(tone)} /><span>{TONE_LABELS[tone]} ({PREGUNTAS_PARANOIA.filter(question => question.tono === tone).length})</span></label>)}</div>
        <p className="gs-note">Atrevido = ligoteo, citas y ex, nunca nada explícito. Mejor con confianza.</p>
      </fieldset>
      <fieldset className="gs-field">
        <legend>Comodines por persona</legend>
        <div className="rec-options">{WILDCARD_OPTIONS.map(option => <label key={option} className="rec-chip"><input type="radio" name="paranoia-wildcards" checked={wildcardsEach === option} onChange={() => setWildcardsEach(option)} /><span>{option === 0 ? "Ninguno" : option}</span></label>)}</div>
        <p className="gs-note">Si sale cruz, la persona nombrada puede gastar un comodín para obligar a revelar la pregunta.</p>
      </fieldset>
      <button type="button" className="primary-button gs-start" disabled={!toneReady || players.length < PARANOIA_MIN_PLAYERS} onClick={start}>Empezar la partida</button>
    </div>;
  }

  const reader = match.players[match.reader];
  const namedName = named === null ? null : match.players[named];
  const revealed = coin !== null && isRevealed(coin, wildcardUsed);

  const launch = () => {
    if (named === null) return;
    setCoin(flipCoin(rng()));
    setPhase("flip");
    timerRef.current = window.setTimeout(() => { timerRef.current = null; setPhase("result"); }, prefersReducedMotion() ? 0 : COIN_FLIP_MS);
  };
  const endTurn = (passed = false) => {
    if (!passed && revealed) setRevealedLog(current => [...current, question.texto]);
    setMatch(finishTurn(match, { named: passed ? null : named, revealed: !passed && revealed }));
    resetTurn();
  };
  const applyWildcard = () => {
    if (coin === null || named === null || !canUseWildcard(match, coin, named)) return;
    setMatch(spendWildcard(match, coin, named));
    setWildcardUsed(true);
  };

  const summary = <details className={styles.summary}>
    <summary>Marcador y comodines</summary>
    <p>{match.turnsPlayed} turnos · {match.revealed} reveladas · {match.secret} en secreto</p>
    <ul>{match.players.map((name, index) => <li key={name}><span>{name}</span><span>nombrado {match.named[index]} · {wildcardsLabel(match.wildcards[index])}</span></li>)}</ul>
  </details>;

  if (phase === "over") {
    const top = mostNamed(match);
    return <div className={styles.game}>
      <section className="gs-panel" aria-labelledby="paranoia-final">
        <h3 id="paranoia-final" ref={headingRef} tabIndex={-1}>Fin de la partida</h3>
        <p className="gs-lead" role="status">{match.turnsPlayed} turnos: {match.revealed} preguntas reveladas y {match.secret} que nadie sabrá nunca.{top.length ? ` Más nombrado: ${top.join(" y ")}.` : ""}</p>
        {revealedLog.length > 0 && <>
          <h4 className={styles.subhead}>Las que salieron a la luz</h4>
          <ol className={styles.log}>{revealedLog.map((text, index) => <li key={index}>{text}</li>)}</ol>
        </>}
      </section>
      <div className={styles.row}>
        <button type="button" className="primary-button" onClick={start}>Otra partida</button>
        <button type="button" className="secondary-button" onClick={leave}>Cambiar ajustes</button>
      </div>
      <GameEnd game="paranoia" players={match.players.length} tones={tones} />
    </div>;
  }

  return <div className={styles.game}>
    {phase === "read" && <PassDevice key={match.turnsPlayed} to={reader} revealLabel="Soy yo: leer la pregunta" doneLabel="Tapar y decir el nombre"
      hint="Solo tú vas a leer la pregunta. Responderás con el nombre de alguien del grupo." onDone={() => setPhase("name")}>
      <div className={styles.secret}>
        <p className="gs-label">{TONE_LABELS[question.tono]}</p>
        <p className={styles.question}>{question.texto}</p>
        <p className="gs-note">Tápala y di en voz alta un nombre de los presentes. Sin explicar nada.</p>
        <div className={styles.row}>
          <button type="button" className="secondary-button gs-small" onClick={() => setQuestion(nextQuestion())}>Otra pregunta</button>
          <button type="button" className="secondary-button gs-small" onClick={() => endTurn(true)}>Paso este turno</button>
        </div>
      </div>
    </PassDevice>}

    {phase === "name" && <section className="gs-panel" aria-labelledby="paranoia-name">
      <h3 id="paranoia-name" ref={headingRef} tabIndex={-1}>¿A quién ha nombrado {reader}?</h3>
      <p className="gs-note">La pregunta ya está tapada. Marcad el nombre que ha dicho en voz alta y lanzad la moneda.</p>
      <ul className={styles.names}>
        {nameOptions(match).map(index => <li key={match.players[index]}>
          <button type="button" className={styles.nameButton} aria-pressed={named === index} onClick={() => setNamed(index)}>{match.players[index]}</button>
        </li>)}
      </ul>
      <button type="button" className="primary-button" disabled={named === null} onClick={launch}>Lanzar la moneda</button>
    </section>}

    {(phase === "flip" || phase === "result") && coin !== null && <section className="gs-panel" aria-labelledby="paranoia-coin">
      <h3 id="paranoia-coin" ref={headingRef} tabIndex={-1}>{phase === "flip" ? "La moneda decide…" : coin === "cara" ? "¡Cara!" : "Cruz"}</h3>
      <div className={styles.coinStage}>
        <div className={styles.coin} data-spinning={phase === "flip"} data-result={coin} aria-hidden="true">
          <span className={styles.face} data-side="cara">?</span>
          <span className={styles.face} data-side="cruz">✕</span>
        </div>
      </div>
      <div role="status" aria-live="polite" className={styles.result}>
        {phase === "flip"
          ? <p>Lanzando la moneda…</p>
          : <>
              <p className={styles.verdict}>{coinLabel(coin)}{wildcardUsed ? `, por el comodín de ${namedName}` : ""}.</p>
              {revealed
                ? <div className={styles.revealed}><p className="gs-label">{reader} respondió «{namedName}» a…</p><p className={styles.question}>{question.texto}</p></div>
                : <p>Nadie sabrá qué le preguntaron a {reader} sobre {namedName}. Paranoia.</p>}
            </>}
      </div>
      {phase === "result" && !revealed && named !== null && canUseWildcard(match, coin, named) && <button type="button" className="secondary-button" onClick={applyWildcard}>
        {namedName}: gastar comodín y revelar (te quedan {match.wildcards[named]})
      </button>}
      {phase === "result" && <button type="button" className="primary-button" onClick={() => endTurn()}>Siguiente turno: {match.players[(match.reader + 1) % match.players.length]}</button>}
    </section>}

    {summary}
    <div className={styles.row}>
      <button type="button" className="secondary-button gs-small" onClick={() => setPhase("over")} disabled={phase === "flip"}>Terminar partida</button>
    </div>
  </div>;
}
