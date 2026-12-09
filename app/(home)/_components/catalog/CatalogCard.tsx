"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import type { Lot } from "@/lib/catalog"
import s from "./Catalog.module.css"

// One lot: a cut plate with its photograph, number, name and line. The whole plate opens the detail panel.
export function CatalogCard({ lot, onOpen }: { lot: Lot; onOpen: () => void }) {
  return (
    <motion.li
      layout className={s.item} data-line={lot.line}
      initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <button type="button" className={s.card} onClick={onOpen} aria-haspopup="dialog">
        <span className={s.photo}>
          <Image src={lot.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 400px" />
        </span>
        <span className={s.meta}>
          <span className={`mono ${s.no}`}>{String(lot.id).padStart(2, "0")} · {lot.label}</span>
          <span className={s.name}>{lot.name}</span>
          <span className={s.sub}>{lot.color} · {lot.size}</span>
        </span>
      </button>
    </motion.li>
  )
}
