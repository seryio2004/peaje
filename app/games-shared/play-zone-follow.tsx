"use client";
import { useEffect } from "react";

const visible = (element: Element) => element.getClientRects().length > 0;

/**
 * Keeps the play zone in view on phones. After a tap on the zone's main action
 * (a red `.primary-button`), the game usually swaps its screen; if the new
 * screen starts above the viewport, or its next main action ends below it, the
 * zone's top is brought back under the sticky header. Taps on settings, chips
 * or answer pairs never scroll. Renders nothing.
 *
 * @example <section id="jugar">…<PlayZoneFollow zoneId="jugar" /></section>
 */
export default function PlayZoneFollow({ zoneId }: { zoneId: string }) {
  useEffect(() => {
    const zone = document.getElementById(zoneId);
    if (!zone) return;
    const onClick = (event: MouseEvent) => {
      const button = event.target instanceof Element ? event.target.closest("button.primary-button") : null;
      if (!button || !zone.contains(button)) return;
      // Our listener runs before React's root listener: wait for the new screen to be painted.
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (document.fullscreenElement) return;
        const headerBottom = document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0;
        const action = Array.from(zone.querySelectorAll(".primary-button")).find(visible);
        const startsAbove = zone.getBoundingClientRect().top < headerBottom - 1;
        const actionBelow = !!action && action.getBoundingClientRect().bottom > window.innerHeight;
        if (startsAbove || actionBelow) zone.scrollIntoView({ block: "start" });
      }));
    };
    zone.addEventListener("click", onClick);
    return () => zone.removeEventListener("click", onClick);
  }, [zoneId]);
  return null;
}
