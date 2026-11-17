import { DIAL_CX, DIAL_CY, DIAL_R, dialPoint, needleRotation, scoringZones, wedgePath, type Scale } from "@/lib/games/en-la-onda/logic";
import styles from "./en-la-onda.module.css";

const ZONE_LABEL_RADIUS = 72;
const ZONE_LABEL_OFFSETS: Record<number, readonly number[]> = { 4: [0], 3: [-6, 6], 2: [-12, 12] };

/**
 * Semicircular dial. Draws the target zones only when `target` is given, so the
 * secret is not in the DOM while the group guesses. Decorative for screen
 * readers: the surrounding text and the slider carry the information.
 */
export default function Dial({ scale, target = null, needle = null, animateTarget = false }: {
  scale: Pick<Scale, "izquierda" | "derecha">;
  target?: number | null;
  needle?: number | null;
  /** Play the reveal animation for the zones. */
  animateTarget?: boolean;
}) {
  const background = wedgePath(0, 100);
  return <figure className={styles.dial}>
    <svg viewBox="0 0 200 108" aria-hidden="true" focusable="false">
      {background && <path d={background} className={styles.dialFace} />}
      {target !== null && <g className={styles.zones} data-animate={animateTarget}>
        {scoringZones(target).map(zone => zone.path && <path key={zone.points} d={zone.path} className={styles.zone} data-points={zone.points} />)}
        {Object.entries(ZONE_LABEL_OFFSETS).flatMap(([points, offsets]) => offsets.map(offset => {
          const value = target + offset;
          if (value < 1 || value > 99) return null;
          const point = dialPoint(value, ZONE_LABEL_RADIUS);
          return <text key={points + ":" + offset} x={point.x} y={point.y} className={styles.zoneLabel} data-points={points} textAnchor="middle" dominantBaseline="middle">{points}</text>;
        }))}
      </g>}
      <path d={`M${DIAL_CX - DIAL_R} ${DIAL_CY}A${DIAL_R} ${DIAL_R} 0 0 1 ${DIAL_CX + DIAL_R} ${DIAL_CY}`} className={styles.dialRim} />
      {needle !== null && <g className={styles.needle} style={{ transform: `rotate(${needleRotation(needle)}deg)` }}>
        <line x1={DIAL_CX} y1={DIAL_CY} x2={DIAL_CX + DIAL_R - 6} y2={DIAL_CY} />
      </g>}
      <circle cx={DIAL_CX} cy={DIAL_CY} r="7" className={styles.hub} />
    </svg>
    <figcaption className={styles.ends}>
      <span>← {scale.izquierda}</span>
      <span>{scale.derecha} →</span>
    </figcaption>
  </figure>;
}
