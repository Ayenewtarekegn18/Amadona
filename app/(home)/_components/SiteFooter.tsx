import Link from "next/link"
import { CREDITS } from "@/lib/landing"
import { Mark } from "../_ui/Mark"
import { Billboard } from "./Billboard"
import s from "./SiteFooter.module.css"

const COLS = [
  { title: "Catalogue", links: [["Gemstones", "/catalog"], ["Minerals", "/catalog"], ["Energy", "/catalog"]] },
  { title: "Company", links: [["About", "/about"], ["Origins", "/#origin"]] },
  { title: "Contact", links: [["Make an enquiry", "/contact"], ["Home", "/"]] },
]

export function SiteFooter() {
  return (
    <footer className={`ground-pit ${s.foot}`}>
      <div className="wrap">
        <Billboard />
        <div className={s.cols}>
          <div className={s.brand}>
            <Link className="wordmark" href="/"><Mark size={41} /><b>Amadoniyas</b></Link>
            <p className="muted">Gem &amp; Mineral World. Ethiopian gemstones, minerals and energy resources, sourced for buyers worldwide.</p>
          </div>
          {COLS.map((c) => (
            <div key={c.title}>
              <h3 className={s.h}>{c.title}</h3>
              <ul>{c.links.map(([label, href]) => <li key={label}><Link href={href}>{label}</Link></li>)}</ul>
            </div>
          ))}
        </div>
        <div className={s.base}><span>© {new Date().getFullYear()} Amadoniyas Gem &amp; Mineral World</span><span>Addis Ababa, Ethiopia</span><span>Designed by Habib Elias</span></div>
        <p className={s.credits}>{CREDITS}</p>
      </div>
    </footer>
  )
}
