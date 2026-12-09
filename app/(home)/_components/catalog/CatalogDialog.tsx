"use client"

import Image from "next/image"
import { Dialog } from "@base-ui/react/dialog"
import { X } from "lucide-react"
import { useRef } from "react"
import type { Lot } from "@/lib/catalog"
import { Button } from "../../_ui/Button"
import s from "./Catalog.module.css"

// The detail panel for one lot. It keeps showing the last lot while it closes, so the exit isn't blank.
export function CatalogDialog({ lot, onClose }: { lot: Lot | null; onClose: () => void }) {
  const last = useRef<Lot | null>(null)
  if (lot) last.current = lot
  const shown = lot ?? last.current

  return (
    <Dialog.Root open={!!lot} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Backdrop className={s.backdrop} />
        <Dialog.Popup className={`ore ${s.panel}`}>
          {shown && (
            <>
              <div className={s.panelPhoto}>
                <Image src={shown.image} alt={`${shown.name}, ${shown.description.toLowerCase()}`} fill sizes="(max-width: 800px) 100vw, 480px" />
              </div>
              <div className={s.panelBody}>
                <p className={`mono ${s.no}`}>{String(shown.id).padStart(2, "0")} · {shown.label}</p>
                <Dialog.Title className={s.panelTitle}>{shown.name}</Dialog.Title>
                <Dialog.Description className={s.panelText}>{shown.description}</Dialog.Description>
                <dl className={s.specs}>
                  <dt>Type</dt><dd>{shown.type}</dd>
                  <dt>Colour</dt><dd>{shown.color}</dd>
                  <dt>Form</dt><dd>{shown.size}</dd>
                </dl>
                <Button href={`/contact?item=${encodeURIComponent(shown.name)}`}>Ask about this lot</Button>
              </div>
              <Dialog.Close className={s.close} aria-label="Close"><X aria-hidden="true" /></Dialog.Close>
            </>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
