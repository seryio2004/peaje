import { content } from "@/lib/games/amigo-invisible/content";
import { meta } from "@/lib/games/amigo-invisible/meta";
import GamePage, { gameMetadata } from "../../../games-shared/game-page";
import AmigoInvisibleGame from "./amigo-invisible-game";

export const metadata = gameMetadata(meta);

export default function Page() {
  return (
    <GamePage game={meta} content={content} playZoneTitle="Preparad vuestro sorteo">
      <AmigoInvisibleGame />
    </GamePage>
  );
}
