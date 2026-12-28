"use client";
import { useEffect, useRef, useState } from "react";
import type { GameMeta } from "@/lib/games";
import { useMatchMetrics } from "@/app/games-shared/use-match-metrics";
import { CountdownDisplay, useCountdown } from "../../../games-shared/countdown";
import PassDevice from "../../../games-shared/pass-device";
import GameEnd from "../../../games-shared/game-end";
import { PlayerListEditor, usePlayerList } from "../../../games-shared/player-list";
import { beep, lowBuzzer, unlockAudio, vibrate } from "../../../games-shared/sound";
import { createDrawPile, createRng, draw, randomSeed, type DrawPile, type Rng } from "@/lib/games/shared/random";
import { addStroke, canUndo, clearBoard, EMPTY_BOARD, PENS, undo, type Board, type Tool } from "@/lib/games/adivina-el-dibujo/board";
import {
  addRound, createMatch, currentDrawer, DEFAULT_ROUNDS, DEFAULT_SETTINGS, DIFFICULTIES, DIFFICULTY_LABELS, finishTurn, guessers, MODE_LABELS,
  PLAYER_LIMITS, playersError, pointsLabel, ranking, ROUND_OPTIONS, shuffleForTeams, TEAM_NAMES, splitTeams, stopMatch, THEME_LABELS, THEMES,
  TURN_SECONDS, wordPool, WORDS, type Difficulty, type DrawWord, type Match, type Mode, type Settings, type Theme, type TurnResult,
} from "@/lib/games/adivina-el-dibujo/logic";
import DrawingBoard from "./drawing-board";
import styles from "./adivina-el-dibujo.module.css";

const es = {
  teams: TEAM_NAMES as readonly string[],
  modes: MODE_LABELS,
  scores: "Marcador",
  hold: "Mantén pulsado para verla",
  peek: "Ver palabra",
  loading: "Cargando jugadores…",
  mode: "Cómo jugáis",
  teamHint: "Dos equipos, desde 4 personas. Solo adivina el equipo de quien dibuja.",
  soloHint: "De 3 a 10 personas. Adivinan todos y puntúan quien acierta y quien dibuja.",
  empty: "Sin nadie todavía",
  shuffle: "Mezclar equipos al azar",
  difficulty: "Dificultad",
  allLevels: "Sin ninguna marcada salen las tres.",
  topics: "Temas",
  allTopics: "Sin ningún tema marcado salen todos.",
  seconds: "Tiempo por turno",
  roundsLabel: "Rondas",
  round: "ronda",
  rounds: "rondas",
  selection: "palabras con esta selección.",
  sound: "Sonido y vibración al acabar el tiempo",
  start: "Empezar partida",
  correct: "¡Acertada!",
  time: "¡Tiempo!",
  passed: "Pasada",
  noPoints: "Nadie suma en este turno.",
  teamPoint: "+1 punto para el",
  point: "+1 punto para",
  andPoint: "y +1 para",
  final: "Ver el resultado",
  next: "Siguiente:",
  again: "Otra partida",
  extra: "Una ronda más",
  tie: "Ronda de desempate",
  settings: "Cambiar jugadores o ajustes",
  roundLabel: "Ronda",
  of: "de",
  show: "Ver mi palabra",
  draw: "Empezar a dibujar",
  passTo: "Pasa el móvil a",
  private: "Solo para",
  drawThis: "Dibuja esto",
  swap: "Cambiar palabra (una vez)",
  rules: "Sin letras, sin números y sin hablar. Durante el turno puedes volver a verla manteniendo pulsado el botón de la palabra.",
  end: "Terminar partida aquí",
  who: "¿Quién la ha acertado?",
  back: "Nadie todavía: seguir dibujando",
  artist: "Dibuja",
  remaining: "Tiempo restante",
  resume: "Seguir",
  pause: "Pausa",
  paused: "En pausa",
  tools: "Color y goma",
  eraser: "Goma",
  undo: "Deshacer",
  clear: "Borrar todo",
  pass: "Pasar",
};
const en: typeof es = {
  teams: ["Team A", "Team B"],
  modes: { equipos: "Teams", individual: "Individual" },
  scores: "Scores",
  hold: "Hold to see the word",
  peek: "Show word",
  loading: "Loading players…",
  mode: "Game mode",
  teamHint: "Four or more players. Only the artist's team can guess.",
  soloHint: "3 to 10 players. The artist and the first person to guess correctly both score.",
  empty: "No players yet",
  shuffle: "Shuffle teams",
  difficulty: "Difficulty",
  allLevels: "All three levels are in play.",
  topics: "Topics",
  allTopics: "All topics are in play.",
  seconds: "Time per turn",
  roundsLabel: "Rounds",
  round: "round",
  rounds: "rounds",
  selection: "prompts selected.",
  sound: "Sound and vibration when time runs out",
  start: "Start game",
  correct: "Got it",
  time: "Time's up",
  passed: "Passed",
  noPoints: "No points this turn.",
  teamPoint: "+1 for",
  point: "+1 for",
  andPoint: "and +1 for",
  final: "See final scores",
  next: "Next up ·",
  again: "Play again",
  extra: "Play another round",
  tie: "Play a tiebreaker",
  settings: "Change players or settings",
  roundLabel: "Round",
  of: "of",
  show: "Show my word",
  draw: "Start drawing",
  passTo: "Pass the phone to",
  private: "For your eyes only,",
  drawThis: "Draw this",
  swap: "Swap word once",
  rules: "No letters, numbers or talking. Hold Show word during the turn if you need a reminder.",
  end: "End game here",
  who: "Who guessed it first?",
  back: "Keep drawing",
  artist: "Drawing ·",
  remaining: "Seconds left",
  resume: "Resume",
  pause: "Pause",
  paused: "Paused",
  tools: "Pens and eraser",
  eraser: "Eraser",
  undo: "Undo",
  clear: "Clear all",
  pass: "Pass",
};
const penNames = { negro: "Black", rojo: "Red", azul: "Blue", verde: "Green", amarillo: "Yellow" };

type Phase = "setup" | "handoff" | "drawing" | "who" | "summary" | "final";
type LastTurn = { drawer: string; side: number; word: DrawWord; result: TurnResult; board: Board };

const SLUG = "adivina-el-dibujo";
const poolKey = (settings: Settings) => `${settings.difficulties.join(",")}|${settings.themes.join(",")}`;
const toggle = <T,>(list: readonly T[], item: T, order: readonly T[]) => {
  const next = list.includes(item) ? list.filter(other => other !== item) : [...list, item];
  return order.filter(other => next.includes(other));
};

function sideLabel(match: Match, index: number, ui: typeof es) {
  return match.mode === "equipos" ? ui.teams[index] : match.players[index];
}

function Scores({ match, active, ui }: { ui: typeof es; match: Match; active?: number }) {
  return <ul className="gs-scoreline" aria-label={ui.scores}>
    {match.scores.map((score, index) => <li key={index} data-active={index === active}>{sideLabel(match, index, ui)} <strong>{score}</strong></li>)}
  </ul>;
}

/** «Ver palabra»: true only while pressed (finger, mouse or keyboard), so the word never stays on screen. */
function PeekButton({ onPeek, ui }: { ui: typeof es; onPeek: (open: boolean) => void }) {
  const show = () => onPeek(true);
  const hide = () => onPeek(false);
  return <button type="button" className="secondary-button gs-small" title={ui.hold}
    onPointerDown={event => { event.preventDefault(); show(); }} onPointerUp={hide} onPointerLeave={hide} onPointerCancel={hide}
    onKeyDown={event => { if (event.key === " " || event.key === "Enter") { event.preventDefault(); show(); } }}
    onKeyUp={hide} onBlur={hide} onContextMenu={event => event.preventDefault()}>
    {ui.peek}
  </button>;
}

export default function AdivinaElDibujoGame({ english }: { english?: {
  games: readonly GameMeta[];
  words: readonly DrawWord[];
  levels: Record<Difficulty, string>;
  topics: Record<Theme, string>;
} }) {
  const ui = english ? en : es;
  const levels = english?.levels ?? DIFFICULTY_LABELS;
  const topics = english?.topics ?? THEME_LABELS;
  const words = english?.words ?? WORDS;
  const rngRef = useRef<Rng | null>(null);
  const rng = () => (rngRef.current ??= createRng(randomSeed()));
  const { players, setPlayers, ready } = usePlayerList();
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [sound, setSound] = useState(true);
  const [phase, setPhase] = useState<Phase>("setup");
  const [match, setMatch] = useState<Match | null>(null);
  const metrics = useMatchMetrics(SLUG, phase === "final");
  const [pile, setPile] = useState<{ key: string; pile: DrawPile<DrawWord> } | null>(null);
  const [word, setWord] = useState<DrawWord | null>(null);
  const [changed, setChanged] = useState(false);
  const [board, setBoard] = useState<Board>(EMPTY_BOARD);
  const [tool, setTool] = useState<Tool>("negro");
  const [peeking, setPeeking] = useState(false);
  const [lastTurn, setLastTurn] = useState<LastTurn | null>(null);
  const [turnKey, setTurnKey] = useState(0);
  const focusRef = useRef<HTMLDivElement>(null);
  const drawingRef = useRef<HTMLDivElement>(null);
  const error = playersError(players, settings.mode);

  const timer = useCountdown(settings.seconds * 1000, {
    onEnd: () => {
      if (sound) { lowBuzzer(); vibrate([200, 100, 200, 100, 400]); }
      endTurn({ kind: "tiempo" });
    },
  });

  const secondsLeft = Math.ceil(timer.remaining / 1000);
  useEffect(() => {
    if (phase === "drawing" && timer.running && sound && secondsLeft <= 5 && secondsLeft > 0) beep(1200, { duration: 0.06, volume: 0.12 });
  }, [secondsLeft, phase, timer.running, sound]);

  useEffect(() => {
    if (phase !== "drawing") {
      focusRef.current?.focus({ preventScroll: true });
      focusRef.current?.scrollIntoView({ block: "start" });
      return;
    }
    // The board, the tools and both answers must fit on a phone screen: bring the drawing screen to the top.
    let frame = requestAnimationFrame(() => { frame = requestAnimationFrame(() => { frame = requestAnimationFrame(() => drawingRef.current?.scrollIntoView({ block: "start" })); }); });
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  /** Draws a word for the next drawer and shows the pass-the-phone screen. */
  const prepareHandoff = (current: DrawPile<DrawWord>, key: string) => {
    const next = draw(current, rng());
    setPile({ key, pile: next.pile });
    setWord(next.item);
    setChanged(false);
    setBoard(EMPTY_BOARD);
    setTool("negro");
    setTurnKey(value => value + 1);
    setPhase("handoff");
  };

  const start = () => {
    if (error) return;
    metrics.start();
    const key = poolKey(settings);
    const current = pile && pile.key === key ? pile.pile : createDrawPile(wordPool(words, settings.difficulties, settings.themes), rng());
    setMatch(createMatch(players, settings));
    setLastTurn(null);
    prepareHandoff(current, key);
  };

  const changeWord = () => {
    if (!pile || changed) return;
    const next = draw(pile.pile, rng());
    setPile({ ...pile, pile: next.pile });
    setWord(next.item);
    setChanged(true);
  };

  const startTurn = () => {
    if (!match) return;
    if (sound) unlockAudio();
    timer.reset(match.settings.seconds * 1000);
    timer.start();
    setPhase("drawing");
  };

  function endTurn(result: TurnResult) {
    if (!match || !word) return;
    timer.pause();
    setPeeking(false);
    const next = finishTurn(match, result);
    setLastTurn({ drawer: currentDrawer(match), side: match.side, word, result, board });
    setMatch(next);
    setPhase("summary");
  }

  const hit = () => {
    if (!match) return;
    if (match.mode === "equipos") { endTurn({ kind: "acertada" }); return; }
    timer.pause();
    setPeeking(false);
    setPhase("who");
  };

  const setMode = (mode: Mode) => setSettings({ ...settings, mode, rounds: DEFAULT_ROUNDS[mode] });

  if (!ready) return <p className="gs-note">{ui.loading}</p>;

  if (phase === "setup" || !match) {
    const preview = splitTeams(players);
    const limits = PLAYER_LIMITS[settings.mode];
    return <div className={styles.game}>
      <fieldset className="gs-field">
        <legend>{ui.mode}</legend>
        <div className="rec-options">{(Object.keys(MODE_LABELS) as Mode[]).map(mode => <label className="rec-chip" key={mode}>
          <input type="radio" name="dibujo-mode" checked={settings.mode === mode} onChange={() => setMode(mode)} /><span>{ui.modes[mode]}</span>
        </label>)}</div>
        <p className="gs-note">{settings.mode === "equipos" ? ui.teamHint : ui.soloHint}</p>
      </fieldset>
      <PlayerListEditor english={!!english} players={players} onChange={setPlayers} min={limits.min} max={limits.max} />
      {settings.mode === "equipos" && players.length >= 2 && <>
        <div className={styles.teams} aria-live="polite">
          {preview.map((team, index) => <div key={index} className={styles.team}>
            <p className="gs-label">{ui.teams[index]}</p>
            <p>{team.join(", ") || ui.empty}</p>
          </div>)}
        </div>
        <button type="button" className="secondary-button" onClick={() => setPlayers(shuffleForTeams(players, rng()))}>{ui.shuffle}</button>
      </>}
      <div className="gs-settings">
        <fieldset className="gs-field">
          <legend>{ui.difficulty}</legend>
          <div className="rec-options">{DIFFICULTIES.map(difficulty => <label className="rec-chip" key={difficulty}>
            <input type="checkbox" checked={settings.difficulties.includes(difficulty)}
              onChange={() => setSettings({ ...settings, difficulties: toggle<Difficulty>(settings.difficulties, difficulty, DIFFICULTIES) })} />
            <span>{levels[difficulty]}</span>
          </label>)}</div>
          {settings.difficulties.length === 0 && <p className="gs-note">{ui.allLevels}</p>}
        </fieldset>
        <fieldset className="gs-field">
          <legend>{ui.topics}</legend>
          <div className="rec-options">{THEMES.map(theme => <label className="rec-chip" key={theme}>
            <input type="checkbox" checked={settings.themes.includes(theme)}
              onChange={() => setSettings({ ...settings, themes: toggle<Theme>(settings.themes, theme, THEMES) })} />
            <span>{topics[theme]}</span>
          </label>)}</div>
          {settings.themes.length === 0 && <p className="gs-note">{ui.allTopics}</p>}
        </fieldset>
        <fieldset className="gs-field">
          <legend>{ui.seconds}</legend>
          <div className="rec-options">{TURN_SECONDS.map(seconds => <label className="rec-chip" key={seconds}>
            <input type="radio" name="dibujo-seconds" checked={settings.seconds === seconds} onChange={() => setSettings({ ...settings, seconds })} /><span>{seconds} s</span>
          </label>)}</div>
        </fieldset>
        <label className="gs-field"><span className="rec-label">{ui.roundsLabel}</span>
          <select className="gs-select" value={settings.rounds} onChange={event => setSettings({ ...settings, rounds: Number(event.target.value) })}>
            {ROUND_OPTIONS[settings.mode].map(rounds => <option key={rounds} value={rounds}>{rounds} {rounds === 1 ? ui.round : ui.rounds}</option>)}
          </select>
        </label>
      </div>
      <p className="gs-note">{wordPool(words, settings.difficulties, settings.themes).length} {ui.selection}</p>
      <label className="gs-toggle"><input type="checkbox" checked={sound} onChange={event => setSound(event.target.checked)} /> {ui.sound}</label>
      {error && !english && <p className="gs-error" role="status">{error}</p>}
      <button type="button" className="primary-button gs-start" disabled={!!error} onClick={start}>{ui.start}</button>
    </div>;
  }

  if (phase === "summary" && lastTurn) {
    const { result } = lastTurn;
    const title = result.kind === "acertada" ? ui.correct : result.kind === "tiempo" ? ui.time : ui.passed;
    const points = result.kind !== "acertada" ? ui.noPoints
      : match.mode === "equipos" ? `${ui.teamPoint} ${ui.teams[lastTurn.side]}.`
      : `${ui.point} ${match.players[result.guesser!]} ${ui.andPoint} ${lastTurn.drawer}.`;
    return <div className={styles.game}>
      <div className="gs-panel" ref={focusRef} tabIndex={-1} aria-live="assertive">
        <h3>{title} {english ? `· ${lastTurn.word.texto}` : `Era «${lastTurn.word.texto}»`}</h3>
        <p className="gs-note">{points}</p>
        <DrawingBoard board={lastTurn.board} tool="negro" disabled label={english ? `${lastTurn.drawer} drew ${lastTurn.word.texto}` : `Dibujo de ${lastTurn.drawer} para «${lastTurn.word.texto}»`} className={styles.preview} />
        <Scores ui={ui} match={match} />
        {match.finished
          ? <button type="button" className="primary-button" onClick={() => setPhase("final")}>{ui.final}</button>
          : <button type="button" className="primary-button" onClick={() => pile && prepareHandoff(pile.pile, pile.key)}>
            {ui.next} {currentDrawer(match)}{match.mode === "equipos" ? ` (${sideLabel(match, match.side, ui)})` : ""}
          </button>}
      </div>
    </div>;
  }

  if (phase === "final" || match.finished) {
    const rows = ranking(match);
    const winners = match.winners.map(index => sideLabel(match, index, ui));
    const title = english
      ? winners.length === 1 ? `${winners[0]} wins` : `Tie between ${new Intl.ListFormat("en").format(winners)}`
      : winners.length === 1
        ? (match.mode === "equipos" ? `Gana el ${winners[0]}` : `Gana ${winners[0]}`)
        : `Empate entre ${winners.join(" y ")}`;
    return <div className={styles.game}>
      <div className="gs-panel" ref={focusRef} tabIndex={-1} aria-live="polite">
        <h3>{title}</h3>
        <ol className="gs-steps">{rows.map(row => <li key={row.side}>
          <strong>{sideLabel(match, row.side, ui)}</strong>{match.mode === "equipos" ? ` (${match.teams[row.side].join(", ")})` : ""}: {english ? `${row.points} ${row.points === 1 ? "point" : "points"}` : pointsLabel(row.points)}
        </li>)}</ol>
        <button type="button" className="primary-button" onClick={start}>{ui.again}</button>
        <div className="gs-game-foot">
          <button type="button" className="secondary-button gs-small" onClick={() => { metrics.resume(); setMatch(addRound(match)); if (pile) prepareHandoff(pile.pile, pile.key); }}>
            {winners.length === 1 ? ui.extra : ui.tie}
          </button>
          <button type="button" className="secondary-button gs-small" onClick={() => setPhase("setup")}>{ui.settings}</button>
        </div>
      </div>
      <GameEnd englishGames={english?.games} game={SLUG} players={match.players.length} tones={["tranquilo", "risas"]} />
    </div>;
  }

  const drawer = currentDrawer(match);
  const side = match.mode === "equipos" ? sideLabel(match, match.side, ui) : null;

  if (phase === "handoff" && word) return <div className={styles.game}>
    <Scores ui={ui} match={match} active={match.mode === "equipos" ? match.side : undefined} />
    <div className={`gs-label ${styles.roundInfo}`} ref={focusRef} tabIndex={-1}>
      {ui.roundLabel} {match.round + 1} {ui.of} {match.settings.rounds}{side && (english ? ` · ${side}` : ` · dibuja el ${side}`)}
    </div>
    <PassDevice key={turnKey} to={drawer} onDone={startTurn} passLabel={ui.passTo} privateLabel={ui.private}
      revealLabel={ui.show} doneLabel={`${ui.draw} (${match.settings.seconds} s)`}
      hint={english
        ? side ? `Only you should look. Your teammates on ${side} will guess.` : "Keep the screen to yourself. Everyone else will guess."
        : side ? `Solo tú miras la pantalla. Adivina tu equipo (${side}) y el otro vigila que no escribas.` : "Solo tú miras la pantalla. Adivinan todos los demás."}>
      <div className={`gs-cardface ${styles.secret}`}>
        <p className={styles.wordLabel}>{ui.drawThis}</p>
        <p className="gs-cardface-word">{word.texto}</p>
        <p className={styles.wordMeta}>{topics[word.tema]} · {levels[word.dificultad]}</p>
      </div>
      {!changed && <button type="button" className={`secondary-button gs-small ${styles.change}`} onClick={changeWord}>{ui.swap}</button>}
      <p className="gs-note">{ui.rules}</p>
    </PassDevice>
    <div className="gs-game-foot">
      <button type="button" className="secondary-button gs-small" onClick={() => { setMatch(stopMatch(match)); setPhase("final"); }}>{ui.end}</button>
    </div>
  </div>;

  if (phase === "who") {
    const options = guessers(match);
    return <div className={styles.game}>
      <div className="gs-panel" ref={focusRef} tabIndex={-1} aria-labelledby="dibujo-who">
        <h3 id="dibujo-who">{ui.who}</h3>
        <p className="gs-note">{english ? `The first correct guess earns one point for that player and one for ${drawer}.` : `Esa persona y ${drawer} suman un punto cada una.`}</p>
        <div className={styles.who}>
          {options.map(index => <button type="button" key={index} className="secondary-button" onClick={() => endTurn({ kind: "acertada", guesser: index })}>{match.players[index]}</button>)}
        </div>
        <div className="gs-game-foot">
          <button type="button" className="secondary-button gs-small" onClick={() => { timer.start(); setPhase("drawing"); }}>{ui.back}</button>
        </div>
      </div>
    </div>;
  }

  const paused = !timer.running;
  return <div className={styles.game} ref={drawingRef}>
    <div className={styles.topbar}>
      <span>{ui.artist} <strong>{drawer}</strong>{side ? ` · ${side}` : ""}</span>
      <div className={styles.clock}>
        <CountdownDisplay label={ui.remaining} remaining={timer.remaining} />
        <button type="button" className="secondary-button gs-small" onClick={paused ? timer.start : timer.pause}>{paused ? ui.resume : ui.pause}</button>
      </div>
    </div>
    <div className={styles.boardWrap}>
      <DrawingBoard board={board} tool={tool} disabled={paused} onStroke={stroke => setBoard(current => addStroke(current, stroke))}
        label={english ? `Drawing board for ${drawer}. Draw with your finger or mouse.` : `Pizarra de ${drawer}. Dibuja con el dedo o el ratón.`} />
      {paused && <div className={styles.cover} role="status"><p className="gs-big">{ui.paused}</p></div>}
      {peeking && word && <div className={`gs-cardface ${styles.cover} ${styles.peekCard}`} role="status"><p className="gs-cardface-word">{word.texto}</p></div>}
    </div>
    <div className={styles.tools} role="toolbar" aria-label={ui.tools}>
      {PENS.map(pen => <button type="button" key={pen.id} className={styles.swatch} data-pen={pen.id} aria-pressed={tool === pen.id}
        aria-label={english ? `${penNames[pen.id]} pen` : `Color ${pen.label.toLocaleLowerCase("es")}`} title={english ? penNames[pen.id] : pen.label} onClick={() => setTool(pen.id)}><span aria-hidden="true" /></button>)}
      <button type="button" className={styles.eraser} aria-pressed={tool === "goma"} onClick={() => setTool("goma")}>{ui.eraser}</button>
    </div>
    <div className={styles.actions}>
      <button type="button" className="secondary-button gs-small" disabled={!canUndo(board)} onClick={() => setBoard(undo(board))}>{ui.undo}</button>
      <button type="button" className="secondary-button gs-small" disabled={board.strokes.length === 0} onClick={() => setBoard(clearBoard(board))}>{ui.clear}</button>
      <PeekButton ui={ui} onPeek={setPeeking} />
    </div>
    <div className="gs-answers">
      <button type="button" className="primary-button" disabled={paused} onClick={hit}>{ui.correct}</button>
      <button type="button" className="secondary-button" disabled={paused} onClick={() => endTurn({ kind: "pasada" })}>{ui.pass}</button>
    </div>
  </div>;
}
