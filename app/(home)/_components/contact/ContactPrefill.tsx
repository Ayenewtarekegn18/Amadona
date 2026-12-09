"use client"

import { useSearchParams } from "next/navigation"
import { useEffect } from "react"
import { useAsk } from "../AskContext"

// Arriving from a catalogue lot (?item=Name) starts the message with that lot's name.
export function ContactPrefill() {
  const params = useSearchParams()
  const { ask } = useAsk()
  useEffect(() => {
    const item = params.get("item")
    if (item) ask(item)
  }, [params, ask])
  return null
}
