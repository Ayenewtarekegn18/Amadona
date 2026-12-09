import { Button } from "../_ui/Button"
import { Pin } from "../_ui/Pin"
import { Seal } from "../_ui/Seal"
import { HeroStone } from "./HeroStone"
import { HeroTitle } from "./HeroTitle"
import s from "./Hero.module.css"

// Full-screen opening: the opal in the middle, the headline running behind and in front of it.
// It holds while the featured cards slide up over it.
export function Hero() {
  return (
    <Pin soft labelledBy="hero-h" className={`${s.hero} ground-pit`}>
      <div className={s.glow} aria-hidden="true" />
      <div className={`wrap ${s.grid}`}>
        <div className={s.stats}>
          <div className={s.stat}><b>40+</b><span>gem varieties reported in Ethiopia</span></div>
          <div className={s.stat}><b>3</b><span>lines: gems, minerals, energy</span></div>
        </div>
        <HeroTitle />
        <HeroStone />
        <p className={s.lede}>
          We showcase Ethiopia and Africa&apos;s gemstones, minerals and energy resources, and connect local wealth to world markets
          through fair, sustainable partnerships.
        </p>
        <div className={s.seal}><Seal href="#featured" label="Scroll to the featured specimens" /></div>
        <div className={s.act}><Button href="/catalog">Browse the catalogue</Button></div>
      </div>
    </Pin>
  )
}
