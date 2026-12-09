"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, useMotionValueEvent, useScroll } from "framer-motion"
import { useState } from "react"
import { Button } from "../_ui/Button"
import { Mark } from "../_ui/Mark"
import { NAV } from "@/lib/landing"
import { MenuSheet } from "./MenuSheet"
import s from "./SiteHeader.module.css"

// Out of the way while you read down the page; back the moment you scroll up.
export function SiteHeader() {
  const { scrollY } = useScroll()
  const path = usePathname()
  const [hidden, setHidden] = useState(false)
  const [atTop, setAtTop] = useState(true)
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > 160 && y > prev)
    setAtTop(y < 8)
  })
  return (
    <motion.header
      className={s.top} data-top={atTop || undefined}
      animate={{ y: hidden ? "-100%" : "0%" }} transition={{ duration: 0.32, ease: [0.2, 0.7, 0.2, 1] }}
      onFocusCapture={() => setHidden(false)}
    >
      <div className={`wrap ${s.row}`}>
        <Link className="wordmark" href="/" aria-label="Amadoniyas, home"><Mark size={41} /><b>Amadoniyas</b></Link>
        <nav className={s.nav} aria-label="Main">
          {NAV.map((n) => <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}>{n.label}</Link>)}
        </nav>
        <div className={s.cta}><Button href="/contact" tone="steel">Make an enquiry</Button></div>
        <MenuSheet />
      </div>
    </motion.header>
  )
}
