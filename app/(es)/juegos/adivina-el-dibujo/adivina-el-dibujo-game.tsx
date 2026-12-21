"use client";
import { useEffect, useRef, useState } from "react";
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
  PLAYER_LIMITS, playersError, pointsLabel, ranking, ROUND_OPTIONS, shuffleForTeams, sideLabel, splitTeams, stopMatch, THEME_LABELS, THEMES,
  TURN_SECONDS, wordPool, WORDS, type Difficulty, type DrawWord, type Match, type Mode, type Settings, type Theme, type TurnResult,
} from "@/lib/games/adivina-el-dibujo/logic";
import DrawingBoard from "./drawing-board";
import styles from "./adivina-el-dibujo.module.css";

type Phase = "setup" | "handoff" | "drawing" | "who" | "summary" | "final";
type LastTurn = { drawer: string; side: number; word: DrawWord; result: TurnResult; board: Board; match: Match };

const SLUG = "adivina-el-dibujo";
const poolKey = (settings: Settings) => `${settings.difficulties.join(",")}|${settings.themes.join(",")}`;
const toggle = <T,>(list: readonly T[], item: T, order: readonly T[]) => {
  const next = list.includes(item) ? list.filter(other => other !== item) : [...list, item];
  return order.filter(other => next.includes(other));
};

function Scores({ match, active }: { match: Match; active?: number }) {
  return <ul className="gs-scoreline" aria-label="Marcador">
    {match.scores.map((score, index) => <li key={index} data-active={index === active}>{sideLabel(match, index)} <strong>{score}</strong></li>)}
  </ul>;
}

/** «Ver palabra»: true only while pressed (finger, mouse or keyboard), so the word never stays on screen. */
function PeekButton({ onPeek }: { onPeek: (open: boolean) => void }) {
  const show = () => onPeek(true);
  const hide = () => onPeek(false);
  return <button type="button" className="secondary-button gs-small" title="Mantén pulsado para verla"
    onPointerDown={event => { event.preventDefault(); show(); }} onPointerUp={hide} onPointerLeave={hide} onPointerCancel={hide}
    onKeyDown={event => { if (event.key === " " || event.key === "Enter") { event.preventDefault(); show(); } }}
    onKeyUp={hide} onBlur={hide} onContextMenu={event => event.preventDefault()}>
    Ver palabra
  </button>;
}

export default function AdivinaElDibujoGame() {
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
    if (phase !== "drawing") { focusRef.current?.focus({ preventScroll: true }); return; }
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
    const current = pile && pile.key === key ? pile.pile : createDrawPile(wordPool(WORDS, settings.difficulties, settings.themes), rng());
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
    setLastTurn({ drawer: currentDrawer(match), side: match.side, word, result, board, match: next });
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

  if (!ready) return <p className="gs-note">Cargando jugadores…</p>;

  if (phase === "setup" || !match) {
    const preview = splitTeams(players);
    const limits = PLAYER_LIMITS[settings.mode];
    return <div className={styles.game}>
      <fieldset className="gs-field">
        <legend>Cómo jugáis</legend>
        <div className="rec-options">{(Object.keys(MODE_LABELS) as Mode[]).map(mode => <label className="rec-chip" key={mode}>
          <input type="radio" name="dibujo-mode" checked={settings.mode === mode} onChange={() => setMode(mode)} /><span>{MODE_LABELS[mode]}</span>
        </label>)}</div>
        <p className="gs-note">{settings.mode === "equipos"
          ? "Dos equipos, desde 4 personas. Solo adivina el equipo de quien dibuja."
          : "De 3 a 10 personas. Adivinan todos y puntúan quien acierta y quien dibuja."}</p>
      </fieldset>
      <PlayerListEditor players={players} onChange={setPlayers} min={limits.min} max={limits.max} />
      {settings.mode === "equipos" && players.length >= 2 && <>
        <div className={styles.teams} aria-live="polite">
          {preview.map((team, index) => <div key={index} className={styles.team}>
            <p className="gs-label">{index === 0 ? "Equipo A" : "Equipo B"}</p>
            <p>{team.join(", ") || "Sin nadie todavía"}</p>
          </div>)}
        </div>
        <button type="button" className="secondary-button" onClick={() => setPlayers(shuffleForTeams(players, rng()))}>Mezclar equipos al azar</button>
      </>}
      <div className="gs-settings">
        <fieldset className="gs-field">
          <legend>Dificultad</legend>
          <div className="rec-options">{DIFFICULTIES.map(difficulty => <label className="rec-chip" key={difficulty}>
            <input type="checkbox" checked={settings.difficulties.includes(difficulty)}
              onChange={() => setSettings({ ...settings, difficulties: toggle<Difficulty>(settings.difficulties, difficulty, DIFFICULTIES) })} />
            <span>{DIFFICULTY_LABELS[difficulty]}</span>
          </label>)}</div>
          {settings.difficulties.length === 0 && <p className="gs-note">Sin ninguna marcada salen las tres.</p>}
        </fieldset>
        <fieldset className="gs-field">
          <legend>Temas</legend>
          <div className="rec-options">{THEMES.map(theme => <label className="rec-chip" key={theme}>
            <input type="checkbox" checked={settings.themes.includes(theme)}
              onChange={() => setSettings({ ...settings, themes: toggle<Theme>(settings.themes, theme, THEMES) })} />
            <span>{THEME_LABELS[theme]}</span>
          </label>)}</div>
          {settings.themes.length === 0 && <p className="gs-note">Sin ningún tema marcado salen todos.</p>}
        </fieldset>
        <fieldset className="gs-field">
          <legend>Tiempo por turno</legend>
          <div className="rec-options">{TURN_SECONDS.map(seconds => <label className="rec-chip" key={seconds}>
            <input type="radio" name="dibujo-seconds" checked={settings.seconds === seconds} onChange={() => setSettings({ ...settings, seconds })} /><span>{seconds} s</span>
          </label>)}</div>
        </fieldset>
        <label className="gs-field"><span className="rec-label">Rondas</span>
          <select className="gs-select" value={settings.rounds} onChange={event => setSettings({ ...settings, rounds: Number(event.target.value) })}>
            {ROUND_OPTIONS[settings.mode].map(rounds => <option key={rounds} value={rounds}>{rounds} {rounds === 1 ? "ronda" : "rondas"}</option>)}
          </select>
        </label>
      </div>
      <p className="gs-note">{wordPool(WORDS, settings.difficulties, settings.themes).length} palabras con esta selección.</p>
      <label className="gs-toggle"><input type="checkbox" checked={sound} onChange={event => setSound(event.target.checked)} /> Sonido y vibración al acabar el tiempo</label>
      {error && <p className="gs-error" role="status">{error}</p>}
      <button type="button" className="primary-button gs-start" disabled={!!error} onClick={start}>Empezar partida</button>
    </div>;
  }

  if (phase === "summary" && lastTurn) {
    const { result } = lastTurn;
    const title = result.kind === "acertada" ? "¡Acertada!" : result.kind === "tiempo" ? "¡Tiempo!" : "Pasada";
    const points = result.kind !== "acertada" ? "Nadie suma en este turno."
      : lastTurn.match.mode === "equipos" ? `+1 punto para el ${sideLabel(lastTurn.match, lastTurn.side)}.`
      : `+1 punto para ${sideLabel(lastTurn.match, result.guesser ?? 0)} y +1 para ${lastTurn.drawer}.`;
    return <div className={styles.game}>
      <div className="gs-panel" ref={focusRef} tabIndex={-1} aria-live="assertive">
        <h3>{title} Era «{lastTurn.word.texto}»</h3>
        <p className="gs-note">{points}</p>
        <DrawingBoard board={lastTurn.board} tool="negro" disabled label={`Dibujo de ${lastTurn.drawer} para «${lastTurn.word.texto}»`} className={styles.preview} />
        <Scores match={match} />
        {match.finished
          ? <button type="button" className="primary-button" onClick={() => setPhase("final")}>Ver el resultado</button>
          : <button type="button" className="primary-button" onClick={() => pile && prepareHandoff(pile.pile, pile.key)}>
            Siguiente: {currentDrawer(match)}{match.mode === "equipos" ? ` (${sideLabel(match, match.side)})` : ""}
          </button>}
      </div>
    </div>;
  }

  if (phase === "final" || match.finished) {
    const rows = ranking(match);
    const winners = match.winners.map(index => sideLabel(match, index));
    const title = winners.length === 1
      ? (match.mode === "equipos" ? `Gana el ${winners[0]}` : `Gana ${winners[0]}`)
      : `Empate entre ${winners.join(" y ")}`;
    return <div className={styles.game}>
      <div className="gs-panel" ref={focusRef} tabIndex={-1} aria-live="polite">
        <h3>{title}</h3>
        <ol className="gs-steps">{rows.map(row => <li key={row.side}>
          <strong>{row.name}</strong>{match.mode === "equipos" ? ` (${match.teams[row.side].join(", ")})` : ""}: {pointsLabel(row.points)}
        </li>)}</ol>
        <button type="button" className="primary-button" onClick={start}>Otra partida</button>
        <div className="gs-game-foot">
          <button type="button" className="secondary-button gs-small" onClick={() => { setMatch(addRound(match)); if (pile) prepareHandoff(pile.pile, pile.key); }}>
            {winners.length === 1 ? "Una ronda más" : "Ronda de desempate"}
          </button>
          <button type="button" className="secondary-button gs-small" onClick={() => setPhase("setup")}>Cambiar jugadores o ajustes</button>
        </div>
      </div>
      <GameEnd game={SLUG} players={match.players.length} tones={["tranquilo", "risas"]} />
    </div>;
  }

  const drawer = currentDrawer(match);
  const side = match.mode === "equipos" ? sideLabel(match, match.side) : null;

  if (phase === "handoff" && word) return <div className={styles.game}>
    <Scores match={match} active={match.mode === "equipos" ? match.side : undefined} />
    <div className={`gs-label ${styles.roundInfo}`} ref={focusRef} tabIndex={-1}>
      Ronda {match.round + 1} de {match.settings.rounds}{side ? ` · dibuja el ${side}` : ""}
    </div>
    <PassDevice key={turnKey} to={drawer} onDone={startTurn} revealLabel="Ver mi palabra" doneLabel={`Empezar a dibujar (${match.settings.seconds} s)`}
      hint={side ? `Solo tú miras la pantalla. Adivina tu equipo (${side}) y el otro vigila que no escribas.` : "Solo tú miras la pantalla. Adivinan todos los demás."}>
      <div className={`gs-cardface ${styles.secret}`}>
        <p className={styles.wordLabel}>Dibuja esto</p>
        <p className="gs-cardface-word">{word.texto}</p>
        <p className={styles.wordMeta}>{THEME_LABELS[word.tema]} · {DIFFICULTY_LABELS[word.dificultad]}</p>
      </div>
      {!changed && <button type="button" className={`secondary-button gs-small ${styles.change}`} onClick={changeWord}>Cambiar palabra (una vez)</button>}
      <p className="gs-note">Sin letras, sin números y sin hablar. Durante el turno puedes volver a verla manteniendo pulsado el botón de la palabra.</p>
    </PassDevice>
    <div className="gs-game-foot">
      <button type="button" className="secondary-button gs-small" onClick={() => { setMatch(stopMatch(match)); setPhase("final"); }}>Terminar partida aquí</button>
    </div>
  </div>;

  if (phase === "who") {
    const options = guessers(match);
    return <div className={styles.game}>
      <div className="gs-panel" ref={focusRef} tabIndex={-1} aria-labelledby="dibujo-who">
        <h3 id="dibujo-who">¿Quién la ha acertado?</h3>
        <p className="gs-note">Esa persona y {drawer} suman un punto cada una.</p>
        <div className={styles.who}>
          {options.map(index => <button type="button" key={index} className="secondary-button" onClick={() => endTurn({ kind: "acertada", guesser: index })}>{match.players[index]}</button>)}
        </div>
        <div className="gs-game-foot">
          <button type="button" className="secondary-button gs-small" onClick={() => { timer.start(); setPhase("drawing"); }}>Nadie todavía: seguir dibujando</button>
        </div>
      </div>
    </div>;
  }

  const paused = !timer.running;
  return <div className={styles.game} ref={drawingRef}>
    <div className={styles.topbar}>
      <span>Dibuja <strong>{drawer}</strong>{side ? ` · ${side}` : ""}</span>
      <div className={styles.clock}>
        <CountdownDisplay remaining={timer.remaining} />
        <button type="button" className="secondary-button gs-small" onClick={paused ? timer.start : timer.pause}>{paused ? "Seguir" : "Pausa"}</button>
      </div>
    </div>
    <div className={styles.boardWrap}>
      <DrawingBoard board={board} tool={tool} disabled={paused} onStroke={stroke => setBoard(current => addStroke(current, stroke))}
        label={`Pizarra de ${drawer}. Dibuja con el dedo o el ratón.`} />
      {paused && <div className={styles.cover} role="status"><p className="gs-big">En pausa</p></div>}
      {peeking && word && <div className={`gs-cardface ${styles.cover} ${styles.peekCard}`} role="status"><p className="gs-cardface-word">{word.texto}</p></div>}
    </div>
    <div className={styles.tools} role="toolbar" aria-label="Color y goma">
      {PENS.map(pen => <button type="button" key={pen.id} className={styles.swatch} data-pen={pen.id} aria-pressed={tool === pen.id}
        aria-label={`Color ${pen.label.toLocaleLowerCase("es")}`} title={pen.label} onClick={() => setTool(pen.id)}><span aria-hidden="true" /></button>)}
      <button type="button" className={styles.eraser} aria-pressed={tool === "goma"} onClick={() => setTool("goma")}>Goma</button>
    </div>
    <div className={styles.actions}>
      <button type="button" className="secondary-button gs-small" disabled={!canUndo(board)} onClick={() => setBoard(undo(board))}>Deshacer</button>
      <button type="button" className="secondary-button gs-small" disabled={board.strokes.length === 0} onClick={() => setBoard(clearBoard(board))}>Borrar todo</button>
      <PeekButton onPeek={setPeeking} />
    </div>
    <div className="gs-answers">
      <button type="button" className="primary-button" disabled={paused} onClick={hit}>¡Acertada!</button>
      <button type="button" className="secondary-button" disabled={paused} onClick={() => endTurn({ kind: "pasada" })}>Pasar</button>
    </div>
  </div>;
}
