type LeadSource = "contact_form" | "audit_readiness_assessment" | "technical_inquiry"

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

// Call only after the server confirms the submission was saved. No personal data is sent.
export function trackLead(formSource: LeadSource) {
  if (typeof window === "undefined") return

  if (typeof window.gtag === "function") {
    window.gtag("event", "generate_lead", { form_source: formSource })
    return
  }

  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: "generate_lead", form_source: formSource })
}
