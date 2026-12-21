"use client";
import { useMatchMetrics } from "@/app/games-shared/use-match-metrics";
import { useState } from "react";
import { PlayerListEditor, usePlayerList } from "../../../games-shared/player-list";
import { FinishButton, MatchEnd } from "../../../games-shared/game-end";
import { YO_NUNCA_PACKS } from "@/lib/games/yo-nunca/packs";
import { joinNames, leaders, rankTally } from "@/lib/games/yo-nunca/engine/tally";
import { DeckNav, freshCardsNote, PhraseCard, PlayerScoreButtons, Ranking, Toggle, ToneChooser, ToneSwitcher, useCardDeck } from "./deck-ui";
import { PackSelector, useContentPack } from "./pack-selector";
import { ListNotice, useToneSelection } from "./tone-selection";
import styles from "./deck.module.css";

type Marks = Record<string, readonly string[]>;
const yesCount = (points: number) => points === 1 ? "1 «yo sí»" : `${points} «yo sí»`;
const phrases = (n: number) => n === 1 ? "1 frase" : `${n} frases`;

/** Yo nunca: one big card at a time; optional «yo sí» counter per player. */
export default function YoNuncaGame() {
  const [pack, setPack, packReady] = useContentPack();
  const pool = YO_NUNCA_PACKS[pack];
  const deck = useCardDeck(pack === "habitual" ? "yo-nunca" : `yo-nunca:${pack}`, pool);
  const { players, setPlayers, ready } = usePlayerList();
  const { tones, setTones, notice, ready: toneReady } = useToneSelection(YO_NUNCA_PACKS.habitual);
  const [scoring, setScoring] = useState(false);
  const [marks, setMarks] = useState<Marks>({});
  const [finished, setFinished] = useState(false);
  const { start: startMetrics } = useMatchMetrics("yo-nunca", finished);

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
      <button type="button" className="primary-button gs-start" disabled={!packReady || !toneReady} onClick={() => { setMarks({}); setFinished(false); startMetrics(); deck.start(tones); }}>Sacar la primera frase</button>
    </div>;
  }

  if (finished) {
    const played = deck.played;
    const deckTones = deck.deck.tones;
    const total = Object.values(tally).reduce((sum, points) => sum + points, 0);
    const top = leaders(tally, players);
    return <div className={styles.game}>
      <MatchEnd game="yo-nunca" players={scoringOn ? players.length : null} tones={deckTones}
        title={scoringOn ? `${phrases(played)} y ${yesCount(total)}` : played === 1 ? "1 frase jugada" : `${played} frases jugadas`}
        summary={scoringOn && top.length
          ? `${joinNames(top)} ${top.length > 1 ? "llevan" : "lleva"} más «yo sí»: más historias que contar, no perder. Quien lleve menos, que explique su vida tan tranquila.`
          : freshCardsNote(deck, "frase", "frases")}
        onAgain={() => { setMarks({}); setFinished(false); startMetrics(); deck.start(deckTones); }}
        onBack={() => setFinished(false)}
        onSettings={() => { setMarks({}); setFinished(false); deck.stop(); }}>
        {scoringOn && <Ranking ranked={ranked} unit={yesCount} />}
      </MatchEnd>
    </div>;
  }

  const key = `${deck.deck.round}:${deck.index}`;
  const marked = marks[key] ?? [];
  const toggle = (name: string) => setMarks(current => {
    const list = current[key] ?? [];
    return { ...current, [key]: list.includes(name) ? list.filter(other => other !== name) : [...list, name] };
  });

  return <div className={styles.game}>
    <PhraseCard dealKey={key} label="Yo nunca" tone={deck.card.tono} hint="Quien lo haya hecho, lo dice. La historia es opcional.">
      <p className={styles.cardText}>{deck.card.texto}</p>
    </PhraseCard>
    <DeckNav deck={deck} />
    {scoringOn && <section className="gs-panel" aria-labelledby="yn-score">
      <h3 id="yn-score">¿Quién lo ha hecho?</h3>
      <p className="gs-lead">Tocad vuestro nombre para sumar un «yo sí» en esta frase. Otro toque lo quita.</p>
      <PlayerScoreButtons players={players} label="Jugadores: marcar «yo sí»" points={name => tally[name] ?? 0} pressed={name => marked.includes(name)} onToggle={toggle} unit="«yo sí» en total" />
    </section>}
    <ToneSwitcher pool={pool} deck={deck} aside={<FinishButton onClick={() => setFinished(true)} />} />
  </div>;
}
