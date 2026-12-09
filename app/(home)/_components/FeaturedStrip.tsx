"use client"

import { useMotionValueEvent } from "framer-motion"
import { useEffect, useState } from "react"
import { FEATURED } from "@/lib/landing"
import { usePin } from "../_ui/Pin"
import { FeaturedCard } from "./FeaturedCard"
import s from "./Featured.module.css"

const LAST = FEATURED.length - 1

// The strip itself: scroll position picks the open plate; a click or focus on a plate scrolls to it.
export function FeaturedStrip() {
  const { progress, go } = usePin()
  const [open, setOpen] = useState(0)
  const [peak, setPeak] = useState(4.6)

  useMotionValueEvent(progress, "change", (p) => setOpen(Math.round(p * LAST)))
  useEffect(() => {
    const mq = matchMedia("(max-width: 900px)")
    const fit = () => setPeak(mq.matches ? 9 : 4.6)
    fit()
    mq.addEventListener("change", fit)
    return () => mq.removeEventListener("change", fit)
  }, [])

  return (
    <>
      <ul className={s.strip}>
        {FEATURED.map((f, i) => (
          <FeaturedCard
            key={f.id} item={f} index={i} last={LAST} peak={peak} progress={progress}
            open={open === i} onOpen={() => open !== i && go(i / LAST)}
          />
        ))}
      </ul>
      <p className={`${s.count} mono`} aria-hidden="true">
        {String(open + 1).padStart(2, "0")} / {String(FEATURED.length).padStart(2, "0")} · scroll
      </p>
    </>
  )
}
