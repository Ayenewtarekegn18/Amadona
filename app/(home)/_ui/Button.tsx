import Link from "next/link"
import { cva, type VariantProps } from "class-variance-authority"
import { ArrowRight } from "lucide-react"
import type React from "react"
import s from "./Button.module.css"

const button = cva(s.btn, {
  variants: {
    tone: { molten: "", steel: s.steel },
    ground: { dark: "", light: s.onLight },
    wide: { true: s.wide, false: "" },
  },
  defaultVariants: { tone: "molten", ground: "dark", wide: false },
})

type Variants = VariantProps<typeof button>
type Props = Variants & { children: React.ReactNode; href?: string; type?: "button" | "submit"; disabled?: boolean }

// One button for the whole landing: a link when it has an href, a real button otherwise.
export function Button({ children, href, type = "button", disabled, ...variants }: Props) {
  const inner = (
    <>
      {children}
      <span className={s.slot} aria-hidden="true"><ArrowRight strokeWidth={2} /></span>
    </>
  )
  const className = button(variants)
  if (href) return <Link className={className} href={href}>{inner}</Link>
  return <button className={className} type={type} disabled={disabled}>{inner}</button>
}
