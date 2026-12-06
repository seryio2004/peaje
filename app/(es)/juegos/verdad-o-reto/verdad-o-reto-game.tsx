"use client";
import { useMatchMetrics } from "@/app/games-shared/use-match-metrics";
import { useState } from "react";
import { PlayerListEditor, usePlayerList } from "../../../games-shared/player-list";
import { VERDADES } from "@/lib/games/verdad-o-reto/data/verdades";
import { RETOS } from "@/lib/games/verdad-o-reto/data/retos";
import type { GameTone } from "@/lib/games/types";
import { CHOICE_POINTS, EMPTY_STATS, firstPlayer, nextPlayer, recordTurn, type Choice, type Outcome, type PlayerDraw, type TurnStats } from "@/lib/games/verdad-o-reto/turn";
import { joinNames, keepPlayers, leaders, pointsOf, rankTally } from "@/lib/games/yo-nunca/engine/tally";
import { FinishButton, MatchEnd } from "../../../games-shared/game-end";
import { PhraseCard, Ranking, ToneChooser, useCardDeck, useFocusOnMount, useRng } from "../yo-nunca/deck-ui";
import { ListNotice, useToneSelection } from "../yo-nunca/tone-selection";
import styles from "../yo-nunca/deck.module.css";

const MIN_PLAYERS = 2;
const MAX_PLAYERS = 12;
const pointsLabel = (points: number) => points === 1 ? "1 punto" : `${points} puntos`;
const countLabel = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const ALL_CARDS = [...VERDADES, ...RETOS];

function TurnHeader({ name, lap }: { name: string; lap: number }) {
  const ref = useFocusOnMount<HTMLDivElement>();
  return <div ref={ref} tabIndex={-1} aria-live="polite" aria-atomic="true">
    <p className={styles.turnKicker}>Le toca a{lap > 1 ? ` · vuelta ${lap}` : ""}</p>
    <p className={styles.turnName}>{name}</p>
  </div>;
}

/** Verdad o reto: draws who plays (everyone once per lap), truth or dare, done or pass, with points. */
export default function VerdadORetoGame() {
  const { players, setPlayers, ready } = usePlayerList();
  const truths = useCardDeck("verdad-o-reto:verdades", VERDADES);
  const dares = useCardDeck("verdad-o-reto:retos", RETOS);
  const rng = useRng();
  const { tones, setTones, notice, ready: toneReady } = useToneSelection(ALL_CARDS);
  const [turn, setTurn] = useState<PlayerDraw | null>(null);
  const [choice, setChoice] = useState<Choice | null>(null);
  const [stats, setStats] = useState<TurnStats>(EMPTY_STATS);
  const [lastTurn, setLastTurn] = useState("");
  const [panel, setPanel] = useState<"none" | "marcador" | "tono">("none");
  const [finished, setFinished] = useState(false);
  const { start: startMetrics } = useMatchMetrics("verdad-o-reto", finished);

  const canStart = players.length >= MIN_PLAYERS && players.length <= MAX_PLAYERS;
  const ranked = rankTally(stats.points, players);
  if (!turn || !players.includes(turn.player)) {
    return <div className={styles.setup}>
      <p className="gs-lead">El móvil sortea a quién le toca, sin repetir hasta que hayáis jugado todos. Una verdad cumplida vale {CHOICE_POINTS.verdad} punto y un reto, {CHOICE_POINTS.reto}. Pasar no cuesta nada.</p>
      {ready && <PlayerListEditor players={players} onChange={setPlayers} min={MIN_PLAYERS} max={MAX_PLAYERS} label="Quién juega" />}
      <ListNotice name={notice} />
      <ToneChooser pool={ALL_CARDS} value={tones} onChange={next => {
        setTones(next);
        truths.stop();
        dares.stop();
      }} />
      <button type="button" className="primary-button gs-start" disabled={!ready || !toneReady || !canStart} onClick={() => {
        setStats(current => ({ points: keepPlayers(current.points, players), passes: keepPlayers(current.passes, players), done: keepPlayers(current.done, players) }));
        setChoice(null);
        if (!turn) startMetrics();
        setTurn(firstPlayer(players, rng()));
      }}>{turn ? "Seguir con esta lista" : "Sortear quién empieza"}</button>
    </div>;
  }

  const scoreDetail = (name: string) => `${countLabel(pointsOf(stats.done, name), "cumplido", "cumplidos")} · ${countLabel(pointsOf(stats.passes, name), "pase", "pases")}`;

  if (finished) {
    const sum = (tally: Record<string, number>) => Object.values(tally).reduce((total, value) => total + value, 0);
    const done = sum(stats.done);
    const passes = sum(stats.passes);
    const top = leaders(stats.points, players);
    const best = ranked[0]?.points ?? 0;
    const reset = () => { setStats(EMPTY_STATS); setLastTurn(""); setChoice(null); setPanel("none"); setFinished(false); };
    return <div className={styles.game}>
      <MatchEnd game="verdad-o-reto" players={players.length} tones={tones}
        title={top.length === 1 ? `Gana ${top[0]} con ${pointsLabel(best)}` : top.length ? `Empate a ${pointsLabel(best)}: ${joinNames(top)}` : countLabel(done + passes, "turno jugado", "turnos jugados")}
        summary={done + passes
          ? `${countLabel(done + passes, "turno", "turnos")}: ${countLabel(done, "cumplido", "cumplidos")} y ${countLabel(passes, "pase", "pases")}.${top.length ? "" : " Nadie ha sumado puntos."}`
          : "No ha terminado ningún turno, así que no hay marcador."}
        onAgain={() => { startMetrics(); reset(); setTurn(firstPlayer(players, rng())); }}
        onBack={() => setFinished(false)}
        onSettings={() => { reset(); setTurn(null); }}>
        {done + passes > 0 && <Ranking ranked={ranked} unit={pointsLabel} detail={scoreDetail} />}
      </MatchEnd>
    </div>;
  }

  const deck = choice === "verdad" ? truths : choice === "reto" ? dares : null;
  const card = choice && deck?.card ? { choice, deck, card: deck.card } : null;
  const choose = (next: Choice) => {
    const target = next === "verdad" ? truths : dares;
    if (target.deck) target.next(); else target.start(tones);
    setChoice(next);
  };
  const finish = (outcome: Outcome) => {
    if (!choice) return;
    const points = outcome === "hecho" ? CHOICE_POINTS[choice] : 0;
    setStats(current => recordTurn(current, turn.player, choice, outcome));
    setLastTurn(outcome === "hecho" ? `${turn.player} suma ${pointsLabel(points)}.` : `${turn.player} pasa. Sin puntos y sin dramas.`);
    setChoice(null);
    setTurn(nextPlayer(turn, rng()));
  };
  const changeTones = (next: GameTone[]) => {
    setTones(next);
    truths.setTones(next);
    dares.setTones(next);
  };

  return <div className={styles.game}>
    {lastTurn && <p className={styles.counter} role="status">{lastTurn}</p>}
    {!card
      ? <>
          <TurnHeader key={`${turn.lap}:${turn.turnInLap}`} name={turn.player} lap={turn.lap} />
          <div className="gs-answers">
            <button type="button" className="secondary-button gs-pick" onClick={() => choose("verdad")}>Verdad</button>
            <button type="button" className="secondary-button gs-pick" onClick={() => choose("reto")}>Reto</button>
          </div>
          <p className={styles.counter}>Verdad: {pointsLabel(CHOICE_POINTS.verdad)} · Reto: {pointsLabel(CHOICE_POINTS.reto)} · {turn.player} lleva {pointsLabel(pointsOf(stats.points, turn.player))}</p>
        </>
      : <>
          <PhraseCard key={`${card.choice}:${card.deck.index}`} label={`${card.choice === "verdad" ? "Verdad" : "Reto"} para ${turn.player}`} tone={card.card.tono}
            hint={card.choice === "reto" ? "Menos de un minuto, sin moverse del salón." : "Se contesta con sinceridad o se pasa."}>
            <p className={styles.cardText}>{card.card.texto}</p>
          </PhraseCard>
          <div className="gs-answers">
            <button type="button" className="primary-button gs-hit" onClick={() => finish("hecho")}>Hecho (+{CHOICE_POINTS[card.choice]})</button>
            <button type="button" className="secondary-button" onClick={() => finish("paso")}>Paso</button>
          </div>
          <button type="button" className="secondary-button gs-small" onClick={card.deck.skip}>Otra tarjeta</button>
        </>}
    <div className={styles.row}>
      <button type="button" className="secondary-button gs-small" aria-expanded={panel === "marcador"} onClick={() => setPanel(panel === "marcador" ? "none" : "marcador")}>Marcador</button>
      <button type="button" className="secondary-button gs-small" aria-expanded={panel === "tono"} onClick={() => setPanel(panel === "tono" ? "none" : "tono")}>Tono</button>
      <button type="button" className="secondary-button gs-small" onClick={() => { setChoice(null); setTurn(null); }}>Jugadores</button>
      <FinishButton onClick={() => setFinished(true)} />
    </div>
    {panel === "marcador" && <section className="gs-panel" aria-labelledby="vr-score">
      <h3 id="vr-score">Marcador</h3>
      <Ranking ranked={ranked} unit={pointsLabel} detail={scoreDetail} />
      <button type="button" className="secondary-button gs-small" onClick={() => { setStats(EMPTY_STATS); setLastTurn("Marcador a cero."); }}>Poner el marcador a cero</button>
    </section>}
    {panel === "tono" && <div className="gs-panel"><ToneChooser pool={ALL_CARDS} value={tones} onChange={changeTones} legend="Tono de las próximas tarjetas" /></div>}
  </div>;
}
