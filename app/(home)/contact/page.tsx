import type { Metadata } from "next"
import { Suspense } from "react"
import { ContactDesk } from "../_components/contact/ContactDesk"
import { ContactMap } from "../_components/contact/ContactMap"
import { ContactPrefill } from "../_components/contact/ContactPrefill"

export const metadata: Metadata = {
  title: "Contact · Amadoniyas Gem and Mineral World",
  description: "Send an enquiry to the Amadoniyas sourcing team in Addis Ababa: the stone or mineral, the grade and the quantity you need.",
}

// Contact: reach the team and send an enquiry, then the map to the office.
export default function ContactPage() {
  return (
    <>
      <Suspense><ContactPrefill /></Suspense>
      <ContactDesk />
      <ContactMap />
    </>
  )
}
