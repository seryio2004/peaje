import type { EnglishGameSlug } from "./content";

export type EnglishSituationSlug =
  | "party-games-for-adults"
  | "house-party-games"
  | "couples-games-at-home"
  | "icebreaker-games";

export type EnglishSituation = {
  slug: EnglishSituationSlug;
  spanish: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  picks: readonly { slug: EnglishGameSlug; why: string }[];
  tips: readonly { title: string; text: string }[];
  faqs: readonly { question: string; answer: string }[];
};

export const ENGLISH_SITUATIONS: readonly EnglishSituation[] = [
  {
    slug: "party-games-for-adults",
    spanish: "/juegos-para-cumpleanos-de-adultos",
    title: "Party games for adults on one phone",
    description: "Free party games for adults you can play on one phone with no apps or sign-ups: Imposter, Most Likely To, Would You Rather, Never Have I Ever, and Truth or Dare.",
    h1: "Party games for adults with one shared phone",
    intro: "No boxes to unpack, no room codes, and no apps to install. Put one phone in the middle of the table and pick from five group games built for adult get-togethers, each with 120 original prompts.",
    picks: [
      {
        slug: "imposter",
        why: "Best for 4 to 12 people who like bluffing. Everyone sees the same secret word, such as Umbrella or Subway, except one player who has to fake a clue and survive the vote.",
      },
      {
        slug: "most-likely-to",
        why: "Fast rounds with zero setup. Read a prompt aloud, run the three-second countdown, and point at the same time so nobody copies the first reaction.",
      },
      {
        slug: "never-have-i-ever",
        why: "Hold up five fingers and drop one whenever a card catches you out, from saying 'you too' to a server to rehearsing an argument in the shower.",
      },
      {
        slug: "truth-or-dare",
        why: "60 direct truth questions and 60 living-room dares that stay playable indoors. Anyone can tap Pass on any card with no penalty.",
      },
    ],
    tips: [
      {
        title: "Match the game to the noise level",
        text: "Start with Imposter or Most Likely To while everyone is still sitting around the table. Switch to Would You Rather when the room splits into smaller side conversations.",
      },
      {
        title: "Keep rounds short on purpose",
        text: "Stop a game while people are still laughing instead of draining all 120 cards. Switching from a bluffing game to a pointing game resets the energy in ten seconds.",
      },
      {
        title: "Make passing normal from card one",
        text: "Say out loud before the first turn that anyone can skip a prompt with no explanation. Groups relax faster when nobody feels cornered.",
      },
    ],
    faqs: [
      {
        question: "Do all players need a phone to play?",
        answer: "No. Every game runs on a single shared phone. In Imposter and Would You Rather you pass the phone around for secret turns; in the other games one person reads the card aloud.",
      },
      {
        question: "How many people can join one game?",
        answer: "Would You Rather, Never Have I Ever, and Truth or Dare work from 2 players up. Imposter and Most Likely To need at least 3 players and scale cleanly up to 12.",
      },
      {
        question: "Are the prompts safe for mixed adult groups?",
        answer: "Yes. Prompts focus on everyday habits, awkward stories, and light dares you can do in a living room. There is nothing explicit and anyone can pass on any card.",
      },
    ],
  },
  {
    slug: "house-party-games",
    spanish: "/juegos-para-fiestas-en-casa",
    title: "House party games with no equipment",
    description: "Play free house party games in the living room with one phone and zero props: Imposter, Most Likely To, Would You Rather, Never Have I Ever, and Truth or Dare.",
    h1: "House party games you can start in ten seconds",
    intro: "When the living room fills up and nobody brought a board game, one phone is enough. These five games need no cards, no pens, and no accounts, and you can pause between rounds whenever someone arrives.",
    picks: [
      {
        slug: "most-likely-to",
        why: "Gets the whole room pointing at once. A three-second countdown keeps votes honest and works even when people are standing around the kitchen island.",
      },
      {
        slug: "imposter",
        why: "Turns a noisy living room quiet for two minutes while everyone gives one-word clues and tries to spot who is bluffing.",
      },
      {
        slug: "would-you-rather",
        why: "Secret phone voting reveals the exact percentage split on dilemmas like giving up cheese versus chocolate for a year, then puts the minority on the spot.",
      },
      {
        slug: "never-have-i-ever",
        why: "Easy for late arrivals to join mid-game: hold up five fingers and jump in on the next card.",
      },
    ],
    tips: [
      {
        title: "Put the phone on airplane-proof mode",
        text: "All five games run locally in the browser once loaded, so flaky living-room Wi-Fi will not interrupt a round or lose your place in the deck.",
      },
      {
        title: "Use one host for big living rooms",
        text: "If you have more than eight people, pick one reader for Most Likely To or Never Have I Ever so you do not lose momentum passing the phone across the couch.",
      },
      {
        title: "Save Truth or Dare for the second half",
        text: "Living-room dares land much better once everyone has already warmed up with two quick rounds of Most Likely To or Would You Rather.",
      },
    ],
    faqs: [
      {
        question: "What house party game works best when people keep arriving late?",
        answer: "Never Have I Ever and Most Likely To let new guests join on the very next card with no rules recap beyond one sentence.",
      },
      {
        question: "Do these games work offline at a house party?",
        answer: "Yes. Once the page is open in your browser, the 120-card decks shuffle locally on the device without needing a constant connection.",
      },
      {
        question: "Can we read the prompt lists without using the game screen?",
        answer: "Yes. Every game links to its full 120-prompt list so you can skim ahead or read straight from the page.",
      },
    ],
  },
  {
    slug: "couples-games-at-home",
    spanish: "/juegos-para-parejas-en-casa",
    title: "Couples games at home on one phone",
    description: "Three free couples games to play at home on one phone with no sign-up: Would You Rather dilemmas, Truth or Dare for two, and Never Have I Ever stories.",
    h1: "Couples games at home for two players",
    intro: "Put the remotes aside and share one phone on the couch. These three games work cleanly for two players, avoid repetitive small talk, and give you 120 original prompts per deck.",
    picks: [
      {
        slug: "would-you-rather",
        why: "Vote secretly on everyday trade-offs (like planning every stop on a trip versus picking on the day) and see whether you actually know each other's answer.",
      },
      {
        slug: "truth-or-dare",
        why: "Alternate between 60 direct truth questions and 60 quick living-room dares. Skip any card with one tap when you want to keep the tone relaxed.",
      },
      {
        slug: "never-have-i-ever",
        why: "An easy way to surface old travel mishaps, strange habits, and stories that never came up in normal dinner conversation.",
      },
    ],
    tips: [
      {
        title: "Guess before revealing in Would You Rather",
        text: "Before tapping Show votes, say out loud what you think your partner picked. Getting a simple question wrong usually starts the best conversation.",
      },
      {
        title: "Play best of five instead of endless cards",
        text: "Decide up front to draw ten cards or play until someone drops five fingers. Having a natural stopping point keeps it fun for another night.",
      },
      {
        title: "Use the full prompt lists for road trips",
        text: "If one of you is driving or cooking, open the plain question list instead of passing the phone back and forth.",
      },
    ],
    faqs: [
      {
        question: "Which games in the catalog actually work for two players?",
        answer: "Would You Rather, Truth or Dare, and Never Have I Ever all work with two people. Imposter and Most Likely To need at least three players.",
      },
      {
        question: "Do we need to create an account or save a profile?",
        answer: "No. Everything stays in your browser tab and resets when you start a new session.",
      },
      {
        question: "Are the decks repeated if we play again next week?",
        answer: "Each deck holds 120 prompts and shuffles without repeating within a session, so you can play several evenings before seeing the whole pile.",
      },
    ],
  },
  {
    slug: "icebreaker-games",
    spanish: "/juegos-para-romper-el-hielo",
    title: "Icebreaker games for groups on one phone",
    description: "Free icebreaker games for friends, coworkers, and mixed groups on one phone: Would You Rather, Imposter, and Never Have I Ever with zero awkward setup.",
    h1: "Icebreaker games that do not feel forced",
    intro: "When half the room just met, nobody wants a cheesy trust exercise. These games give everyone a concrete prompt to react to, so conversation starts naturally within two minutes.",
    picks: [
      {
        slug: "would-you-rather",
        why: "Low-pressure dilemmas like giving up playlists versus podcasts for a year let shy guests vote first and explain only if they want to.",
      },
      {
        slug: "imposter",
        why: "Gives everyone a clear job: one clue per turn, no personal questions required. Great when coworkers or friends-of-friends do not share inside jokes yet.",
      },
      {
        slug: "never-have-i-ever",
        why: "Stick to everyday habits and travel stories so people discover what they have in common without putting anyone on the spot.",
      },
    ],
    tips: [
      {
        title: "Start with opinions, not confessions",
        text: "Five minutes of Would You Rather or one round of Imposter warms up a quiet table much faster than asking personal questions right away.",
      },
      {
        title: "Avoid games that rely on inside jokes",
        text: "Hold Most Likely To for later in the evening once everyone knows each other's names and has heard a couple of stories.",
      },
      {
        title: "Let the reader go first",
        text: "Whoever holds the phone answers the first card briefly to set a relaxed pace and show that a one-sentence answer is plenty.",
      },
    ],
    faqs: [
      {
        question: "What is the least awkward icebreaker game for strangers?",
        answer: "Imposter and Would You Rather work best because neither asks for personal secrets. Players react to a shared word or a lighthearted everyday trade-off.",
      },
      {
        question: "How long does one icebreaker round take?",
        answer: "A round of Imposter takes about five minutes, and five cards of Would You Rather take under ten minutes, so they fit easily before dinner or a movie.",
      },
      {
        question: "Can we play these with a large group of 10 or more?",
        answer: "Yes. Imposter supports up to 12 players directly, and Would You Rather or Never Have I Ever work with any group size by reading prompts aloud.",
      },
    ],
  },
] as const;

export const ENGLISH_SITUATION_SLUGS = ENGLISH_SITUATIONS.map(item => item.slug);

export function englishSituationPath(slug: EnglishSituationSlug): string {
  return `/en/${slug}/`;
}

export function getEnglishSituation(slug: string): EnglishSituation | undefined {
  return ENGLISH_SITUATIONS.find(item => item.slug === slug);
}

export function isEnglishSituation(slug: string): slug is EnglishSituationSlug {
  return ENGLISH_SITUATIONS.some(item => item.slug === slug);
}
