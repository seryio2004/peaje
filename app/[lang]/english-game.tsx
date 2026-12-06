"use client";
import { useId, useState } from "react";
import { assignImpostors, IMPOSTOR_MAX_PLAYERS, IMPOSTOR_MIN_PLAYERS } from "@/lib/games/el-impostor/logic";
import { addVote, NO_VOTES, voteSplit, type Side } from "@/lib/games/que-prefieres/votes";
import { createDrawPile, createRng, draw, randomSeed, type DrawPile } from "@/lib/games/shared/random";
import { englishDecks } from "@/lib/translations/catalog-en/decks";
import type { EnglishGameSlug } from "@/lib/translations/catalog-en/content";
import { CountdownDisplay, useCountdown } from "../games-shared/countdown";
import PassDevice from "../games-shared/pass-device";

// PROVISIONAL (CR-04): English in-game copy for the sample modes.
function useSampleDeck<T>(items: readonly T[]) {
  const [state, setState] = useState<{ item: T; pile: DrawPile<T> }>();
  return {
    item: state?.item,
    next() {
      const rng = createRng(randomSeed());
      setState(draw(state?.pile ?? createDrawPile(items, rng), rng));
    },
  };
}

function QuestionGame({ slug }: { slug: "never-have-i-ever" | "most-likely-to" }) {
  const deck = useSampleDeck<string>(englishDecks[slug]);
  const countdown = useCountdown(3000);
  const pointing = slug === "most-likely-to";
  return <div className="gs-screen">
    {deck.item && <p className="gs-cardface gs-big" aria-live="polite">{deck.item}</p>}
    {pointing && deck.item && <CountdownDisplay remaining={countdown.remaining} label="Time left to vote"
      announceEvery={1} showUnit={false} finishedText={countdown.remaining === 0 ? "Point now" : undefined} />}
    <div className="gs-button-row">
      {pointing && deck.item && countdown.remaining > 0 && <button className="primary-button" disabled={countdown.running} onClick={countdown.start}>Start countdown</button>}
      <button className={pointing && deck.item && countdown.remaining > 0 ? "secondary-button" : "primary-button"}
        disabled={countdown.running} onClick={() => { countdown.reset(); deck.next(); }}>{deck.item ? "Draw next card" : "Draw first card"}</button>
    </div>
  </div>;
}

function DilemmaGame() {
  const deck = useSampleDeck(englishDecks["would-you-rather"]);
  const [votes, setVotes] = useState(NO_VOTES);
  const [revealed, setRevealed] = useState(false);
  const next = () => { setVotes(NO_VOTES); setRevealed(false); deck.next(); };
  if (!deck.item) return <button className="primary-button" onClick={next}>Draw first question</button>;
  const [a, b] = deck.item;
  const { total, percentA, percentB } = voteSplit(votes);
  const vote = (side: Side) => setVotes(current => addVote(current, side));
  return <div className="gs-screen">
    <div className="gs-answers" aria-label="Vote for one option" role="group">
      <button className="secondary-button gs-pick" disabled={revealed} onClick={() => vote("a")}>{a}</button>
      <button className="secondary-button gs-pick" disabled={revealed} onClick={() => vote("b")}>{b}</button>
    </div>
    <p role="status">{total} {total === 1 ? "vote" : "votes"}</p>
    {revealed
      ? <><p className="gs-scoreline" role="status">{a} ({percentA}%) · {b} ({percentB}%)</p><button className="primary-button" onClick={next}>Draw next question</button></>
      : <button className="primary-button" disabled={!total} onClick={() => setRevealed(true)}>Show votes</button>}
  </div>;
}

function TruthOrDare() {
  const truth = useSampleDeck<string>(englishDecks["truth-or-dare"].Truth);
  const dare = useSampleDeck<string>(englishDecks["truth-or-dare"].Dare);
  const [kind, setKind] = useState<"Truth" | "Dare">();
  const pick = (choice: "Truth" | "Dare") => {
    (choice === "Truth" ? truth : dare).next();
    setKind(choice);
  };
  return <div className="gs-screen">
    {kind
      ? <><p className="gs-cardface gs-big" role="status">{kind === "Truth" ? truth.item : dare.item}</p>
        <div className="gs-answers">
          <button className="primary-button" onClick={() => setKind(undefined)}>Finish turn</button>
          <button className="secondary-button" onClick={() => setKind(undefined)}>Pass</button>
        </div></>
      : <div className="gs-answers">
          <button className="secondary-button gs-pick" onClick={() => pick("Truth")}>Truth</button>
          <button className="secondary-button gs-pick" onClick={() => pick("Dare")}>Dare</button>
        </div>}
  </div>;
}

function Imposter() {
  const deck = useSampleDeck<string>(englishDecks.imposter);
  const [players, setPlayers] = useState(IMPOSTOR_MIN_PLAYERS);
  const [imposter, setImposter] = useState(0);
  const [turn, setTurn] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const id = useId();
  const start = () => {
    setImposter(assignImpostors(players, 1, createRng(randomSeed()))[0]);
    deck.next();
    setTurn(1);
    setRevealed(false);
  };
  if (turn === 0) return <div className="gs-settings">
    <div className="gs-field">
      <label htmlFor={id}>Players</label>
      <select className="gs-select" id={id} value={players} onChange={event => setPlayers(Number(event.target.value))}>
        {Array.from({ length: IMPOSTOR_MAX_PLAYERS - IMPOSTOR_MIN_PLAYERS + 1 }, (_, index) => index + IMPOSTOR_MIN_PLAYERS).map(count => <option key={count}>{count}</option>)}
      </select>
    </div>
    <button className="primary-button" onClick={start}>Deal roles</button>
  </div>;
  if (turn <= players) return <PassDevice key={turn} to={`Player ${turn}`} onDone={() => setTurn(turn + 1)}
    passLabel="Pass the phone to" privateLabel="For" hint="Keep the screen to yourself."
    revealLabel="Show my role" doneLabel={turn === players ? "Hide role" : "Hide role and pass"}>
    <p>{turn === imposter + 1 ? "You are the imposter." : "Your word is"}</p>
    {turn !== imposter + 1 && <strong>{deck.item}</strong>}
  </PassDevice>;
  return <div className="gs-screen">
    {revealed
      ? <><p className="gs-cardface gs-big" role="status">Player {imposter + 1} was the imposter. The word was {deck.item}.</p>
        <div className="gs-answers"><button className="primary-button" onClick={start}>Deal again</button>
          <button className="secondary-button" onClick={() => setTurn(0)}>Change group size</button></div></>
      : <><p>Give one clue each, then vote out loud.</p><button className="primary-button" onClick={() => setRevealed(true)}>Reveal the imposter</button></>}
  </div>;
}

export default function EnglishGame({ slug }: { slug: EnglishGameSlug }) {
  switch (slug) {
    case "would-you-rather": return <DilemmaGame />;
    case "truth-or-dare": return <TruthOrDare />;
    case "imposter": return <Imposter />;
    default: return <QuestionGame slug={slug} />;
  }
}
