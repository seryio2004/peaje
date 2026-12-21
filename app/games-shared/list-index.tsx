type IndexEntry = { id: string; title: string };

export default function ListIndex({ entries, title = "En esta lista", id = "indice-lista" }: {
  entries: readonly IndexEntry[];
  title?: string;
  id?: string;
}) {
  return <nav className="gs-list-index" id={id} aria-label={title}>
    <p>{title}</p>
    <ul className="gs-links">{entries.map(entry => <li key={entry.id}>
      <a href={`#${entry.id}`}>{entry.title}</a>
    </li>)}</ul>
  </nav>;
}

export function ListIndexBack({ id = "indice-lista" }: { id?: string }) {
  return <a className="gs-index-back" href={`#${id}`}>Volver al índice</a>;
}
