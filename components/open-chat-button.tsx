"use client"

import { MessageCircle } from "lucide-react"
import { OPEN_CHAT_EVENT } from "@/lib/site"

export function OpenChatButton({ label = "Have a quick question? Ask our assistant" }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_CHAT_EVENT))}
      className="group inline-flex items-center gap-2 text-sm text-white/85 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-brand"
    >
      <MessageCircle className="h-4 w-4 text-brand" aria-hidden />
      {label}
    </button>
  )
}
