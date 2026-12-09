import s from "./Contact.module.css"

// Where the office is. The map is darkened to sit in the page; the address above it is the thing to copy.
export function ContactMap() {
  return (
    <section id="map" className={`band ground-steel ${s.mapBand}`} aria-labelledby="map-h">
      <div className="wrap">
        <div className="head-row">
          <h2 id="map-h">Find us in Bole</h2>
          <p className="muted">Bole, Addis Ababa, Ethiopia. Visits by appointment: write first and we will set a time.</p>
        </div>
        <div className={`cut cut-l ${s.map}`}>
          <iframe
            title="Map of Bole, Addis Ababa"
            src="https://www.google.com/maps?q=Bole%2C%20Addis%20Ababa%2C%20Ethiopia&output=embed"
            loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
