"use client";

import { useEffect, useId, useState } from "react";
import type { ContentPack } from "@/lib/games/yo-nunca/packs";

export function useContentPack() {
  const [selection, setSelection] = useState<ContentPack | null>(null);
  useEffect(() => {
    const pack = new URLSearchParams(window.location.search).get("pack");
    // The exported page has no request URL. Read the initial pack once in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSelection(current => current ?? (pack === "navidad" ? "navidad" : "habitual"));
  }, []);
  return [selection ?? "habitual", setSelection, selection !== null] as const;
}

export function PackSelector({ value, onChange }: { value: ContentPack; onChange: (pack: ContentPack) => void }) {
  const id = useId();
  return <div className="gs-field">
    <label className="rec-label" htmlFor={id}>Pack</label>
    <select id={id} className="gs-select" value={value} onChange={event => onChange(event.currentTarget.value as ContentPack)}>
      <option value="habitual">Habitual</option>
      <option value="mixto">Añadir Navidad</option>
      <option value="navidad">Solo Navidad</option>
    </select>
  </div>;
}
