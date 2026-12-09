import { ImageResponse } from "next/og";
import { GAMES } from "@/lib/games";
import { loadShareFonts, SHARE_PALETTE as C } from "@/lib/og/share-card";

export const dynamic = "force-static";
export async function GET() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: C.bg, color: C.ink, fontFamily: "Overpass", fontWeight: 600, padding: 70, alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ display: "flex", flexDirection: "column", width: 760 }}>
        <div style={{ display: "flex", fontFamily: "Sansita", fontSize: 168, fontWeight: 800, lineHeight: 1 }}>El Peaje</div>
        <div style={{ display: "flex", fontSize: 52, lineHeight: 1.2, marginTop: 24 }}>{GAMES.length} juegos para previas.</div>
        <div style={{ display: "flex", fontSize: 52, lineHeight: 1.2 }}>Un solo móvil.</div>
        <div style={{ display: "flex", fontSize: 32, marginTop: 44 }}>Gratis · Sin registro · Sin descargas</div>
      </div>
      <div style={{ display: "flex", width: 205, height: 290, background: C.card, color: C.redDeep, fontFamily: "Sansita", borderRadius: 16, alignItems: "center", justifyContent: "center", fontSize: 145, fontWeight: 800, transform: "rotate(9deg)" }}>A</div>
    </div>,
    { width: 1200, height: 630, fonts: await loadShareFonts() },
  );
}
