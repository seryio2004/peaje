import { ImageResponse } from "next/og";
import { GAMES } from "@/lib/games";

export const dynamic = "force-static";
// Colours: the «Verbena» tokens of app/globals.css (--bg, --ink, --card, --red-deep); ImageResponse cannot read CSS variables.
export function GET() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#0b2a30", color: "#fcebc8", padding: 70, alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ display: "flex", flexDirection: "column", width: 760 }}>
        <div style={{ display: "flex", color: "#f6bd2f", fontSize: 25, letterSpacing: 4 }}>EP-52 · JUEGOS PARA PREVIAS</div>
        <div style={{ display: "flex", fontSize: 108, fontWeight: 700, marginTop: 30 }}>EL PEAJE</div>
        <div style={{ display: "flex", fontSize: 36, marginTop: 20 }}>{GAMES.length} juegos de grupo.</div>
        <div style={{ display: "flex", fontSize: 36 }}>Un solo móvil.</div>
        <div style={{ display: "flex", color: "#f6bd2f", fontSize: 25, marginTop: 48 }}>Gratis · Sin registro · Sin descargas</div>
      </div>
      <div style={{ display: "flex", width: 205, height: 290, background: "#f6bd2f", color: "#b3200f", borderRadius: 16, alignItems: "center", justifyContent: "center", fontSize: 145, fontWeight: 700, transform: "rotate(9deg)" }}>A</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
