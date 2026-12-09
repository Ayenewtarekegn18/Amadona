import type { Metadata } from "next"
import { AboutHero } from "../_components/about/AboutHero"
import { Founder } from "../_components/about/Founder"
import { Portfolio } from "../_components/about/Portfolio"
import { Statement } from "../_components/about/Statement"
import { Values } from "../_components/about/Values"
import { Vision } from "../_components/about/Vision"

export const metadata: Metadata = {
  title: "About · Amadoniyas Gem and Mineral World",
  description: "Why Amadoniyas exists: Ethiopia's gemstones, minerals and energy resources, sourced ethically and connected to world markets.",
}

// About: the claim, how it started, what the ground holds, the vision, the promises, and the founder's word.
export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Statement />
      <Portfolio />
      <Vision />
      <Values />
      <Founder />
    </>
  )
}
