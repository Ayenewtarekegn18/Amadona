"use client"

import { createContext, useContext, useState } from "react"
import type React from "react"

type Ask = { subject: string; ask: (name: string) => void }
const AskContext = createContext<Ask>({ subject: "", ask: () => {} })

// Lets a featured card hand its name to the enquiry form further down the page.
export function AskProvider({ children }: { children: React.ReactNode }) {
  const [subject, ask] = useState("")
  return <AskContext.Provider value={{ subject, ask }}>{children}</AskContext.Provider>
}

export const useAsk = () => useContext(AskContext)
