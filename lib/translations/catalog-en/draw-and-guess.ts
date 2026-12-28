import type { Difficulty, DrawWord, Theme } from "../../games/adivina-el-dibujo/logic";

export const levels: Record<Difficulty, string> = { facil: "Easy", media: "Medium", dificil: "Hard" };
export const topics: Record<Theme, string> = {
  objetos: "Household objects", acciones: "Actions", lugares: "Places", expresiones: "Sayings", cultura: "Arts and entertainment",
};

function pack(dificultad: Difficulty, tema: Theme, words: string[]): DrawWord[] {
  return words.map(texto => ({ texto, dificultad, tema }));
}

export const drawingWords: readonly DrawWord[] = [
  ...pack("facil", "objetos", [
    "Toothbrush", "Umbrella", "Frying pan", "Pillow", "Key", "Lamp",
    "Scissors", "Spoon", "Chair", "Clock", "Sock", "Ladder",
  ]),
  ...pack("facil", "acciones", [
    "Swimming", "Running", "Sleeping", "Crying", "Dancing", "Fishing",
    "Skiing", "Waving", "Clapping", "Kicking a ball", "Eating pizza", "Flying a kite",
  ]),
  ...pack("facil", "lugares", [
    "Beach", "Farm", "Castle", "Island", "Zoo", "School",
    "Playground", "Airport", "Campsite", "Bakery", "Bridge", "Swimming pool",
  ]),
  ...pack("facil", "expresiones", [
    "A piece of cake", "Raining cats and dogs", "A fish out of water", "On thin ice", "Two peas in a pod", "Time flies",
    "A broken heart", "A night owl", "As busy as a bee", "A couch potato", "An open book", "A black sheep",
  ]),
  ...pack("facil", "cultura", [
    "Guitar", "Drum kit", "Circus tent", "Magic wand", "Piano", "Microphone",
    "Ballet shoes", "Movie camera", "Puppet", "Paintbrush", "Clown", "Trumpet",
  ]),
  ...pack("media", "objetos", [
    "Rolling pin", "Vacuum cleaner", "Doorbell", "Alarm clock", "Watering can", "Coat hanger",
    "Dustpan", "Washing machine", "Ceiling fan", "Hair dryer", "Ironing board", "Lunch box",
  ]),
  ...pack("media", "acciones", [
    "Walking a dog", "Blowing out candles", "Missing the bus", "Taking a selfie", "Making pancakes", "Tying shoelaces",
    "Building a snowman", "Walking a tightrope", "Changing a tyre", "Wrapping a present", "Raking leaves", "Feeding ducks",
  ]),
  ...pack("media", "lugares", [
    "Lighthouse", "Train station", "Ski resort", "Bowling alley", "Treehouse", "Art gallery",
    "Pet shop", "Fire station", "Ice rink", "Hair salon", "Bus stop", "Water park",
  ]),
  ...pack("media", "expresiones", [
    "Spill the beans", "Break the ice", "Head in the clouds", "A storm in a teacup", "Under the weather", "A drop in the ocean",
    "Hold your horses", "Let the cat out of the bag", "The elephant in the room", "Hit the nail on the head", "A bed of roses", "When pigs fly",
  ]),
  ...pack("media", "cultura", [
    "Rock concert", "Shadow puppet", "Red carpet", "Self-portrait", "Treasure map", "Karaoke",
    "Marching band", "Fairy tale", "Drum solo", "Street artist", "Movie premiere", "Talent show",
  ]),
  ...pack("dificil", "objetos", [
    "Smoke detector", "Pencil sharpener", "Garlic press", "Tape measure", "Hot water bottle", "Extension cord",
    "Remote control", "Sewing machine", "Shower curtain", "Cheese grater", "Kitchen scales", "Recycling bin",
  ]),
  ...pack("dificil", "acciones", [
    "Sleepwalking", "Parallel parking", "Losing a contact lens", "Photobombing", "Skipping stones", "Holding your breath",
    "Getting locked out", "Chasing your own shadow", "Giving a piggyback ride", "Untangling headphones", "Eavesdropping", "Catching a falling glass",
  ]),
  ...pack("dificil", "lugares", [
    "Lost and found", "Airport security", "Drive-in cinema", "Recording studio", "Escape room", "Border crossing",
    "Observatory", "Backstage", "Weather station", "Flea market", "Voting booth", "Departure lounge",
  ]),
  ...pack("dificil", "expresiones", [
    "Barking up the wrong tree", "A needle in a haystack", "The last straw", "Cost an arm and a leg", "Get cold feet", "Read between the lines",
    "A wolf in sheep's clothing", "The ball is in your court", "A blessing in disguise", "Miss the boat", "Beat around the bush", "Burn the candle at both ends",
  ]),
  ...pack("dificil", "cultura", [
    "Standing ovation", "Silent film", "Plot twist", "Orchestra conductor", "Dress rehearsal", "Slow motion",
    "Stunt double", "Stop-motion animation", "Optical illusion", "Time travel", "Film credits", "Magic trick",
  ]),
];
