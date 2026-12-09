"use client"

import { motion, useReducedMotion } from "framer-motion"
import s from "./Hero.module.css"

const LINES = [
  { key: "l1", cls: s.l1, body: "From Welo" },
  { key: "l2", cls: s.l2, body: <><span className="precious">opal</span> to</> },
  { key: "l3", cls: s.l3, body: "Danakil potash" },
]

// Three lines rise in once on load. The middle line sits in front of the stone; the others pass behind it.
export function HeroTitle() {
  const reduced = useReducedMotion()
  return (
    <h1 id="hero-h" className={s.title}>
      {LINES.map((l, i) => (
        <motion.span
          key={l.key}
          className={l.cls}
          initial={reduced ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1], delay: 0.1 + i * 0.09 }}
        >
          {l.body}{" "}
        </motion.span>
      ))}
    </h1>
  )
}
