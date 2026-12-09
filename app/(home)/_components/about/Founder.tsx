import { Button } from "../../_ui/Button"
import { FOUNDER } from "@/lib/about"
import s from "./About.module.css"

// The founder's word, then the way on: the catalogue or a conversation.
export function Founder() {
  return (
    <section className={`band full ground-molten ${s.founder}`} aria-labelledby="founder-h">
      <div className="wrap">
        <h2 id="founder-h" className="sr-only">A message from the founder</h2>
        <figure className={s.quote}>
          <blockquote><p>“{FOUNDER.quote}”</p></blockquote>
          <figcaption className="mono">{FOUNDER.name} · {FOUNDER.role}</figcaption>
        </figure>
        <div className={s.actions}>
          <Button href="/catalog" tone="steel">Browse the catalogue</Button>
          <Button href="/contact" tone="steel">Talk to the team</Button>
        </div>
      </div>
    </section>
  )
}
