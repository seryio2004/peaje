/**
 * Palabras prohibidas: pure logic for teams, turns and scoring.
 * A turn is one team describing cards against the clock: «acierto» +1,
 * «prohibida dicha» −1, «pasar» 0 but limited per turn.
 */
import { cleanPlayerName } from "../shared/players";

export type TabooCard = { readonly palabra: string; readonly prohibidas: readonly string[] };

export const TURN_SECONDS = [45, 60, 90] as const;
export const PASS_OPTIONS = [0, 1, 2, 3] as const;
export const POINT_GOALS = [10, 20, 30] as const;
export const ROUND_GOALS = [2, 3, 4, 5] as const;
export const MIN_TEAMS = 2;
export const MAX_TEAMS = 4;

export type Goal = { kind: "puntos"; target: number } | { kind: "rondas"; target: number };
export type Settings = { seconds: number; passes: number; goal: Goal };
export const DEFAULT_SETTINGS: Settings = { seconds: 60, passes: 2, goal: { kind: "puntos", target: 20 } };

export type Answer = "acierto" | "prohibida" | "pasar";
export type TurnStats = { correct: number; taboo: number; passes: number; log: readonly { palabra: string; answer: Answer }[] };
export const EMPTY_TURN: TurnStats = { correct: 0, taboo: 0, passes: 0, log: [] };

export type Match = {
  teams: readonly string[];
  scores: readonly number[];
  settings: Settings;
  /** 0-based round; a round ends when every team has played one turn. */
  round: number;
  /** Index of the team that plays next. */
  team: number;
  finished: boolean;
  /** Indexes of the winning teams (one, or several only if the match was stopped by hand). */
  winners: readonly number[];
  /** True while playing extra rounds because the lead was tied when the goal was reached. */
  tiebreak: boolean;
};

export function defaultTeamName(index: number): string {
  return `Equipo ${String.fromCharCode(65 + index)}`;
}

/** Cleans names, fills empty ones with «Equipo A», «Equipo B»… */
export function cleanTeams(names: readonly string[]): string[] {
  return names.map((name, index) => cleanPlayerName(name) || defaultTeamName(index));
}

export function teamsError(names: readonly string[]): string | null {
  if (names.length < MIN_TEAMS) return `Hacen falta al menos ${MIN_TEAMS} equipos.`;
  if (names.length > MAX_TEAMS) return `Como máximo ${MAX_TEAMS} equipos.`;
  const keys = cleanTeams(names).map(name => name.toLocaleLowerCase("es"));
  if (new Set(keys).size !== keys.length) return "Dos equipos no pueden llamarse igual.";
  return null;
}

export function createMatch(names: readonly string[], settings: Settings): Match {
  const error = teamsError(names);
  if (error) throw new RangeError(error);
  return { teams: cleanTeams(names), scores: names.map(() => 0), settings, round: 0, team: 0, finished: false, winners: [], tiebreak: false };
}

export function canPass(stats: TurnStats, settings: Settings): boolean {
  return stats.passes < settings.passes;
}

/** Records an answer on the current card. A pass beyond the limit is ignored (returns the same object). */
export function answer(stats: TurnStats, card: TabooCard, kind: Answer, settings: Settings): TurnStats {
  if (kind === "pasar" && !canPass(stats, settings)) return stats;
  return {
    correct: stats.correct + (kind === "acierto" ? 1 : 0),
    taboo: stats.taboo + (kind === "prohibida" ? 1 : 0),
    passes: stats.passes + (kind === "pasar" ? 1 : 0),
    log: [...stats.log, { palabra: card.palabra, answer: kind }],
  };
}

export function turnPoints(stats: TurnStats): number {
  return stats.correct - stats.taboo;
}

function leaders(scores: readonly number[]): number[] {
  const best = Math.max(...scores);
  return scores.flatMap((score, index) => score === best ? [index] : []);
}

/**
 * Adds the turn to the score and moves to the next team. The goal is only
 * checked when a round is complete, so every team gets the same number of
 * turns. If the lead is tied at that moment, another round is played.
 */
export function finishTurn(match: Match, stats: TurnStats): Match {
  if (match.finished) return match;
  const scores = match.scores.map((score, index) => index === match.team ? score + turnPoints(stats) : score);
  const roundComplete = match.team === match.teams.length - 1;
  const round = roundComplete ? match.round + 1 : match.round;
  const team = roundComplete ? 0 : match.team + 1;
  if (!roundComplete) return { ...match, scores, round, team };
  const { goal } = match.settings;
  const reached = goal.kind === "puntos" ? Math.max(...scores) >= goal.target : round >= goal.target;
  if (!reached) return { ...match, scores, round, team };
  const top = leaders(scores);
  if (top.length > 1) return { ...match, scores, round, team, tiebreak: true };
  return { ...match, scores, round, team, finished: true, winners: top, tiebreak: false };
}

/** Ends the match now (button «Terminar»): the leaders win, ties allowed. */
export function stopMatch(match: Match): Match {
  return match.finished ? match : { ...match, finished: true, winners: leaders(match.scores) };
}

export type Standing = { name: string; score: number; position: number };

export function standings(match: Pick<Match, "teams" | "scores">): Standing[] {
  const rows = match.teams.map((name, index) => ({ name, score: match.scores[index], index })).sort((a, b) => b.score - a.score || a.index - b.index);
  return rows.map(row => ({ name: row.name, score: row.score, position: rows.findIndex(other => other.score === row.score) + 1 }));
}

export function goalLabel(goal: Goal): string {
  return goal.kind === "puntos" ? `a ${goal.target} puntos` : `${goal.target} rondas`;
}
