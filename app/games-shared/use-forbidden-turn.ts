"use client";
import { useEffect, useRef, useState } from "react";
import { useCountdown } from "./countdown";
import { useMatchMetrics } from "./use-match-metrics";
import { beep, descendingAlarm, unlockAudio, vibrate } from "./sound";
import { createDrawPile, createRng, draw, randomSeed, type DrawPile, type Rng } from "@/lib/games/shared/random";
import {
  answer, createMatch, EMPTY_TURN, finishTurn, stopMatch, teamsError,
  type Answer, type Match, type Settings, type TabooCard, type TurnStats,
} from "@/lib/games/palabras-prohibidas/logic";

type Phase = "setup" | "handoff" | "playing" | "summary" | "final";

export function useForbiddenTurn(slug: string, cards: readonly TabooCard[], teams: string[], settings: Settings) {
  const rngRef = useRef<Rng | null>(null);
  const rng = () => (rngRef.current ??= createRng(randomSeed()));
  const [alerts, setAlerts] = useState(true);
  const [phase, setPhase] = useState<Phase>("setup");
  const [match, setMatch] = useState<Match | null>(null);
  const { start: startMetrics } = useMatchMetrics(slug, phase !== "setup" && Boolean(match?.finished));
  const [pile, setPile] = useState<DrawPile<TabooCard> | null>(null);
  const [card, setCard] = useState<TabooCard | null>(null);
  const [stats, setStats] = useState<TurnStats>(EMPTY_TURN);
  const [lastTurn, setLastTurn] = useState<{ team: string; stats: TurnStats; timeUp: boolean } | null>(null);
  const focusRef = useRef<HTMLDivElement>(null);
  const error = teamsError(teams);

  const timer = useCountdown(settings.seconds * 1000, {
    onEnd: () => {
      if (alerts) { descendingAlarm(); vibrate([200, 100, 200, 100, 400]); }
      endTurn(true);
    },
  });

  // Last five seconds: one short beep per second.
  const secondsLeft = Math.ceil(timer.remaining / 1000);
  useEffect(() => {
    if (phase === "playing" && timer.running && alerts && secondsLeft <= 5 && secondsLeft > 0) beep(1200, { duration: 0.06, volume: 0.12 });
  }, [secondsLeft, phase, timer.running, alerts]);

  useEffect(() => { focusRef.current?.focus(); }, [phase]);

  const nextCard = (current = pile) => {
    const base = current ?? createDrawPile(cards, rng());
    const result = draw(base, rng());
    setPile(result.pile);
    setCard(result.item);
  };

  const start = () => {
    if (error) return;
    startMetrics();
    setMatch(createMatch(teams, settings));
    setLastTurn(null);
    setPhase("handoff");
  };

  const startTurn = () => {
    if (alerts) unlockAudio();
    setStats(EMPTY_TURN);
    nextCard();
    timer.reset(settings.seconds * 1000);
    timer.start();
    setPhase("playing");
  };

  const endTurn = (timeUp = false) => {
    if (!match) return;
    timer.pause();
    const updated = finishTurn(match, stats);
    setLastTurn({ team: match.teams[match.team], stats, timeUp });
    setMatch(updated);
    setCard(null);
    setPhase("summary");
  };

  const respond = (kind: Answer) => {
    if (!card || !match) return;
    const next = answer(stats, card, kind, match.settings);
    if (next === stats) return;
    setStats(next);
    if (alerts && kind === "prohibida") vibrate(120);
    nextCard();
  };

  const finishNow = () => { if (match) { setMatch(stopMatch(match)); setPhase("final"); } };

  return {
    alerts, setAlerts, phase, setPhase, match, card, stats, lastTurn, focusRef, error, timer,
    start, startTurn, endTurn, respond, finishNow,
  };
}
