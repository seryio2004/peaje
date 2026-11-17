import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";

/**
 * Site typography («Neón de previa»). next/font self-hosts the files at build
 * time: visitors never request Google. Each font exposes a CSS variable used
 * by the tokens in globals.css (--font-display, --font-body, --font-mono).
 */
const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "800"], variable: "--font-display-face", display: "swap" });
const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body-face", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-mono-face", display: "swap" });

/** Put on <html> in every root layout. */
export const fontVariables = [display.variable, body.variable, mono.variable].join(" ");
