import Link from "next/link";
import { meta } from "@/lib/games/concurso-de-disfraces/meta";
import { content } from "@/lib/games/concurso-de-disfraces/content";
import { getGame } from "@/lib/games";
import { editorialListLink, listLink, situationLink } from "@/lib/editorial-links";
import AdPlacement from "../../../ad-placement";
import GamePage, { gameMetadata } from "../../../games-shared/game-page";
import RelatedReading from "../../../games-shared/related-reading";
import CostumeContestGame from "./costume-contest-game";

export const metadata = gameMetadata(meta);

const reading = [
  situationLink("juegos-para-fiestas-en-casa"),
  ...listLink(getGame("en-la-frente")),
  editorialListLink("/palabras-para-mimica"),
];

export default function Page() {
  return <GamePage game={meta} content={content} editorial={<>
    <section className="content-section" aria-labelledby="despues-del-concurso">
      <h2 id="despues-del-concurso">A qué jugar después, sin quitarse el disfraz</h2>
      <p><Link prefetch={false} href="/juegos/en-la-frente/?pack=carnaval">En la frente con el pack Disfraces</Link> tiene 40 palabras, de «Pirata» a «Sábana con dos agujeros». Para sentarse un rato, <Link prefetch={false} href="/juegos/el-impostor/?pack=carnaval">El impostor de Carnaval</Link> reparte palabras como «Chirigota» o «Purpurina».</p>
    </section>
    <AdPlacement position="after-faq" />
    <RelatedReading title="Más ideas para la fiesta" links={reading} />
  </>}><CostumeContestGame /></GamePage>;
}
