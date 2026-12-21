"use client";
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { useMatchMetrics } from "@/app/games-shared/use-match-metrics";
import PassDevice from "../../../games-shared/pass-device";
import GameEnd, { FinishButton } from "../../../games-shared/game-end";
import { PlayerListEditor, usePlayerList } from "../../../games-shared/player-list";
import { meta } from "@/lib/games/dos-verdades-y-una-mentira/meta";
import type { Idea } from "@/lib/games/dos-verdades-y-una-mentira/data/ideas";
import { ideaPool, ideaThemeLabel } from "@/lib/games/dos-verdades-y-una-mentira/ideas";
import {
  createMatch, currentLap, draftError, isOver, LAP_OPTIONS, LETTERS, matchSummary, MAX_PLAYERS, MIN_PLAYERS, narratorOf,
  playedTurns, resolveTurn, SENTENCE_MAX, shuffleSentences, standings, totalTurns, winnerTitle,
  type Laps, type Match, type ShuffledSentences, type TurnResult,
} from "@/lib/games/dos-verdades-y-una-mentira/logic";
import { playerCountError } from "@/lib/games/shared/players";
import { createDrawPile, createRng, draw, randomSeed, type DrawPile, type Rng } from "@/lib/games/shared/random";
import styles from "./two-truths.module.css";

type Phase = "write" | "vote" | "reveal" | "over";
type Draft = { sentences: readonly string[]; lie: number | null };
const EMPTY_DRAFT: Draft = { sentences: ["", "", ""], lie: null };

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

/**
 * Dos verdades y una mentira. The draft lives in React state only while the
 * narrator writes (inside PassDevice, unmounted when covered); once shuffled,
 * the sentences stay until the next turn starts and are never stored.
 */
export default function TwoTruthsGame() {
  const { players, setPlayers, ready } = usePlayerList();
  const [laps, setLaps] = useState<Laps>(1);
  const [match, setMatch] = useState<Match | null>(null);
  const [phase, setPhase] = useState<Phase>("write");
  const [resumeTo, setResumeTo] = useState<Phase>("write");
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);
  const [shown, setShown] = useState<ShuffledSentences | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [result, setResult] = useState<TurnResult | null>(null);
  const metrics = useMatchMetrics(meta.slug, phase === "over");
  const headingRef = useStepFocus(`${match ? match.turn : "setup"}:${phase}`);
  const rngRef = useRef<Rng | null>(null);
  const ideasRef = useRef<DrawPile<Idea> | null>(null);
  const rng = () => (rngRef.current ??= createRng(randomSeed()));
  const nextIdea = (): Idea => {
    ideasRef.current ??= createDrawPile(ideaPool(), rng());
    const next = draw(ideasRef.current, rng());
    ideasRef.current = next.pile;
    return next.item;
  };

  const newTurn = () => { setDraft(EMPTY_DRAFT); setShown(null); setPicked(null); setResult(null); setPhase("write"); };
  const start = () => {
    if (playerCountError(players.length, MIN_PLAYERS, MAX_PLAYERS)) return;
    metrics.start();
    setMatch(createMatch(players, laps));
    newTurn();
  };
  const leave = () => { setMatch(null); newTurn(); };
  const finish = () => { setResumeTo(phase); setPhase("over"); };
  const resume = () => { metrics.resume(); setPhase(resumeTo); };

  if (!ready) return null;

  if (!match) {
    const error = playerCountError(players.length, MIN_PLAYERS, MAX_PLAYERS);
    return <div className="gs-play">
      <p className="gs-lead">Cada uno escribe en secreto dos verdades y una mentira sobre su vida. El móvil las desordena y el resto señala la falsa.</p>
      <PlayerListEditor players={players} onChange={setPlayers} min={MIN_PLAYERS} max={MAX_PLAYERS} label="Quién juega" />
      <fieldset className="gs-field">
        <legend>Vueltas</legend>
        <div className="rec-options">{LAP_OPTIONS.map(option => <label key={option} className="rec-chip">
          <input type="radio" name="dos-verdades-vueltas" checked={laps === option} onChange={() => setLaps(option)} />
          <span>{option === 1 ? "1 vuelta" : `${option} vueltas`}</span>
        </label>)}</div>
        <p className="gs-note">{error ? "En cada vuelta, cada persona escribe sus frases una vez." : `Con ${players.length} personas y ${laps === 1 ? "una vuelta" : "dos vueltas"} son ${players.length * laps} turnos.`}</p>
      </fieldset>
      <button type="button" className="primary-button gs-start" disabled={!!error} onClick={start}>Empezar partida</button>
    </div>;
  }

  const narrator = match.players[narratorOf(match)];
  const scoreboard = <Scoreboard match={match} active={phase === "reveal" ? null : narratorOf(match)} />;

  if (phase === "over") {
    const table = standings(match);
    const top = table[0]?.points ?? 0;
    return <div className="gs-play">
      <FinalPanel headingRef={headingRef} title={winnerTitle(match)} summary={matchSummary(match)}>
        {playedTurns(match) > 0 && <table className="gs-table">
          <caption>Marcador final</caption>
          <thead><tr><th scope="col">Quién</th><th scope="col">Puntos</th></tr></thead>
          <tbody>{table.map(row => <tr key={row.name} data-active={row.points === top}>
            <th scope="row">{row.name}</th><td>{row.points}</td>
          </tr>)}</tbody>
        </table>}
      </FinalPanel>
      <button type="button" className="primary-button" onClick={start}>Otra partida</button>
      <div className="gs-game-foot">
        {!isOver(match) && <button type="button" className="secondary-button gs-small" onClick={resume}>Seguir jugando</button>}
        <button type="button" className="secondary-button gs-small" onClick={leave}>Cambiar jugadores</button>
      </div>
      <GameEnd game={meta.slug} players={match.players.length} tones={meta.tones} />
    </div>;
  }

  const progress = `Turno ${match.turn + (phase === "reveal" ? 0 : 1)} de ${totalTurns(match)}${match.laps > 1 ? ` · vuelta ${currentLap(match)} de ${match.laps}` : ""}`;
  const foot = <div className="gs-game-foot"><FinishButton onClick={finish} /></div>;

  if (phase === "write") {
    const error = draftError(draft.sentences, draft.lie);
    const confirm = () => {
      if (error || draft.lie === null) return;
      setShown(shuffleSentences(draft.sentences, draft.lie, randomSeed()));
      setDraft(EMPTY_DRAFT);
      setPicked(null);
      setPhase("vote");
    };
    return <div className="gs-play">
      <p className="gs-label">{progress}</p>
      <PassDevice key={match.turn} to={narrator} revealLabel="Soy yo: escribir mis frases" doneLabel="Mezclar y enseñar al grupo"
        hint="Que nadie mire. Vas a escribir dos verdades y una mentira sobre ti." doneDisabled={!!error} onDone={confirm}>
        <SentenceForm draft={draft} onChange={setDraft} error={error} nextIdea={nextIdea} />
      </PassDevice>
      {foot}
    </div>;
  }

  if (!shown) return null;

  if (phase === "vote") {
    const reveal = () => {
      if (picked === null) return;
      const next = resolveTurn(match, picked, shown.lie);
      setMatch(next.match);
      setResult(next.result);
      setPhase("reveal");
    };
    return <div className="gs-play">
      <section className="gs-panel" aria-labelledby="dvm-vote">
        <p className="gs-label">{progress}</p>
        <h3 id="dvm-vote" ref={headingRef} tabIndex={-1}>¿Cuál se ha inventado {narrator}?</h3>
        <p className="gs-note">{narrator} lee las tres en voz alta y contesta a vuestras preguntas como si todas fueran verdad. Quien narra no vota.</p>
        <ol className={styles.options} aria-label="Frases">
          {shown.sentences.map((sentence, index) => <li key={index}>
            <button type="button" className={styles.option} aria-pressed={picked === index} onClick={() => setPicked(index)}>
              <span className={styles.letter} aria-hidden="true">{LETTERS[index]}</span>
              <span className={styles.sentence}><span className="sr-only">Frase {LETTERS[index]}: </span>{sentence}</span>
            </button>
          </li>)}
        </ol>
        <button type="button" className="primary-button" disabled={picked === null} onClick={reveal}>
          Revelar la mentira
        </button>
      </section>
      {scoreboard}
      {foot}
    </div>;
  }

  if (!result) return null;
  const teller = match.players[result.narrator];
  return <div className="gs-play">
    <section className="gs-panel" aria-labelledby="dvm-reveal">
      <p className="gs-label">{progress}</p>
      <h3 id="dvm-reveal" ref={headingRef} tabIndex={-1}>{result.caught ? "Mentira pillada" : `${teller} os la ha colado`}</h3>
      <p className={styles.verdict} role="status">
        La mentira era la {LETTERS[result.lie]}. {result.caught ? "Punto para el grupo." : `Punto para ${teller}.`}
      </p>
      <ol className={styles.reveal} aria-label="Resultado">
        {shown.sentences.map((sentence, index) => {
          const lie = index === result.lie;
          return <li key={index} className={styles.revealRow} data-lie={lie} style={{ "--order": index } as CSSProperties}>
            <span className={styles.letter} aria-hidden="true">{LETTERS[index]}</span>
            <span className={styles.sentence}>{sentence}</span>
            <span className={styles.tag}>
              {lie ? "Mentira" : "Verdad"}
              {index === result.picked && <small>{lie ? "La señalasteis" : "Votasteis esta"}</small>}
            </span>
          </li>;
        })}
      </ol>
      <button type="button" className="primary-button" onClick={() => isOver(match) ? setPhase("over") : newTurn()}>
        {isOver(match) ? "Ver el marcador final" : `Pasar el móvil a ${match.players[narratorOf(match)]}`}
      </button>
    </section>
    {scoreboard}
    {foot}
  </div>;
}

function SentenceForm({ draft, onChange, error, nextIdea }: {
  draft: Draft;
  onChange: (draft: Draft) => void;
  error: string | null;
  nextIdea: () => Idea;
}) {
  const id = useId();
  const [idea, setIdea] = useState<Idea | null>(null);
  const setSentence = (index: number, value: string) =>
    onChange({ ...draft, sentences: draft.sentences.map((sentence, position) => position === index ? value : sentence) });
  return <div className={styles.form}>
    <p className={styles.formLead}>Dos cosas ciertas sobre ti y una inventada. Marca la mentira: el grupo no sabrá en qué orden las escribiste.</p>
    {draft.sentences.map((sentence, index) => {
      const isLie = draft.lie === index;
      return <div key={index} className={styles.field} data-lie={isLie}>
        <label className={styles.fieldLabel} htmlFor={`${id}-${index}`}>Frase {index + 1}</label>
        <textarea id={`${id}-${index}`} className={styles.input} rows={2} maxLength={SENTENCE_MAX} value={sentence}
          autoComplete="off" enterKeyHint="next" onChange={event => setSentence(index, event.target.value)} />
        <label className={styles.lieToggle}>
          <input type="radio" name={`${id}-lie`} checked={isLie} onChange={() => onChange({ ...draft, lie: index })} />
          <span>{isLie ? "Esta es la mentira" : "Marcar como mentira"}</span>
        </label>
      </div>;
    })}
    <div className={styles.ideaBox}>
      <button type="button" className="secondary-button gs-small" onClick={() => setIdea(nextIdea())}>{idea ? "Dame otra idea" : "Dame una idea"}</button>
      {idea && <p className={styles.idea} aria-live="polite"><span className="gs-label">{ideaThemeLabel(idea.tema)}</span>{idea.texto}</p>}
    </div>
    <p className="gs-note" role="status">{error ?? "Listo. Al pulsar el botón, el móvil mezcla las frases."}</p>
  </div>;
}

function Scoreboard({ match, active }: { match: Match; active: number | null }) {
  return <ul className="gs-scoreline" aria-label="Marcador">
    {match.players.map((name, index) => <li key={name} data-active={index === active}>{name} <strong>{match.scores[index]}</strong></li>)}
    <li>El grupo <strong>{match.group}</strong></li>
  </ul>;
}

function FinalPanel({ headingRef, title, summary, children }: {
  headingRef: RefObject<HTMLHeadingElement | null>;
  title: string;
  summary: string;
  children?: ReactNode;
}) {
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    // «Terminar partida» sits low on the screen: bring the result to the top.
    headingRef.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: "start" });
  }, [headingRef]);
  return <section className="gs-panel" ref={panel} aria-labelledby="dvm-final">
    <h3 id="dvm-final" ref={headingRef} tabIndex={-1}>{title}</h3>
    <p className="gs-lead" role="status">{summary}</p>
    {children}
  </section>;
}
