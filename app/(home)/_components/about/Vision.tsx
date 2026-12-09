import { GOALS } from "@/lib/about"
import s from "./About.module.css"

// The vision in one sentence, and the four things the company does to get there.
export function Vision() {
  return (
    <section className="band full ground-pit" aria-labelledby="vision-h">
      <div className={`wrap ${s.vision}`}>
        <div>
          <h2 id="vision-h" className="mono eyebrow">Our vision</h2>
          <p className={s.visionLine}>
            Africa&apos;s resources, <span className="precious">celebrated</span> for their beauty and for what they do for the people who find them.
          </p>
        </div>
        <ol className={s.goals}>
          {GOALS.map((g, i) => (
            <li key={g.title}>
              <span className={s.goalNo}>{String(i + 1).padStart(2, "0")}</span>
              <h3>{g.title}</h3>
              <p>{g.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
