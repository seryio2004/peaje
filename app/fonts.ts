import localFont from "next/font/local";
import "./font-files/fallbacks.css";

// Keep the same discrete CSS weights and Latin range as the Google stylesheet.
// Each family reuses one variable WOFF2 for all its configured weights.
const display = localFont({
  src: [
    { path: "./font-files/bricolage-grotesque-latin.woff2", weight: "600" },
    { path: "./font-files/bricolage-grotesque-latin.woff2", weight: "800" },
  ],
  variable: "--font-display-face",
  display: "swap",
  style: "normal",
  adjustFontFallback: false,
  fallback: ["Bricolage Grotesque Fallback"],
  declarations: [
    { prop: "font-stretch", value: "100%" },
    { prop: "unicode-range", value: "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD" },
  ],
});

const body = localFont({
  src: [
    { path: "./font-files/inter-latin.woff2", weight: "400" },
    { path: "./font-files/inter-latin.woff2", weight: "500" },
    { path: "./font-files/inter-latin.woff2", weight: "600" },
    { path: "./font-files/inter-latin.woff2", weight: "700" },
  ],
  variable: "--font-body-face",
  display: "swap",
  style: "normal",
  adjustFontFallback: false,
  fallback: ["Inter Fallback"],
  declarations: [
    { prop: "unicode-range", value: "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD" },
  ],
});

const mono = localFont({
  src: [
    { path: "./font-files/jetbrains-mono-latin.woff2", weight: "500" },
    { path: "./font-files/jetbrains-mono-latin.woff2", weight: "700" },
  ],
  variable: "--font-mono-face",
  display: "swap",
  style: "normal",
  adjustFontFallback: false,
  fallback: ["JetBrains Mono Fallback"],
  declarations: [
    { prop: "unicode-range", value: "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD" },
  ],
});

/** Put on <html> in every root layout. */
export const fontVariables = [display.variable, body.variable, mono.variable].join(" ");
