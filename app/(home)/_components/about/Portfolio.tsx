import { PORTFOLIO } from "@/lib/about"
import s from "./About.module.css"

// What the ground holds, line by line: a ledger rather than a brochure.
export function Portfolio() {
  return (
    <section className="band ground-steel" aria-labelledby="port-h">
      <div className="wrap">
        <div className="head-row">
          <h2 id="port-h">Ethiopia&apos;s mineral portfolio</h2>
          <p className="muted">Top-tier gemstones beside strategic industrial and energy minerals. High quality, scalable, and still underdeveloped.</p>
        </div>
        <ol className={s.ledger}>
          {PORTFOLIO.map((p, i) => (
            <li key={p.line}>
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              <h3>{p.line}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
