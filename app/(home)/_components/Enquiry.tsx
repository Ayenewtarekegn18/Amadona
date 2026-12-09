import { EnquiryForm } from "./EnquiryForm"
import s from "./Enquiry.module.css"

// The closing band: molten, once a page, with the giant stencil word behind it.
export function Enquiry() {
  return (
    <section id="enquire" className={`band ground-molten ${s.close}`} aria-labelledby="enq-h">
      <span className={s.ghost} aria-hidden="true">Ore</span>
      <div className={`wrap ${s.grid}`}>
        <div className={s.intro}>
          <h2 id="enq-h">Tell us the stone, the grade and the quantity</h2>
          <p>We reply with what we can source, from where, and a sample plan. One person reads every enquiry.</p>
        </div>
        <EnquiryForm />
      </div>
    </section>
  )
}
