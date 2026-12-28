import { drawGuide, twoTruthsGuide } from "./party-game-guides";
import type { GameMeta } from "../../games/types";
import { englishDecks } from "./decks";
import type { EnglishSituationSlug } from "./situations";

export const catalogCopy = {
  "/en/": {
    title: "Party games for one phone",
    description: "Play eleven free party games on one shared phone, from Would You Rather and Imposter to Heads Up, Forbidden Words and a drawing game.",
    intro: "Put one phone on the table and start playing with no accounts or downloads. Filter eleven group games by players, mood, and time, or open any game below.",
  },
  "/en/games/": {
    title: "Party games to play with friends",
    description: "Browse eleven free party games for one phone. Draw a secret word, give clues in Forbidden Words or Heads Up, or play a question game for two.",
    intro: "Choose a game by group size, mood and time, or scroll down to see all eleven. You only need one phone, even for teams and the drawing game.",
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
  listTitle: string | null;
  listDescription: string | null;
  /** Heading over the examples when the deck is not made of cards. */
  examplesTitle?: string;
  /** Group size of the English version when it differs from the Spanish game. */
  players?: GameMeta["players"];
  /** One sentence per occasion page, with the link text in the middle. */
  occasions?: readonly { slug: EnglishSituationSlug; before: string; link: string; after: string }[];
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
  "couples-questions": {
    name: "Couples Questions",
    seoTitle: "Couples questions game online: 120 questions",
    summary: "Play a couples questions game on one phone: 120 open questions in three levels, from icebreakers to date night, for 2 to 6 players taking turns.",
    setup: [
      "Choose how many are playing, from 2 to 6, and pick a level. Icebreakers suits a first date or friends of friends, Go Deeper suits people who already know the basics, and For Couples is written for two people who are together.",
      "Decide who goes first and sit in the order you'll pass the phone. The screen calls people Player 1, Player 2 and so on, so remember your number.",
      "Agree before the first card that anyone can skip a question without explaining why. There's a button for it, and nobody keeps score.",
    ],
    rules: [
      { title: "Draw a question", text: "Tap Draw first question. The screen shows whose turn it is and one open question, such as what's a food you refused to eat as a kid and now order on purpose." },
      { title: "Answer out loud", text: "The player named on screen answers. There's no time limit and no right answer, but a real example beats a one-word reply. When you're done, tap I've answered and hand the phone on." },
      { title: "Everyone answers the same card", text: "The question stays on screen until every player has answered it, then a new one comes out. With two of you, that means you both answer every card, and comparing the two answers is half the game." },
      { title: "Pass or skip", text: "Pass my turn lets one person sit a question out while the others still answer it. Skip question drops the card for everyone and draws a new one, starting with the next player." },
      { title: "Stop whenever you like", text: "Each new question starts with a different player, so nobody always goes first. Tap End game when you're done: the screen shows how many answers were said out loud and offers another round." },
    ],
    tips: [
      { title: "One follow-up, not five", text: "When an answer is interesting, anyone can ask one follow-up: when was that, or what happened next. Ask three in a row and it turns into a job interview." },
      { title: "Switch levels as the evening goes", text: "Icebreakers runs out of surprises after twenty minutes with someone you know well. End the game, pick Go Deeper, and start again. It takes two taps and the new level gets its own shuffled pile." },
      { title: "Keep For Couples for two", text: "The third level asks about us, like which of our dates you'd repeat exactly as it was. With friends in the room, stay on the first two levels and save it for later." },
      { title: "Valentine's Day without a reservation", text: "Staying in on February 14? Play For Couples after dinner. A question like big plan or quiet night in works better on the couch than over a crowded restaurant table." },
    ],
    examples: [
      { label: "Icebreakers", card: "What's a food you refused to eat as a kid and now order on purpose?", note: "Works with anyone, including people who met an hour ago. The answer usually comes with a story about a parent, and the next player tends to top it with their own." },
      { label: "Go Deeper", card: "What's a risk you didn't take that you still wonder about?", note: "Give people a moment before they answer. The first thing that comes to mind is rarely the real one, and a job someone turned down makes for a better story than a haircut." },
      { label: "For Couples", card: "What was the first thing you noticed about me, honestly?", note: "Both of you answer, one after the other. The two answers almost never match, and whoever goes second gets to react to the first." },
      { label: "For Couples", card: "What does a good Valentine's Day look like for you: big plan or quiet night in?", note: "Ask it in January rather than on the day. It saves a booking nobody wanted." },
    ],
    faqs: [
      { question: "How many people can play Couples Questions?", answer: "From 2 to 6. Everyone answers the same question in turn, so with six players one card can take a few minutes. That's fine for Icebreakers and Go Deeper, while For Couples is written for two." },
      { question: "Is it only for couples?", answer: "No. Icebreakers and Go Deeper work for friends, roommates, family or a first date. Only the third level, For Couples, assumes the people playing are together, with questions like which of our arguments you find funny now." },
      { question: "Do the questions repeat?", answer: "Not until you've seen all 40 in a level. Each level is its own shuffled pile, and a skipped question counts as seen. Reloading the page or changing level starts a fresh shuffle." },
      { question: "Does the game save our answers?", answer: "No. Nobody types anything into the phone and nothing is stored. The screen only counts how many answers were said out loud, and that number is gone when you close the tab." },
    ],
    listTitle: "120 couples questions to ask each other",
    listDescription: "Read 120 couples questions in three levels: icebreakers, deeper questions and ones written for two. Use them on a date night, a road trip or a first date.",
    examplesTitle: "Questions from the deck",
    occasions: [
      { slug: "couples-games-at-home", before: "For the rest of a night in, ", link: "couples games at home", after: " has three more games that work with two players and one phone." },
      { slug: "icebreaker-games", before: "With a group that has only just met, start on Icebreakers here, then move to one of the ", link: "icebreaker games for groups", after: ", where nobody has to talk about themselves." },
    ],
  },
  "five-second-rule": {
    name: "Name 3 in 5 Seconds",
    seoTitle: "5 second game online: name 3 things in 5 seconds",
    summary: "Play a 5 second game on one phone: a category appears, the clock starts, and you name three things before it hits zero. 120 categories for 2 to 10 players.",
    setup: [
      "Choose how many are playing, from 2 to 10, and how the game ends: first to 5, 10 or 15 points, or no limit if you'd rather stop when you feel like it.",
      "Pick the clock. Five seconds is the classic, 7 or 10 seconds is kinder for a first game. Sound and vibration at zero are on by default.",
      "Sit in the order you'll pass the phone. The scoreboard calls people Player 1, Player 2 and so on, so remember your number.",
    ],
    rules: [
      { title: "Start your turn", text: "The player named on screen taps Show category and start. The category and the clock appear together, so nobody gets a head start." },
      { title: "Name three", text: "Say three answers out loud before the clock hits zero. For Name 3 things you forget to pack, charger, toothbrush, socks counts. Stumbling is allowed, repeating yourself isn't: phone charger and laptop charger are one answer, not two." },
      { title: "The group judges", text: "Tap Got 3 if the group accepts the answers, or Missed if not. If all three are out after two seconds, tap Got 3 straight away. Each Got 3 is one point." },
      { title: "Missed categories bounce", text: "A missed category moves to the next player with a fresh clock, and nothing already said can be used again. Once every player has missed it, a new category comes out." },
      { title: "First to the target wins", text: "The game ends when someone reaches the points target. With no limit, tap End game here whenever you like and the leader wins, ties included. Play again keeps the same group and settings." },
    ],
    tips: [
      { title: "Obvious answers are fine", text: "Five seconds is too short to be clever. For Name 3 pizza toppings, pepperoni, mushrooms and cheese all count. The player hunting for something original is the one who runs out of time." },
      { title: "Settle borderline answers fast", text: "Does a houseplant count as a useless thing you still own? Vote by show of hands and move on. A minute of debate kills the pace of a game built on five-second turns." },
      { title: "Turn the screen to the group", text: "As soon as the category appears, the player on the clock should tilt the phone toward the others so the judges know what's being asked. The countdown is big enough to read from across a coffee table." },
      { title: "Warm up at 10 seconds", text: "If half the table has never played, start a short game at 10 seconds, then end it and switch to 5. Five seconds feels impossible until you've done it twice. With younger players at a family get-together, keep the whole game on 10 seconds, since the clock is the same for everyone at the table." },
    ],
    examples: [
      { card: "Name 3 things you forget to pack", note: "Everyone has an answer, so it makes a good first category. Charger and toothbrush come out in the first second, and the third answer is where people freeze." },
      { card: "Name 3 excuses for being late", note: "Fast for anyone who used one this week. Traffic and a dead alarm go first, so the player who bounces it in second place has to dig deeper. Expect the group to ask which one is really yours." },
      { card: "Name 3 things you'd hide before your parents visit", note: "Gets a laugh, and the answers give away more than the player planned. Better once everyone has warmed up with a few of the easy categories from the start of the deck." },
      { card: "Name 3 Valentine's Day gifts that would go badly", note: "Good for February. Kitchen appliances count, and so does a gym membership if the group agrees." },
    ],
    faqs: [
      { question: "How many people can play Name 3 in 5 Seconds?", answer: "From 2 to 10 on the scoreboard. For a bigger crowd, split into two teams, set the game to 2 players, and let each team send a different person to the phone every turn. Teammates can't help once the clock is running." },
      { question: "What counts as a valid answer?", answer: "Anything that fits the category, said before the clock runs out, that nobody has already used for that category. The group decides by majority, and the player on the clock doesn't vote." },
      { question: "Can we make the timer longer?", answer: "Yes. Choose 5, 7 or 10 seconds before you start. Ten works as a warm-up for new players, and five is the classic." },
      { question: "Do the categories repeat?", answer: "Not within a game until all 120 have come up. The deck is shuffled at the start of every game, and a bounced category stays on screen until someone gets it or everyone has missed it." },
    ],
    listTitle: "120 categories for the 5 second game",
    listDescription: "120 categories for the 5 second game, like Name 3 excuses for being late or Name 3 things you forget to pack. Read them aloud or play with the timer.",
    examplesTitle: "Categories from the deck",
    players: { min: 2, max: 10, ideal: [3, 8] },
    occasions: [
      { slug: "party-games-for-adults", before: "For longer games to play after a few rounds of this one, ", link: "party games for adults", after: " compares four of them for one phone." },
      { slug: "house-party-games", before: "Turns last five seconds, so it copes with people coming and going. The ", link: "house party games", after: " page has more games that late arrivals can join on the next card." },
    ],
  },
  "forbidden-words": {
    name: "Forbidden Words",
    seoTitle: "Forbidden Words online with 120 team cards",
    summary: "Describe an umbrella without saying rain, wet, open, handle or dry. Play Forbidden Words on one phone with 120 cards, a timer and a team scoreboard.",
    setup: [
      "Split into two to four teams with at least two people on each. Give each team a letter. If there are five of you, the pair can take turns giving clues while the team of three rotates through all three speakers.",
      "Seat the first speaker where one opponent can read over their shoulder. Everyone guessing should see the back of the phone. Check the window behind you, too. A dark window makes a surprisingly good mirror.",
      "Choose 45, 60 or 90 seconds per turn, then set the number of passes and rounds. For four people, two rounds give everyone one go at describing. Start with two passes each turn so a single awkward card won't eat the whole minute.",
    ],
    rules: [
      { title: "Give the phone to the speaker", text: "The handoff screen tells you which team goes next. Wait until the opponent checking your clues can see the screen, then tap Start turn. The clock starts as soon as the first card appears. Read the big word and scan all five words underneath before you say anything." },
      { title: "Talk your way around the list", text: "Get your teammates to say the big word. You can describe a situation or give a definition. Keep your hands still and leave out the answer itself, its parts and the five words below it. Spelling it out or giving the first letter would make this a very short game." },
      { title: "Mark each card as you go", text: "Tap Correct for a point when a teammate gets it. If the checker catches you saying a forbidden word, tap Foul. That costs one point even if someone guesses the answer a second later. Both buttons deal the next card straight away. The clock keeps running." },
      { title: "Pass while you still can", text: "Pass moves you on without changing the score. The number on the button tells you how many passes you have left this turn. At zero, stick with the card and try another clue. When time runs out, the unfinished card disappears and neither side gets a point for it." },
      { title: "Give every team the same number of turns", text: "Read the score, pass the phone and change speakers next time your team plays. Once every team has had a turn, the round is over. The highest score after the last round wins. A tie for first sends everyone into another full round until one team pulls ahead." },
    ],
    tips: [
      { title: "Start with the last time you used it", text: "For Suitcase, your first thought might be packing for a trip. Both pack and trip are off limits. Try the moment you get home instead. ‘Mine sits in the hallway for a week after I get back, still full of dirty socks.’" },
      { title: "Let the wrong guesses do some work", text: "If you hear ‘violin’ when you're after Guitar, the group is already in the right family. Say ‘Lower down against your body, and put the bow away.’ Starting over with a long description of a concert would throw away a good lead." },
      { title: "Agree on close calls before the clock starts", text: "Count ordinary plurals and verb endings as the same word. If the list says wheels, wheel is out too. Decide separately whether to accept local names for an answer. A group split between the US and the UK will want a ruling on elevator and lift." },
      { title: "Give the checker one job", text: "Have the checker say ‘foul’ and repeat the word they heard. The speaker can tap the button and carry on. Save the discussion about whether a particular hand movement was a clue for the break between turns." },
    ],
    examples: [
      { card: "Umbrella", note: "Avoid rain, wet, open, handle and dry. Try ‘I left mine on the bus. The last one I owned turned inside out in the wind.’ If they guess a jacket, tell them you hold this above your head." },
      { card: "Elevator", note: "Avoid floor, lift, button, up and stairs. ‘You stand in a small room with strangers, all facing the doors. A bell rings and somebody gets out.’ The strange bit is how everyone suddenly finds the numbers fascinating." },
      { card: "Popcorn", note: "Avoid movie, corn, butter, cinema and snack. ‘It comes in a striped bucket. You reach the bottom and find a handful of little hard kernels that nearly break your teeth.’" },
      { card: "Passport", note: "Avoid travel, photo, airport, country and stamp. ‘It's a little booklet with your date of birth. You check for it six times on the way to catch an international flight.’" },
    ],
    faqs: [
      { question: "Can a teammate say one of the forbidden words?", answer: "Yes. Only the speaker can commit a foul. Let the guessers call out anything they like. If someone guesses rain on the Umbrella card, resist the urge to say ‘Yes, when it rains.’ That would cost your team a point." },
      { question: "Can a team finish a turn below zero?", answer: "Yes. Two correct guesses and three fouls make minus one for the turn. Passes are free, so use one if the only clue you can think of contains a word on the list." },
      { question: "What if somebody walks in halfway through a turn?", answer: "Tap Pause to hide the card and stop the timer. When the checker and speaker are back in position, tap Resume. The same card comes back with the time you had left. End turn closes it for good." },
      { question: "Can we play with paper cards?", answer: "Yes. Open the full list and copy each bold word onto a slip with the five words underneath. Fold the slips, mix them in a bowl and give the checker a pencil to tally correct guesses and fouls. Use a kitchen timer for the turns." },
    ],
    listTitle: "120 Forbidden Words cards for teams",
    listDescription: "Copy 120 Forbidden Words cards onto paper or play on one phone. Each card pairs an answer with five words the clue giver has to avoid.",
    occasions: [
      { slug: "party-games-for-adults", before: "If the same two people keep giving the clues, try one of the ", link: "party games for adults", after: " where everyone answers at once." },
      { slug: "house-party-games", before: "Waiting for enough people to make two teams? The ", link: "house party games", after: " guide has games you can start while the others are on their way." },
    ],
  },
  "heads-up": {
    name: "Heads Up",
    seoTitle: "Heads Up online with 200 words for one phone",
    summary: "Hold the phone to your forehead and guess what your friends are acting out. Play Heads Up with 200 words in five packs, a timer and scores you can correct.",
    setup: [
      "Pick a spot with your back to a plain wall. Anyone giving clues should be able to read the screen above your eyebrows. If you can see your reflection in a TV across the room, swap seats with someone.",
      "Choose how many people will guess, from 3 to 20. The scoreboard uses numbers, so count off around the room starting with the first guesser. Everyone else gives clues. Pick one person near the phone to handle the buttons if you need them.",
      "Select one or more packs and choose 45, 60 or 90 seconds. Everyday objects makes a good first round. For a quieter game, choose Actions and habits and agree to act everything out in silence. Try tying an imaginary shoe before the first turn so everyone knows what to expect.",
    ],
    rules: [
      { title: "Get the screen out of sight", text: "Tap Start turn and hold the phone sideways against your forehead with the screen facing the group. You have three seconds to get it into position before the first word appears. If you need longer, ask someone to tap Cancel during the countdown and try again." },
      { title: "Give clues while one person guesses", text: "The group can describe the answer, act it out or make a sound unless you've agreed on a silent round. Leave out any part of the answer. For Dog walker, mime being dragged down the street by three invisible leashes. The person holding the phone calls out guesses." },
      { title: "Mark a hit or pass", text: "Tilt the screen down for Correct and up for Pass, then bring it back upright before the next word. Each correct answer earns one point. Pass as often as you like for free. If you're using touch, a friend taps the left half to pass or the right half to score." },
      { title: "Check the words together", text: "When the clock runs out, lower the phone and read through the answers. Tap any word you marked the wrong way to change its result. Check the total before you save it. A word still waiting for an answer when time runs out stays off the score sheet." },
      { title: "Pass the phone in number order", text: "Save the turn and hand the phone to the next player. A round ends when everyone has guessed once. You can keep playing to add to your scores or tap End game between turns. Highest total wins, and players with the same score share a place." },
    ],
    tips: [
      { title: "Give one person the first clue", text: "Three people shouting different things about a penguin is a lot to take in. Let the person to the guesser's left start each word. If the first clue draws a blank, everyone else can join in. Change the lead each time the phone moves." },
      { title: "Show what went wrong", text: "A straight mime of toast could be bread, breakfast or a sandwich. Wave the smoke away, then scrape an imaginary slice over the sink. Suddenly the guesser has a reason to put the word burnt in front of toast." },
      { title: "Use the pack as a hint", text: "With Jobs and roles alone, someone waving both arms might be an orchestra conductor. Mix in Animals and the same gesture could mean a bird. Start with a single pack if people keep getting the action right but naming the wrong thing." },
      { title: "Keep one finger near the edge", text: "If you're on button duty, reach for the bottom corner on your side of the screen. A hand across the middle covers the word for the rest of the group. Wait for the next word to appear before tapping again." },
    ],
    examplesTitle: "Words and phrases from the packs",
    examples: [
      { card: "Lost sock", note: "Hold up a single sock and search the inside of a washing machine. When the guesser says ‘laundry’, point at the bare foot that's still waiting for its partner." },
      { card: "Rolling pin", note: "Flatten some imaginary dough with both hands. If they guess pizza, keep your hands the same distance apart and ask what tool you'd use to get the base thin." },
      { card: "Lifeguard", note: "Shade your eyes and scan the pool from a tall chair. A sharp whistle and a pointed finger at someone running along the edge usually separate this job from swimming instructor." },
      { card: "Parallel parking", note: "Turn to look over your shoulder as you reverse. Straighten the wheel, look ahead and inch forward. Repeat the whole thing until the person giving directions starts looking worried." },
    ],
    faqs: [
      { question: "Can we play without motion access?", answer: "Yes. Leave tilt off and have someone tap Correct or Pass. If your browser asks for permission and you decline, both buttons still work. You can also prop a laptop facing the group, sit behind it and let a friend press the down arrow for Correct or the up arrow for Pass." },
      { question: "Does the guess have to match every word?", answer: "Decide before you start. We count ‘tying my shoes’ for Tying a shoe and ‘washing basket’ for Laundry basket. For Lost sock, just ‘sock’ leaves out the part that makes the clue interesting, so keep going." },
      { question: "What if a tilt records a pass by mistake?", answer: "Carry on with the next word. At the end of the turn, find the word marked Pass and tap it once. The total goes up by one. You can also take a point off the same way before you save the turn." },
      { question: "Will the same words come back next round?", answer: "The phone works through every word in the packs you picked before shuffling again. One pack gives you 40 entries and all five give you 200. Play again starts a fresh shuffle, so you might see something you guessed in the previous game." },
    ],
    listTitle: "200 Heads Up words in five packs",
    listDescription: "Browse 200 Heads Up words and phrases by theme. Pick a pack for a round of clues on one phone or copy your favorites onto slips of paper.",
    players: { min: 3, max: 20, ideal: [4, 10] },
    occasions: [
      { slug: "party-games-for-adults", before: "If you liked giving clues, look for Imposter in our ", link: "party games for adults", after: " guide. You get one clue each, and somebody has to bluff." },
      { slug: "icebreaker-games", before: "For a group still learning names, start with Animals. Nobody needs to know your life story to recognize a flamingo. The ", link: "icebreaker games", after: " guide has more ways to get strangers talking." },
    ],
  },
  "two-truths-and-a-lie": twoTruthsGuide,
  "draw-and-guess": drawGuide,
} satisfies Record<string, EnglishGameCopy>;

export type EnglishGameSlug = keyof typeof gameCopy;

const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/** Every card of a deck as the game pages quote it. Would You Rather reads as a full question. */
export function englishCards(slug: EnglishGameSlug): readonly string[] {
  if (slug === "would-you-rather") return englishDecks[slug].map(([a, b]) => `Would you rather ${lowerFirst(a)} or ${lowerFirst(b)}?`);
  if (slug === "truth-or-dare") return [...englishDecks[slug].Truth, ...englishDecks[slug].Dare];
  if (slug === "couples-questions") return Object.values(englishDecks[slug]).flat();
  if (slug === "heads-up") return englishDecks[slug].flatMap(pack => pack.palabras);
  if (slug === "forbidden-words") return englishDecks[slug].map(card => card.palabra);
  if (slug === "draw-and-guess" || slug === "two-truths-and-a-lie") return englishDecks[slug].map(item => item.texto);
  return englishDecks[slug];
}

// Keep the Spanish game facts and the English short-form copy in one card model.
export function englishGame(slug: EnglishGameSlug, source: GameMeta, href: string): GameMeta {
  const copy: EnglishGameCopy = gameCopy[slug];
  const { name, summary } = copy;
  return {
    ...source, art: source.slug, slug, name, summary, players: copy.players ?? source.players, playPath: href,
    seo: { title: name + " online", description: summary, h1: name + " online" },
  };
}
