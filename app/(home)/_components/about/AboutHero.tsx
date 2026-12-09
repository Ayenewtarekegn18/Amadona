import Image from "next/image"
import { FOUNDER, MISSION } from "@/lib/about"
import { Pin } from "../../_ui/Pin"
import s from "./About.module.css"

// About's first screen: the claim, the mission, the founder; cut gems glowing in from the right. It holds while the story slides over.
export function AboutHero() {
  return (
    <Pin soft labelledBy="page-h" className={`ground-pit ${s.hero}`}>
      <div className={s.heroPhoto} aria-hidden="true">
        <Image src="/about.jpg" alt="" fill priority sizes="60vw" />
      </div>
      <div className={`wrap ${s.heroCopy}`}>
        <p className="mono eyebrow">About · Amadoniyas Gem &amp; Mineral World</p>
        <h1 id="page-h" className={s.heroTitle}>From overlooked to <span className="precious">celebrated</span></h1>
        <p className={s.lede}>{MISSION}</p>
        <p className={`mono ${s.byline}`}>{FOUNDER.role} · {FOUNDER.name}</p>
      </div>
    </Pin>
  )
}
