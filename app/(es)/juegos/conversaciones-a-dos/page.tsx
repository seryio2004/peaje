import { meta } from "@/lib/games/conversaciones-a-dos/meta";
import { content } from "@/lib/games/conversaciones-a-dos/content";
import GamePage, { gameMetadata } from "../../../games-shared/game-page";
import ConversationGame from "./conversation-game";

export const metadata = gameMetadata(meta);

export default function Page() {
  return <GamePage game={meta} content={content}><ConversationGame /></GamePage>;
}
