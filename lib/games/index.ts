import type { GameMeta } from "./types";
import { meta as elPeaje } from "./el-peaje/meta";
import { meta as elImpostor } from "./el-impostor/meta";
import { meta as yoNunca } from "./yo-nunca/meta";
import { meta as quienEsMasProbable } from "./quien-es-mas-probable/meta";
import { meta as quePrefieres } from "./que-prefieres/meta";
import { meta as verdadOReto } from "./verdad-o-reto/meta";
import { meta as palabrasProhibidas } from "./palabras-prohibidas/meta";
import { meta as laBomba } from "./la-bomba/meta";
import { meta as mayorOMenor } from "./mayor-o-menor/meta";
import { meta as tresEnCinco } from "./tres-en-cinco/meta";
import { meta as enLaFrente } from "./en-la-frente/meta";
import { meta as enLaOnda } from "./en-la-onda/meta";
import { meta as paranoia } from "./paranoia/meta";
import { meta as dimeloSinDecirmelo } from "./dimelo-sin-decirmelo/meta";
import { meta as conversacionesADos } from "./conversaciones-a-dos/meta";
import { meta as adivinaElDibujo } from "./adivina-el-dibujo/meta";
import { meta as dosVerdadesYUnaMentira } from "./dos-verdades-y-una-mentira/meta";
import { meta as concursoDeDisfraces } from "./concurso-de-disfraces/meta";
export { meta as giftDraw } from "./amigo-invisible/meta";

export type { GameMeta, GameContent, GameTone, GameDuration, GameStatus, GameContentPage } from "./types";
export { GAME_TONES, GAME_DURATIONS, TONE_LABELS, DURATION_LABELS } from "./types";

// Display order and the recommender’s stable tie-break.
export const GAMES: readonly GameMeta[] = [
  elPeaje, elImpostor, yoNunca, quienEsMasProbable, quePrefieres, verdadOReto, palabrasProhibidas, laBomba, mayorOMenor,
  tresEnCinco, enLaFrente, enLaOnda, paranoia, dimeloSinDecirmelo, conversacionesADos, adivinaElDibujo, dosVerdadesYUnaMentira, concursoDeDisfraces,
];

export function getGame(slug: string): GameMeta {
  const game = GAMES.find(candidate => candidate.slug === slug);
  if (!game) throw new Error("Unknown game: " + slug);
  return game;
}
/** Canonical page of a game, without trailing slash (Link adds it). */
export function gamePath(slug: string): `/juegos/${string}` {
  return `/juegos/${slug}`;
}
export function contentPagePath(slug: string, page: string): `/juegos/${string}` {
  return `/juegos/${slug}/${page}`;
}
/** Where «Jugar» points: an external play route (El Peaje → /jugar) or the game page. */
export function playHref(game: GameMeta): string {
  return game.playPath ?? gamePath(game.slug);
}
/**
 * Where a «Jugar» button outside the game page points: straight to the play
 * zone (`#jugar`) instead of the top of the page, where the game is two screens
 * down on a phone. Games played elsewhere keep their own route.
 */
export function startHref(game: GameMeta, query = ""): string {
  if (game.playPath) return game.playPath;
  return game.status === "playable" ? `${gamePath(game.slug)}/${query}#jugar` : gamePath(game.slug);
}
export function formatPlayers(game: GameMeta, locale: "es" | "en" = "es"): string {
  const { min, max } = game.players;
  const [one, many] = locale === "en" ? ["player", "players"] : ["jugador", "jugadores"];
  if (max === null) return `${min}–12+ ${many}`;
  if (min === max) return `${min} ${min === 1 ? one : many}`;
  return `${min}–${max} ${many}`;
}
export function formatMinutes(game: GameMeta): string {
  return `${game.minutes[0]}–${game.minutes[1]} min`;
}
/** Hand-picked related games first, then catalog games sharing the most tones. Never includes itself. */
export function relatedGames(game: GameMeta, count = 3): GameMeta[] {
  const picked = (game.related ?? []).map(slug => GAMES.find(candidate => candidate.slug === slug)).filter((candidate): candidate is GameMeta => !!candidate && candidate.slug !== game.slug);
  const rest = GAMES.filter(candidate => candidate.slug !== game.slug && !picked.includes(candidate))
    .map((candidate, index) => ({ candidate, index, shared: candidate.tones.filter(tone => game.tones.includes(tone)).length }))
    .sort((a, b) => b.shared - a.shared || a.index - b.index)
    .map(entry => entry.candidate);
  return [...picked, ...rest].slice(0, count);
}
