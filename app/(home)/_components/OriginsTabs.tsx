"use client"

import Image from "next/image"
import { Tabs } from "@base-ui/react/tabs"
import { useMotionValueEvent } from "framer-motion"
import { useState } from "react"
import { PLACES } from "@/lib/landing"
import { usePin } from "../_ui/Pin"
import s from "./Origins.module.css"

const LAST = PLACES.length - 1

// Scroll position picks the place and its photograph wipes up over the last; choosing a place scrolls to it.
export function OriginsTabs() {
  const { progress, go } = usePin()
  const [place, setPlace] = useState(0)
  useMotionValueEvent(progress, "change", (p) => setPlace(Math.round(p * LAST)))

  return (
    <Tabs.Root className={s.grid} value={place} onValueChange={(v) => go(Number(v) / LAST)}>
      <div className={`${s.frame} cut cut-l`}>
        {PLACES.map((p, i) => (
          <Tabs.Panel key={p.id} value={i} keepMounted className={s.panel}>
            <Image src={p.img} alt={p.alt} fill sizes="(max-width: 900px) 100vw, 60vw" className={s.photo} />
          </Tabs.Panel>
        ))}
      </div>
      <Tabs.List className={s.places} activateOnFocus aria-label="Places">
        {PLACES.map((p, i) => (
          <Tabs.Tab key={p.id} value={i} className={s.place}>
            <span className={s.row}><h3>{p.name}</h3><span className="mono">{p.yields}</span></span>
            <span className={s.text}>{p.text}</span>
          </Tabs.Tab>
        ))}
      </Tabs.List>
    </Tabs.Root>
  )
}
