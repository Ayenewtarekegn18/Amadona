"use client"

import Link from "next/link"
import { Dialog } from "@base-ui/react/dialog"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import { Button } from "../_ui/Button"
import { NAV } from "@/lib/landing"
import s from "./SiteHeader.module.css"

// Phone menu: a full-screen sheet. base-ui handles focus trapping, Escape and returning focus.
export function MenuSheet() {
  const [open, setOpen] = useState(false)
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className={s.menuBtn} aria-label="Open menu"><Menu aria-hidden="true" /></Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Popup className={`ore ${s.sheet}`}>
          <div className={s.sheetHead}>
            <Dialog.Title className={s.sheetTitle}>Menu</Dialog.Title>
            <Dialog.Close className={s.menuBtn} aria-label="Close menu"><X aria-hidden="true" /></Dialog.Close>
          </div>
          <nav aria-label="Menu" className={s.sheetNav} onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
            {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
            <div className={s.sheetCta}><Button href="/contact" wide>Make an enquiry</Button></div>
          </nav>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
