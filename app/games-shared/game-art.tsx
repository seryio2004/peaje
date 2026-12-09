/**
 * The site's own drawing for a game: public/images/juegos/<slug>.svg, 4:3.
 * Decorative next to the game's name, so alt is empty unless a caller gives one.
 */
export default function GameArt({ slug, className, alt = "", eager = false }: { slug: string; className?: string; alt?: string; eager?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element -- static SVG in a static export: nothing to optimise
  return <img className={className ? "game-art " + className : "game-art"} src={`/images/juegos/${slug}.svg`} alt={alt} width={800} height={600} loading={eager ? "eager" : "lazy"} decoding="async" />;
}
