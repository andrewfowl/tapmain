import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { AnimateOnScroll } from "@/components/animate-on-scroll"

const paths = [
  {
    situation: "Audit coming up?",
    title: "Find the gaps before your auditor does",
    body: "132 readiness checks across 6 areas, covering the documentation, policies, and controls that drive audit overages and re-audits. Pick the sections that apply and print a PDF of just those. Free, no signup.",
    cta: "Open the audit readiness checklist",
    href: "/checklist",
    entryPoint: "home_section_checklist",
  },
  {
    situation: "One specific question?",
    title: "Get a written answer from a former Big 4 technical accountant",
    body: "Token grants, usage-based revenue, digital asset classification, SAFEs. Describe the facts and what you need answered, and Andrei replies in writing within 2 to 3 business days. No call needed.",
    cta: "Send a technical inquiry",
    href: "/contact/technical-inquiry",
    entryPoint: "home_section_inquiry",
  },
]

export function StartWithoutACall() {
  return (
    <section className="py-32 bg-card" id="start" aria-labelledby="start-heading">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <AnimateOnScroll animation="fade-in-up">
          <div className="max-w-2xl mb-16">
            <h2 id="start-heading" className="text-3xl md:text-4xl font-bold text-white mb-4 text-balance">
              Not ready for a call yet?
            </h2>
            <p className="text-lg leading-relaxed text-white/80 text-pretty">
              Two ways to see how we work before you commit to anything.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {paths.map((path, index) => (
            <AnimateOnScroll key={path.href} animation="fade-in-up" delay={index * 100}>
              <Link
                href={path.href}
                data-entry-point={path.entryPoint}
                className="group flex h-full flex-col gap-5 rounded-lg bg-black p-8 md:p-10 transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <p className="text-base font-medium text-brand">{path.situation}</p>
                <h3 className="text-2xl md:text-3xl font-semibold text-white text-balance">{path.title}</h3>
                <p className="flex-1 text-base leading-relaxed text-white/80 text-pretty">{path.body}</p>
                <span className="inline-flex items-center gap-2 text-base font-semibold text-white group-hover:text-brand transition-colors">
                  {path.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
