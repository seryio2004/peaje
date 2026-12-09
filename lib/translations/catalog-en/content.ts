import type { GameMeta } from "../../games/types";

export const catalogCopy = {
  "/en/": {
    title: "Party games for one phone",
    description: "Play five free party games on one shared phone with friends. Compare Would You Rather, Never Have I Ever, Truth or Dare, Imposter, and Most Likely To.",
    intro: "Put one phone on the table and start playing with no accounts or downloads. Filter five group games by players, mood, and time, or open any game below.",
  },
  "/en/games/": {
    title: "Party games to play with friends",
    description: "Browse five free group games for one phone: Would You Rather, Never Have I Ever, Truth or Dare, Imposter, and Most Likely To, each with 120 prompts.",
    intro: "Compare all five shared-phone games below, use the quick picker to narrow down a match for your group, or jump straight into each prompt list.",
  },
};

export type EnglishGameCopy = {
  name: string;
  summary: string;
  rules: readonly string[];
  listTitle: string;
  listDescription: string;
};

export const gameCopy = {
  "would-you-rather": {
    name: "Would You Rather",
    summary: "Play the Would You Rather game online on one phone with 120 dilemmas. Pass to vote secretly, reveal the percentage split, and hear the minority explain.",
    rules: [
      "Draw a question and read both choices aloud without giving away your pick, such as arriving ten minutes early versus ten minutes late.",
      "Pass the phone around so each player taps one option. Votes stay hidden until everyone has tapped.",
      "Tap Show votes to see the percentage split and whether the group agreed, tied, or divided down the middle.",
      "Ask someone on the smaller side to defend their choice in one sentence before drawing the next question. In a tie, the person who read the card goes first.",
    ],
    listTitle: "120 Would You Rather questions",
    listDescription: "Browse 120 original Would You Rather questions for friends and adults: funny trade-offs and tough everyday dilemmas ready to read aloud or vote on one phone.",
  },
  "never-have-i-ever": {
    name: "Never Have I Ever",
    summary: "Play the Never Have I Ever online game free on one phone with 120 prompts for friends. Hold up five fingers, read a card aloud, and drop one if you did it.",
    rules: [
      "Everyone holds up five fingers to keep score before drawing the first card.",
      "Read the statement aloud, like saying 'you too' when a server tells you to enjoy your meal. Anyone who has done it puts one finger down.",
      "Give anyone who lowered a finger a chance to share the short story behind it, or skip the explanation and keep moving.",
      "Draw the next card once the table settles. The deck shuffles all 120 statements without repeating until you finish the pile.",
    ],
    listTitle: "120 Never Have I Ever questions",
    listDescription: "Read 120 Never Have I Ever questions for friends and adults. Hold up five fingers, drop one for each statement you have done, and share the story behind it.",
  },
  "truth-or-dare": {
    name: "Truth or Dare",
    summary: "Play the Truth or Dare game online on one phone with 60 truth questions and 60 living-room dares. Pick a card on your turn, answer or act it out, or pass.",
    rules: [
      "Go around the room one player at a time. On your turn, choose Truth for a direct question or Dare for a short challenge you can do right where you are.",
      "Read the card aloud, whether it asks what small thing makes you oddly competitive or dares you to pitch a cushion like a luxury sports car.",
      "Answer honestly or complete the dare, then tap Finish turn. Anyone can tap Pass on any card with no penalty and hand the phone to the next player.",
      "Keep the pace quick: both piles draw without repeating until all 60 truths or all 60 dares have been seen.",
    ],
    listTitle: "120 Truth or Dare questions and dares",
    listDescription: "Browse 60 Truth or Dare truth questions and 60 living-room dares for friends and couples. Every prompt works in person with one phone and lets anyone pass.",
  },
  imposter: {
    name: "Imposter",
    summary: "Play the Imposter game online on one shared phone with 120 secret words. Everyone sees the word except one impostor, who has to bluff through the clues.",
    rules: [
      "Pick your group size from 3 to 12 players and tap Deal roles. Pass the phone in seating order so each player checks their screen in private and hides it before handing it on.",
      "Everyone sees the same secret word, such as Umbrella or Subway, except one player who is told they are the imposter.",
      "Go around the circle giving one short clue each without naming the word. Good clues prove you know the word without handing it straight to the impostor.",
      "After one lap (or two if nobody is sure), vote out loud together and tap Reveal the imposter to see who bluffed and what the secret word was.",
    ],
    listTitle: "120 Imposter game words",
    listDescription: "Pick from 120 Imposter game words for an in-person group round. Tell everyone the secret word except the impostor, give one-word clues, and vote out loud.",
  },
  "most-likely-to": {
    name: "Most Likely To",
    summary: "Play the Most Likely To game online on one phone with 120 prompts for friends. Read a question aloud, run the three-second countdown, and point together.",
    rules: [
      "Draw a card and read the prompt aloud, such as who is most likely to bring a spare charger for everyone.",
      "Tap Start countdown so everyone thinks quietly for three seconds instead of copying the first person who reacts.",
      "When the timer shows Point now, everyone points at their pick at the same time. Pointing at yourself counts if the prompt fits you best.",
      "Let the person with the most fingers pointed at them react or ask the group why, then draw the next card.",
    ],
    listTitle: "120 Most Likely To questions",
    listDescription: "Use 120 funny Most Likely To questions for friends. Read a prompt aloud, count down from three, and point together at the person who fits it best.",
  },
} satisfies Record<string, EnglishGameCopy>;

export type EnglishGameSlug = keyof typeof gameCopy;

// Keep the Spanish game facts and the English short-form copy in one card model.
export function englishGame(slug: EnglishGameSlug, source: GameMeta, href: string): GameMeta {
  const { name, summary } = gameCopy[slug];
  return { ...source, art: source.slug, slug, name, summary, playPath: href, seo: { title: name + " online", description: summary, h1: name + " online" } };
}
