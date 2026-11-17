"use client";
import { useState } from "react";
import { QUE_PREFIERES } from "@/lib/games/que-prefieres/data/dilemas";
import { TONE_LABELS, type GameTone } from "@/lib/games/types";
import { addVote, NO_VOTES, removeVote, sessionSummary, splitSummary, totalVotes, voteSplit, type Side, type Votes } from "@/lib/games/que-prefieres/votes";
import { DeckNav, ToneChooser, ToneSwitcher, useCardDeck, useFocusOnMount } from "../yo-nunca/deck-ui";
import styles from "../yo-nunca/deck.module.css";

type Round = { votes: Votes; history: readonly Side[]; revealed: boolean };
const EMPTY_ROUND: Round = { votes: NO_VOTES, history: [], revealed: false };
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

function Kicker({ text }: { text: string }) {
  const ref = useFocusOnMount<HTMLParagraphElement>();
  return <p className={styles.turnKicker} ref={ref} tabIndex={-1}>{text}</p>;
}

/** ¿Qué prefieres?: two big options, one tap per vote, then the split. */
export default function QuePrefieresGame() {
  const deck = useCardDeck("que-prefieres", QUE_PREFIERES);
  const [tones, setTones] = useState<GameTone[]>(["tranquilo", "risas"]);
  const [rounds, setRounds] = useState<Record<string, Round>>({});
  const [announce, setAnnounce] = useState("");

  if (!deck.deck || !deck.card) {
    return <div className={styles.setup}>
      <p className={styles.lead}>Dos opciones en pantalla y cada voto es un toque: pasad el móvil o que alguien toque por todos a mano alzada. Al final se ve cómo se ha partido el grupo.</p>
      <ToneChooser pool={QUE_PREFIERES} value={tones} onChange={setTones} />
      <button type="button" className="primary-button" onClick={() => { setRounds({}); deck.start(tones); }}>Sacar el primer dilema</button>
    </div>;
  }

  const { a, b, tono } = deck.card;
  const key = `${deck.deck.round}:${deck.index}`;
  const round = rounds[key] ?? EMPTY_ROUND;
  const update = (change: (round: Round) => Round) => setRounds(current => ({ ...current, [key]: change(current[key] ?? EMPTY_ROUND) }));
  const vote = (side: Side) => {
    update(current => ({ ...current, votes: addVote(current.votes, side), history: [...current.history, side] }));
    setAnnounce(`Voto sumado a «${side === "a" ? a : b}».`);
  };
  const undo = () => {
    update(current => {
      const side = current.history[current.history.length - 1];
      return side ? { ...current, votes: removeVote(current.votes, side), history: current.history.slice(0, -1) } : current;
    });
    setAnnounce("Último voto quitado.");
  };
  const total = totalVotes(round.votes);
  const split = voteSplit(round.votes);
  const summary = sessionSummary(Object.entries(rounds).filter(([, value]) => value.revealed).map(([card, value]) => ({ card: Number(card.split(":")[1]), votes: value.votes })));

  return <div className={styles.game}>
    <Kicker text={`¿Qué prefieres? · ${TONE_LABELS[tono]}`} />
    <div className={styles.options} role="group" aria-label="Opciones del dilema: toca para votar">
      <button type="button" className={styles.option} data-side="a" onClick={() => vote("a")} aria-label={`Votar: ${a}`}>
        <span>{a}</span>{round.revealed && <span className={styles.optionVotes}>{plural(round.votes.a, "voto", "votos")}</span>}
      </button>
      <p className={styles.or} aria-hidden="true">o</p>
      <button type="button" className={styles.option} data-side="b" onClick={() => vote("b")} aria-label={`Votar: ${b}`}>
        <span>{b}</span>{round.revealed && <span className={styles.optionVotes}>{plural(round.votes.b, "voto", "votos")}</span>}
      </button>
    </div>
    <p className={styles.counter} role="status" aria-live="polite">{announce || "Un toque, un voto. El reparto se ve al final."}</p>
    <div className={styles.row}>
      <button type="button" className="primary-button" onClick={() => update(current => ({ ...current, revealed: true }))} disabled={!total || round.revealed}>Ver el reparto ({plural(total, "voto", "votos")})</button>
      <button type="button" className={`secondary-button ${styles.small}`} onClick={undo} disabled={!round.history.length}>Quitar el último voto</button>
    </div>
    {round.revealed && <section className={styles.panel} aria-labelledby="qp-split">
      <h3 id="qp-split">Así se ha partido el grupo</h3>
      <div className={styles.bars}>
        {(["a", "b"] as const).map(side => <div className={styles.bar} data-side={side} key={side}>
          <div className={styles.barLabel}><span>{side === "a" ? a : b}</span><strong>{side === "a" ? split.percentA : split.percentB} %</strong></div>
          <div className={styles.barTrack} aria-hidden="true"><div className={styles.barFill} style={{ width: `${side === "a" ? split.percentA : split.percentB}%` }} /></div>
        </div>)}
      </div>
      <p className={styles.lead} role="status">{splitSummary(round.votes, { a, b })} {split.winner ? "Habla primero la minoría." : ""}</p>
    </section>}
    <DeckNav deck={deck} nextLabel="Siguiente dilema" onNext={() => { setAnnounce(""); deck.next(); }}
      extraHint={summary.played ? `${plural(summary.played, "votado", "votados")}, ${plural(summary.divided, "muy reñido", "muy reñidos")}` : undefined} />
    <ToneSwitcher pool={QUE_PREFIERES} deck={deck} />
  </div>;
}
