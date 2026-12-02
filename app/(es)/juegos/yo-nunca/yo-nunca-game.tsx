"use client";
import { useState } from "react";
import { PlayerListEditor, usePlayerList } from "../../../games-shared/player-list";
import GameEnd from "../../../games-shared/game-end";
import { YO_NUNCA_PACKS } from "@/lib/games/yo-nunca/packs";
import { rankTally } from "@/lib/games/yo-nunca/engine/tally";
import { DeckNav, PhraseCard, PlayerScoreButtons, Ranking, Toggle, ToneChooser, ToneSwitcher, useCardDeck } from "./deck-ui";
import { PackSelector, useContentPack } from "./pack-selector";
import { ListNotice, useToneSelection } from "./tone-selection";
import styles from "./deck.module.css";

type Marks = Record<string, readonly string[]>;
const yesCount = (points: number) => points === 1 ? "1 «yo sí»" : `${points} «yo sí»`;

/** Yo nunca: one big card at a time; optional «yo sí» counter per player. */
export default function YoNuncaGame() {
  const [pack, setPack, packReady] = useContentPack();
  const pool = YO_NUNCA_PACKS[pack];
  const deck = useCardDeck(pack === "habitual" ? "yo-nunca" : `yo-nunca:${pack}`, pool);
  const { players, setPlayers, ready } = usePlayerList();
  const { tones, setTones, notice, ready: toneReady } = useToneSelection(YO_NUNCA_PACKS.habitual);
  const [scoring, setScoring] = useState(false);
  const [marks, setMarks] = useState<Marks>({});
  const [showRanking, setShowRanking] = useState(false);

  const scoringOn = scoring && players.length >= 2;
  const tally: Record<string, number> = {};
  for (const names of Object.values(marks)) for (const name of names) tally[name] = (tally[name] ?? 0) + 1;
  const ranked = rankTally(tally, players);

  if (!deck.deck || !deck.card) {
    return <div className={styles.setup}>
      <p className="gs-lead">Sale una frase; quien la haya hecho lo reconoce. Elegid el tono y, si queréis llevar la cuenta, apuntad los nombres.</p>
      <PackSelector value={pack} onChange={setPack} />
      {pack === "habitual" && <ListNotice name={notice} />}
      <ToneChooser pool={pool} value={tones} onChange={setTones} />
      <Toggle checked={scoring} onChange={setScoring}>Llevar marcador de «yo sí» (opcional)</Toggle>
      {scoring && ready && <PlayerListEditor players={players} onChange={setPlayers} min={2} label="Quién juega" />}
      <button type="button" className="primary-button" disabled={!packReady || !toneReady} onClick={() => { setMarks({}); setShowRanking(false); deck.start(tones); }}>Sacar la primera frase</button>
    </div>;
  }

  if (showRanking) {
    return <div className={styles.game}>
      <section className="gs-panel" aria-labelledby="yn-final">
        <h3 id="yn-final">Marcador de «yo sí»</h3>
        <p className="gs-lead" role="status">Más «yo sí» significa más historias que contar, no perder. Quien lleve menos, que explique su vida tan tranquila.</p>
        <Ranking ranked={ranked} unit={yesCount} />
      </section>
      <div className={styles.row}>
        <button type="button" className="primary-button" onClick={() => setShowRanking(false)}>Seguir jugando</button>
        <button type="button" className="secondary-button" onClick={() => { setMarks({}); setShowRanking(false); deck.stop(); }}>Nueva partida</button>
      </div>
      <GameEnd game="yo-nunca" players={players.length} tones={deck.deck.tones} />
    </div>;
  }

  const key = `${deck.deck.round}:${deck.index}`;
  const marked = marks[key] ?? [];
  const toggle = (name: string) => setMarks(current => {
    const list = current[key] ?? [];
    return { ...current, [key]: list.includes(name) ? list.filter(other => other !== name) : [...list, name] };
  });

  return <div className={styles.game}>
    <PhraseCard label="Yo nunca" tone={deck.card.tono} hint="Quien lo haya hecho, lo dice. La historia es opcional.">
      <p className={styles.cardText}>{deck.card.texto}</p>
    </PhraseCard>
    <DeckNav deck={deck} />
    {scoringOn && <section className="gs-panel" aria-labelledby="yn-score">
      <h3 id="yn-score">¿Quién lo ha hecho?</h3>
      <p className="gs-lead">Tocad vuestro nombre para sumar un «yo sí» en esta frase. Otro toque lo quita.</p>
      <PlayerScoreButtons players={players} label="Jugadores: marcar «yo sí»" points={name => tally[name] ?? 0} pressed={name => marked.includes(name)} onToggle={toggle} unit="«yo sí» en total" />
      <button type="button" className="secondary-button gs-small" onClick={() => setShowRanking(true)}>Ver el marcador</button>
    </section>}
    <ToneSwitcher pool={pool} deck={deck} />
  </div>;
}
