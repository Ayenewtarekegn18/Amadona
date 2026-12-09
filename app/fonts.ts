import { Big_Shoulders_Display, Big_Shoulders_Stencil_Display, Instrument_Serif, Inter_Tight, JetBrains_Mono, Raleway } from "next/font/google"

// Raleway stays for the older inner pages; the rest are the Ore & Opal brand faces.
const raleway = Raleway({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-raleway", display: "swap" })
const display = Big_Shoulders_Display({ subsets: ["latin"], weight: ["700", "800"], variable: "--f-display", display: "swap" })
const stencil = Big_Shoulders_Stencil_Display({ subsets: ["latin"], weight: ["800"], variable: "--f-stencil", display: "swap" })
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic"], variable: "--f-serif", display: "swap" })
const text = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-text", display: "swap" })
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono", display: "swap" })

export const fontVariables = [raleway, display, stencil, serif, text, mono].map((f) => f.variable).join(" ")
