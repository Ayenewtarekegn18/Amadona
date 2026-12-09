import { Pin } from "../_ui/Pin"
import { OriginsTabs } from "./OriginsTabs"

// Three places most of the catalogue starts. The section holds while scrolling walks through them.
export function Origins() {
  return (
    <Pin steps={2} id="origin" labelledBy="origin-h" className="ground-pit">
      <div className="wrap col">
        <div className="head-row">
          <h2 id="origin-h">Where it comes from</h2>
          <p className="muted">Every listing names its ground. These are the three places most of the catalogue starts.</p>
        </div>
        <OriginsTabs />
      </div>
    </Pin>
  )
}
