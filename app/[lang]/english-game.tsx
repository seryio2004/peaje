"use client";
import { useEffect, useId, useRef, useState } from "react";
import { meta as couplesMeta } from "@/lib/games/conversaciones-a-dos/meta";
import { advanceTurn, FIRST_TURN, type TurnAction } from "@/lib/games/conversaciones-a-dos/turn";
import { assignImpostors, IMPOSTOR_MAX_PLAYERS, IMPOSTOR_MIN_PLAYERS } from "@/lib/games/el-impostor/logic";
import { addVote, NO_VOTES, voteSplit, type Side } from "@/lib/games/que-prefieres/votes";
import { createDrawPile, createRng, draw, randomSeed, type DrawPile } from "@/lib/games/shared/random";
import {
  createMatch, DEFAULT_SETTINGS, isBounce, POINT_GOALS, resolveAttempt, SECONDS_OPTIONS, standings, stopMatch, timeFraction,
  type Match, type PointGoal, type Seconds,
} from "@/lib/games/tres-en-cinco/logic";
import { COUPLES_LEVELS, type CouplesLevel } from "@/lib/translations/catalog-en/couples-questions";
import { englishDecks } from "@/lib/translations/catalog-en/decks";
import TwoTruthsGame from "../(es)/juegos/dos-verdades-y-una-mentira/two-truths-game";
import DrawAndGuess from "../(es)/juegos/adivina-el-dibujo/adivina-el-dibujo-game";
import { ENGLISH_GAME_SLUGS, englishGameRoute } from "@/lib/english-catalog-routes";
import { getGame } from "@/lib/games";
import { levels, topics } from "@/lib/translations/catalog-en/draw-and-guess";
import { ideaThemes } from "@/lib/translations/catalog-en/two-truths-and-a-lie";
import { englishGame, gameCopy, type EnglishGameSlug } from "@/lib/translations/catalog-en/content";
import { CountdownDisplay, useCountdown } from "../games-shared/countdown";
import PassDevice from "../games-shared/pass-device";
import { beep, lowBuzzer, unlockAudio, vibrate } from "../games-shared/sound";
import { ForbiddenWords, HeadsUp } from "./english-word-games";
import styles from "../(es)/juegos/tres-en-cinco/tres-en-cinco.module.css";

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
    <p>{turn === imposter + 1 ? "You are the imposter." : "Your secret word is"}</p>
    {turn !== imposter + 1 && <strong>{deck.item}</strong>}
  </PassDevice>;
  return <div className="gs-screen">
    {revealed
      ? <><p className="gs-cardface gs-big" role="status">Player {imposter + 1} was the imposter. The secret word was {deck.item}.</p>
        <div className="gs-answers"><button className="primary-button" onClick={start}>Deal again</button>
          <button className="secondary-button" onClick={() => setTurn(0)}>Change group size</button></div></>
      : <><p>Give one clue each in turn, then vote out loud.</p><button className="primary-button" onClick={() => setRevealed(true)}>Reveal the imposter</button></>}
  </div>;
}

const countOptions = (min: number, max: number) => Array.from({ length: max - min + 1 }, (_, index) => min + index);
const playerNames = (count: number) => Array.from({ length: count }, (_, index) => `Player ${index + 1}`);
const listOf = (names: readonly string[]) => new Intl.ListFormat("en", { type: "conjunction" }).format(names);

function CouplesRound({ players, level, onSettings }: { players: number; level: CouplesLevel; onSettings: () => void }) {
  const [card, setCard] = useState(() => {
    const rng = createRng(randomSeed());
    return draw(createDrawPile(englishDecks["couples-questions"][level], rng), rng);
  });
  const [turn, setTurn] = useState(FIRST_TURN);
  const [finished, setFinished] = useState(false);
  const nextCard = () => setCard(current => draw(current.pile, createRng(randomSeed())));
  const advance = (action: TurnAction) => {
    const next = advanceTurn(turn, players, action);
    if (next.nextCard) nextCard();
    setTurn(next.turn);
  };
  if (finished) return <div className="gs-panel" aria-live="polite">
    <h3>{turn.answers === 1 ? "1 answer said out loud" : `${turn.answers} answers said out loud`}</h3>
    <p className="gs-note">Another round stays on {level} and carries on with the questions you haven&apos;t seen yet.</p>
    <div className="gs-button-row">
      <button type="button" className="secondary-button" onClick={onSettings}>Change players or level</button>
      <button type="button" className="primary-button" onClick={() => { nextCard(); setTurn(FIRST_TURN); setFinished(false); }}>Another round</button>
    </div>
  </div>;
  const player = (turn.first + turn.offset) % players + 1;
  return <div className="gs-play">
    <div className="gs-cardface gs-screen">
      <p className="gs-label">{level} · Player {player}&apos;s turn</p>
      <p className="gs-big" aria-live="polite">{card.item}</p>
    </div>
    <button type="button" className="primary-button" onClick={() => advance("answer")}>I&apos;ve answered</button>
    <div className="gs-button-row">
      <button type="button" className="secondary-button" onClick={() => advance("pass")}>Pass my turn</button>
      <button type="button" className="secondary-button" onClick={() => advance("skip")}>Skip question</button>
    </div>
    <div className="gs-game-foot"><button type="button" className="secondary-button" onClick={() => setFinished(true)}>End game</button></div>
  </div>;
}

function CouplesQuestions() {
  const { min, max } = couplesMeta.players;
  const [players, setPlayers] = useState(2);
  const [level, setLevel] = useState<CouplesLevel>(COUPLES_LEVELS[0]);
  const [round, setRound] = useState(0);
  const id = useId();
  if (round > 0) return <CouplesRound key={round} players={players} level={level} onSettings={() => setRound(0)} />;
  return <div className="gs-play">
    <div className="gs-settings">
      <div className="gs-field">
        <label htmlFor={`${id}-players`}>Players</label>
        <select className="gs-select" id={`${id}-players`} value={players} onChange={event => setPlayers(Number(event.target.value))}>
          {countOptions(min, max ?? 6).map(count => <option key={count}>{count}</option>)}
        </select>
      </div>
      <div className="gs-field">
        <label htmlFor={`${id}-level`}>Level</label>
        <select className="gs-select" id={`${id}-level`} value={level} onChange={event => setLevel(event.target.value as CouplesLevel)}>
          {COUPLES_LEVELS.map(option => <option key={option}>{option}</option>)}
        </select>
      </div>
    </div>
    <p className="gs-lead">Decide who is Player 1 and pass the phone in that order. Everyone answers the same question before a new one comes out.</p>
    <button type="button" className="primary-button" onClick={() => setRound(round + 1)}>Draw first question</button>
  </div>;
}

type Phase = "setup" | "ready" | "running" | "judge" | "final";
type LastTurn = { name: string; valid: boolean; closed: boolean; next: string };
const FIVE_SECOND_DECK = englishDecks["five-second-rule"];
const secondsLabel = (seconds: Seconds) => seconds === 5 ? "5 s, classic" : seconds === 10 ? "10 s, warm-up" : `${seconds} s`;
const goalLabel = (goal: PointGoal) => goal === null ? "No limit" : `First to ${goal} points`;
const points = (value: number) => `${value} ${value === 1 ? "point" : "points"}`;

function Scores({ match }: { match: Match }) {
  return <ul className="gs-scoreline" aria-label="Scores">
    {match.players.map((name, index) => <li key={name} data-active={index === match.turn}>{name} <strong>{match.scores[index]}</strong></li>)}
  </ul>;
}

function FiveSecondRule() {
  const { min, max } = gameCopy["five-second-rule"].players;
  const id = useId();
  const [count, setCount] = useState(4);
  const [seconds, setSeconds] = useState<Seconds>(5);
  const [goal, setGoal] = useState<PointGoal>(10);
  const [sound, setSound] = useState(true);
  const [phase, setPhase] = useState<Phase>("setup");
  const [match, setMatch] = useState<Match | null>(null);
  const [pile, setPile] = useState<DrawPile<string> | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  const [last, setLast] = useState<LastTurn | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const totalMs = seconds * 1000;
  const timer = useCountdown(totalMs, {
    onEnd: () => {
      if (sound) { lowBuzzer(); vibrate([250, 80, 250]); }
      setPhase("judge");
    },
  });

  const secondsLeft = Math.ceil(timer.remaining / 1000);
  useEffect(() => {
    if (phase === "running" && timer.running && sound && secondsLeft > 0) beep(secondsLeft <= 2 ? 1320 : 990, { duration: 0.05, volume: 0.12 });
  }, [secondsLeft, phase, timer.running, sound]);
  useEffect(() => { stageRef.current?.focus({ preventScroll: true }); }, [phase]);

  const nextCategory = (current: DrawPile<string> | null) => {
    const rng = createRng(randomSeed());
    const result = draw(current ?? createDrawPile<string>(FIVE_SECOND_DECK, rng), rng);
    setPile(result.pile);
    setCategory(result.item);
  };

  const start = () => {
    setMatch(createMatch(playerNames(count), { ...DEFAULT_SETTINGS, seconds, goal, failMode: "rebote" }));
    setLast(null);
    nextCategory(null);
    timer.reset(totalMs);
    setPhase("ready");
  };

  const startAttempt = () => {
    if (sound) unlockAudio();
    timer.reset(totalMs);
    timer.start();
    setPhase("running");
  };

  const verdict = (valid: boolean) => {
    if (!match) return;
    timer.pause();
    const result = resolveAttempt(match, valid);
    setLast({ name: match.players[match.turn], valid, closed: result.newCategory, next: result.match.players[result.match.turn] });
    setMatch(result.match);
    if (result.newCategory) nextCategory(pile);
    if (sound && valid) { beep(880, { duration: 0.08 }); beep(1320, { delay: 0.09 }); }
    setPhase(result.match.finished ? "final" : "ready");
  };

  if (phase === "setup" || !match) return <div className={styles.game}>
    <div className="gs-settings">
      <div className="gs-field">
        <label htmlFor={`${id}-players`}>Players</label>
        <select className="gs-select" id={`${id}-players`} value={count} onChange={event => setCount(Number(event.target.value))}>
          {countOptions(min, max ?? 10).map(option => <option key={option}>{option}</option>)}
        </select>
      </div>
      <fieldset className="gs-field">
        <legend>Time per turn</legend>
        <div className="rec-options">{SECONDS_OPTIONS.map(option => <label className="rec-chip" key={option}>
          <input type="radio" name={`${id}-seconds`} checked={seconds === option} onChange={() => setSeconds(option)} /><span>{secondsLabel(option)}</span>
        </label>)}</div>
      </fieldset>
      <div className="gs-field">
        <label htmlFor={`${id}-goal`}>End of the game</label>
        <select className="gs-select" id={`${id}-goal`} value={goal ?? "none"} onChange={event => setGoal(event.target.value === "none" ? null : Number(event.target.value) as PointGoal)}>
          {POINT_GOALS.map(option => <option key={option ?? "none"} value={option ?? "none"}>{goalLabel(option)}</option>)}
        </select>
      </div>
    </div>
    <label className="gs-toggle"><input type="checkbox" checked={sound} onChange={event => setSound(event.target.checked)} /> Sound and vibration when time runs out</label>
    <button type="button" className="primary-button gs-start" onClick={start}>Start game</button>
  </div>;

  if (phase === "final" || match.finished) {
    const winners = match.winners.map(index => match.players[index]);
    return <div className={styles.game}>
      <div className="gs-panel" ref={stageRef} tabIndex={-1} aria-live="polite">
        <h3>{winners.length === 1 ? `${winners[0]} wins` : `Tie between ${listOf(winners)}`}</h3>
        <p className="gs-note">{match.attempts === 1 ? "1 turn played." : `${match.attempts} turns played.`}</p>
        <ol className="gs-steps">{standings(match).map(row => <li key={row.name}><strong>{row.name}</strong>: {points(row.score)}</li>)}</ol>
        <div className="gs-button-row">
          <button type="button" className="secondary-button" onClick={() => setPhase("setup")}>Change players or settings</button>
          <button type="button" className="primary-button" onClick={start}>Play again</button>
        </div>
      </div>
    </div>;
  }

  const player = match.players[match.turn];
  const bounce = isBounce(match);

  if (phase === "ready") return <div className={styles.game}>
    <Scores match={match} />
    {last && <div className={styles.result} data-valid={last.valid} role="status">
      <p><strong>{last.valid ? `+1 for ${last.name}` : `No point for ${last.name}`}</strong>{!last.closed && `The category bounces to ${last.next}.`}</p>
    </div>}
    <div className={`gs-screen ${styles.stage}`} ref={stageRef} tabIndex={-1}>
      <p className="gs-label">{bounce ? `Bounce, try ${match.bounces + 1} of ${match.players.length}` : `Turn ${match.attempts + 1} · ${goalLabel(match.settings.goal)}`}</p>
      <p>Pass the phone to</p>
      <p className="gs-big">{player}</p>
      {bounce && category
        ? <>
            <p className={styles.category}>{category}</p>
            <p className="gs-note">Same category: nothing already said counts again.</p>
          </>
        : <p className="gs-note">The category appears when you tap, and the {match.settings.seconds}-second clock starts at the same moment.</p>}
      <button type="button" className={`primary-button ${styles.big}`} onClick={startAttempt}>{bounce ? `Start (${match.settings.seconds} s)` : "Show category and start"}</button>
    </div>
    <button type="button" className="secondary-button" onClick={() => { setMatch(stopMatch(match)); setPhase("final"); }}>End game here</button>
  </div>;

  const timeUp = phase === "judge";
  return <div className={styles.game}>
    <div className={`gs-screen ${styles.stage}`} data-state={timeUp ? "up" : "running"} ref={stageRef} tabIndex={-1}>
      <p className="gs-label">{player}{bounce ? ", bounce" : ""}</p>
      {category && <p className={styles.category} aria-live="polite">{category}</p>}
      <CountdownDisplay remaining={timer.remaining} announceEvery={1} className={styles.clock} label="Seconds left"
        showUnit={false} finishedText={timeUp ? "Time's up" : undefined} />
      <div className={styles.bar} aria-hidden="true"><span style={{ transform: `scaleX(${timeFraction(timer.remaining, totalMs)})` }} /></div>
      {timeUp && <p role="alert" className="gs-note">Did {player} name three that count?</p>}
    </div>
    <div className="gs-answers">
      <button type="button" className="primary-button gs-hit" onClick={() => verdict(true)}>Got 3</button>
      <button type="button" className="secondary-button gs-miss" onClick={() => verdict(false)}>Missed</button>
    </div>
    <p className="gs-note">The group decides by majority. If all three are out before zero, tap Got 3 right away.</p>
  </div>;
}

const games = ENGLISH_GAME_SLUGS.map(slug => {
  const route = englishGameRoute(slug)!;
  return englishGame(slug, getGame(route.spanish), route.path);
});

export default function EnglishGame({ slug }: { slug: EnglishGameSlug }) {
  switch (slug) {
    case "would-you-rather": return <DilemmaGame />;
    case "truth-or-dare": return <TruthOrDare />;
    case "imposter": return <Imposter />;
    case "couples-questions": return <CouplesQuestions />;
    case "five-second-rule": return <FiveSecondRule />;
    case "forbidden-words": return <ForbiddenWords />;
    case "heads-up": return <HeadsUp />;
    case "two-truths-and-a-lie": return <TwoTruthsGame english={{ games, ideas: englishDecks[slug], ideaThemes }} />;
    case "draw-and-guess": return <DrawAndGuess english={{ games, words: englishDecks[slug], levels, topics }} />;
    default: return <QuestionGame slug={slug} />;
  }
}
