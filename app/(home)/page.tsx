import { Enquiry } from "./_components/Enquiry"
import { Featured } from "./_components/Featured"
import { Hero } from "./_components/Hero"
import { Origins } from "./_components/Origins"
import { Route } from "./_components/Route"

// Landing: opal hero, five featured specimens, the places they come from, how an enquiry works, the enquiry itself.
export default function Home() {
  return (
    <>
      <Hero />
      <Featured />
      <Origins />
      <Route />
      <Enquiry />
    </>
  )
}
