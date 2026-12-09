import type React from "react"
import { AskProvider } from "./_components/AskContext"
import { SiteFooter } from "./_components/SiteFooter"
import { SiteHeader } from "./_components/SiteHeader"
import "./ore.css"

// The Ore & Opal shell: brand header and the billboard footer around the landing.
export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="ore">
      <a className="skip" href="#main">Skip to content</a>
      <AskProvider>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </AskProvider>
    </div>
  )
}
