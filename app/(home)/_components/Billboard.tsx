"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Mark } from "../_ui/Mark"
import s from "./SiteFooter.module.css"

// The sign-off: a brushed steel frame holding a bed of black rock. The molten cut line draws once as you arrive.
export function Billboard() {
  const reduced = useReducedMotion()
  return (
    <div className={s.board}>
      <div className={s.bed} />
      <svg className={s.cutline} viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
        <motion.path
          d="M40 30H900L970 100V370H100L30 300V40"
          initial={reduced ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.5 }} transition={{ duration: 1.8, ease: [0.2, 0.7, 0.2, 1] }}
        />
      </svg>
      <p className={s.boardH}>Every stone<br />names its ground.</p>
      <Mark size={48} className={s.boardMark} />
      <span className={`${s.tag} mono`}>Ore<br />Opal</span>
    </div>
  )
}
