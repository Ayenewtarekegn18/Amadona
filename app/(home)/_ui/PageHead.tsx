import type React from "react"
import s from "./PageHead.module.css"

type Props = { eyebrow: string; title: React.ReactNode; lede: string; children?: React.ReactNode; below?: React.ReactNode; id?: string }

// The opening of an inner page: a mono eyebrow, the title at billboard size, one line of lede, and room beside it.
export function PageHead({ eyebrow, title, lede, children, below, id = "page-h" }: Props) {
  return (
    <section className={`ground-pit ${s.head}`} aria-labelledby={id}>
      <div className={`wrap ${s.grid}`}>
        <div className={s.copy}>
          <p className="mono eyebrow">{eyebrow}</p>
          <h1 id={id} className={s.title}>{title}</h1>
          <p className={s.lede}>{lede}</p>
          {below}
        </div>
        {children && <div className={s.aside}>{children}</div>}
      </div>
    </section>
  )
}
