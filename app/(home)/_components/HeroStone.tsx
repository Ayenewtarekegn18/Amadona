"use client"

import Image from "next/image"
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion"
import { useEffect } from "react"
import s from "./Hero.module.css"

// The Welo opal, cut out of its photograph. It floats, and leans toward the pointer like a stone held up to light.
export function HeroStone() {
  const reduced = useReducedMotion()
  const px = useMotionValue(0), py = useMotionValue(0)
  const x = useSpring(px, { stiffness: 60, damping: 18 }), y = useSpring(py, { stiffness: 60, damping: 18 })
  const rotateY = useTransform(x, [-1, 1], [-14, 14]), rotateX = useTransform(y, [-1, 1], [10, -10])
  const tx = useTransform(x, [-1, 1], [-18, 18]), ty = useTransform(y, [-1, 1], [-12, 12])

  useEffect(() => {
    if (reduced || !matchMedia("(pointer:fine)").matches) return
    const move = (e: PointerEvent) => { px.set((e.clientX / innerWidth) * 2 - 1); py.set((e.clientY / innerHeight) * 2 - 1) }
    addEventListener("pointermove", move, { passive: true })
    return () => removeEventListener("pointermove", move)
  }, [reduced, px, py])

  return (
    <motion.div
      className={s.stone}
      initial={reduced ? false : { opacity: 0, scale: 0.86, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1], delay: 0.15 }}
    >
      <motion.div className={s.tilt} style={{ rotateX, rotateY, x: tx, y: ty }}>
        <Image
          src="/brand/opal-welo-cut.webp"
          alt="A rough Welo opal, its blue, green and violet fire showing through the host rock"
          width={623} height={639} priority sizes="(max-width: 900px) 78vw, 40vw"
        />
      </motion.div>
    </motion.div>
  )
}
