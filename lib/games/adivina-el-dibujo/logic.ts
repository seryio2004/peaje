/**
 * Adivina el dibujo: pure logic for turns, modes and scoring.
 *
 * One turn = one secret word and one drawing against the clock.
 * - «equipos»: two teams; the drawer's team guesses. A hit is +1 for the team.
 *   Teams alternate and the drawer rotates inside each team.
 * - «individual»: 3 to 10 people, everyone else guesses. A hit is +1 for the
 *   person who guessed and +1 for the drawer, so drawing clearly pays off.
 * «Pasar» or the end of the clock closes the turn with no points.
 */
import { shuffle, type Rng } from "../shared/random";
import { normalizePlayers, playerCountError } from "../shared/players";
import { PALABRAS_DIBUJO } from "./data/palabras";

export type Difficulty = "facil" | "media" | "dificil";
export type Theme = "objetos" | "acciones" | "lugares" | "expresiones" | "cultura";
export type DrawWord = { readonly texto: string; readonly dificultad: Difficulty; readonly tema: Theme };
export type Mode = "equipos" | "individual";

export const DIFFICULTIES: readonly Difficulty[] = ["facil", "media", "dificil"];
export const DIFFICULTY_LABELS: Record<Difficulty, string> = { facil: "Fácil", media: "Media", dificil: "Difícil" };
export const THEMES: readonly Theme[] = ["objetos", "acciones", "lugares", "expresiones", "cultura"];
export const THEME_LABELS: Record<Theme, string> = {
  objetos: "Objetos de casa",
  acciones: "Acciones",
  lugares: "Lugares",
  expresiones: "Refranes y expresiones",
  cultura: "Cine y cultura",
};
export const MODE_LABELS: Record<Mode, string> = { equipos: "Por equipos", individual: "Cada uno por su cuenta" };

export const WORDS: readonly DrawWord[] = PALABRAS_DIBUJO;

export const PLAYER_LIMITS: Record<Mode, { min: number; max: number | null }> = {
  equipos: { min: 4, max: null },
  individual: { min: 3, max: 10 },
};
export const TEAM_NAMES = ["Equipo A", "Equipo B"] as const;
export const TURN_SECONDS = [45, 60, 90] as const;
export const ROUND_OPTIONS: Record<Mode, readonly number[]> = { equipos: [3, 4, 5, 6, 8], individual: [1, 2, 3, 4] };

export type Settings = {
  mode: Mode;
  difficulties: readonly Difficulty[];
  themes: readonly Theme[];
  seconds: number;
  rounds: number;
};
export const DEFAULT_SETTINGS: Settings = { mode: "equipos", difficulties: ["facil", "media"], themes: THEMES, seconds: 60, rounds: 4 };
export const DEFAULT_ROUNDS: Record<Mode, number> = { equipos: 4, individual: 2 };

export type Match = {
  mode: Mode;
  /** Everyone, in list order. In «individual» mode this is the drawing order. */
  players: readonly string[];
  /** «equipos»: two teams of names. «individual»: empty. */
  teams: readonly (readonly string[])[];
  /** Per team in «equipos», per player in «individual». */
  scores: readonly number[];
  settings: Settings;
  /** 0-based round. A round ends when every team (or every player) has drawn once. */
  round: number;
  /** Team (equipos) or player (individual) that draws next. */
  side: number;
  /** Next drawer inside each team (equipos only). */
  actors: readonly number[];
  finished: boolean;
  /** Indexes into `scores`. */
  winners: readonly number[];
};

/** «acertada» needs, in «individual» mode, the index of the player who guessed. */
export type TurnResult = { kind: "acertada"; guesser?: number } | { kind: "pasada" } | { kind: "tiempo" };

/** Words of the chosen difficulties and themes; an empty choice means «all» for that filter. */
export function wordPool(words: readonly DrawWord[], difficulties: readonly Difficulty[], themes: readonly Theme[]): DrawWord[] {
  return words.filter(word =>
    (difficulties.length === 0 || difficulties.includes(word.dificultad))
    && (themes.length === 0 || themes.includes(word.tema)));
}

/** Alternate split in list order: 1st, 3rd, 5th… to A; 2nd, 4th… to B. */
export function splitTeams(players: readonly string[]): [string[], string[]] {
  const clean = normalizePlayers(players);
  return [clean.filter((_, index) => index % 2 === 0), clean.filter((_, index) => index % 2 === 1)];
}

export function shuffleForTeams(players: readonly string[], rng: Rng): string[] {
  return shuffle(normalizePlayers(players), rng);
}

export function playersError(players: readonly string[], mode: Mode): string | null {
  const { min, max } = PLAYER_LIMITS[mode];
  const error = playerCountError(normalizePlayers(players).length, min, max);
  if (error && mode === "individual" && max !== null && normalizePlayers(players).length > max) {
    return `Cada uno por su cuenta admite hasta ${max} jugadores. Con más gente, jugad por equipos.`;
  }
  return error;
}

export function createMatch(players: readonly string[], settings: Settings): Match {
  const error = playersError(players, settings.mode);
  if (error) throw new RangeError(error);
  const clean = normalizePlayers(players);
  const teams = settings.mode === "equipos" ? splitTeams(clean) : [];
  return {
    mode: settings.mode,
    players: clean,
    teams,
    scores: settings.mode === "equipos" ? [0, 0] : clean.map(() => 0),
    settings,
    round: 0,
    side: 0,
    actors: [0, 0],
    finished: false,
    winners: [],
  };
}

export function currentDrawer(match: Match): string {
  if (match.mode === "individual") return match.players[match.side];
  const team = match.teams[match.side];
  return team[match.actors[match.side] % team.length];
}

/** Who can claim the hit in «individual» mode: everyone but the drawer, as indexes into `players`. */
export function guessers(match: Match): number[] {
  return match.mode === "individual" ? match.players.flatMap((_, index) => index === match.side ? [] : [index]) : [];
}

export function sideLabel(match: Match, index: number): string {
  return match.mode === "equipos" ? (TEAM_NAMES[index] ?? `Equipo ${index + 1}`) : match.players[index];
}

function leaders(scores: readonly number[]): number[] {
  const best = Math.max(...scores);
  return scores.flatMap((score, index) => score === best ? [index] : []);
}

/** Points that a result gives, as [side index, points] pairs. */
export function turnPoints(match: Match, result: TurnResult): [number, number][] {
  if (result.kind !== "acertada") return [];
  if (match.mode === "equipos") return [[match.side, 1]];
  const guesser = result.guesser;
  if (guesser === undefined || guesser === match.side || guesser < 0 || guesser >= match.players.length) {
    throw new RangeError("Hace falta saber quién la ha acertado.");
  }
  return [[guesser, 1], [match.side, 1]];
}

/**
 * Applies the turn's points, rotates the drawer and moves to the next side.
 * After the last round the match ends; a tie stays a tie until `addRound`.
 */
export function finishTurn(match: Match, result: TurnResult): Match {
  if (match.finished) return match;
  const scores = [...match.scores];
  for (const [side, value] of turnPoints(match, result)) scores[side] += value;
  const sides = match.mode === "equipos" ? match.teams.length : match.players.length;
  const actors = match.mode === "equipos"
    ? match.actors.map((actor, index) => index === match.side ? (actor + 1) % match.teams[index].length : actor)
    : match.actors;
  const roundComplete = match.side === sides - 1;
  const round = roundComplete ? match.round + 1 : match.round;
  const side = roundComplete ? 0 : match.side + 1;
  const finished = roundComplete && round >= match.settings.rounds;
  return { ...match, scores, actors, round, side, finished, winners: finished ? leaders(scores) : [] };
}

/** One more round after the end (for a tie, or because nobody wants to stop). */
export function addRound(match: Match): Match {
  return { ...match, finished: false, winners: [], settings: { ...match.settings, rounds: Math.max(match.settings.rounds, match.round) + 1 } };
}

/** Ends the match now: the leaders win, ties allowed. */
export function stopMatch(match: Match): Match {
  return match.finished ? match : { ...match, finished: true, winners: leaders(match.scores) };
}

/** Score table, best first; ties keep list order. */
export function ranking(match: Match): { side: number; name: string; points: number }[] {
  return match.scores
    .map((points, side) => ({ side, name: sideLabel(match, side), points }))
    .sort((a, b) => b.points - a.points || a.side - b.side);
}

export function pointsLabel(value: number): string {
  return `${value} ${value === 1 ? "punto" : "puntos"}`;
}
