import Link from "next/link";
import { formatMinutes, formatPlayers, gamePath, playHref, TONE_LABELS, type GameMeta } from "@/lib/games";
import GameArt from "./game-art";
import { englishTones } from "@/lib/translations/catalog-en/ui";

/** Label of the main action for a game. */
export function playLabel(game: GameMeta): string {
  return game.status === "playable" ? "Jugar" : "Ver cómo se juega";
}

/** Players, minutes and tones as one line of text. Works in server and client components. */
export function GameFacts({ game, locale = "es" }: { game: GameMeta; locale?: "es" | "en" }) {
  const en = locale === "en";
  return <ul className="gs-facts" aria-label={(en ? "About " : "Datos de ") + game.name}>
    <li>{formatPlayers(game, locale)}</li>
    <li>{formatMinutes(game)}</li>
    <li>{game.tones.map(tone => (en ? englishTones : TONE_LABELS)[tone]).join(", ")}</li>
    {game.needsAcquaintance && <li>{en ? "Best with friends" : "Mejor si os conocéis"}</li>}
    {game.status !== "playable" && <li>Reglas y guía</li>}
  </ul>;
}

/** First sentence of a summary and the rest: phone rows only show the first one. */
function splitSummary(text: string): [string, string] {
  const first = text.match(/^.*?[.…?!](?= [\p{Lu}¿¡«])/u)?.[0] ?? text;
  return [first, text.slice(first.length)];
}

/**
 * A game in a list, linking to its page (the whole piece is clickable).
 * `row`: thumbnail, name, one sentence and the facts line; goes inside `.gs-list`.
 * `feature`: the drawing at full width with the text under it.
 * Usable from server and client components: it has no hooks or browser APIs.
 */
export default function GameCard({ game, variant = "row", headingLevel = 3, locale = "es" }: { game: GameMeta; variant?: "row" | "feature"; headingLevel?: 2 | 3; locale?: "es" | "en" }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const [first, rest] = splitSummary(game.summary);
  return <article className={"gs-card gs-card-" + variant} data-slug={game.slug} data-tone={game.tones[0]}>
    <GameArt slug={game.art ?? game.slug} />
    <div className="gs-card-text">
      <Heading><Link prefetch={false} className="gs-card-link" href={locale === "en" ? playHref(game) : gamePath(game.slug)}>{game.name}</Link></Heading>
      <p>{first}<span className="gs-card-more">{rest}</span></p>
      <GameFacts game={game} locale={locale} />
    </div>
  </article>;
}
