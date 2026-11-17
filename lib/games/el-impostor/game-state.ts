/**
 * El impostor: game flow as a pure reducer. The client component only renders
 * the state and dispatches actions; the state is JSON so it can be kept in
 * sessionStorage and restored after a reload.
 */
import {
  addPoints, CLUE_SECONDS, createRound, DEFAULT_SETTINGS, IMPOSTOR_MAX_PLAYERS, IMPOSTOR_MIN_PLAYERS, impostorCount, isImpostor,
  normalizeCategories, roundOutcome, roundPoints, tallyVotes, totalVotes, type ImpostorRound, type ImpostorSettings, type RoundOutcome,
} from "./logic";

export const IMPOSTOR_STATE_KEY = "peaje.impostor.v1";

/**
 * setup → reveal (pass the phone) → clues → vote → verdict → summary → reveal…
 * verdict steps: accuse (show the accused's role) → guess (caught impostor
 * says a word aloud) → judge (word shown, did they get it?).
 */
export type ImpostorPhase = "setup" | "reveal" | "clues" | "vote" | "verdict" | "summary";
export type VerdictStep = "accuse" | "guess" | "judge";

export type ImpostorState = {
  version: 1;
  phase: ImpostorPhase;
  /** Players of the current game (snapshot taken when it starts). */
  players: string[];
  settings: ImpostorSettings;
  /** Number of rounds started in this session. */
  rounds: number;
  round: ImpostorRound | null;
  /** Word keys already played in this session. */
  used: string[];
  scores: Record<string, number>;
  /** Whose turn it is to look at the phone. */
  revealIndex: number;
  /** Position in round.order of the player giving a clue. */
  clueTurn: number;
  /** Lap of clues, starting at 1. */
  clueLap: number;
  /** votes[i] = votes received by player i. */
  votes: number[];
  /** Players in a tie-break vote, or null. */
  tieBreak: number[] | null;
  /** Accused player, or null if the group could not agree (tie twice). */
  accused: number | null;
  verdictStep: VerdictStep;
  outcome: RoundOutcome | null;
  lastPoints: number[] | null;
};

export type ImpostorAction =
  | { type: "settings"; settings: Partial<ImpostorSettings> }
  | { type: "start"; players: readonly string[]; seed: number }
  | { type: "seen" }
  | { type: "nextClue" }
  | { type: "anotherLap" }
  | { type: "toVote" }
  | { type: "vote"; player: number; delta: 1 | -1 }
  | { type: "resolveVote" }
  | { type: "showRole" }
  | { type: "showWord" }
  | { type: "judge"; guessed: boolean }
  | { type: "nextRound"; seed: number }
  | { type: "edit" }
  | { type: "reset" };

export function initialState(settings: ImpostorSettings = DEFAULT_SETTINGS): ImpostorState {
  return { version: 1, phase: "setup", players: [], settings: { ...settings, categories: [...settings.categories] }, rounds: 0, round: null, used: [], scores: {},
    revealIndex: 0, clueTurn: 0, clueLap: 1, votes: [], tieBreak: null, accused: null, verdictStep: "accuse", outcome: null, lastPoints: null };
}

/** Why a list of players cannot start a game, or null. */
export function startError(players: readonly string[]): string | null {
  if (players.length < IMPOSTOR_MIN_PLAYERS) return `Hacen falta al menos ${IMPOSTOR_MIN_PLAYERS} jugadores.`;
  if (players.length > IMPOSTOR_MAX_PLAYERS) return `El impostor admite como máximo ${IMPOSTOR_MAX_PLAYERS} jugadores en un móvil.`;
  return null;
}

function beginRound(state: ImpostorState, players: string[], seed: number): ImpostorState {
  const { round, used } = createRound({ playerCount: players.length, settings: state.settings, roundIndex: state.rounds, used: state.used, seed });
  return { ...state, phase: "reveal", players, rounds: state.rounds + 1, round, used, revealIndex: 0, clueTurn: 0, clueLap: 1,
    votes: players.map(() => 0), tieBreak: null, accused: null, verdictStep: "accuse", outcome: null, lastPoints: null };
}
function finish(state: ImpostorState, round: ImpostorRound, accused: number | null, guessed: boolean): ImpostorState {
  const outcome = roundOutcome(round, accused, guessed);
  const points = roundPoints(round, outcome, state.players.length);
  return { ...state, phase: "summary", accused, outcome, lastPoints: points, scores: addPoints(state.scores, state.players, points) };
}

export function impostorReducer(state: ImpostorState, action: ImpostorAction): ImpostorState {
  const round = state.round;
  switch (action.type) {
    case "settings": {
      if (state.phase !== "setup") return state;
      const settings = { ...state.settings, ...action.settings };
      settings.categories = normalizeCategories(settings.categories);
      return { ...state, settings };
    }
    case "start": {
      if (state.phase !== "setup" || startError(action.players)) return state;
      const players = [...action.players];
      const settings = { ...state.settings, impostors: impostorCount(state.settings.impostors, players.length) };
      return beginRound({ ...state, settings }, players, action.seed);
    }
    case "seen":
      if (state.phase !== "reveal") return state;
      return state.revealIndex + 1 >= state.players.length ? { ...state, phase: "clues", clueTurn: 0 } : { ...state, revealIndex: state.revealIndex + 1 };
    case "nextClue":
      if (state.phase !== "clues") return state;
      return state.clueTurn + 1 >= state.players.length ? { ...state, phase: "vote" } : { ...state, clueTurn: state.clueTurn + 1 };
    case "anotherLap":
      if (state.phase !== "clues" && state.phase !== "vote") return state;
      return { ...state, phase: "clues", clueTurn: 0, clueLap: state.clueLap + 1, votes: state.players.map(() => 0), tieBreak: null };
    case "toVote":
      return state.phase === "clues" ? { ...state, phase: "vote" } : state;
    case "vote": {
      if (state.phase !== "vote" || action.player < 0 || action.player >= state.players.length) return state;
      if (state.tieBreak && !state.tieBreak.includes(action.player)) return state;
      const current = state.votes[action.player] ?? 0;
      const next = current + action.delta;
      if (next < 0 || (action.delta > 0 && totalVotes(state.votes) >= state.players.length)) return state;
      return { ...state, votes: state.votes.map((value, index) => index === action.player ? next : value) };
    }
    case "resolveVote": {
      if (state.phase !== "vote" || !round) return state;
      const result = tallyVotes(state.votes, state.tieBreak ?? undefined);
      if (result.kind === "empty") return state;
      if (result.kind === "accused") return { ...state, phase: "verdict", accused: result.accused, verdictStep: "accuse" };
      // First tie: vote again only between the tied players. Second tie: nobody is accused.
      if (!state.tieBreak) return { ...state, tieBreak: result.tied, votes: state.players.map(() => 0) };
      return finish(state, round, null, false);
    }
    case "showRole":
      if (state.phase !== "verdict" || state.verdictStep !== "accuse" || !round) return state;
      return isImpostor(round, state.accused) ? { ...state, verdictStep: "guess" } : finish(state, round, state.accused, false);
    case "showWord":
      return state.phase === "verdict" && state.verdictStep === "guess" ? { ...state, verdictStep: "judge" } : state;
    case "judge":
      if (state.phase !== "verdict" || state.verdictStep !== "judge" || !round) return state;
      return finish(state, round, state.accused, action.guessed);
    case "nextRound":
      return state.phase === "summary" ? beginRound(state, state.players, action.seed) : state;
    case "edit":
      return { ...state, phase: "setup", round: null };
    case "reset":
      return { ...initialState(state.settings), used: state.used };
  }
}

/** Clue givers in order, as player indexes, with the current one. */
export function currentSpeaker(state: ImpostorState): number | null {
  return state.round?.order[state.clueTurn] ?? null;
}

const PHASES: readonly ImpostorPhase[] = ["setup", "reveal", "clues", "vote", "verdict", "summary"];
const STEPS: readonly VerdictStep[] = ["accuse", "guess", "judge"];
const OUTCOMES: readonly (RoundOutcome | null)[] = ["caught", "stolen", "escaped", null];
const isInt = (value: unknown): value is number => typeof value === "number" && Number.isInteger(value);
const isIntList = (value: unknown): value is number[] => Array.isArray(value) && value.every(isInt);
const isStringList = (value: unknown): value is string[] => Array.isArray(value) && value.every(item => typeof item === "string");

/** Validates a state read back from storage (any shape mismatch → discard it). */
export function isImpostorState(value: unknown): value is ImpostorState {
  if (!value || typeof value !== "object") return false;
  const state = value as Record<string, unknown>;
  const settings = state.settings as Record<string, unknown> | undefined;
  if (state.version !== 1 || !PHASES.includes(state.phase as ImpostorPhase) || !isStringList(state.players) || state.players.length > IMPOSTOR_MAX_PLAYERS) return false;
  if (!settings || !isStringList(settings.categories) || (settings.impostors !== 1 && settings.impostors !== 2) || typeof settings.easy !== "boolean" || !CLUE_SECONDS.includes(settings.clueSeconds as never)) return false;
  if (!isInt(state.rounds) || !isStringList(state.used) || !isInt(state.revealIndex) || !isInt(state.clueTurn) || !isInt(state.clueLap) || !isIntList(state.votes)) return false;
  if (!state.scores || typeof state.scores !== "object" || !Object.values(state.scores).every(isInt)) return false;
  if (state.tieBreak !== null && !isIntList(state.tieBreak)) return false;
  if (state.accused !== null && !isInt(state.accused)) return false;
  if (!STEPS.includes(state.verdictStep as VerdictStep) || !OUTCOMES.includes(state.outcome as RoundOutcome | null)) return false;
  if (state.lastPoints !== null && !isIntList(state.lastPoints)) return false;
  if (state.phase === "setup") return true;
  const round = state.round as Record<string, unknown> | null;
  const count = state.players.length;
  if (!round || !isIntList(round.impostors) || !isIntList(round.order) || round.order.length !== count || !round.impostors.every(index => index >= 0 && index < count)) return false;
  const word = round.word as Record<string, unknown> | undefined;
  if (!word || typeof word.word !== "string" || typeof word.hint !== "string" || typeof word.categoryName !== "string" || typeof word.key !== "string") return false;
  return state.revealIndex < count && state.clueTurn < count && state.votes.length === count;
}
