import type { GameMeta } from "../../games/types";

// PROVISIONAL (CR-04): replace the catalog copy, rules and metadata here.
export const catalogCopy = {
  "/en/": {
    title: "Party games for one phone",
    description: "Pick a party game for your group and play on one phone. Compare five games by group size, mood and how much time you have.",
    intro: "Pick a game, put one phone on the table and play together.",
  },
  "/en/games/": {
    title: "Party games to play with friends",
    description: "Browse five party games for a shared phone, from Would You Rather to Imposter. Each game has a list of prompts you can read out loud.",
    intro: "Compare the games below or use the recommender to find one that fits your group.",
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
    summary: "Read two options, vote on the same phone and see where the group splits. Ask someone on each side to explain their pick.",
    rules: ["Read both options out loud.", "Pass the phone so everyone can tap their choice.", "Reveal the vote and compare your reasons."],
    listTitle: "Would You Rather questions",
    listDescription: "Read a pair of options to the group, then vote for the one you would pick. Use these Would You Rather questions for a round with friends.",
  },
  "never-have-i-ever": {
    name: "Never Have I Ever",
    summary: "Read a statement out loud. Anyone who has done it puts a finger down and can tell the group what happened.",
    rules: ["Hold up five fingers each.", "Read the card out loud. Put a finger down if you have done it.", "Draw a new card when everyone is ready."],
    listTitle: "Never Have I Ever questions",
    listDescription: "Read these Never Have I Ever statements to your friends. Put a finger down for each thing you have done and share the story if you want.",
  },
  "truth-or-dare": {
    name: "Truth or Dare",
    summary: "Take turns choosing a question to answer or a dare to do in the room. You can pass on any card and move on.",
    rules: ["Go around the group, one person per turn.", "Choose Truth or Dare and read the card.", "Answer, do the dare or pass, then let the next person choose."],
    listTitle: "Truth or Dare questions and dares",
    listDescription: "Find truth questions to answer and short dares you can do in the room. Read the cards aloud and let each person pass on any prompt.",
  },
  imposter: {
    name: "Imposter",
    summary: "Pass the phone so everyone can check their role. One person gets no secret word and has to bluff their way through the clues.",
    rules: ["Pass the phone in seating order. Hide each role before moving on.", "Give one clue each without saying the word.", "Vote as a group, then reveal the imposter and the secret word."],
    listTitle: "Words for the Imposter game",
    listDescription: "Pick a secret word for an in-person Imposter round. Tell everyone except the imposter, then give one clue each before voting.",
  },
  "most-likely-to": {
    name: "Most Likely To",
    summary: "Read a scenario, start the countdown and point to the person who fits it best. Everyone votes at the same time.",
    rules: ["Read the question to the group.", "Start the countdown. Point to your pick when it ends.", "Ask the group why they picked that person before drawing again."],
    listTitle: "Most Likely To questions",
    listDescription: "Read a Most Likely To question, count down from three and point to your pick together. Use these prompts for a round with friends.",
  },
} satisfies Record<string, EnglishGameCopy>;

export type EnglishGameSlug = keyof typeof gameCopy;

// Keep the Spanish game facts and the English short-form copy in one card model.
export function englishGame(slug: EnglishGameSlug, source: GameMeta, href: string): GameMeta {
  const { name, summary } = gameCopy[slug];
  return { ...source, slug, name, summary, playPath: href, seo: { title: name + " online", description: summary, h1: name + " online", kicker: "" } };
}
