import { meta } from "@/lib/games/quien-es-mas-probable/meta";
import { content } from "@/lib/games/quien-es-mas-probable/content";
import GamePage, { gameMetadata } from "../../../games-shared/game-page";
import QuienGame from "./quien-game";

export const metadata = gameMetadata(meta);

export default function Page() {
  return <GamePage game={meta} content={content} playZoneTitle="Juega ahora: preparad el dedo">
    <QuienGame />
  </GamePage>;
}
