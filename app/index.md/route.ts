import { faqs, howItWorks, whyChooseUs } from "@/lib/home-content"
import { BLOG_URL, BOOKING_URL, SITE_URL } from "@/lib/site"

export const dynamic = "force-static"

const plans = [
  {
    name: "Starter",
    price: "$2,500/month",
    hours: "Up to 10 hours/month",
    fit: "Seed to Series A",
    features: ["Technical accounting advisory", "Monthly strategy call", "Same-day response on Slack and email", "Full template library access"],
  },
  {
    name: "Growth",
    price: "$7,000/month",
    hours: "Up to 40 hours/month",
    fit: "Series A to B",
    features: ["Everything in Starter", "Weekly strategy calls", "Monthly reporting package within 48 hours", "Custom template development", "Audit preparation support"],
  },
  {
    name: "Scale",
    price: "$15,000/month",
    hours: "Up to 120 hours/month",
    fit: "Series B+ and public companies",
    features: ["Everything in Growth", "Direct line to Andrei", "Priority scheduling for deadline work", "On-site workshops available", "Board & investor presentations"],
  },
]

function buildMarkdown() {
  return `# TechAccountingPro: Technical accounting for Web3 and AI companies

> Former Big 4 technical accountant Andrei Belonogov (PhD, CPA, FCCA) writes the memos, schedules, and disclosures for token grants, usage-based revenue, and first audits, and walks your auditor through them. Same-day responses; financial statements in 3–7 days.

- Website: ${SITE_URL}/
- Book a consultation: ${BOOKING_URL}
- Blog: ${BLOG_URL}
- Contact form: ${SITE_URL}/#Contact

## Services

- Token and stock compensation (ASC 718): grant inventory, classification, fair value, memos, journal entries, disclosures
- Crypto asset accounting (ASU 2023-08 / ASC 350-60)
- Usage-based and credit-based revenue for AI companies (ASC 606)
- Technical accounting memos and policy documentation
- Audit readiness and first-audit support
- Valuation support and audit-ready schedules

## Why teams choose us

${whyChooseUs.map((item) => `### ${item.title}\n\n${item.description}`).join("\n\n")}

## How it works

${howItWorks.map((item) => `${item.step}. **${item.title}**: ${item.description}`).join("\n")}

## Subscription plans

A fixed monthly price and a set number of hours. Change or cancel your plan at the start of any month.

${plans
  .map(
    (plan) =>
      `### ${plan.name}: ${plan.price}\n\n${plan.hours}. Best for ${plan.fit}.\n\n${plan.features.map((f) => `- ${f}`).join("\n")}`,
  )
  .join("\n\n")}

## Frequently asked questions

${faqs.map((faq) => `### ${faq.question}\n\n${faq.answer}`).join("\n\n")}
`
}

export function GET() {
  return new Response(buildMarkdown(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800",
      "X-Robots-Tag": "noindex",
    },
  })
}
