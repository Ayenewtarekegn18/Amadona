"use client"

import Image from "next/image"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { LOTS } from "@/lib/catalog"
import s from "./CatalogHead.module.css"

// Three columns of specimens, each drifting at its own pace as the page scrolls: a tray pulled from the drawer.
const COLUMNS = [[1, 10], [6, 5], [3, 11]].map((ids) => ids.map((id) => LOTS.find((l) => l.id === id)!))

export function CatalogMosaic() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const ys = [
    useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [30, -30]),
    useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [90, -90]),
    useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [50, -50]),
  ]
  return (
    <div ref={ref} className={s.mosaic} aria-hidden="true">
      {COLUMNS.map((col, i) => (
        <motion.div key={i} className={s.col} style={{ y: ys[i] }}>
          {col.map((lot) => (
            <div key={lot.id} className={`cut ${s.tile}`} data-line={lot.line}>
              <Image src={lot.image} alt="" fill sizes="(max-width: 900px) 33vw, 200px" />
              <span className="mono">{lot.name}</span>
            </div>
          ))}
        </motion.div>
      ))}
    </div>
  )
}
