import { meta } from "@/lib/games/tres-en-cinco/meta";
import { content } from "@/lib/games/tres-en-cinco/content";
import GamePage, { gameMetadata } from "../../../games-shared/game-page";
import TresEnCincoGame from "./tres-en-cinco-game";

export const metadata = gameMetadata(meta);

export default function Page() {
  return <GamePage game={meta} content={content}><TresEnCincoGame /></GamePage>;
}
