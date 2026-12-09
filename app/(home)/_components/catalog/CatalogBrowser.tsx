"use client"

import { AnimatePresence, MotionConfig } from "framer-motion"
import { useMemo, useState } from "react"
import { findLots, type Line, type Lot } from "@/lib/catalog"
import { CatalogCard } from "./CatalogCard"
import { CatalogDialog } from "./CatalogDialog"
import { CatalogTools } from "./CatalogTools"
import s from "./Catalog.module.css"

// Every lot, filtered by line and by a search, with a detail panel for the one you open.
export function CatalogBrowser() {
  const [line, setLine] = useState<Line | null>(null)
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState<Lot | null>(null)
  const lots = useMemo(() => findLots(line, query), [line, query])
  const clear = () => { setLine(null); setQuery("") }

  return (
    <MotionConfig reducedMotion="user">
      <section className={`ground-ash ${s.browse}`} aria-labelledby="lots-h">
        <h2 id="lots-h" className="sr-only">Lots</h2>
        <CatalogTools line={line} onLine={setLine} query={query} onQuery={setQuery} count={lots.length} />
        <div className="wrap">
          {lots.length ? (
            <ul className={s.grid}>
              <AnimatePresence mode="popLayout" initial={false}>
                {lots.map((lot) => <CatalogCard key={lot.id} lot={lot} onOpen={() => setOpen(lot)} />)}
              </AnimatePresence>
            </ul>
          ) : (
            <div className={s.empty}>
              <p>Nothing in the catalogue matches “{query}”{line ? " in this line" : ""}.</p>
              <button type="button" className="link" onClick={clear}>Show every lot</button>
            </div>
          )}
        </div>
        <CatalogDialog lot={open} onClose={() => setOpen(null)} />
      </section>
    </MotionConfig>
  )
}
