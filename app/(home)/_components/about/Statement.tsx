"use client"

import { motion, useTransform, type MotionValue } from "framer-motion"
import { EMERGENCE } from "@/lib/about"
import { Pin, usePin } from "../../_ui/Pin"
import s from "./About.module.css"

const WORDS = EMERGENCE.split(" ")

// How it started, read at your own pace: the section holds and each word lights as you scroll past it.
export function Statement() {
  return (
    <Pin steps={1.2} labelledBy="emerge-h" className={`ground-ash ${s.statementStage}`}>
      <div className="wrap col">
        <h2 id="emerge-h" className={`mono eyebrow ${s.small}`}>Our emergence</h2>
        <Words />
      </div>
    </Pin>
  )
}

function Words() {
  const { progress } = usePin()
  return (
    <p className={s.statement}>
      {WORDS.map((w, i) => <Word key={i} word={w} at={i / WORDS.length} progress={progress} />)}
    </p>
  )
}

function Word({ word, at, progress }: { word: string; at: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [at * 0.9, at * 0.9 + 0.08], [0.16, 1])
  return <motion.span style={{ opacity }}>{word} </motion.span>
}
