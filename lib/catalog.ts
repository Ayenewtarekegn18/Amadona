import { gemstones, type Gemstone } from "./gemstoneData"

// The catalogue sorted into the four lines buyers ask for. The listings themselves live in gemstoneData.
export type Line = "gems" | "metals" | "industrial" | "energy"

export const LINES: { id: Line; label: string }[] = [
  { id: "gems", label: "Gems" },
  { id: "metals", label: "Metals" },
  { id: "industrial", label: "Industrial" },
  { id: "energy", label: "Energy" },
]

const LINE_OF: Record<string, Line> = {
  Emerald: "gems", Ruby: "gems", Sapphire: "gems", Tourmaline: "gems", Opal: "gems",
  Gold: "metals", Silver: "metals", Iron: "metals", Copper: "metals", Tantalum: "metals", Lithium: "metals",
  Granite: "industrial", Basalt: "industrial", Potash: "industrial", Phosphate: "industrial", Gypsum: "industrial", Limestone: "industrial",
  Coal: "energy", Oil: "energy",
}

export type Lot = Gemstone & { line: Line; label: string }

export const LOTS: Lot[] = gemstones.map((g) => {
  const line = LINE_OF[g.type] ?? "industrial"
  return { ...g, line, label: LINES.find((l) => l.id === line)!.label }
})

// Lots in a line (or all of them) whose name or type contains the query.
export function findLots(line: Line | null, query: string) {
  const q = query.trim().toLowerCase()
  return LOTS.filter((l) => (!line || l.line === line) && (!q || `${l.name} ${l.type} ${l.color}`.toLowerCase().includes(q)))
}

export const countIn = (line: Line) => LOTS.filter((l) => l.line === line).length
