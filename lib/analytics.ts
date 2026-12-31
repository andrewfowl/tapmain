type LeadSource = "contact_form" | "audit_readiness_assessment" | "technical_inquiry"

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

const ENTRY_POINT_KEY = "tap_entry_point"

function sendEvent(name: string, params: Record<string, string>) {
  if (typeof window === "undefined") return

  if (typeof window.gtag === "function") {
    window.gtag("event", name, params)
    return
  }

  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: name, ...params })
}

// Remembers the click for this tab session so a later lead can be credited to the spot that started it.
export function trackEntryPoint(entryPoint: string, destination: string) {
  sendEvent("entry_point_click", { entry_point: entryPoint, destination })
  try {
    window.sessionStorage.setItem(ENTRY_POINT_KEY, entryPoint)
  } catch {
    // Storage can be blocked (private mode, strict settings); the click event still goes out.
  }
}

function readEntryPoint() {
  try {
    return window.sessionStorage.getItem(ENTRY_POINT_KEY) ?? "direct"
  } catch {
    return "unknown"
  }
}

// Call only after the server confirms the submission was saved. No personal data is sent.
export function trackLead(formSource: LeadSource) {
  if (typeof window === "undefined") return
  sendEvent("generate_lead", { form_source: formSource, entry_point: readEntryPoint() })
}
