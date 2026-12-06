import type { GameTone } from "../../games/types";
import type { Mismatch } from "../../recommender";

// PROVISIONAL (CR-04): review the English controls, labels and recommendations.
export const englishTones: Record<GameTone, string> = { tranquilo: "Relaxed", risas: "Playful", atrevido: "Bold" };
export const englishDurations = { rapido: "Quick", normal: "Medium", largo: "Long" };
export const englishTimeHints = { rapido: "Under 10 min", normal: "10–30 min", largo: "30 min or more" };
export const englishRecommendation = {
  title: "What should we play?",
  intro: "Choose your group size, mood and time to get three suggestions.",
  players: "Players", fewer: "One fewer", more: "One more", mood: "Mood", time: "Time",
  know: "Do you know each other?", any: "Any", yes: "Yes", no: "Not well",
  alternatives: "Here are the closest matches for your group.",
  rank: (number: number, exact: boolean) => `Pick ${number}${exact ? "" : " · Alternative"}`,
  play: "Play",
};
export const englishMismatch: Record<Mismatch, string> = {
  players: "Works with a different group size.",
  tone: "Has a different mood.",
  time: "Runs for a different length of time.",
  acquaintance: "Works best when you know each other.",
};
