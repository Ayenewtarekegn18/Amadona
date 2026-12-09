import { VALUES } from "@/lib/about"
import s from "./About.module.css"

// Why buyers choose us: four cut plates on the ash ground.
export function Values() {
  return (
    <section className="band ground-ash" aria-labelledby="values-h">
      <div className="wrap">
        <div className="head-row">
          <h2 id="values-h">What we hold to</h2>
          <p className="muted">Four promises behind every lot in the catalogue.</p>
        </div>
        <ul className={s.values}>
          {VALUES.map((v, i) => (
            <li key={v.title} className="cut">
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
