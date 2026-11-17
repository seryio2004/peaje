import { meta } from "@/lib/games/dimelo-sin-decirmelo/meta";
import { content } from "@/lib/games/dimelo-sin-decirmelo/content";
import GamePage, { gameMetadata } from "../../../games-shared/game-page";
import DimeloGame from "./dimelo-game";

export const metadata = gameMetadata(meta);

export default function Page() {
  return <GamePage game={meta} content={content}><DimeloGame /></GamePage>;
}
