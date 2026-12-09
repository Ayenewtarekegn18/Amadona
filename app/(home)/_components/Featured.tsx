import Link from "next/link"
import { Pin } from "../_ui/Pin"
import { FeaturedStrip } from "./FeaturedStrip"

// Five specimens in a strip that holds the screen. Scrolling walks the open plate from the first to the last.
export function Featured() {
  return (
    <Pin steps={3} id="featured" labelledBy="featured-h" className="ground-ash">
      <div className="wrap col">
        <div className="head-row">
          <h2 id="featured-h">Five from the drawer</h2>
          <p className="muted">
            A first look at what we source. The <Link className="link" href="/catalog">full catalogue</Link> holds every gem, mineral and energy lot.
          </p>
        </div>
        <FeaturedStrip />
      </div>
    </Pin>
  )
}
