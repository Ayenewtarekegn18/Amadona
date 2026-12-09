"use client"

import { Toggle } from "@base-ui/react/toggle"
import { ToggleGroup } from "@base-ui/react/toggle-group"
import { Input } from "@base-ui/react/input"
import { Search } from "lucide-react"
import { LINES, type Line } from "@/lib/catalog"
import s from "./Catalog.module.css"

type Props = { line: Line | null; onLine: (l: Line | null) => void; query: string; onQuery: (q: string) => void; count: number }

// The bar that rides along the top of the list: one line at a time, a search, and how many lots are showing.
export function CatalogTools({ line, onLine, query, onQuery, count }: Props) {
  return (
    <div className={s.tools}>
      <div className={`wrap ${s.toolsRow}`}>
        <ToggleGroup
          className={s.lines} aria-label="Line" value={[line ?? "all"]}
          onValueChange={(v) => onLine(v[0] && v[0] !== "all" ? (v[0] as Line) : null)}
        >
          <Toggle className={s.chip} value="all">All</Toggle>
          {LINES.map((l) => <Toggle key={l.id} className={s.chip} value={l.id}>{l.label}</Toggle>)}
        </ToggleGroup>
        <label className={s.search}>
          <Search aria-hidden="true" />
          <span className="sr-only">Search the catalogue</span>
          <Input type="search" value={query} onValueChange={(v) => onQuery(String(v))} placeholder="Search by name, type or colour" />
        </label>
        <p className={`mono ${s.count}`} role="status">{count} {count === 1 ? "lot" : "lots"}</p>
      </div>
    </div>
  )
}
