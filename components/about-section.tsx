import Image from "next/image"
import { AnimateOnScroll } from "@/components/animate-on-scroll"

const credentials = [
  { title: "CPA, Kentucky", detail: "Certified Public Accountant, licensed individually in Kentucky" },
  { title: "FCCA", detail: "Fellow of the Association of Chartered Certified Accountants" },
  { title: "PhD", detail: "Doctorate in accounting and statistics, 2016" },
  { title: "Author", detail: "Two books and a technical accounting publication" },
]

const facts = [
  { label: "Founded", value: "March 2022" },
  { label: "Headquarters", value: "Louisville, KY" },
  { label: "Founder credentials", value: "PhD, CPA, FCCA" },
  { label: "Background", value: "Big 4 technical accounting" },
]

const experience = ["KPMG", "Brown-Forman", "Aragon", "Figment"]

const segments = [
  "Token issuers",
  "Protocol developers",
  "Foundations & DAOs",
  "Proof-of-stake validators",
  "AI startups",
  "SaaS and software companies",
  "Accounting firms",
  "Fractional CFOs",
]

const timelines = [
  { service: "Technical accounting", time: "2–3 days" },
  { service: "Financial reporting", time: "3–7 days" },
  { service: "GAAP conversion", time: "2–3 weeks" },
  { service: "Governance advisory", time: "~5 days" },
  { service: "Audit coordination", time: "Matches audit" },
  { service: "ERP implementation", time: "2–3 months" },
]

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
    >
      {children}
    </a>
  )
}

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 bg-card py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <AnimateOnScroll animation="fade-in-up">
          <div className="mb-16 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h2 className="text-balance text-3xl font-bold text-white md:text-4xl lg:col-span-7">
              Complex accounting questions, answered with reporting you can explain.
            </h2>
            <p className="text-pretty text-lg leading-relaxed text-white/75 lg:col-span-5">
              TechAccountingPro is an independent technical accounting and financial reporting practice for digital
              companies: Web3 protocols, AI startups, and the software businesses around them. We connect accounting
              research with the documentation, calculations, and implementation needed to move forward.
            </p>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll animation="fade-in-up" delay={100}>
          <dl className="mb-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1 bg-card p-6">
                <dt className="text-sm text-white/60">{fact.label}</dt>
                <dd className="text-lg font-semibold text-white">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-5">
          <AnimateOnScroll animation="fade-in-up" className="md:col-span-2">
            <div className="flex flex-col gap-8">
              <div className="flex items-center gap-5">
                <Image
                  src="/images/andrei-belonogov.webp"
                  alt="Portrait of Andrei Belonogov"
                  width={112}
                  height={112}
                  loading="eager"
                  decoding="async"
                  className="size-24 shrink-0 rounded-full md:size-28"
                />
                <div>
                  <p className="text-2xl font-semibold text-white">Andrei Belonogov</p>
                  <p className="mt-1 text-white/60">Founder, TechAccountingPro</p>
                </div>
              </div>

              <dl className="flex flex-col gap-3 text-sm">
                {credentials.map((item) => (
                  <div key={item.title} className="flex flex-col gap-0.5">
                    <dt className="font-semibold text-white">{item.title}</dt>
                    <dd className="leading-relaxed text-white/60">{item.detail}</dd>
                  </div>
                ))}
              </dl>

              <div>
                <p className="mb-3 text-sm text-white/60">Experience</p>
                <ul className="flex flex-wrap gap-2">
                  {experience.map((item) => (
                    <li key={item} className="rounded-full border border-white/15 px-3 py-1 text-sm text-white/80">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-sm leading-relaxed text-white/50">
                {"Andrei's"} CPA license is held by him individually. TechAccountingPro is a technical accounting
                practice, not a CPA firm, and does not perform audit or attest services.
              </p>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-in-up" delay={100} className="md:col-span-3">
            <div className="flex flex-col gap-5 text-lg leading-relaxed text-white/60">
              <p>
                Every engagement is delivered by Andrei directly. You work with the professional researching your
                accounting questions, preparing the deliverables, and explaining the conclusions. Nothing is handed
                off to junior staff.
              </p>
              <p>
                {"Andrei's"} interest in digital assets began while researching an accounting question whose
                complexity drew him deeper into blockchain and financial reporting. AI companies now bring him the same
                kind of problem: pricing models the standards didn&apos;t anticipate, large compute commitments, and
                development costs that need a capitalization policy. He applies the same research to both, with
                practical support through transactions, reporting deadlines, and audits.
              </p>
              <p className="text-base">
                Connect with <ExternalLink href="https://www.linkedin.com/in/andrewbelonogov">Andrei on LinkedIn</ExternalLink>,
                follow <ExternalLink href="https://www.linkedin.com/company/techaccountingpro">TechAccountingPro</ExternalLink>,
                or read the <ExternalLink href="https://blog.techaccountingpro.com/">technical accounting publication</ExternalLink>.
              </p>
            </div>
          </AnimateOnScroll>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-12 border-t border-white/10 pt-16 md:grid-cols-2">
          <AnimateOnScroll animation="fade-in-up">
            <div>
              <h3 className="mb-3 text-xl font-semibold text-white">Who we work with</h3>
              <p className="mb-6 leading-relaxed text-white/60">
                CFOs, controllers, and finance leaders who need specialized support alongside their team, usually ahead
                of an audit, a financing, a token launch, or a new pricing model.
              </p>
              <ul className="flex flex-wrap gap-2">
                {segments.map((segment) => (
                  <li key={segment} className="rounded-full bg-white/5 px-3 py-1.5 text-sm text-white/70">
                    {segment}
                  </li>
                ))}
              </ul>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-in-up" delay={100}>
            <div>
              <h3 className="mb-3 text-xl font-semibold text-white">Typical turnaround</h3>
              <p className="mb-6 leading-relaxed text-white/60">
                Indicative times for straightforward cases once information is available.
              </p>
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Indicative delivery times by service</caption>
                <tbody>
                  {timelines.map((row) => (
                    <tr key={row.service} className="border-t border-white/10 first:border-t-0">
                      <th scope="row" className="py-3 pr-4 font-normal text-white/70">
                        {row.service}
                      </th>
                      <td className="py-3 text-right font-medium text-white">{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
