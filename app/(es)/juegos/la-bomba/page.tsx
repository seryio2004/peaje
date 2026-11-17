import { meta } from "@/lib/games/la-bomba/meta";
import { content } from "@/lib/games/la-bomba/content";
import GamePage, { gameMetadata } from "../../../games-shared/game-page";
import LaBombaGame from "./la-bomba-game";

export const metadata = gameMetadata(meta);

export default function Page() {
  return <GamePage game={meta} content={content}><LaBombaGame /></GamePage>;
}
