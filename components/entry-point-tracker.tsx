"use client"

import { useEffect } from "react"
import { trackEntryPoint } from "@/lib/analytics"

// One delegated listener lets server-rendered links opt in with a data-entry-point attribute.
export function EntryPointTracker() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target as Element | null
      const link = target?.closest<HTMLAnchorElement>("a[data-entry-point]")
      if (!link) return
      const entryPoint = link.dataset.entryPoint
      if (!entryPoint) return
      trackEntryPoint(entryPoint, link.getAttribute("href") ?? "")
    }

    document.addEventListener("click", handleClick, { capture: true })
    return () => document.removeEventListener("click", handleClick, { capture: true })
  }, [])

  return null
}
