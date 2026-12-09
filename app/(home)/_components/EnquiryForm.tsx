"use client"

import { useEffect, useRef, useState } from "react"
import { checkEnquiry, FALLBACK_EMAIL, sendEnquiry, type Enquiry } from "@/lib/sendEnquiry"
import { Button } from "../_ui/Button"
import { useAsk } from "./AskContext"
import { Field } from "./Field"
import s from "./Enquiry.module.css"

const EMPTY: Enquiry = { name: "", email: "", kind: "Gemstones", message: "" }
const STATUS = {
  sent: "Sent. One of the sourcing team will reply by email, usually within two working days.",
  unconfigured: `The form is not connected yet. Write to ${FALLBACK_EMAIL} and we will answer from there.`,
  failed: `That did not go through. Try again, or write to ${FALLBACK_EMAIL}.`,
}

export function EnquiryForm() {
  const { subject } = useAsk()
  const [data, setData] = useState(EMPTY)
  const [errors, setErrors] = useState<ReturnType<typeof checkEnquiry>>({})
  const [state, setState] = useState<"idle" | "sending" | keyof typeof STATUS>("idle")
  const form = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (subject) setData((d) => (d.message ? d : { ...d, message: `I'm interested in ${subject}. Quantity: ` }))
  }, [subject])

  const set = (k: keyof Enquiry) => (v: string) => setData((d) => ({ ...d, [k]: v }))

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const found = checkEnquiry(data)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) { form.current?.querySelector<HTMLElement>(`[name=${first}]`)?.focus(); return }
    setState("sending")
    const result = await sendEnquiry(data)
    setState(result)
    if (result === "sent") setData(EMPTY)
  }

  return (
    <form ref={form} className={s.form} onSubmit={submit} noValidate>
      <Field name="name" label="Name" value={data.name} onChange={set("name")} error={errors.name} autoComplete="name" />
      <Field name="email" label="Email" type="email" value={data.email} onChange={set("email")} error={errors.email} autoComplete="email" />
      <Field name="kind" label="Looking for" value={data.kind} onChange={set("kind")} options={["Gemstones", "Industrial minerals", "Energy resources", "Not sure yet"]} full />
      <Field name="message" label="What you need" value={data.message} onChange={set("message")} error={errors.message} multiline full placeholder="For example: 200 ct rough Welo opal, crystal grade" />
      <div className={s.send}>
        <Button type="submit" ground="light" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Send the enquiry"}</Button>
      </div>
      <p className={s.status} role="status" data-state={state}>{state in STATUS ? STATUS[state as keyof typeof STATUS] : ""}</p>
    </form>
  )
}
