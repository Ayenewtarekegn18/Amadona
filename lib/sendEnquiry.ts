import emailjs from "@emailjs/browser"

export type Enquiry = { name: string; email: string; kind: string; message: string }
export const FALLBACK_EMAIL = "amadona@gmail.com"

// Sends an enquiry through EmailJS, the same service the contact page uses.
export async function sendEnquiry(e: Enquiry): Promise<"sent" | "unconfigured" | "failed"> {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
  if (!serviceId || !templateId || !publicKey) return "unconfigured"
  try {
    await emailjs.send(serviceId, templateId, { from_name: e.name, from_email: e.email, subject: `Enquiry: ${e.kind}`, message: e.message }, { publicKey })
    return "sent"
  } catch {
    return "failed"
  }
}

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

// Returns the fields that need fixing, with the line to show under each.
export function checkEnquiry(e: Enquiry) {
  const errors: Partial<Record<keyof Enquiry, string>> = {}
  if (!e.name.trim()) errors.name = "Add your name so we know who to answer."
  if (!EMAIL.test(e.email)) errors.email = "Add an email like name@company.com."
  if (!e.message.trim()) errors.message = "Tell us the material and roughly how much."
  return errors
}
