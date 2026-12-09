import { Mail, MapPin, Phone } from "lucide-react"
import { FALLBACK_EMAIL } from "@/lib/sendEnquiry"
import { EnquiryForm } from "../EnquiryForm"
import s from "./Contact.module.css"

const LINES = [
  { icon: Phone, label: "Phone", value: "+251 991 065 599", href: "tel:+251991065599" },
  { icon: Mail, label: "Email", value: FALLBACK_EMAIL, href: `mailto:${FALLBACK_EMAIL}` },
  { icon: MapPin, label: "Office", value: "Bole, Addis Ababa, Ethiopia", href: "#map" },
]

// The contact page's first screen: who to reach and how, beside the enquiry form.
export function ContactDesk() {
  return (
    <section className={`ground-pit ${s.desk}`} aria-labelledby="page-h">
      <div className={`wrap ${s.grid}`}>
        <div className={s.copy}>
          <p className="mono eyebrow">Contact · Addis Ababa</p>
          <h1 id="page-h" className={s.title}>Talk to the <span className="precious">sourcing</span> team</h1>
          <p className={s.lede}>
            Tell us the stone or mineral, the grade and the quantity. One person reads every message and answers by email, usually within two working days.
          </p>
          <ul className={s.lines}>
            {LINES.map(({ icon: Icon, label, value, href }) => (
              <li key={label}>
                <Icon aria-hidden="true" />
                <span className="mono">{label}</span>
                <a href={href}>{value}</a>
              </li>
            ))}
          </ul>
        </div>
        <EnquiryForm />
      </div>
    </section>
  )
}
