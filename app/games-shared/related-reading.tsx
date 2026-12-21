import Link from "next/link";
import { useId } from "react";
import type { ReadingLink } from "@/lib/editorial-links";

export default function RelatedReading({ title, links, inGame = false }: {
  title: string;
  links: readonly ReadingLink[];
  inGame?: boolean;
}) {
  const id = useId();
  if (!links.length) return null;

  const Heading = inGame ? "h4" : "h2";
  return <nav className={inGame ? "gs-end-reading" : "content-section"} aria-labelledby={id}>
    <Heading id={id} className={inGame ? "gs-label" : undefined}>{title}</Heading>
    <ul className="gs-links">{links.map(({ href, label }) => <li key={href}>
      <Link prefetch={false} href={href}>{label}</Link>
    </li>)}</ul>
  </nav>;
}
