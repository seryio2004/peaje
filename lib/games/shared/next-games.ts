/**
 * Games to suggest when a match ends: the recommender's best picks for the
 * same group (players and tone of the match that just ended), without the
 * current game and without the gift-exchange draw, which is not a game.
 * Pure and stable: same input → same output.
 */
import { GAMES, relatedGames, type GameMeta, type GameTone } from "../index";
import { MAX_PLAYERS, MIN_PLAYERS, recommend } from "../../recommender";

/** Not a party game: it is a draw that people do once a year. */
const NEVER_SUGGESTED = new Set(["amigo-invisible"]);

export type NextGamesInput = {
  /** Slug of the game that just ended. */
  current: string;
  /** People who played. When unknown, the middle of the current game's ideal range. */
  players?: number | null;
  /** Tone or tones of the match. Several tones: games sharing any of them go first. */
  tones?: GameTone | readonly GameTone[] | null;
};

export function nextGames({ current, players, tones }: NextGamesInput, count = 2, games: readonly GameMeta[] = GAMES): GameMeta[] {
  const self = games.find(game => game.slug === current);
  const ideal = self ? Math.round((self.players.ideal[0] + Math.min(self.players.ideal[1], MAX_PLAYERS)) / 2) : 6;
  const people = Math.min(MAX_PLAYERS, Math.max(MIN_PLAYERS, players && players > 0 ? players : ideal));
  const toneList = tones == null ? [] : typeof tones === "string" ? [tones] : [...tones];
  const candidates = games.filter(game => game.slug !== current && !NEVER_SUGGESTED.has(game.slug) && game.status === "playable");
  // Ties of the recommender (many games fit a group of 5 equally) go to the games
  // related to the one that ended, so each game suggests its own neighbours.
  const closeness = self ? relatedGames(self, games.length) : [];
  const near = (game: GameMeta) => { const index = closeness.indexOf(game); return index === -1 ? games.length : index; };
  const ranked = recommend({ players: people, tone: toneList.length === 1 ? toneList[0] : null }, candidates)
    .sort((a, b) => Number(b.exact) - Number(a.exact) || b.score - a.score || near(a.game) - near(b.game));
  // With several tones, games of none of those tones go after the rest.
  const sharesTone = (game: GameMeta) => toneList.length < 2 || game.tones.some(tone => toneList.includes(tone));
  return [...ranked.filter(entry => sharesTone(entry.game)), ...ranked.filter(entry => !sharesTone(entry.game))]
    .slice(0, count)
    .map(entry => entry.game);
}
