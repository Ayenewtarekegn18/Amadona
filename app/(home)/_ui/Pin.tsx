"use client"

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { createContext, useCallback, useContext, useRef, type CSSProperties, type ReactNode } from "react"

type PinApi = { progress: MotionValue<number>; go: (t: number) => void }
const PinContext = createContext<PinApi | null>(null)

// The scroll position inside the pinned section, 0 to 1, and a way to jump to a point in it.
export function usePin() {
  const api = useContext(PinContext)
  if (!api) throw new Error("usePin must be used inside <Pin>")
  return api
}

type Props = { steps?: number; id?: string; labelledBy?: string; className?: string; soft?: boolean; children: ReactNode }

// A full-screen section that holds still while you scroll through it.
// `steps` screens of scrolling drive its own story; one more screen lets the next section slide up over it.
// The section is steps + 2 screens tall: the stage itself, the story, and the hold.
export function Pin({ steps = 0, id, labelledBy, className = "", soft = false, children }: Props) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  const split = steps / (steps + 1)
  const progress = useTransform(scrollYProgress, [0, Math.max(split, 0.001)], [0, 1])
  const hold = useTransform(scrollYProgress, [split, 1], [0, 1])
  // only a stage that is actually held (taller wrapper than the screen) recedes; a soft pin on a phone just scrolls
  const held = (h: number) => (ref.current && ref.current.offsetHeight > innerHeight + 1 ? h : 0)
  const scale = useTransform(hold, (h) => 1 - held(h) * (reduced ? 0 : 0.08))
  const shade = useTransform(hold, (h) => held(h) * 0.75)

  const go = useCallback((t: number) => {
    const el = ref.current
    if (!el) return
    const run = (el.offsetHeight - innerHeight) * split
    scrollTo({ top: el.getBoundingClientRect().top + scrollY + run * t + 1, behavior: reduced ? "auto" : "smooth" })
  }, [split, reduced])

  return (
    <section
      ref={ref} id={id} aria-labelledby={labelledBy}
      className={soft ? "pin pin-soft" : "pin"} style={{ "--steps": steps } as CSSProperties}
    >
      <motion.div className={`stage ${className}`} style={{ scale }}>
        <PinContext.Provider value={{ progress, go }}>{children}</PinContext.Provider>
        <motion.i className="stage-shade" style={{ opacity: shade }} aria-hidden="true" />
      </motion.div>
    </section>
  )
}
