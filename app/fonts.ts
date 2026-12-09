import localFont from "next/font/local";
import "./font-files/fallbacks.css";

// Latin subsets bundled with the site (OFL): the build never asks Google for anything.
// How they were cut, and why their vertical metrics differ from the originals: lib/og/fonts/README.md.
// next/font only accepts literals here, so the Latin range is written twice.

/** Sansita: cut like a hand-painted fair sign. Titles and the word in play. It only comes in this weight. */
const display = localFont({
  src: [{ path: "./font-files/sansita-800-latin.woff2", weight: "800" }],
  variable: "--font-display-face",
  display: "swap",
  style: "normal",
  adjustFontFallback: false,
  fallback: ["Sansita Fallback"],
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF,U+0131,U+0152-0153,U+0178,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+1E9E,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+FEFF,U+FFFD" }],
});

/** Overpass: drawn from Highway Gothic, the motorway sign alphabet. Everything else. */
const body = localFont({
  src: [{ path: "./font-files/overpass-latin.woff2", weight: "400 800" }],
  variable: "--font-body-face",
  display: "swap",
  style: "normal",
  adjustFontFallback: false,
  fallback: ["Overpass Fallback"],
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF,U+0131,U+0152-0153,U+0178,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+1E9E,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+FEFF,U+FFFD" }],
});

/** Put on <html> in every root layout. */
export const fontVariables = [display.variable, body.variable].join(" ");
