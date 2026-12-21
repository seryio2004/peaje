"use client";

import { useMatchMetrics } from "@/app/games-shared/use-match-metrics";
import { useId, useMemo, useState } from "react";
import { conversationDeck, LEVELS } from "@/lib/games/conversaciones-a-dos/data/preguntas";
import { meta } from "@/lib/games/conversaciones-a-dos/meta";
import { advanceTurn, FIRST_TURN, type TurnAction } from "@/lib/games/conversaciones-a-dos/turn";
import { FinishButton, MatchEnd } from "../../../games-shared/game-end";
import { PhraseCard, useCardDeck } from "../yo-nunca/deck-ui";
import styles from "../yo-nunca/deck.module.css";

const playerCounts = Array.from({ length: meta.players.max! - meta.players.min + 1 }, (_, index) => meta.players.min + index);

export default function ConversationGame() {
  const [players, setPlayers] = useState(meta.players.min);
  const [level, setLevel] = useState<(typeof LEVELS)[number]>(LEVELS[0]);
  const pool = useMemo(() => conversationDeck(level.id), [level.id]);
  const deck = useCardDeck(`${meta.slug}.${level.id}.v2`, pool);
  const [turn, setTurn] = useState(FIRST_TURN);
  const [finished, setFinished] = useState(false);
  const { start: startMetrics } = useMatchMetrics("conversaciones-a-dos", finished);

  function start() {
    startMetrics();
    deck.start(meta.tones);
    setTurn(FIRST_TURN);
    setFinished(false);
  }

  function advance(action: TurnAction) {
    const next = advanceTurn(turn, players, action);
    if (action === "skip") deck.skip();
    else if (next.nextCard) deck.next();
    setTurn(next.turn);
  }

  if (finished) return <div className="gs-play">
    <MatchEnd game={meta.slug} players={players} tones={meta.tones}
      title={turn.answers === 1 ? "1 respuesta en voz alta" : `${turn.answers} respuestas en voz alta`}
      onAgain={start}
      onBack={() => setFinished(false)}
      onSettings={() => { deck.stop(); setFinished(false); }} />
  </div>;

  if (!deck.card) return <Setup players={players} level={level} onPlayers={setPlayers} onLevel={setLevel}
    onStart={start} />;

  const player = (turn.first + turn.offset) % players + 1;
  return <div className="gs-play">
    <PhraseCard dealKey={`${deck.deck?.round}:${deck.index}:${player}`} label={level.label}>
      <p className="gs-label">Turno de la persona {player}</p>
      <p className={styles.cardText}>{deck.card.pregunta}</p>
    </PhraseCard>
    <button type="button" className="primary-button" onClick={() => advance("answer")}>He respondido</button>
    <div className="gs-button-row">
      <button type="button" className="secondary-button" onClick={() => advance("pass")}>Pasar turno</button>
      <button type="button" className="secondary-button" onClick={() => advance("skip")}>Saltar carta</button>
    </div>
    <div className="gs-game-foot"><FinishButton onClick={() => setFinished(true)} /></div>
  </div>;
}

function Setup({ players, level, onPlayers, onLevel, onStart }: {
  players: number;
  level: (typeof LEVELS)[number];
  onPlayers: (players: number) => void;
  onLevel: (level: (typeof LEVELS)[number]) => void;
  onStart: () => void;
}) {
  const id = useId();
  return <div className="gs-play">
    <div className="gs-settings">
      <div className="gs-field">
        <label className="rec-label" htmlFor={`${id}-players`}>¿Cuántas personas sois?</label>
        <select className="gs-select" id={`${id}-players`} value={players} onChange={event => onPlayers(Number(event.target.value))}>
          {playerCounts.map(count => <option key={count} value={count}>{count}</option>)}
        </select>
      </div>
      <div className="gs-field">
        <label className="rec-label" htmlFor={`${id}-level`}>Nivel</label>
        <select className="gs-select" id={`${id}-level`} value={level.id} onChange={event => {
          const selected = LEVELS.find(candidate => candidate.id === event.target.value);
          if (selected) onLevel(selected);
        }}>
          {LEVELS.map(candidate => <option key={candidate.id} value={candidate.id}>{candidate.label}</option>)}
        </select>
      </div>
    </div>
    <p className="gs-lead">Decidid quién empieza y pasad el móvil en orden. Todos podéis responder a la misma pregunta.</p>
    <button type="button" className="primary-button" onClick={onStart}>Sacar primera carta</button>
  </div>;
}
