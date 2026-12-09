// Content for the landing page. The full collection lives on /catalog; these are the five we lead with.
export type Kind = "gem" | "mineral" | "energy"

export type Featured = {
  id: string; kind: Kind; name: string; origin: string; img: string; alt: string; line: string; form: string
}

export const FEATURED: Featured[] = [
  { id: "opal", kind: "gem", name: "Welo opal", origin: "Welo, Amhara", form: "Rough", img: "/brand/opal-welo-rough.jpg", alt: "A rough Welo opal glowing blue and orange against a dark background", line: "Crystal opal with bright play-of-colour across the whole face." },
  { id: "emerald", kind: "gem", name: "Emerald", origin: "Origin to confirm", form: "Rough crystal", img: "/brand/emerald.jpg", alt: "A green emerald crystal set in white calcite", line: "Vivid green crystal with good clarity, sold by the gram." },
  { id: "sapphire", kind: "gem", name: "Sapphire", origin: "Origin to confirm", form: "Faceted", img: "/brand/sapphire.jpg", alt: "Faceted blue pear-cut sapphire", line: "Deep ocean blue, cut and ready to set." },
  { id: "tantalum", kind: "mineral", name: "Tantalum", origin: "Kenticha, Guji", form: "Ore", img: "/brand/tantalite.jpg", alt: "Dark tantalite crystals running through pale pegmatite", line: "Ore for capacitors and high-temperature alloys." },
  { id: "potash", kind: "mineral", name: "Potash", origin: "Danakil, Afar", form: "Bulk granules", img: "/brand/potash.jpg", alt: "Red potash granules in a heap", line: "Fertiliser-grade potash from below sea level, in bulk lots." },
]

export const KIND_LABEL: Record<Kind, string> = { gem: "Gem", mineral: "Mineral", energy: "Energy" }
export const ASK_LABEL: Record<Kind, string> = { gem: "Ask about this stone", mineral: "Ask about this ore", energy: "Ask about this lot" }

export const PLACES = [
  { id: "welo", name: "Welo, Amhara", yields: "Opal", img: "/brand/opal-fire.jpg", alt: "Close-up of Ethiopian opal, green and blue fire across its face", text: "Precious opal from the volcanic highlands, known for bright play-of-colour." },
  { id: "danakil", name: "Danakil, Afar", yields: "Potash · salt", img: "/brand/danakil-salt.jpg", alt: "Workers cutting salt slabs on the flats of the Danakil Depression", text: "One of the largest potash basins in the world, below sea level in the Afar region." },
  { id: "kenticha", name: "Kenticha, Guji", yields: "Tantalum · lithium", img: "/brand/kenticha-ore.jpg", alt: "A hand-held slab of quartz veined with dark coltan ore", text: "A pegmatite field in southern Oromia, worked for tantalum, with lithium alongside." },
]

export const STEPS = [
  { title: "You tell us", text: "The stone or mineral, the grade and the quantity you need." },
  { title: "We match it", text: "We find the source, the form and a price that fits." },
  { title: "You see a sample", text: "Photographs first, then a physical sample when you ask." },
  { title: "We ship it", text: "With the export paperwork the shipment needs." },
]

export const NAV = [
  { href: "/catalog", label: "Catalogue" },
  { href: "/#origin", label: "Origins" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

// Photographs from Wikimedia Commons that ask for credit. The textures (ambientCG) and the hero opal need none.
export const CREDITS = "Photos: D. Descouens, L. Darski, F. Losada (CC BY-SA), J. St. John (CC BY), via Wikimedia Commons"
