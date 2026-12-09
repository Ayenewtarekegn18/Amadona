import type React from "react"
import { fontVariables } from "./fonts"
import "./globals.css"

export const metadata = {
  title: "Amadoniyas Gem and Mineral World",
  description: "Ethiopian gemstones, minerals and energy resources, from Welo opal to Danakil potash, sourced for buyers worldwide.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>{children}</body>
    </html>
  )
}
