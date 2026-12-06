// PROVISIONAL (CR-04): expand these decks. The game and its list share the same prompts.
export const englishDecks = {
  "would-you-rather": [
    ["Always arrive ten minutes early", "Always arrive ten minutes late"],
    ["Plan every stop on a trip", "Pick each stop on the day"],
    ["Give up playlists", "Give up podcasts"],
  ],
  "never-have-i-ever": [
    "Never have I ever waved back at someone who was waving at somebody else.",
    "Never have I ever taken a train going the wrong way.",
    "Never have I ever put on two different socks by accident.",
  ],
  "truth-or-dare": {
    Truth: ["What small thing are you oddly competitive about?", "What song do you know better than you care to admit?"],
    Dare: ["Give a weather report about this room.", "Sell the nearest cushion as if it were a luxury car."],
  },
  imposter: ["Umbrella", "Library", "Popcorn"],
  "most-likely-to": [
    "Who’s most likely to bring a spare charger for everyone?",
    "Who’s most likely to miss their stop because they were talking?",
    "Who’s most likely to turn a quick errand into a day out?",
  ],
} as const;
