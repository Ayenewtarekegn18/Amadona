"use client"

import { motion, useTransform } from "framer-motion"
import { usePin } from "../_ui/Pin"
import s from "./Route.module.css"

// The molten line, drawn as far as the scroll has come.
export function RouteFill() {
  const { progress } = usePin()
  return <motion.i className={s.fill} aria-hidden="true" style={{ scaleX: progress }} />
}

type Props = { index: number; count: number; title: string; text: string }

// One stop on the route. It waits dim until the line reaches it, then lights.
export function RouteStop({ index, count, title, text }: Props) {
  const { progress } = usePin()
  const at = index / count
  const lit = useTransform(progress, [at, at + 0.06], [0, 1])
  const opacity = useTransform(lit, [0, 1], [0.32, 1])
  const y = useTransform(lit, [0, 1], [14, 0])
  return (
    <motion.li className={s.stop} style={{ opacity, y }}>
      <span className={s.no}>{String(index + 1).padStart(2, "0")}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </motion.li>
  )
}
