"use client";
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { useMatchMetrics } from "@/app/games-shared/use-match-metrics";
import PassDevice from "../../../games-shared/pass-device";
import GameEnd, { FinishButton } from "../../../games-shared/game-end";
import { PlayerListEditor, usePlayerList } from "../../../games-shared/player-list";
import { meta } from "@/lib/games/dos-verdades-y-una-mentira/meta";
import type { GameMeta } from "@/lib/games";
import type { Idea, IdeaTheme } from "@/lib/games/dos-verdades-y-una-mentira/data/ideas";
import { ideaPool, ideaThemeLabel } from "@/lib/games/dos-verdades-y-una-mentira/ideas";
import {
  createMatch, currentLap, draftError, isOver, LAP_OPTIONS, LETTERS, matchSummary, MAX_PLAYERS, MIN_PLAYERS, narratorOf,
  playedTurns, resolveTurn, SENTENCE_MAX, shuffleSentences, standings, totalTurns, winnerTitle,
  type Laps, type Match, type ShuffledSentences, type TurnResult,
} from "@/lib/games/dos-verdades-y-una-mentira/logic";
import { playerCountError } from "@/lib/games/shared/players";
import { createDrawPile, createRng, draw, randomSeed, type DrawPile, type Rng } from "@/lib/games/shared/random";
import styles from "./two-truths.module.css";

const es = {
  lead: "Cada uno escribe en secreto dos verdades y una mentira sobre su vida. El móvil las desordena y el resto señala la falsa.",
  players: "Quién juega",
  rounds: "Vueltas",
  oneRound: "1 vuelta",
  twoRounds: "2 vueltas",
  hint: "En cada vuelta, cada persona escribe sus frases una vez.",
  start: "Empezar partida",
  group: "El grupo",
  liveScores: "Marcador",
  scores: "Marcador final",
  who: "Quién",
  points: "Puntos",
  again: "Otra partida",
  resume: "Seguir jugando",
  settings: "Cambiar jugadores",
  finish: "Terminar partida",
  pass: "Pasa el móvil a",
  private: "Solo para",
  write: "Soy yo: escribir mis frases",
  shuffle: "Mezclar y enseñar al grupo",
  secret: "Que nadie mire. Vas a escribir dos verdades y una mentira sobre ti.",
  statements: "Frases",
  statement: "Frase",
  reveal: "Revelar la mentira",
  result: "Resultado",
  caught: "Mentira pillada",
  lie: "Mentira",
  truth: "Verdad",
  correct: "La señalasteis",
  voted: "Votasteis esta",
  final: "Ver el marcador final",
  form: "Dos cosas ciertas sobre ti y una inventada. Marca la mentira: el grupo no sabrá en qué orden las escribiste.",
  marked: "Esta es la mentira",
  mark: "Marcar como mentira",
  another: "Dame otra idea",
  idea: "Dame una idea",
  ready: "Listo. Al pulsar el botón, el móvil mezcla las frases.",
};
const en: typeof es = {
  lead: "Take turns writing two truths and a lie in private. The phone shuffles them for everyone else to vote.",
  players: "Players",
  rounds: "Rounds",
  oneRound: "1 round",
  twoRounds: "2 rounds",
  hint: "Everyone writes once per round.",
  start: "Start game",
  group: "The group",
  liveScores: "Scores",
  scores: "Final scores",
  who: "Player",
  points: "Points",
  again: "Play again",
  resume: "Keep playing",
  settings: "Change players",
  finish: "End game",
  pass: "Pass the phone to",
  private: "For your eyes only,",
  write: "Write my statements",
  shuffle: "Shuffle and show the group",
  secret: "Keep the screen to yourself while you write two truths and a lie.",
  statements: "Statements",
  statement: "Statement",
  reveal: "Reveal the lie",
  result: "Result",
  caught: "You caught the lie",
  lie: "Lie",
  truth: "Truth",
  correct: "You got it",
  voted: "Your vote",
  final: "See final scores",
  form: "Write two true things about yourself and make one up. Mark the lie. The group won’t see the order you wrote them in.",
  marked: "This is the lie",
  mark: "Mark as lie",
  another: "Give me another idea",
  idea: "Give me an idea",
  ready: "Ready to shuffle. Check the lie before you tap.",
};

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
export default function TwoTruthsGame({ english }: { english?: {
  games: readonly GameMeta[];
  ideas: readonly Idea[];
  ideaThemes: Record<IdeaTheme, string>;
} }) {
  const ui = english ? en : es;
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
    ideasRef.current ??= createDrawPile(english?.ideas ?? ideaPool(), rng());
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
      <p className="gs-lead">{ui.lead}</p>
      <PlayerListEditor players={players} onChange={setPlayers} min={MIN_PLAYERS} max={MAX_PLAYERS} english={!!english} label={ui.players} />
      <fieldset className="gs-field">
        <legend>{ui.rounds}</legend>
        <div className="rec-options">{LAP_OPTIONS.map(option => <label key={option} className="rec-chip">
          <input type="radio" name="dos-verdades-vueltas" checked={laps === option} onChange={() => setLaps(option)} />
          <span>{option === 1 ? ui.oneRound : ui.twoRounds}</span>
        </label>)}</div>
        <p className="gs-note">{error ? ui.hint : english ? `${players.length} players · ${players.length * laps} turns` : `Con ${players.length} personas y ${laps === 1 ? "una vuelta" : "dos vueltas"} son ${players.length * laps} turnos.`}</p>
      </fieldset>
      <button type="button" className="primary-button gs-start" disabled={!!error} onClick={start}>{ui.start}</button>
    </div>;
  }

  const narrator = match.players[narratorOf(match)];
  const scoreboard = <Scoreboard ui={ui} match={match} active={phase === "reveal" ? null : narratorOf(match)} />;

  if (phase === "over") {
    const table = standings(match);
    const top = table[0].points;
    const name = (row: typeof table[number]) => row.group ? ui.group : row.name;
    const leaders = table.filter(row => row.points === top).map(name);
    const played = playedTurns(match);
    const title = !played ? "No turns played" : leaders.length === 1 ? `${leaders[0]} wins` : `Tie between ${new Intl.ListFormat("en").format(leaders)}`;
    const summary = played ? `The group caught ${match.group} out of ${played} ${played === 1 ? "lie" : "lies"}.` : "Nobody has voted yet.";
    return <div className="gs-play">
      <FinalPanel headingRef={headingRef} title={english ? title : winnerTitle(match)} summary={english ? summary : matchSummary(match)}>
        {playedTurns(match) > 0 && <table className="gs-table">
          <caption>{ui.scores}</caption>
          <thead><tr><th scope="col">{ui.who}</th><th scope="col">{ui.points}</th></tr></thead>
          <tbody>{table.map(row => <tr key={row.group ? "group" : "player-" + row.name} data-active={row.points === top}>
            <th scope="row">{name(row)}</th><td>{row.points}</td>
          </tr>)}</tbody>
        </table>}
      </FinalPanel>
      <button type="button" className="primary-button" onClick={start}>{ui.again}</button>
      <div className="gs-game-foot">
        {!isOver(match) && <button type="button" className="secondary-button gs-small" onClick={resume}>{ui.resume}</button>}
        <button type="button" className="secondary-button gs-small" onClick={leave}>{ui.settings}</button>
      </div>
      <GameEnd englishGames={english?.games} game={meta.slug} players={match.players.length} tones={meta.tones} />
    </div>;
  }

  const turn = match.turn + (phase === "reveal" ? 0 : 1);
  const progress = english
    ? `Turn ${turn} of ${totalTurns(match)}${match.laps > 1 ? ` · round ${currentLap(match)} of ${match.laps}` : ""}`
    : `Turno ${turn} de ${totalTurns(match)}${match.laps > 1 ? ` · vuelta ${currentLap(match)} de ${match.laps}` : ""}`;
  const foot = <div className="gs-game-foot"><FinishButton label={ui.finish} onClick={finish} /></div>;

  if (phase === "write") {
    const error = draftError(draft.sentences, draft.lie, !!english);
    const confirm = () => {
      if (error || draft.lie === null) return;
      setShown(shuffleSentences(draft.sentences, draft.lie, randomSeed()));
      setDraft(EMPTY_DRAFT);
      setPicked(null);
      setPhase("vote");
    };
    return <div className="gs-play">
      <p className="gs-label">{progress}</p>
      <PassDevice key={match.turn} to={narrator} passLabel={ui.pass} privateLabel={ui.private} revealLabel={ui.write} doneLabel={ui.shuffle}
        hint={ui.secret} doneDisabled={!!error} onDone={confirm}>
        <SentenceForm ui={ui} themes={english?.ideaThemes} draft={draft} onChange={setDraft} error={error} nextIdea={nextIdea} />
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
        <h3 id="dvm-vote" ref={headingRef} tabIndex={-1}>{english ? `Which one did ${narrator} make up?` : `¿Cuál se ha inventado ${narrator}?`}</h3>
        <p className="gs-note">{english ? `${narrator}, read all three aloud and answer questions as if they were all true. Everyone else, agree on one vote.` : `${narrator} lee las tres en voz alta y contesta a vuestras preguntas como si todas fueran verdad. Quien narra no vota.`}</p>
        <ol className={styles.options} aria-label={ui.statements}>
          {shown.sentences.map((sentence, index) => <li key={index}>
            <button type="button" className={styles.option} aria-pressed={picked === index} onClick={() => setPicked(index)}>
              <span className={styles.letter} aria-hidden="true">{LETTERS[index]}</span>
              <span className={styles.sentence}><span className="sr-only">{ui.statement} {LETTERS[index]}: </span>{sentence}</span>
            </button>
          </li>)}
        </ol>
        <button type="button" className="primary-button" disabled={picked === null} onClick={reveal}>
          {ui.reveal}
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
      <h3 id="dvm-reveal" ref={headingRef} tabIndex={-1}>{result.caught ? ui.caught : english ? `${teller} fooled the group` : `${teller} os la ha colado`}</h3>
      <p className={styles.verdict} role="status">
        {english
          ? `${LETTERS[result.lie]} was the lie. One point for ${result.caught ? "the group" : teller}.`
          : `La mentira era la ${LETTERS[result.lie]}. ${result.caught ? "Punto para el grupo." : `Punto para ${teller}.`}`}
      </p>
      <ol className={styles.reveal} aria-label={ui.result}>
        {shown.sentences.map((sentence, index) => {
          const lie = index === result.lie;
          return <li key={index} className={styles.revealRow} data-lie={lie} style={{ "--order": index } as CSSProperties}>
            <span className={styles.letter} aria-hidden="true">{LETTERS[index]}</span>
            <span className={styles.sentence}>{sentence}</span>
            <span className={styles.tag}>
              {lie ? ui.lie : ui.truth}
              {index === result.picked && <small>{lie ? ui.correct : ui.voted}</small>}
            </span>
          </li>;
        })}
      </ol>
      <button type="button" className="primary-button" onClick={() => isOver(match) ? setPhase("over") : newTurn()}>
        {isOver(match) ? ui.final : `${ui.pass} ${match.players[narratorOf(match)]}`}
      </button>
    </section>
    {scoreboard}
    {foot}
  </div>;
}

function SentenceForm({ ui, themes, draft, onChange, error, nextIdea }: {
  ui: typeof es;
  themes?: Record<IdeaTheme, string>;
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
    <p className={styles.formLead}>{ui.form}</p>
    {draft.sentences.map((sentence, index) => {
      const isLie = draft.lie === index;
      return <div key={index} className={styles.field} data-lie={isLie}>
        <label className={styles.fieldLabel} htmlFor={`${id}-${index}`}>{ui.statement} {index + 1}</label>
        <textarea id={`${id}-${index}`} className={styles.input} rows={2} maxLength={SENTENCE_MAX} value={sentence}
          autoComplete="off" enterKeyHint="next" onChange={event => setSentence(index, event.target.value)} />
        <label className={styles.lieToggle}>
          <input type="radio" name={`${id}-lie`} checked={isLie} onChange={() => onChange({ ...draft, lie: index })} />
          <span>{isLie ? ui.marked : ui.mark}</span>
        </label>
      </div>;
    })}
    <div className={styles.ideaBox}>
      <button type="button" className="secondary-button gs-small" onClick={() => setIdea(nextIdea())}>{idea ? ui.another : ui.idea}</button>
      {idea && <p className={styles.idea} aria-live="polite"><span className="gs-label">{themes?.[idea.tema] ?? ideaThemeLabel(idea.tema)}</span>{idea.texto}</p>}
    </div>
    <p className="gs-note" role="status">{error ?? ui.ready}</p>
  </div>;
}

function Scoreboard({ match, active, ui }: { ui: typeof es; match: Match; active: number | null }) {
  return <ul className="gs-scoreline" aria-label={ui.liveScores}>
    {match.players.map((name, index) => <li key={name} data-active={index === active}>{name} <strong>{match.scores[index]}</strong></li>)}
    <li>{ui.group} <strong>{match.group}</strong></li>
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
