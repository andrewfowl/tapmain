"use client"

import { useState, useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { RiskAssessment } from "@/components/risk-assessment"
import { ArrowRight, X } from "lucide-react"

export default function InteractiveAssessmentButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const trigger = triggerRef.current
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = ""
      document.removeEventListener("keydown", onKeyDown)
      trigger?.focus()
    }
  }, [isOpen])

  const modal =
    isOpen && mounted ? (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Risk assessment"
        className="fixed inset-0 w-screen h-screen bg-[#0f0f0f] overflow-y-auto"
        style={{ zIndex: 9999 }}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={() => setIsOpen(false)}
          className="fixed top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          style={{ zIndex: 10000 }}
          aria-label="Close assessment"
        >
          <X className="w-6 h-6 text-white" />
        </button>
        <div className="min-h-screen w-full">
          <RiskAssessment onClose={() => setIsOpen(false)} />
        </div>
      </div>
    ) : null

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        className="group inline-flex items-center gap-1.5 text-left text-base font-medium text-white/85 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm"
        onClick={() => setIsOpen(true)}
      >
        Not sure where you stand? Take the risk assessment
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </button>
      {mounted && modal && createPortal(modal, document.body)}
    </>
  )
}
