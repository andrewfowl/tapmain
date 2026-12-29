import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import TechnicalInquiryForm from "@/components/technical-inquiry-form"

export const metadata: Metadata = {
  title: "Submit a Technical Accounting Inquiry",
  description:
    "Send a detailed US GAAP or IFRS question to former Big 4 technical accountant Andrei Belonogov. Get a written response within 2 to 3 business days.",
  alternates: { canonical: "/contact/technical-inquiry" },
}

export default function TechnicalInquiryPage() {
  return (
    <main className="bg-black text-white">
      <section className="pt-32 pb-10 md:pt-40">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 flex flex-col gap-6">
          <Link
            href="/contact"
            className="inline-flex w-fit items-center gap-2 text-sm text-white/60 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Contact
          </Link>
          <p className="text-sm font-mono uppercase tracking-wider text-white/50">Technical inquiry</p>
          <h1 className="text-4xl md:text-5xl font-bold text-balance">Ask a technical accounting question</h1>
          <p className="text-lg text-white/70 leading-relaxed text-pretty">
            For questions that need research: revenue recognition, token compensation, digital asset classification,
            and similar. Describe the facts and what you need answered, and you get a written response within 2 to 3
            business days.
          </p>
        </div>
      </section>

      <section className="pb-32">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <TechnicalInquiryForm />
        </div>
      </section>
    </main>
  )
}
