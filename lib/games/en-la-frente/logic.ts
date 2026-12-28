/**
 * En la frente: pure game logic (packs, turn state machine, scoring).
 *
 * Phases of a turn: ready («Le toca a X») → countdown (3 s, phone to the
 * forehead) → playing (word visible) ⇄ feedback (green/amber flash after each
 * answer) → summary (words guessed and passed, editable) → ready for the next
 * player. Words never repeat in a session until every selected word has come out.
 */
import { createDrawPile, createRng, draw, type DrawPile } from "../shared/random";
import { normalizePlayers, playerCountError } from "../shared/players";
import { nextTurn } from "../shared/turns";
import { EN_LA_FRENTE_PACKS } from "./data/packs";

export type Pack = { readonly id: string; readonly nombre: string; readonly palabras: readonly string[] };
export type Word = { readonly palabra: string; readonly pack: string };
export type Result = "acierto" | "paso";
export type Entry = { readonly palabra: string; readonly result: Result };

export const PACKS: readonly Pack[] = EN_LA_FRENTE_PACKS;
/** Pack opened by the Carnival links. */
export const COSTUME_PACK_ID = "disfraces";
export const TURN_SECONDS = [45, 60, 90] as const;
export const COUNTDOWN_SECONDS = 3;
export const MIN_PLAYERS = 3;

export type Settings = { readonly packs: readonly string[]; readonly seconds: number };
export const DEFAULT_SETTINGS: Settings = { packs: ["comida", "animales", "lenguaje-de-tiktok", "momentos-cringe"], seconds: 60 };

/** Words of the selected packs, in pack order, unknown ids ignored. */
export function poolFor(packIds: readonly string[], packs: readonly Pack[] = PACKS): Word[] {
  const wanted = new Set(packIds);
  return packs.filter(pack => wanted.has(pack.id)).flatMap(pack => pack.palabras.map(palabra => ({ palabra, pack: pack.id })));
}

export function settingsError(settings: Settings, players: readonly string[], minPlayers = MIN_PLAYERS, packs: readonly Pack[] = PACKS): string | null {
  const count = playerCountError(normalizePlayers(players).length, minPlayers, null);
  if (count) return count;
  if (!poolFor(settings.packs, packs).length) return "Elige al menos un pack de palabras.";
  if (!(TURN_SECONDS as readonly number[]).includes(settings.seconds)) return "Elige la duración del turno.";
  return null;
}

export type Phase = "setup" | "ready" | "countdown" | "playing" | "feedback" | "summary";

export type State = {
  phase: Phase;
  settings: Settings;
  players: readonly string[];
  /** Accumulated points per player (same order as `players`). */
  scores: readonly number[];
  /** Index of the player who guesses this turn. */
  turn: number;
  /** 0-based; a round ends when everyone has guessed once. */
  round: number;
  seed: number;
  draws: number;
  pile: DrawPile<Word> | null;
  /** Word on screen (playing) or just answered (feedback). */
  word: Word | null;
  /** Answers of the current turn, in order. */
  log: readonly Entry[];
  /** Answer being shown in the feedback flash. */
  last: Result | null;
  /** Whether the turn ended because time ran out (vs. stopped by hand). */
  timeUp: boolean;
};

export const INITIAL_STATE: State = {
  phase: "setup", settings: DEFAULT_SETTINGS, players: [], scores: [], turn: 0, round: 0,
  seed: 1, draws: 0, pile: null, word: null, log: [], last: null, timeUp: false,
};

export type Action =
  | { type: "start"; players: readonly string[]; settings: Settings; seed: number; packs?: readonly Pack[] }
  | { type: "countdown" }
  | { type: "cancel" }
  | { type: "go" }
  | { type: "answer"; result: Result }
  | { type: "next" }
  | { type: "end"; timeUp: boolean }
  | { type: "toggle"; index: number }
  | { type: "nextPlayer" }
  | { type: "setup" };

function drawWord(state: State): State {
  if (!state.pile) return state;
  const { item, pile } = draw(state.pile, createRng(state.seed + state.draws + 1));
  return { ...state, pile, word: item, draws: state.draws + 1 };
}

/** Points of a turn: one per word guessed; passing costs nothing. */
export function turnPoints(log: readonly Entry[]): number {
  return log.filter(entry => entry.result === "acierto").length;
}

/**
 * The reducer. Actions that do not fit the current phase return the same
 * state object (so a double tap or a late sensor event is a no-op).
 */
export function reduce(state: State, action: Action): State {
  switch (action.type) {
    case "start": {
      if (settingsError(action.settings, action.players, MIN_PLAYERS, action.packs)) return state;
      const players = normalizePlayers(action.players);
      const pool = poolFor(action.settings.packs, action.packs);
      return {
        ...INITIAL_STATE, phase: "ready", settings: action.settings, players, scores: players.map(() => 0),
        seed: action.seed, pile: createDrawPile(pool, createRng(action.seed)),
      };
    }
    case "countdown":
      return state.phase === "ready" ? { ...state, phase: "countdown", log: [], last: null, word: null, timeUp: false } : state;
    case "cancel":
      return state.phase === "countdown" ? { ...state, phase: "ready" } : state;
    case "go":
      return state.phase === "countdown" ? drawWord({ ...state, phase: "playing" }) : state;
    case "answer":
      if (state.phase !== "playing" || !state.word) return state;
      return { ...state, phase: "feedback", last: action.result, log: [...state.log, { palabra: state.word.palabra, result: action.result }] };
    case "next":
      return state.phase === "feedback" ? drawWord({ ...state, phase: "playing", last: null }) : state;
    case "end":
      if (state.phase === "countdown") return { ...state, phase: "ready" };
      if (state.phase !== "playing" && state.phase !== "feedback") return state;
      // The word on screen when the turn ends was not answered and does not count.
      return { ...state, phase: "summary", word: null, last: null, timeUp: action.timeUp };
    case "toggle": {
      if (state.phase !== "summary" || !state.log[action.index]) return state;
      const log = state.log.map((entry, index) => index === action.index ? { ...entry, result: entry.result === "acierto" ? "paso" as const : "acierto" as const } : entry);
      return { ...state, log };
    }
    case "nextPlayer": {
      if (state.phase !== "summary") return state;
      const scores = state.scores.map((score, index) => index === state.turn ? score + turnPoints(state.log) : score);
      const turn = nextTurn(state.turn, state.players.length);
      return { ...state, phase: "ready", scores, turn, round: turn === 0 ? state.round + 1 : state.round, log: [], timeUp: false };
    }
    case "setup":
      return { ...state, phase: "setup", word: null, last: null, log: [] };
  }
}

export function gestureResult(gesture: "abajo" | "arriba"): Result {
  return gesture === "abajo" ? "acierto" : "paso";
}

export type Standing = { name: string; score: number; position: number };

/** Players by score (ties share position, original order kept within a tie). */
export function standings(players: readonly string[], scores: readonly number[]): Standing[] {
  const rows = players.map((name, index) => ({ name, score: scores[index] ?? 0, index })).sort((a, b) => b.score - a.score || a.index - b.index);
  return rows.map(row => ({ name: row.name, score: row.score, position: rows.findIndex(other => other.score === row.score) + 1 }));
}

export function packName(id: string): string {
  return PACKS.find(pack => pack.id === id)?.nombre ?? id;
}
