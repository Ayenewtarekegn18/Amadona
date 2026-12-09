import { LINES, LOTS, countIn } from "@/lib/catalog"
import { PageHead } from "../../_ui/PageHead"
import { CatalogMosaic } from "./CatalogMosaic"
import s from "./CatalogHead.module.css"

// The catalogue's opening: the title and a tally of what each line holds, beside a tray of specimens.
export function CatalogHead() {
  return (
    <PageHead
      eyebrow={`Catalogue · ${LOTS.length} lots`}
      title={<>The <span className="precious">whole</span> drawer</>}
      lede="Every gem, metal, industrial mineral and energy lot we can source. Open one for its details, then ask us for a price and a sample."
      below={
        <dl className={s.tally}>
          {LINES.map((l) => (
            <div key={l.id}><dt>{l.label}</dt><dd>{String(countIn(l.id)).padStart(2, "0")}</dd></div>
          ))}
        </dl>
      }
    >
      <CatalogMosaic />
    </PageHead>
  )
}
