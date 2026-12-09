"use client"

import Image from "next/image"
import { motion, useTransform, type MotionValue } from "framer-motion"
import { ASK_LABEL, KIND_LABEL, type Featured } from "@/lib/landing"
import { ArrowRight } from "lucide-react"
import { useAsk } from "./AskContext"
import s from "./Featured.module.css"

type Props = {
  item: Featured; index: number; last: number; peak: number
  progress: MotionValue<number>; open: boolean; onOpen: () => void
}

// One plate. Its width follows the scroll: full when the scroll sits on it, narrow as it moves away.
export function FeaturedCard({ item, index, last, peak, progress, open, onOpen }: Props) {
  const { ask } = useAsk()
  const near = useTransform(progress, (p) => Math.max(0, 1 - Math.abs(p * last - index)))
  const grow = useTransform(near, (n) => 1 + (peak - 1) * n)
  const shown = useTransform(near, [0.55, 0.95], [0, 1])  // the words wait until the plate is nearly open
  const bodyId = `featured-${item.id}`
  return (
    <motion.li className={s.card} data-open={open} data-kind={item.kind} style={{ flexGrow: grow }}>
      <Image className={s.photo} src={item.img} alt={item.alt} fill sizes="(max-width: 900px) 100vw, 640px" />
      <button className={s.tab} type="button" aria-expanded={open} aria-controls={bodyId} onClick={onOpen} onFocus={onOpen}>
        <span className={s.no}>{String(index + 1).padStart(2, "0")}</span>
        <span className={s.name}>{item.name}</span>
      </button>
      <motion.div className={s.body} id={bodyId} hidden={!open} style={{ opacity: shown }}>
        <span className={`${s.kind} mono`}>{KIND_LABEL[item.kind]} · {item.form}</span>
        <h3>{item.name}</h3>
        <p>{item.line}</p>
        <dl className={s.plate}><dt>Origin</dt><dd>{item.origin}</dd></dl>
        <a className={s.ask} href="#enquire" onClick={() => ask(item.name)}>
          {ASK_LABEL[item.kind]} <ArrowRight aria-hidden="true" />
        </a>
      </motion.div>
    </motion.li>
  )
}
