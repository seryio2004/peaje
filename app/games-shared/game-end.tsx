"use client";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { formatMinutes, formatPlayers, getGame, playHref, startHref, type GameMeta, type GameTone } from "@/lib/games";
import { nextGames } from "@/lib/games/shared/next-games";
import { trackEvent } from "@/lib/analytics";
import { siteConfig } from "@/lib/config";
import { matchReading } from "@/lib/editorial-links";
import RelatedReading from "./related-reading";

/**
 * Block under the result of a finished match: two games for the same group
 * and «Compártelo con el grupo». Everything here is secondary: the game keeps
 * its own primary button («Otra ronda», «Revancha»…) above this block.
 * Clicks are measured with trackEvent, which checks analytics consent itself.
 *
 * @example
 * <div className="gs-button-row">…<button className="primary-button">Revancha</button></div>
 * <GameEnd game="la-bomba" players={match.players.length} />
 */
export default function GameEnd({ game, players, tones, share = true, englishGames }: {
  /** Slug of the game that just ended. */
  game: string;
  /** People in the match, when the game knows it. */
  players?: number | null;
  /** Tone(s) chosen for the match, when the game has them. */
  tones?: GameTone | readonly GameTone[] | null;
  /** False when the page already has its own share button (El Peaje). */
  share?: boolean;
  /** Keep English matches, suggested games and shared links in the same catalogue. */
  englishGames?: readonly GameMeta[];
}) {
  const id = useId();
  const english = englishGames?.find(item => item.slug === game || item.art === game);
  const picks = nextGames({ current: english?.slug ?? game, players, tones }, 2, englishGames);
  return <section className="gs-end" aria-labelledby={id}>
    <h3 className="gs-label" id={id}>{english ? "Play next" : "Siguiente juego"}</h3>
    <ul className="gs-end-games">
      {picks.map(pick => <li key={pick.slug}>
        <Link prefetch={false} className="gs-end-game" href={english ? playHref(pick) + "#play" : startHref(pick)} data-tone={pick.tones[0]}
          onClick={() => { trackEvent("game_next_click", { game_slug: game, target_slug: pick.slug }); }}>
          <span className="gs-end-symbol" aria-hidden="true">{pick.symbol}</span>
          <span className="gs-end-name">{pick.name}</span>
          <span className="gs-end-facts">{formatPlayers(pick, english ? "en" : "es")} · {formatMinutes(pick)}</span>
        </Link>
      </li>)}
    </ul>
    {share && <ShareWithGroup game={game} english={english} />}
    {!english && <RelatedReading title="Ideas para otra partida" links={matchReading(getGame(game), picks, players)} inGame />}
  </section>;
}

/**
 * «Terminar partida» for games without a natural end (endless decks, turns).
 * Quiet on purpose: the red button of the turn stays the only primary action.
 * Goes at the foot of the game, usually inside a .gs-game-foot row.
 */
export function FinishButton({ onClick, label = "Terminar partida" }: { onClick: () => void; label?: string }) {
  return <button type="button" className="secondary-button gs-small" onClick={onClick}>{label}</button>;
}

/**
 * Closing screen reached with «Terminar partida». Nothing is lost on the way in:
 * «Seguir jugando» restores the match as it was, and only «Otra ronda»
 * (the one red button) starts again. The heading takes the focus because the
 * button that opened this screen is gone, and the result scrolls into view.
 *
 * @example
 * if (finished) return <div className={styles.game}><MatchEnd game="yo-nunca" title="12 frases" … /></div>;
 */
export function MatchEnd({ game, players, tones, title, summary, children, onAgain, onBack, onSettings, againLabel = "Otra ronda" }: {
  game: string;
  players?: number | null;
  tones?: GameTone | readonly GameTone[] | null;
  /** The result in a few words: «Gana Ana con 7 puntos», «14 dilemas votados». */
  title: string;
  /** One or two sentences under the title, announced to screen readers. */
  summary?: string;
  /** Ranking, highlights… */
  children?: ReactNode;
  onAgain: () => void;
  onBack: () => void;
  /** Back to the set-up screen (players, tones, packs), when the game has one. */
  onSettings?: () => void;
  againLabel?: string;
}) {
  const id = useId();
  const panel = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    // «Terminar partida» sits at the bottom of a longer screen: bring the result to the top
    // (under the sticky header, thanks to scroll-padding-top) instead of leaving the page scrolled past it.
    heading.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: "start" });
  }, []);
  return <>
    <section className="gs-panel" ref={panel} aria-labelledby={id}>
      <h3 id={id} ref={heading} tabIndex={-1}>{title}</h3>
      {summary && <p className="gs-lead" role="status">{summary}</p>}
      {children}
    </section>
    <button type="button" className="primary-button" onClick={onAgain}>{againLabel}</button>
    <div className="gs-game-foot">
      <button type="button" className="secondary-button gs-small" onClick={onBack}>Seguir jugando</button>
      {onSettings && <button type="button" className="secondary-button gs-small" onClick={onSettings}>Cambiar ajustes</button>}
    </div>
    <GameEnd game={game} players={players} tones={tones} />
  </>;
}

/** Web Share API with the game link; copies the link where sharing is not available. */
function ShareWithGroup({ game, english }: { game: string; english?: GameMeta }) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function share() {
    if (busy) return;
    const meta = english ?? getGame(game);
    const url = siteConfig.siteUrl + playHref(meta).replace(/\/?$/, "/");
    setBusy(true);
    setStatus("");
    try {
      if (navigator.share) {
        await navigator.share({ title: meta.name, url });
        trackEvent("game_share", { game_slug: game, method: "native", result: "shared" });
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        trackEvent("game_share", { game_slug: game, method: "clipboard", result: "copied" });
        setStatus(english ? "Link copied. Paste it into your group chat." : "Enlace copiado. Pégalo en el chat del grupo.");
      } else {
        setStatus(english ? "Copy the link from your address bar." : "Copia la dirección desde la barra del navegador.");
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setStatus(english ? "Couldn’t share the link. Try again." : "No se ha podido compartir. Inténtalo de nuevo.");
    } finally {
      setBusy(false);
    }
  }
  return <div className="gs-end-share">
    <button type="button" className="secondary-button gs-small" onClick={share} disabled={busy}>{english ? "Share this game" : "Compártelo con el grupo"}</button>
    <p className="gs-note" role="status">{status}</p>
  </div>;
}
