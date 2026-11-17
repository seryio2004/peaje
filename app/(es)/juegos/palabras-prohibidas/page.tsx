import { meta } from "@/lib/games/palabras-prohibidas/meta";
import { content } from "@/lib/games/palabras-prohibidas/content";
import GamePage, { gameMetadata } from "../../../games-shared/game-page";
import PalabrasProhibidasGame from "./palabras-prohibidas-game";

export const metadata = gameMetadata(meta);

export default function Page() {
  return <GamePage game={meta} content={content}><PalabrasProhibidasGame /></GamePage>;
}
