"use client";
import { useEffect, useRef, useState } from "react";
import { PlayerListEditor, usePlayerList } from "../../../games-shared/player-list";
import GameEnd from "../../../games-shared/game-end";
import { QUIEN_ES_MAS_PROBABLE } from "@/lib/games/quien-es-mas-probable/data/preguntas";
import { joinNames, leaders, rankTally } from "@/lib/games/yo-nunca/engine/tally";
import { DeckNav, PhraseCard, PlayerScoreButtons, Ranking, Toggle, ToneChooser, ToneSwitcher, useCardDeck } from "../yo-nunca/deck-ui";
import { ListNotice, useToneSelection } from "../yo-nunca/tone-selection";
import styles from "../yo-nunca/deck.module.css";

const STEPS = ["3", "2", "1", "¡Señalad!"] as const;
const STEP_MS = 900;
type Phase = "pregunta" | "cuenta" | "recuento";
/** Situations won by each player: name → question texts. */
type Wins = Record<string, readonly string[]>;
const votesLabel = (points: number) => points === 1 ? "1 ronda" : `${points} rondas`;

/** «3, 2, 1, ¡señalad!» Announced step by step; pressing the button again skips it. */
function Countdown({ onEnd }: { onEnd: () => void }) {
  const [step, setStep] = useState(0);
  const onEndRef = useRef(onEnd);
  useEffect(() => { onEndRef.current = onEnd; }, [onEnd]);
  useEffect(() => {
    if (step >= STEPS.length - 1) {
      const done = window.setTimeout(() => onEndRef.current(), STEP_MS);
      return () => window.clearTimeout(done);
    }
    const timer = window.setTimeout(() => setStep(step + 1), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [step]);
  const final = step === STEPS.length - 1;
  return <div className={styles.countdown} data-final={final} role="status" aria-live="assertive" aria-atomic="true">{STEPS[step]}</div>;
}

/** ¿Quién es más probable?: question, countdown and optional record of the most pointed person. */
export default function QuienGame() {
  const deck = useCardDeck("quien-es-mas-probable", QUIEN_ES_MAS_PROBABLE);
  const { players, setPlayers, ready } = usePlayerList();
  const { tones, setTones, notice, ready: toneReady } = useToneSelection(QUIEN_ES_MAS_PROBABLE);
  const [record, setRecord] = useState(true);
  // The phase belongs to one card: skipping or going back starts that card from «pregunta».
  const [phaseOf, setPhaseOf] = useState<{ key: string; phase: Phase }>({ key: "", phase: "pregunta" });
  const [wins, setWins] = useState<Wins>({});
  const [lastResult, setLastResult] = useState<string | null>(null);
  const [showRanking, setShowRanking] = useState(false);

  const recording = record && players.length >= 3;
  const tally: Record<string, number> = Object.fromEntries(Object.entries(wins).map(([name, list]) => [name, list.length]));
  const ranked = rankTally(tally, players);
  const cardKey = deck.deck ? `${deck.deck.round}:${deck.index}` : "";
  const phase: Phase = phaseOf.key === cardKey ? phaseOf.phase : "pregunta";
  const setPhase = (next: Phase) => setPhaseOf({ key: cardKey, phase: next });
  const goNext = () => { setLastResult(null); deck.next(); };

  if (!deck.deck || !deck.card) {
    return <div className={styles.setup}>
      <p className="gs-lead">Sale una situación, el móvil cuenta hasta tres y todos señaláis a la vez. Si apuntáis los nombres, la web lleva el ranking de quién sale más señalado.</p>
      <ListNotice name={notice} />
      <ToneChooser pool={QUIEN_ES_MAS_PROBABLE} value={tones} onChange={setTones} />
      <Toggle checked={record} onChange={setRecord}>Apuntar quién sale más señalado (opcional)</Toggle>
      {record && ready && <PlayerListEditor players={players} onChange={setPlayers} min={3} label="Quién juega" />}
      <button type="button" className="primary-button" disabled={!toneReady} onClick={() => { setWins({}); setShowRanking(false); deck.start(tones); }}>Sacar la primera pregunta</button>
    </div>;
  }

  if (showRanking) {
    const top = leaders(tally, players);
    return <div className={styles.game}>
      <section className="gs-panel" aria-labelledby="qmp-final">
        <h3 id="qmp-final">Ranking de la noche</h3>
        <p className="gs-lead" role="status">{top.length ? `${joinNames(top)} ${top.length > 1 ? "comparten" : "se lleva"} el título de persona más señalada. Derecho a réplica: un minuto.` : "Todavía no habéis apuntado ninguna votación."}</p>
        <Ranking ranked={ranked} unit={votesLabel} detail={name => wins[name]?.length ? "Por ejemplo: " + wins[name][wins[name].length - 1].replace(/^¿Quién es más probable que /, "…").replace(/\?$/, "") : null} />
      </section>
      <div className={styles.row}>
        <button type="button" className="primary-button" onClick={() => setShowRanking(false)}>Seguir jugando</button>
        <button type="button" className="secondary-button" onClick={() => { setWins({}); setShowRanking(false); deck.stop(); }}>Nueva partida</button>
      </div>
      <GameEnd game="quien-es-mas-probable" players={players.length} tones={deck.deck.tones} />
    </div>;
  }

  const text = deck.card.texto;
  const pick = (name: string | null) => {
    if (name) setWins(current => ({ ...current, [name]: [...(current[name] ?? []), text] }));
    setLastResult(name ? `Apuntado: ${name} suma una ronda.` : "Ronda sin ganador claro.");
    goNext();
  };

  return <div className={styles.game}>
    <PhraseCard key={cardKey} label="¿Quién es más probable…?" tone={deck.card.tono} hint={phase === "pregunta" ? "Leedla en voz alta y preparad el dedo." : undefined}>
      <p className={styles.cardText}>{text}</p>
    </PhraseCard>
    {lastResult && <p className={styles.counter} role="status">{lastResult}</p>}
    {phase === "pregunta" && <button type="button" className="primary-button" onClick={() => setPhase("cuenta")}>3, 2, 1… ¡a señalar!</button>}
    {phase === "cuenta" && <>
      <Countdown onEnd={() => setPhase("recuento")} />
      <button type="button" className="secondary-button gs-small" onClick={() => setPhase("recuento")}>Saltar la cuenta</button>
    </>}
    {phase === "recuento" && (recording
      ? <section className="gs-panel" aria-labelledby="qmp-vote">
          <h3 id="qmp-vote">¿Quién ha recibido más dedos?</h3>
          <PlayerScoreButtons players={players} label="Elegir a la persona más señalada" points={name => tally[name] ?? 0} onToggle={pick} unit="rondas ganadas" />
          <button type="button" className="secondary-button gs-small" onClick={() => pick(null)}>Empate o nadie claro</button>
        </section>
      : <p className="gs-lead" role="status">¡Señalad! Quien tenga más dedos encima, que se defienda.</p>)}
    <DeckNav deck={deck} onNext={goNext} nextLabel={phase === "recuento" && recording ? "Siguiente sin apuntar" : "Siguiente"} />
    {recording && <button type="button" className="secondary-button gs-small" onClick={() => setShowRanking(true)}>Ver el ranking</button>}
    <ToneSwitcher pool={QUIEN_ES_MAS_PROBABLE} deck={deck} />
  </div>;
}
