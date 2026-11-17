import { meta } from "@/lib/games/yo-nunca/meta";
import { content } from "@/lib/games/yo-nunca/content";
import GamePage, { gameMetadata } from "../../../games-shared/game-page";
import YoNuncaGame from "./yo-nunca-game";

export const metadata = gameMetadata(meta);

export default function Page() {
  return <GamePage game={meta} content={content} playZoneTitle="Juega ahora: sale la primera frase">
    <YoNuncaGame />
  </GamePage>;
}
