import type { Metadata } from "next"
import { CatalogBrowser } from "../_components/catalog/CatalogBrowser"
import { CatalogHead } from "../_components/catalog/CatalogHead"

export const metadata: Metadata = {
  title: "Catalogue · Amadoniyas Gem and Mineral World",
  description: "Every gem, metal, industrial mineral and energy lot Amadoniyas can source from Ethiopia, with details and a way to ask for a quote.",
}

// The full catalogue: the opening tally, then every lot with filters and a detail panel.
export default function CatalogPage() {
  return (
    <>
      <CatalogHead />
      <CatalogBrowser />
    </>
  )
}
