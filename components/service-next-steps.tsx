import Link from "next/link"
import { ArrowRight } from "lucide-react"

const AUDIT_FIRST = new Set(["financial-reporting", "process-governance", "change-management"])

const checklist = {
  key: "checklist",
  title: "Preparing for an audit?",
  body: "Work through 132 readiness checks and print the sections that apply to you. Free, no signup.",
  cta: "Open the checklist",
  href: "/checklist",
}

const inquiry = {
  key: "inquiry",
  title: "Have a specific question?",
  body: "Describe the facts and get a written answer within 2 to 3 business days, without booking a call.",
  cta: "Send a technical inquiry",
  href: "/contact/technical-inquiry",
}

export function ServiceNextSteps({ slug }: { slug: string }) {
  const steps = AUDIT_FIRST.has(slug) ? [checklist, inquiry] : [inquiry, checklist]

  return (
    <section aria-labelledby="next-steps-heading" className="mb-20">
      <h2 id="next-steps-heading" className="text-xl font-semibold text-white mb-6">
        Not ready for a call?
      </h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {steps.map((step) => (
          <li key={step.href}>
            <Link
              href={step.href}
              data-entry-point={`service_${slug}_${step.key}`}
              className="group flex h-full flex-col gap-3 rounded-lg bg-white/5 p-6 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <span className="text-lg font-semibold text-white">{step.title}</span>
              <span className="flex-1 text-base leading-relaxed text-white/75">{step.body}</span>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-brand transition-colors">
                {step.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
