import { STEPS } from "@/lib/landing"
import { Pin } from "../_ui/Pin"
import { RouteStop, RouteFill } from "./RouteStop"
import s from "./Route.module.css"

// How an enquiry works, on a whole screen: scrolling draws the molten line through the four stops, lighting each as it passes.
export function Route() {
  return (
    <Pin steps={1.5} id="route" labelledBy="route-h" className="ground-steel">
      <div className="wrap col">
        <div className="head-row">
          <h2 id="route-h">How an enquiry works</h2>
          <p className="muted">Sample process, to confirm with the sourcing team.</p>
        </div>
        <ol className={s.route}>
          <RouteFill />
          {STEPS.map((step, i) => (
            <RouteStop key={step.title} index={i} count={STEPS.length} title={step.title} text={step.text} />
          ))}
        </ol>
      </div>
    </Pin>
  )
}
