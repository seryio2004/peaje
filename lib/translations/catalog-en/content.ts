import type { GameMeta } from "../../games/types";
import { englishDecks } from "./decks";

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

type Entry = { title: string; text: string };

export type EnglishGameCopy = {
  name: string;
  /** Search title without the " | El Peaje" suffix (49 characters at most). */
  seoTitle: string;
  summary: string;
  /** What to sort out before the first card, on one phone. */
  setup: readonly string[];
  rules: readonly Entry[];
  tips: readonly Entry[];
  /** Cards quoted word for word from the English deck (checked in tests/catalog.test.ts). */
  examples: readonly { label?: string; card: string; note: string }[];
  /** Rendered visibly and mirrored in FAQPage JSON-LD. */
  faqs: readonly { question: string; answer: string }[];
  listTitle: string;
  listDescription: string;
};

export const gameCopy = {
  "would-you-rather": {
    name: "Would You Rather",
    seoTitle: "Would You Rather game online: 120 questions",
    summary: "Play the Would You Rather game online on one phone with 120 dilemmas. Pass to vote secretly, reveal the percentage split, and hear the minority explain.",
    setup: [
      "Open this page on one phone. There are no names or player counts to enter: the phone only counts votes.",
      "Sit so the phone can travel around the circle in one direction. Whoever holds it reads the next question.",
    ],
    rules: [
      { title: "Read both options", text: "Tap Draw first question and read it out as written, such as always arrive ten minutes early or always arrive ten minutes late. Keep a straight face so you don't steer anyone." },
      { title: "Vote in secret", text: "Pass the phone around. Each player taps one option without showing the screen. The counter only says how many votes are in, not which way they went." },
      { title: "Reveal the split", text: "When everyone has voted, tap Show votes. The phone shows the percentage on each side, so you can see straight away whether the room agreed or split down the middle." },
      { title: "Hear from the minority", text: "Someone on the smaller side defends their pick in a sentence or two. On a tie, the person who read the card goes first. Then tap Draw next question and hand the phone on." },
    ],
    tips: [
      { title: "No arguing before the reveal", text: "If someone starts making the case for an option while the phone is still going around, half the room follows them and the split comes out lopsided. Save the debate for after Show votes." },
      { title: "Check the count before revealing", text: "The phone counts taps, not people. If there are five of you and it says six, someone tapped twice. Glance at the number before you reveal a close one." },
      { title: "One sentence from the minority", text: "Hearing the losing side explain themselves is the best part, and it drags if it turns into a debate club. One sentence each, then the next card." },
      { title: "With two players, guess first", text: "When it's just the two of you, the split can only be 100, 50 or 0. Say out loud what you think the other person picked before tapping Show votes. That's where the game is." },
    ],
    examples: [
      { card: "Would you rather never hit a red light while driving or never wait in a grocery store line?", note: "Drivers think the answer is obvious. People who take the bus think it's obvious the other way." },
      { card: "Would you rather pause time for ten minutes once a day or rewind any conversation by thirty seconds?", note: "No embarrassing answer either way, so it works as a first card with people who have just met." },
      { card: "Would you rather eat dinner at 4:30 p.m. every day or eat dinner at 11:00 p.m. every day?", note: "Anyone who grew up eating dinner at nine will have strong opinions. Let them explain." },
      { card: "Would you rather have everyone see your full browser history from this week or have everyone read the last ten texts you sent?", note: "Better later in the evening. Watch who votes instantly and who holds the phone a little too long." },
    ],
    faqs: [
      { question: "How many people can play Would You Rather on one phone?", answer: "Two or more, with no upper limit. The phone counts taps, not names, so nothing changes for a bigger group. Past eight or nine people passing the phone gets slow, so you can vote by raising hands and use the phone just to draw the questions." },
      { question: "Are the questions OK for coworkers or family?", answer: "Yes. The 120 dilemmas are about everyday habits, food, travel, work and harmless awkward moments. Nothing is explicit, so they work with coworkers, in-laws or a group that has only just met." },
      { question: "Do the questions repeat?", answer: "Not until you've seen all 120. The deck is shuffled on the first draw and goes through every question before shuffling again. Reloading the page starts a fresh shuffle." },
      { question: "Can we read the questions without voting on the phone?", answer: "Yes. All 120 are on the Would You Rather questions page as a plain list, which is easier when one person is hosting or you're playing in the car." },
    ],
    listTitle: "120 Would You Rather questions",
    listDescription: "Browse 120 original Would You Rather questions for friends and adults: funny trade-offs and tough everyday dilemmas ready to read aloud or vote on one phone.",
  },
  "never-have-i-ever": {
    name: "Never Have I Ever",
    seoTitle: "Never Have I Ever game online: 120 questions",
    summary: "Play the Never Have I Ever online game free on one phone with 120 prompts for friends. Hold up five fingers, read a card aloud, and drop one if you did it.",
    setup: [
      "Everyone holds up five fingers. That's the scoreboard: the phone doesn't track points or names.",
      "Pick one reader, or pass the phone to the left after each card so everybody gets a turn reading.",
    ],
    rules: [
      { title: "Read the card", text: "Tap Draw first card and read the statement aloud, like saying 'you too' when a server tells you to enjoy your meal. The reader plays as well." },
      { title: "Drop a finger", text: "Anyone who has done it puts one finger down. No discussion about whether it counts: if you're explaining why it doesn't, it probably does." },
      { title: "Ask for the story", text: "If a finger goes down on a card that clearly has a story behind it, the group can ask for the short version. Anyone can also just smile and say nothing." },
      { title: "Last hand up", text: "Keep drawing. The first person down to zero is out of that round. If you'd rather keep everyone in, play twenty cards and see who has the most fingers left." },
    ],
    tips: [
      { title: "Read it exactly as written", text: "The cards are specific on purpose: more than fifty browser tabs, not just lots of tabs. Rewording them on the fly starts arguments about whether forty-five counts." },
      { title: "One follow-up question per finger", text: "When, where, or who saw it. That's usually enough to get the story out. Five questions in a row turns it into a cross-examination." },
      { title: "Restart when hands run low", text: "If most of the table is down to one finger, call a new round with five each instead of waiting for the last person. Long rounds with two people still in get quiet." },
      { title: "Late arrivals join on the next card", text: "Because the score is on your hands, nobody has to be added on the phone. New people hold up five fingers and play from the next statement." },
    ],
    examples: [
      { card: "Never have I ever waved back at someone who was waving at somebody else.", note: "A good first card. Fingers go down all around the table and nobody feels singled out." },
      { card: "Never have I ever typed a long reply, deleted all of it, and sent 'sounds good'.", note: "Ask who the message was for. That's usually the better story." },
      { card: "Never have I ever pretended my internet froze to leave a long call early.", note: "Works well with coworkers. Everyone has done it, and nobody wants to say how often." },
      { card: "Never have I ever gotten lost in a city I have lived in for years.", note: "Splits the table into people with a sense of direction and people who still use the map to get home." },
    ],
    faqs: [
      { question: "How many people do you need for Never Have I Ever?", answer: "Three or more, and there's no maximum since everyone answers at the same time. Two people can play, but with only one other hand to watch it turns into a conversation more than a game." },
      { question: "Is this version clean enough for a mixed group?", answer: "Yes. The 120 statements cover everyday slip-ups, phones, food, travel, work and mild dating mishaps, with nothing explicit. Anyone can put a finger down and pass on telling the story." },
      { question: "Does the phone keep score?", answer: "No. The phone only draws cards without repeating them. Fingers are the score, which is why someone arriving late can join with five up on the next card." },
      { question: "Can we play from a list instead of the game screen?", answer: "Yes. All 120 statements are on the Never Have I Ever questions page. One person reads from the list and everyone else keeps their hands up." },
    ],
    listTitle: "120 Never Have I Ever questions",
    listDescription: "Read 120 Never Have I Ever questions for friends and adults. Hold up five fingers, drop one for each statement you have done, and share the story behind it.",
  },
  "truth-or-dare": {
    name: "Truth or Dare",
    seoTitle: "Truth or Dare online: 60 truths and 60 dares",
    summary: "Play the Truth or Dare game online on one phone with 60 truth questions and 60 living-room dares. Pick a card on your turn, answer or act it out, or pass.",
    setup: [
      "Sit where everyone can see the person whose turn it is. Every dare is done in the room you're in, so there's nothing to move.",
      "Agree on one rule before the first card: anyone can tap Pass on any card, with no penalty and no explanation.",
    ],
    rules: [
      { title: "Choose Truth or Dare", text: "The player holding the phone taps Truth or Dare. They're two separate piles: 60 questions and 60 dares." },
      { title: "Read it to the room", text: "Read the card out loud, whether it asks what small thing makes you oddly competitive or dares you to pitch a cushion like a luxury sports car." },
      { title: "Answer, act or pass", text: "Answer honestly or do the dare, then tap Finish turn. If the card doesn't suit you, tap Pass instead. Either way, the phone goes to the next player." },
      { title: "Stop before the deck does", text: "Neither pile repeats until all 60 of its cards have come up. Stop when the energy dips, not when you run out." },
    ],
    tips: [
      { title: "Two truths, then a dare", text: "Some groups slide into truths only. A simple house rule fixes it: after two truths in a row, your next turn has to be a dare." },
      { title: "The room judges the dare", text: "Dares like the twenty-second cooking-show tutorial have no score. The group decides whether it counts, and a half-hearted attempt gets one retry." },
      { title: "Five seconds for a truth", text: "Questions like who in this room would be the worst roommate are funnier answered fast. Give people a few seconds, then let them answer or pass." },
      { title: "For two players, drop the turn order", text: "Couples can alternate turns and skip the circle. Most dares work fine with an audience of one, and the impressions get more honest." },
    ],
    examples: [
      { label: "Truth", card: "What is a chore you avoid until it becomes an actual emergency?", note: "A safe opener. Everyone has one, and the answers are oddly specific." },
      { label: "Truth", card: "Which person in this room would be the worst roommate, and why?", note: "Save it for when everyone knows each other. The 'and why' is the part people remember." },
      { label: "Dare", card: "Do your best impression of a GPS voice giving directions to the nearest bathroom.", note: "Short, silly and done from your seat. Good for the first dare of the night." },
      { label: "Dare", card: "Pretend you are a flight attendant giving safety instructions for sitting on this couch.", note: "Works best with a straight face. The group can ask for an encore." },
    ],
    faqs: [
      { question: "How many people can play Truth or Dare?", answer: "Two to twelve. With more than twelve the turn takes too long to come back around, so split into two circles or switch to Most Likely To, where everyone answers at once." },
      { question: "Are the dares OK to do indoors?", answer: "Yes. Every dare happens in the room you're in: impressions, short speeches, tongue twisters and quick mimes. None of them involve going outside, messaging anyone or touching other players." },
      { question: "What happens when someone taps Pass?", answer: "Nothing. The turn ends and the phone moves on. That card won't come up again until the rest of its pile has been drawn." },
      { question: "Can couples play this version?", answer: "Yes. Take turns choosing Truth or Dare. The cards skip anything explicit, so it plays as a relaxed date-night game rather than a spicy one." },
    ],
    listTitle: "120 Truth or Dare questions and dares",
    listDescription: "Browse 60 Truth or Dare truth questions and 60 living-room dares for friends and couples. Every prompt works in person with one phone and lets anyone pass.",
  },
  imposter: {
    name: "Imposter",
    seoTitle: "Imposter word game online for 3 to 12 players",
    summary: "Play the Imposter game online on one shared phone with 120 secret words. Everyone sees the word except one imposter, who has to bluff through the clues.",
    setup: [
      "Choose how many are playing, from 3 to 12, and tap Deal roles.",
      "Sit in the order you'll pass the phone. The screen calls players by number, so Player 1 is whoever holds it first: remember your seat.",
    ],
    rules: [
      { title: "Check your role in private", text: "Each player taps Show my role, reads it without letting anyone see, then taps Hide role and pass. Everyone gets the same secret word, such as Umbrella or Subway, except one player, who reads 'You are the imposter.'" },
      { title: "One clue each", text: "Go around the circle and say one word or a short phrase that fits the secret word. If the word is Lighthouse, 'coast' is a fair clue. 'Tall tower with a lamp on top' hands it to the imposter." },
      { title: "Talk it over and vote", text: "After one lap, or two if nobody is sure, discuss who sounded off. Then count to three and everyone points at their suspect." },
      { title: "Reveal", text: "Tap Reveal the imposter to see who it was and what the word was. Deal again gives the same group a new word and a new imposter. Change group size is there for when someone joins or leaves." },
    ],
    tips: [
      { title: "Clue for your side, not the imposter", text: "The imposter is listening for the word too. Pick clues that only make sense once you know it: for Hammock, 'between two trees' is safer than 'swinging bed'." },
      { title: "As the imposter, be vague and sure", text: "Clues like 'summer' or 'weekend' fit half the deck. Say yours without hesitating. Pausing gives you away faster than a weak clue." },
      { title: "Change who clues first", text: "Going first is brutal for the imposter, with no earlier clues to borrow from. Start each round with a different person, even though the phone numbering stays the same." },
      { title: "Give a caught imposter one guess", text: "A house rule worth trying: if the group votes out the imposter, they get one guess at the word before you reveal. A right answer steals the round." },
    ],
    examples: [
      { card: "Laundromat", note: "Fair clues: 'quarters', 'Sunday', 'waiting'. Too much: 'washing machines'." },
      { card: "Origami", note: "'Paper' gives it away. 'Crane' only lands if you already know the word, which makes it a good clue." },
      { card: "Firefly", note: "'Summer night' works for everyone, imposter included. Expect the imposter to say something like it." },
      { card: "Matinee", note: "Some players need a second to place this one. A vague clue might mean the imposter, or just someone who doesn't go to the theater." },
    ],
    faqs: [
      { question: "How many players do you need for Imposter?", answer: "At least 3 and up to 12. With three there are only two clues to compare, so four or more makes the vote more interesting." },
      { question: "Does the imposter get a hint or category?", answer: "No. In this version the imposter sees only 'You are the imposter', with no word, hint or category. They have to work it out from the clues said before their turn." },
      { question: "Can there be two imposters?", answer: "Not in the English version. Every round deals exactly one imposter, whatever the group size." },
      { question: "What if someone sees another player's screen?", answer: "Reload the page, choose the group size again and tap Deal roles. You get a new word and a new imposter, which is quicker than trying to play around it." },
    ],
    listTitle: "120 Imposter game words",
    listDescription: "Pick from 120 Imposter game words for an in-person group round. Tell everyone the secret word except the imposter, give one-word clues, and vote out loud.",
  },
  "most-likely-to": {
    name: "Most Likely To",
    seoTitle: "Most Likely To game online: 120 questions",
    summary: "Play the Most Likely To game online on one phone with 120 prompts for friends. Read a question aloud, run the three-second countdown, and point together.",
    setup: [
      "Sit or stand where everyone can see everyone else, since you answer by pointing. Nobody's name goes into the phone.",
      "One person holds the phone and reads. Pass it on after every card or keep one reader all night, whichever is quicker for your group.",
    ],
    rules: [
      { title: "Read the prompt", text: "Tap Draw first card and read it out, such as who is most likely to bring a spare charger for everyone." },
      { title: "Count down", text: "Tap Start countdown. For three seconds everyone thinks without pointing, so nobody can follow the first finger that goes up." },
      { title: "Point at once", text: "When the screen says Point now, everyone points at the same time. Pointing at yourself is allowed if the prompt fits you best." },
      { title: "Hear the verdict", text: "Whoever has the most fingers on them can accept it, protest, or ask the group for evidence. Then draw the next card." },
    ],
    tips: [
      { title: "Use the countdown every time", text: "Without it, the whole room points wherever the loudest person points. Three seconds is enough for everyone to commit to their own pick." },
      { title: "Ask for one piece of evidence", text: "When someone gets most of the fingers, let them ask why. One story from the group is plenty before moving on." },
      { title: "Better once people know each other", text: "This game runs on shared history. If half the room just met, start with Would You Rather or Imposter and save this one for later." },
      { title: "Keep a tally for a winner", text: "The phone doesn't score anything. If your group wants a result, one person keeps count of who collected the most fingers over ten cards." },
    ],
    examples: [
      { card: "Who's most likely to send a screenshot to the person it is about?", note: "Expect at least one person to point at themselves before anyone else moves." },
      { card: "Who's most likely to still have Christmas lights up in March?", note: "Usually unanimous. If it isn't, there's a second suspect worth asking about." },
      { card: "Who's most likely to apologize to a mannequin after bumping into it?", note: "Gentle enough for a first card, and nobody minds being picked." },
      { card: "Who's most likely to train for a marathon and sign up three weeks before race day?", note: "Fun when the group has a runner. Funnier when it doesn't." },
    ],
    faqs: [
      { question: "How many players do you need for Most Likely To?", answer: "Three at least: with two, every vote is between you and the other person. It gets better from five upward and has no maximum." },
      { question: "Can you vote for yourself?", answer: "Yes. If the prompt describes you better than anyone else in the room, point at yourself." },
      { question: "What happens if there's a tie?", answer: "The phone doesn't count fingers, so the group decides. A quick re-vote between the tied players settles it, or both of them take the card." },
      { question: "Are the questions mean?", answer: "No. The 120 prompts are about habits and quirks, like leaving cold tea in every room or forgetting to unmute on a call. None of them are about looks or who someone is dating." },
    ],
    listTitle: "120 Most Likely To questions",
    listDescription: "Use 120 funny Most Likely To questions for friends. Read a prompt aloud, count down from three, and point together at the person who fits it best.",
  },
} satisfies Record<string, EnglishGameCopy>;

export type EnglishGameSlug = keyof typeof gameCopy;

const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/** Every card of a deck as the game pages quote it. Would You Rather reads as a full question. */
export function englishCards(slug: EnglishGameSlug): readonly string[] {
  if (slug === "would-you-rather") return englishDecks[slug].map(([a, b]) => `Would you rather ${lowerFirst(a)} or ${lowerFirst(b)}?`);
  if (slug === "truth-or-dare") return [...englishDecks[slug].Truth, ...englishDecks[slug].Dare];
  return englishDecks[slug];
}

// Keep the Spanish game facts and the English short-form copy in one card model.
export function englishGame(slug: EnglishGameSlug, source: GameMeta, href: string): GameMeta {
  const { name, summary } = gameCopy[slug];
  return { ...source, art: source.slug, slug, name, summary, playPath: href, seo: { title: name + " online", description: summary, h1: name + " online" } };
}
