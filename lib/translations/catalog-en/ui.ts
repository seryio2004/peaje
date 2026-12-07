import type { GameTone } from "../../games/types";
import type { Mismatch } from "../../recommender";

export const englishTones: Record<GameTone, string> = { tranquilo: "Relaxed", risas: "Funny", atrevido: "Bold" };
export const englishDurations = { rapido: "Quick", normal: "Medium", largo: "Long" };
export const englishTimeHints = { rapido: "Under 10 min", normal: "10–30 min", largo: "30 min or more" };
export const englishRecommendation = {
  title: "What should we play?",
  intro: "Set your group size, mood, and time to get three game picks.",
  players: "Players", fewer: "One fewer player", more: "One more player", mood: "Mood", time: "Time",
  know: "Do you know each other?", any: "Any", yes: "Yes", no: "Not well",
  alternatives: "No game matches every filter. Here are the closest picks for your group.",
  rank: (number: number, exact: boolean) => `Pick ${number}${exact ? "" : " · Close match"}`,
  play: "Play",
};
export const englishMismatch: Record<Mismatch, string> = {
  players: "Fits a different group size.",
  tone: "Fits a different mood.",
  time: "Takes a different amount of time.",
  acquaintance: "Works best when everyone already knows each other.",
};
