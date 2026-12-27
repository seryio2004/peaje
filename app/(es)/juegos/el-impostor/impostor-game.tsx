"use client";
import { useMatchMetrics } from "@/app/games-shared/use-match-metrics";
import Link from "next/link";
import { useCallback, useEffect, useReducer, useRef, useState, type ReactNode } from "react";
import { readStored, removeStored, writeStored } from "@/lib/storage";
import { randomSeed } from "@/lib/games/shared/random";
import {
  CARNIVAL_CATEGORY_ID, CHRISTMAS_CATEGORY_ID, CLUE_SECONDS, IMPOSTOR_CATEGORIES, IMPOSTOR_MAX_PLAYERS, IMPOSTOR_MIN_PLAYERS, maxImpostors, standings, totalVotes, TWO_IMPOSTORS_FROM,
  type ClueSeconds, type ImpostorRound,
} from "@/lib/games/el-impostor/logic";
import {
  currentSpeaker, IMPOSTOR_STATE_KEY, impostorReducer, initialState, isImpostorState, startError, type ImpostorAction, type ImpostorState,
} from "@/lib/games/el-impostor/game-state";
import { PlayerListEditor, usePlayerList } from "../../../games-shared/player-list";
import PassDevice from "../../../games-shared/pass-device";
import GameEnd from "../../../games-shared/game-end";
import { CountdownDisplay, useCountdown } from "../../../games-shared/countdown";
import styles from "./impostor.module.css";

type Action = ImpostorAction | { type: "restore"; state: ImpostorState };
function reducer(state: ImpostorState, action: Action): ImpostorState {
  return action.type === "restore" ? action.state : impostorReducer(state, action);
}
const names = (players: readonly string[], indexes: readonly number[]) => listJoin(indexes.map(index => players[index]));
function listJoin(items: readonly string[]): string {
  return items.length <= 1 ? items.join("") : items.slice(0, -1).join(", ") + " y " + items[items.length - 1];
}

/**
 * El impostor with one phone. State lives in a pure reducer
 * (lib/games/el-impostor/game-state.ts) and is mirrored in sessionStorage so a
 * reload in the middle of a round resumes at a hidden «pass the phone» screen.
 */
export default function ImpostorGame() {
  const { players, setPlayers, ready: playersReady } = usePlayerList();
  const [state, dispatchAction] = useReducer(reducer, undefined, () => initialState());
  const { start: startMetrics, resume: resumeMetrics } = useMatchMetrics("el-impostor", state.phase === "summary");
  const [storageKey, setStorageKey] = useState<string | null>(null);
  const [restored, setRestored] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const focusKey = `${state.phase}-${state.verdictStep}-${state.tieBreak?.join(",") ?? ""}-${state.rounds}-${state.phase === "reveal" ? state.revealIndex : ""}`;
  const lastFocusKey = useRef(focusKey);

  const dispatch: Dispatch = action => {
    if ((action.type === "start" && state.phase === "setup" && !startError(action.players)) ||
      (action.type === "nextRound" && state.phase === "summary")) startMetrics();
    dispatchAction(action);
  };

  useEffect(() => {
    const requestedPack = new URLSearchParams(window.location.search).get("pack");
    const packId = requestedPack === "navidad" ? CHRISTMAS_CATEGORY_ID : requestedPack === "carnaval" ? CARNIVAL_CATEGORY_ID : null;
    // Keep an ongoing regular game available when opening a seasonal link.
    const key = packId ? `${IMPOSTOR_STATE_KEY}:${packId}` : IMPOSTOR_STATE_KEY;
    const saved = readStored(key, isImpostorState, "session");
    if (saved) dispatchAction({ type: "restore", state: saved });
    if (saved && saved.phase !== "setup") {
      if (saved.phase !== "summary") resumeMetrics();
      // Reading browser storage after hydration is an external sync, not derived state.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRestored(true);
    } else if (packId) {
      dispatchAction({ type: "settings", settings: { categories: [packId] } });
    }
    setStorageKey(key);
  }, [resumeMetrics]);
  useEffect(() => {
    if (!storageKey) return;
    if (state.phase === "setup" && !state.rounds && !Object.keys(state.scores).length) removeStored(storageKey, "session");
    else writeStored(storageKey, state, "session");
  }, [storageKey, state]);
  // Move focus to the new step's heading so keyboard and screen reader users follow the game.
  useEffect(() => {
    if (lastFocusKey.current === focusKey) return;
    lastFocusKey.current = focusKey;
    const heading = headingRef.current;
    if (!heading) return;
    // Bring the step to the top (below the sticky header) and focus it without a second jump.
    (heading.parentElement ?? heading).scrollIntoView({ block: "start" });
    heading.focus({ preventScroll: true });
  }, [focusKey]);

  const leaveRound = useCallback(() => {
    if (window.confirm("¿Volver a los ajustes? Se pierde la ronda en curso; el marcador se conserva.")) dispatchAction({ type: "edit" });
  }, []);

  if (!storageKey || !playersReady) return <div className={styles.game}>
    <p>Preparando la partida… El juego funciona en el navegador: apuntad los nombres, pasad el móvil para que cada uno vea su palabra en secreto, decid una pista por turnos y votad.</p>
    <noscript><p>Para jugar con el móvil hace falta JavaScript. Sin él podéis jugar igual con <Link prefetch={false} href="/juegos/el-impostor/palabras">la lista de palabras para el impostor</Link> y las reglas de esta página.</p></noscript>
  </div>;

  const round = state.round;
  const heading = (text: string, sub?: ReactNode) => <header className={styles.head}>
    {round && state.phase !== "setup" && <p className="gs-label">Ronda {state.rounds}{sub ? <> · {sub}</> : null}</p>}
    <h3 ref={headingRef} tabIndex={-1}>{text}</h3>
  </header>;
  const exit = state.phase !== "setup" && state.phase !== "summary" &&
    <p className={styles.exit}><button type="button" className={styles.linkButton} onClick={leaveRound}>Salir a los ajustes</button></p>;

  return <div className={styles.game}>
    {restored && state.phase !== "setup" && <p className={styles.notice} role="status">
      Partida recuperada tras recargar la página. Seguís justo donde estabais, con la pantalla tapada.
      <button type="button" className={styles.linkButton} onClick={() => setRestored(false)}>Entendido</button>
    </p>}

    {state.phase === "setup" && <Setup state={state} dispatch={dispatch} players={players} setPlayers={setPlayers} heading={heading} />}

    {state.phase === "reveal" && round && <>
      {heading("Reparto de papeles", `${state.revealIndex + 1} de ${state.players.length}`)}
      <RevealTurn state={state} round={round} onSeen={() => dispatch({ type: "seen" })} />
      {exit}
    </>}

    {state.phase === "clues" && round && <>
      {heading(state.clueLap > 1 ? `Pistas: vuelta ${state.clueLap}` : "Ronda de pistas", round.word.categoryName)}
      <Clues key={`${state.rounds}-${state.clueLap}`} state={state} round={round} dispatch={dispatch} />
      {exit}
    </>}

    {state.phase === "vote" && round && <>
      {heading(state.tieBreak ? "Desempate" : "Votación")}
      <Vote state={state} dispatch={dispatch} />
      {exit}
    </>}

    {state.phase === "verdict" && round && <>
      {heading("Veredicto")}
      <Verdict state={state} round={round} dispatch={dispatch} />
      {exit}
    </>}

    {state.phase === "summary" && round && <>
      {heading("Resultado de la ronda")}
      <Summary state={state} round={round} dispatch={dispatch} />
      <GameEnd game="el-impostor" players={state.players.length} />
    </>}
  </div>;
}

type Heading = (text: string, sub?: ReactNode) => ReactNode;
type Dispatch = (action: ImpostorAction) => void;

function Setup({ state, dispatch, players, setPlayers, heading }: { state: ImpostorState; dispatch: Dispatch; players: string[]; setPlayers: (players: readonly string[]) => void; heading: Heading }) {
  const { settings } = state;
  const error = startError(players);
  const allowTwo = maxImpostors(players.length) === 2;
  const toggleCategory = (id: string, on: boolean) => {
    const next = on ? [...settings.categories, id] : settings.categories.filter(other => other !== id);
    if (next.length) dispatch({ type: "settings", settings: { categories: next } });
  };
  const allSelected = settings.categories.length === IMPOSTOR_CATEGORIES.length;
  const board = standings(state.scores, players).filter(row => row.name in state.scores);
  return <>
    {heading(state.rounds ? "Ajustes de la partida" : "Preparad la partida")}
    <p className="gs-lead">Apuntad los nombres en el orden en que estáis sentados (de {IMPOSTOR_MIN_PLAYERS} a {IMPOSTOR_MAX_PLAYERS}). Ese será el orden para pasar el móvil y para dar pistas.</p>
    <PlayerListEditor players={players} onChange={setPlayers} min={IMPOSTOR_MIN_PLAYERS} max={IMPOSTOR_MAX_PLAYERS} />

    <fieldset className={`rec-group ${styles.fieldset}`}>
      <legend>Categorías ({settings.categories.length} de {IMPOSTOR_CATEGORIES.length})</legend>
      <div className="rec-options">
        {IMPOSTOR_CATEGORIES.map(category => {
          const checked = settings.categories.includes(category.id);
          return <label className="rec-chip" key={category.id}>
            <input type="checkbox" checked={checked} disabled={checked && settings.categories.length === 1}
              onChange={event => toggleCategory(category.id, event.currentTarget.checked)} />
            <span>{category.name}</span>
          </label>;
        })}
      </div>
      {!allSelected && <button type="button" className={styles.linkButton} onClick={() => dispatch({ type: "settings", settings: { categories: IMPOSTOR_CATEGORIES.map(category => category.id) } })}>Marcar todas</button>}
    </fieldset>

    <div className="gs-settings">
      <fieldset className="rec-group">
        <legend>Impostores</legend>
        <div className="rec-options">
          {([1, 2] as const).map(count => <label className="rec-chip" key={count}>
            <input type="radio" name="impostor-count" checked={(allowTwo ? settings.impostors : 1) === count} disabled={count === 2 && !allowTwo}
              onChange={() => dispatch({ type: "settings", settings: { impostors: count } })} />
            <span>{count}</span>
          </label>)}
        </div>
        {!allowTwo && <p className="gs-note">Dos impostores a partir de {TWO_IMPOSTORS_FROM} jugadores.</p>}
      </fieldset>
      <fieldset className="rec-group">
        <legend>Tiempo por pista</legend>
        <div className="rec-options">
          {CLUE_SECONDS.map(seconds => <label className="rec-chip" key={seconds}>
            <input type="radio" name="impostor-timer" checked={settings.clueSeconds === seconds}
              onChange={() => dispatch({ type: "settings", settings: { clueSeconds: seconds as ClueSeconds } })} />
            <span>{seconds ? `${seconds} s` : "Sin límite"}</span>
          </label>)}
        </div>
      </fieldset>
      <fieldset className="rec-group">
        <legend>Dificultad</legend>
        <div className="rec-options">
          <label className="rec-chip"><input type="checkbox" checked={settings.easy} onChange={event => dispatch({ type: "settings", settings: { easy: event.currentTarget.checked } })} /><span>Modo fácil</span></label>
        </div>
        <p className="gs-note">En modo fácil el impostor ve una pista sobre la palabra.</p>
      </fieldset>
    </div>

    {board.length > 0 && <Scoreboard rows={board} caption="Marcador acumulado" />}

    <div className="gs-button-row gs-start">
      <button type="button" className="primary-button" disabled={!!error} onClick={() => dispatch({ type: "start", players, seed: randomSeed() })}>
        {state.rounds ? "Empezar otra ronda" : "Repartir papeles"}
      </button>
      {board.length > 0 && <button type="button" className="secondary-button" onClick={() => { if (window.confirm("¿Borrar el marcador y empezar de cero?")) dispatch({ type: "reset" }); }}>Borrar marcador</button>}
    </div>
    {error && players.length > 0 && <p className="gs-note" role="status">{error}</p>}
  </>;
}

/** One player looks at their role. Hides itself again if the page goes to the background. */
function RevealTurn({ state, round, onSeen }: { state: ImpostorState; round: ImpostorRound; onSeen: () => void }) {
  const [cover, setCover] = useState(0);
  useEffect(() => {
    const hide = () => { if (document.visibilityState === "hidden") setCover(value => value + 1); };
    document.addEventListener("visibilitychange", hide);
    return () => document.removeEventListener("visibilitychange", hide);
  }, []);
  const index = state.revealIndex;
  const last = index + 1 === state.players.length;
  const impostor = round.impostors.includes(index);
  return <PassDevice key={`${state.rounds}-${index}-${cover}`} to={state.players[index]} onDone={onSeen}
    revealLabel={`Soy ${state.players[index]}: ver mi papel`} doneLabel={last ? "Ocultar y empezar las pistas" : `Ocultar y pasar a ${state.players[index + 1]}`}
    hint="Que nadie más mire la pantalla. Al terminar, tápala antes de pasar el móvil.">
    {impostor
      ? <div className={styles.secret}>
          <p className={styles.role}>Eres el impostor</p>
          <p>Categoría: <strong>{round.word.categoryName}</strong></p>
          {state.settings.easy && <p>Pista: <strong>{round.word.hint}</strong></p>}
          {round.impostors.length > 1 && <p>Hay otro impostor, pero no sabes quién es.</p>}
          <p className="gs-note">No conoces la palabra. Escucha, disimula y di pistas que encajen.</p>
        </div>
      : <div className={styles.secret}>
          <p className="gs-note">Tu palabra secreta</p>
          <p className="gs-big">{round.word.word}</p>
          <p>Categoría: <strong>{round.word.categoryName}</strong></p>
          <p className="gs-note">{round.impostors.length > 1 ? "Dos jugadores no la conocen." : "Una persona no la conoce."} Da pistas sin regalarla.</p>
        </div>}
  </PassDevice>;
}

function Clues({ state, round, dispatch }: { state: ImpostorState; round: ImpostorRound; dispatch: Dispatch }) {
  const seconds = state.settings.clueSeconds;
  const [timeUp, setTimeUp] = useState(false);
  const timer = useCountdown(Math.max(seconds, 1) * 1000, { onEnd: () => setTimeUp(true) });
  const speaker = currentSpeaker(state);
  const last = state.clueTurn + 1 >= state.players.length;
  const next = () => {
    setTimeUp(false);
    if (seconds && !last) { timer.reset(); timer.start(); }
    dispatch({ type: "nextClue" });
  };
  return <>
    <p className="gs-lead">Por turnos, cada uno dice <strong>una sola palabra</strong> relacionada con la secreta. El móvil se queda en la mesa.</p>
    <div className={`gs-panel ${styles.speaker}`} aria-live="polite">
      <span className="gs-label">Turno {state.clueTurn + 1} de {state.players.length}</span>
      <strong>{speaker !== null ? state.players[speaker] : ""}</strong>
    </div>
    {seconds > 0 && <div className={styles.timerRow}>
      <CountdownDisplay remaining={timer.remaining} urgentBelowMs={5000} label="Tiempo para la pista" />
      {timer.running
        ? <button type="button" className="secondary-button" onClick={timer.pause}>Pausar</button>
        : !timeUp && <button type="button" className="secondary-button" onClick={timer.start}>{timer.remaining < seconds * 1000 ? "Seguir" : "Empezar tiempo"}</button>}
      {timeUp && <p className={styles.timeUp} role="alert">¡Tiempo!</p>}
    </div>}
    <ol className={styles.order} aria-label="Orden de las pistas">
      {round.order.map((player, position) => <li key={player} aria-current={position === state.clueTurn ? "step" : undefined} data-done={position < state.clueTurn}>{state.players[player]}</li>)}
    </ol>
    <div className="gs-button-row">
      <button type="button" className="primary-button" onClick={next}>{last ? "Terminar la vuelta y votar" : "Siguiente jugador"}</button>
      {!last && <button type="button" className="secondary-button" onClick={() => dispatch({ type: "toVote" })}>Votar ya</button>}
    </div>
  </>;
}

function Vote({ state, dispatch }: { state: ImpostorState; dispatch: Dispatch }) {
  const total = totalVotes(state.votes);
  const count = state.players.length;
  const candidates = state.tieBreak ?? state.players.map((_, index) => index);
  return <>
    {state.tieBreak
      ? <p className="gs-lead" role="status">Empate entre <strong>{names(state.players, state.tieBreak)}</strong>. Volved a señalar a la vez, solo a uno de ellos. Si vuelve a haber empate, {(state.round?.impostors.length ?? 1) > 1 ? "los impostores se escapan" : "el impostor se escapa"}.</p>
      : <p className="gs-lead">Contad hasta tres y <strong>señalad todos a la vez</strong> a quien creéis que es el impostor. Después apuntad aquí cuántos dedos señalan a cada uno.</p>}
    <ul className={styles.votes}>
      {candidates.map(index => {
        const name = state.players[index];
        const votes = state.votes[index] ?? 0;
        return <li key={index}>
          <span className={styles.voteName}>{name}</span>
          <button type="button" className="gs-icon-button" aria-label={`Quitar un voto a ${name}`} disabled={votes === 0} onClick={() => dispatch({ type: "vote", player: index, delta: -1 })}>−</button>
          <output className={styles.voteCount} aria-live="polite" aria-label={`Votos para ${name}`}>{votes}</output>
          <button type="button" className="gs-icon-button" aria-label={`Sumar un voto a ${name}`} disabled={total >= count} onClick={() => dispatch({ type: "vote", player: index, delta: 1 })}>+</button>
        </li>;
      })}
    </ul>
    <p className="gs-note">{total} de {count} votos apuntados.{total > 0 && total < count ? " Podéis seguir aunque alguien no vote." : ""}</p>
    <div className="gs-button-row">
      <button type="button" className="primary-button" disabled={total === 0} onClick={() => dispatch({ type: "resolveVote" })}>Ver a quién acusáis</button>
      {!state.tieBreak && <button type="button" className="secondary-button" onClick={() => dispatch({ type: "anotherLap" })}>Otra vuelta de pistas</button>}
    </div>
  </>;
}

function Verdict({ state, round, dispatch }: { state: ImpostorState; round: ImpostorRound; dispatch: Dispatch }) {
  const accused = state.accused !== null ? state.players[state.accused] : "";
  const two = round.impostors.length > 1;
  return <div className={styles.verdict} aria-live="polite">
    {state.verdictStep === "accuse" && <>
      <p className="gs-lead">El grupo acusa a</p>
      <p className="gs-big">{accused}</p>
      <button type="button" className="primary-button" onClick={() => dispatch({ type: "showRole" })}>Revelar su papel</button>
    </>}
    {state.verdictStep === "guess" && <>
      <p className={styles.role}>¡{accused} {two ? "era uno de los impostores" : "era el impostor"}!</p>
      <p className="gs-lead">Última oportunidad: antes de mirar la pantalla, {accused} dice en voz alta qué palabra cree que es. Si acierta, {two ? "los impostores ganan" : "gana"} la ronda igualmente.</p>
      <button type="button" className="primary-button" onClick={() => dispatch({ type: "showWord" })}>Ya lo ha dicho: mostrar la palabra</button>
    </>}
    {state.verdictStep === "judge" && <>
      <p className="gs-lead">La palabra era</p>
      <p className="gs-big">{round.word.word}</p>
      <p>¿Ha acertado {accused}? Vale un sinónimo claro; decidid entre todos.</p>
      <div className="gs-button-row">
        <button type="button" className="secondary-button" onClick={() => dispatch({ type: "judge", guessed: true })}>Sí, la ha adivinado</button>
        <button type="button" className="primary-button" onClick={() => dispatch({ type: "judge", guessed: false })}>No, ha fallado</button>
      </div>
    </>}
  </div>;
}

function Summary({ state, round, dispatch }: { state: ImpostorState; round: ImpostorRound; dispatch: Dispatch }) {
  const impostors = names(state.players, round.impostors);
  const two = round.impostors.length > 1;
  const accused = state.accused !== null ? state.players[state.accused] : null;
  const headline = state.outcome === "caught" ? "Gana el grupo: impostor descubierto"
    : state.outcome === "stolen" ? `${accused} adivina la palabra: ${two ? "ganan los impostores" : "gana el impostor"}`
    : accused === null ? `Empate en el desempate: ${two ? "los impostores se escapan" : "el impostor se escapa"}`
    : `${accused} era inocente: ${two ? "ganan los impostores" : "gana el impostor"}`;
  const winners = state.players.filter((_, index) => (state.lastPoints?.[index] ?? 0) > 0);
  const points = state.lastPoints?.find(value => value > 0) ?? 0;
  return <div className={`gs-panel ${styles.summary}`} aria-live="polite">
    <p className={styles.role}>{headline}</p>
    <dl className={styles.facts}>
      <div><dt>{two ? "Impostores" : "Impostor"}</dt><dd>{impostors}</dd></div>
      <div><dt>Palabra</dt><dd>{round.word.word} <small>({round.word.categoryName})</small></dd></div>
      {winners.length > 0 && <div><dt>Puntos</dt><dd>+{points} para {listJoin(winners)}</dd></div>}
    </dl>
    <Scoreboard rows={standings(state.scores, state.players)} caption="Marcador" />
    <div className="gs-button-row">
      <button type="button" className="primary-button" onClick={() => dispatch({ type: "nextRound", seed: randomSeed() })}>Otra ronda</button>
      <button type="button" className="secondary-button" onClick={() => dispatch({ type: "edit" })}>Cambiar jugadores o ajustes</button>
    </div>
    <p className="gs-note">En cada ronda sale una palabra nueva y empieza las pistas la siguiente persona.</p>
  </div>;
}

function Scoreboard({ rows, caption }: { rows: ReturnType<typeof standings>; caption: string }) {
  return <table className="gs-table">
    <caption>{caption}</caption>
    <thead><tr><th scope="col">#</th><th scope="col">Jugador</th><th scope="col">Puntos</th></tr></thead>
    <tbody>{rows.map(row => <tr key={row.name}><td>{row.position}</td><th scope="row">{row.name}</th><td>{row.points}</td></tr>)}</tbody>
  </table>;
}
