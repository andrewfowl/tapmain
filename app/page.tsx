import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import ContactForm from "@/components/contact-form"
import InteractiveAssessmentButton from "@/components/interactive-assessment-button"
import { getPublishedSolutions } from "@/actions/solutions-actions"
import { getPublishedNews } from "@/actions/news-actions"
import CombinedResourcesSection from "@/components/combined-resources-section"
import { Suspense } from "react"
import SolutionsGrid from "@/components/solutions-grid"
import { ChevronRight, Check } from "lucide-react"
import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { SlackChatAnimation } from "@/components/slack-chat-animation"
import { ServicesSection } from "@/components/services-section"
import { StartWithoutACall } from "@/components/start-without-a-call"
import { WallOfLove } from "@/components/wall-of-love"
import { BOOKING_URL } from "@/lib/site"
import { getPublishedResources } from "@/actions/resources-actions"
import { AboutSection } from "@/components/about-section"
import { JsonLd } from "@/lib/structured-data"
import { LogoMarquee } from "@/components/logo-marquee"
import { faqs, whyChooseUs, howItWorks } from "@/lib/home-content"

async function FeaturedSolutionsContent() {
  const allSolutions = await getPublishedSolutions()
  return <SolutionsGrid solutions={allSolutions} />
}

async function NewsSection() {
  const newsResponse = await getPublishedNews(3)
  const news = newsResponse.success ? newsResponse.data || [] : []

  return (
    <section className="py-32 bg-black" id="news">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <AnimateOnScroll animation="fade-in-up">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">News and Insights</h2>
            <p className="text-white/80 leading-relaxed max-w-2xl mx-auto">
              Company news and expert analysis on digital assets accounting, regulatory updates, and emerging best
              practices.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {news.map((item, index) => (
            <AnimateOnScroll key={item.id} animation="fade-in-up" delay={index * 100}>
              <Card className="bg-card border border-white/10 hover:border-white/30 transition-all duration-300 h-full">
                <CardContent className="p-6 flex flex-col h-full">
                  <span className="text-xs text-white/40 mb-2">{item.category}</span>
                  <h3 className="text-lg font-semibold text-white mb-3">{item.title}</h3>
                  <p className="text-white/60 text-sm mb-4 flex-grow line-clamp-3">{item.summary}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-white/40">{new Date(item.created_at).toLocaleDateString()}</span>
                    {item.external_url && (
                      <a
                        href={item.external_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-white/70 hover:text-white flex items-center gap-1 transition-colors"
                      >
                        Read More <ChevronRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}

async function ResourcesSection() {
  const resources = await getPublishedResources()

  return (
    <section className="py-32 bg-card">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <AnimateOnScroll animation="fade-in-up">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Free Resources</h2>
            <p className="text-white/80 leading-relaxed max-w-2xl mx-auto">
              Templates and policies we use with clients. Free to download and adapt.
            </p>
          </div>
        </AnimateOnScroll>

        <CombinedResourcesSection resources={resources} />
      </div>
    </section>
  )
}

export default function HomePage() {
  const stats: { value: string; label: string; href?: string }[] = [
    { value: "100+", label: "Thought leadership publications", href: "https://blog.techaccountingpro.com" },
    { value: "15", label: "Years of experience" },
    { value: "35+", label: "Clients served" },
    { value: "5.0", label: "On Upwork, 17 reviews", href: "https://www.upwork.com/freelancers/~010fa895c4d77479f8?mp_source=share" },
  ]
  return (
    <main className="brand-headings bg-black min-h-screen">
      {/* Hero Section */}
      <section className="relative flex items-center justify-center overflow-hidden pt-24 lg:min-h-screen">
        <div className="relative max-w-6xl mx-auto px-6 lg:px-8 py-12 md:py-24 lg:py-32">
          <div className="flex flex-col">
            {/* Hero Content */}
            <div className="max-w-4xl space-y-10">
              <AnimateOnScroll animation="fade-in-up">
                <h1 className="font-display text-6xl md:text-7xl lg:text-8xl text-white leading-[0.92] tracking-wide text-balance">
                  Technical accounting for Web3 and AI companies
                </h1>
              </AnimateOnScroll>

              <AnimateOnScroll animation="fade-in-up" delay={100}>
                <p className="text-lg leading-relaxed text-white/85 max-w-lg text-pretty">
                  Former Big 4 technical accountant Andrei Belonogov (PhD, CPA, FCCA) writes the memos, schedules, and
                  disclosures for token grants, usage-based revenue, and first audits, and walks your auditor through
                  them.
                </p>
              </AnimateOnScroll>

              <AnimateOnScroll animation="fade-in-up" delay={200}>
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      asChild
                      className="bg-brand text-brand-charcoal hover:bg-brand/90 rounded-full px-8 py-6 text-base font-semibold transition-colors"
                    >
                      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                        Book a consultation
                      </a>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="border-white/20 text-white hover:bg-white/10 bg-transparent rounded-full px-8 py-6 text-base font-medium"
                    >
                      <Link href="#pricing">See plans</Link>
                    </Button>
                  </div>
                  <div className="flex flex-col items-start gap-3">
                    <InteractiveAssessmentButton />
                    <Link
                      href="/checklist"
                data-entry-point="hero_checklist"
                      className="group inline-flex items-center gap-1.5 text-base font-medium text-white/85 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm"
                    >
                      First audit coming up? Use the free readiness checklist
                      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </AnimateOnScroll>

              {/* Trusted By */}
              <AnimateOnScroll animation="fade-in" delay={400}>
                <div className="pt-10">
                  <p className="text-white/75 text-sm font-semibold uppercase tracking-widest mb-6">Trusted by teams at</p>
                  <LogoMarquee />
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-32 bg-black border-y border-white/10">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <AnimateOnScroll animation="fade-in-up">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our track record</h2>
              <p className="text-white/80 leading-relaxed max-w-2xl mx-auto">Since founding the practice in March 2022.</p>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
            {stats.map((stat, index) => (
              <AnimateOnScroll key={index} animation="scale-in" delay={index * 100}>
                {stat.href ? (
                  <a
                    href={stat.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block text-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  >
                    <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                    <div className="text-white/70 text-sm text-balance underline decoration-white/30 underline-offset-4 group-hover:text-white group-hover:decoration-white">
                      {stat.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </div>
                  </a>
                ) : (
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                    <div className="text-white/70 text-sm text-balance">{stat.label}</div>
                  </div>
                )}
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-black" id="services">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <AnimateOnScroll animation="fade-in-up">
            <div className="max-w-3xl mb-20">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-balance">
                What does a technical accountant do for a digital company?
              </h2>
              <p className="text-lg leading-relaxed text-white/85 max-w-2xl text-pretty">
                We apply US GAAP to the transactions the standard playbook doesn&apos;t cover: token grants, SAFTs, and
                digital assets for Web3 teams; usage-based revenue, capitalized development, and SAFEs for AI and software
                companies. We write the memos, prepare audit-ready financial statements, and stay with your auditors until
                the numbers are signed off.
              </p>
            </div>
          </AnimateOnScroll>
          <ServicesSection />
        </div>
      </section>

      <StartWithoutACall />

      {/* About */}
      <AboutSection />

      {/* Resources Section */}
      <Suspense fallback={<div className="py-32 bg-card" />}>
        <ResourcesSection />
      </Suspense>

      {/* Why Choose Us */}
      <section className="py-32 bg-black">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <AnimateOnScroll animation="fade-in-up">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why teams choose us</h2>
              <p className="text-white/80 leading-relaxed max-w-2xl mx-auto">
                A general accountant keeps your books. We handle the transactions that need research, a written
                position, and an auditor&apos;s sign-off.
              </p>
            </div>
          </AnimateOnScroll>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-14">
            {whyChooseUs.map((reason, index) => (
              <AnimateOnScroll key={reason.title} as="li" animation="fade-in-up" delay={index * 80}>
                <h3 className="text-2xl font-semibold text-white mb-3 text-balance">{reason.title}</h3>
                <p className="text-lg leading-relaxed text-white/80 text-pretty">{reason.description}</p>
              </AnimateOnScroll>
            ))}
          </ul>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-32 bg-card">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <AnimateOnScroll animation="fade-in-up">
            <div className="max-w-2xl mb-20">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How it works</h2>
              <p className="text-xl text-white/80">Three steps from signup to your first deliverable.</p>
              <p className="text-white/60 mt-2">Plans run month to month.</p>
            </div>
          </AnimateOnScroll>

          <ol className="flex flex-col gap-10">
            {howItWorks.map((item, index) => (
              <AnimateOnScroll key={item.title} as="li" animation="slide-in-left" delay={index * 150}>
                <div className="flex items-start gap-8">
                  <span
                    aria-hidden="true"
                    className="flex items-center justify-center w-12 h-12 flex-shrink-0 rounded-full bg-brand text-brand-charcoal text-lg font-semibold"
                  >
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                    <p className="leading-relaxed text-white/80">{item.description}</p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </ol>
        </div>
      </section>

      {/* Slack Communication Section */}
      <SlackChatAnimation />

      {/* Pricing */}
      <section className="py-32 bg-card" id="pricing">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <AnimateOnScroll animation="fade-in-up">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Subscription plans</h2>
              <p className="text-white/80 leading-relaxed max-w-2xl mx-auto">
                A fixed monthly price and a set number of hours. Change or cancel your plan at the start of any month.
              </p>
            </div>
          </AnimateOnScroll>

          <div className="mx-auto grid max-w-xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3 lg:gap-6">
            {/* Basic Plan */}
            <AnimateOnScroll animation="fade-in-up" delay={0}>
              <Card className="bg-black border border-white/10 hover:border-white/20 transition-all duration-300 h-full">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="mb-10">
                    <h3 className="text-xl font-semibold text-white mb-2">Starter</h3>
                    <div className="text-4xl font-bold text-white mb-1">$2,500</div>
                    <div className="text-white/40 text-sm">per month</div>
                  </div>

                  <div className="bg-white/5 rounded-lg p-5 mb-10">
                    <div className="text-lg font-medium text-white">Up to 10 hours/month</div>
                    <div className="text-sm text-white/40">Ideal for seed to Series A</div>
                  </div>

                  <ul className="space-y-4 mb-10 flex-grow">
                    {[
                      "Technical accounting advisory",
                      "Monthly strategy call",
                      "Same-day response on Slack and email",
                      "Full template library access",
                    ].map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="w-5 h-5 shrink-0 text-white/60 mt-0.5" aria-hidden="true" />
                        <span className="text-white/70">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button asChild className="w-full bg-white text-black hover:bg-white/90 rounded-full">
                    <a href="https://buy.stripe.com/cN2eWK4Fqbo24vudQT" target="_blank" rel="noopener noreferrer">
                      Choose Starter
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </AnimateOnScroll>

            {/* Premium Plan */}
            <AnimateOnScroll animation="fade-in-up" delay={100}>
              <Card className="bg-white border-0 relative h-full">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-black text-white text-xs px-4 py-1 rounded-full">Most popular</span>
                </div>
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="mb-10">
                    <h3 className="text-xl font-semibold text-black mb-2">Growth</h3>
                    <div className="text-4xl font-bold text-black mb-1">$7,000</div>
                    <div className="text-black/40 text-sm">per month</div>
                  </div>

                  <div className="bg-black/5 rounded-lg p-5 mb-10">
                    <div className="text-lg font-medium text-black">Up to 40 hours/month</div>
                    <div className="text-sm text-black/40">Best for Series A to B</div>
                  </div>

                  <ul className="space-y-4 mb-10 flex-grow">
                    {[
                      "Everything in Starter",
                      "Weekly strategy calls",
                      "Monthly reporting package within 48 hours",
                      "Custom template development",
                      "Audit preparation support",
                    ].map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="w-5 h-5 shrink-0 text-black/60 mt-0.5" aria-hidden="true" />
                        <span className="text-black/70">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button asChild className="w-full bg-black text-white hover:bg-black/90 rounded-full">
                    <a href="https://buy.stripe.com/5kA7ui8VG1NsaTS7sw" target="_blank" rel="noopener noreferrer">
                      Choose Growth
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </AnimateOnScroll>

            {/* Enterprise Plan */}
            <AnimateOnScroll animation="fade-in-up" delay={200}>
              <Card className="bg-black border border-white/10 hover:border-white/20 transition-all duration-300 h-full">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="mb-10">
                    <h3 className="text-xl font-semibold text-white mb-2">Scale</h3>
                    <div className="text-4xl font-bold text-white mb-1">$15,000</div>
                    <div className="text-white/40 text-sm">per month</div>
                  </div>

                  <div className="bg-white/5 rounded-lg p-5 mb-10">
                    <div className="text-lg font-medium text-white">Up to 120 hours/month</div>
                    <div className="text-sm text-white/40">Series B+ and public companies</div>
                    <div className="text-sm text-white/60 mt-2">
                      Limited to a few Scale clients at a time, so each gets Andrei&apos;s full attention.
                    </div>
                  </div>

                  <ul className="space-y-4 mb-10 flex-grow">
                    {[
                      "Everything in Growth",
                      "Direct line to Andrei",
                      "Priority scheduling for deadline work",
                      "On-site workshops available",
                      "Board & investor presentations",
                    ].map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="w-5 h-5 shrink-0 text-white/60 mt-0.5" aria-hidden="true" />
                        <span className="text-white/70">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button asChild className="w-full bg-white text-black hover:bg-white/90 rounded-full">
                    <a href="https://buy.stripe.com/fZe6qe7RC8bQgec28a" target="_blank" rel="noopener noreferrer">
                      Choose Scale
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </AnimateOnScroll>
          </div>

          <AnimateOnScroll animation="fade-in-up" delay={300}>
            <div className="text-center mt-12 pt-12 border-t border-white/10">
              <p className="text-white/70 max-w-2xl mx-auto">
                You can also pay in cryptocurrency.{" "}
                <a href="#Contact" className="text-white hover:underline font-medium">
                  Ask through the contact form
                </a>{" "}
                and we&apos;ll send the details.
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* One-Time Engagements Section */}
      <section className="py-24 bg-black">
        <div className="max-w-4xl mx-auto px-4 lg:px-6">
          <AnimateOnScroll animation="fade-in-up">
            <Card className="bg-white/5 border border-white/10 overflow-hidden">
              <CardContent className="p-8 md:p-12">
                <div className="text-center mb-8">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Start with a single project</h2>
                  <p className="text-white/80 max-w-2xl mx-auto mb-6">
                    Fixed-scope engagements for teams that want to see the work before subscribing.
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-2 mb-10">
                  {[
                    "Customer contract review",
                    "Usage-based revenue memo (ASC 606)",
                    "Software capitalization memo",
                    "Lease schedule calculation",
                    "Cash flows statement preparation",
                    "Token compensation expense accrual",
                    "Stock-based compensation expense",
                    "Financial model review",
                    "Financial statements preparation",
                    "Cap table update",
                    "Workiva implementation",
                    "Technical accounting peer review",
                  ].map((service, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm text-white/70"
                    >
                      {service}
                    </span>
                  ))}
                  <span className="px-3 py-1.5 bg-white/10 border border-white/20 rounded-full text-sm text-white/80 font-medium">
                    Other projects on request
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full sm:w-auto border-white/20 text-white hover:bg-white/10 rounded-full px-8 bg-transparent"
                  >
                    <a href="https://cal.com/andrew-belonogov/30min" target="_blank" rel="noopener noreferrer">
                      Scope a project
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="ghost"
                    className="w-full sm:w-auto text-white hover:bg-white/10 hover:text-white rounded-full px-8"
                  >
                    <Link href="/contact/technical-inquiry" data-entry-point="project_block_inquiry">Or send one question in writing</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Wall of Love Section */}
      <WallOfLove />

      {/* FAQ */}
      <section className="py-32 bg-card" id="FAQ">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }}
        />
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <AnimateOnScroll animation="fade-in-up">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Questions teams ask before signing</h2>
              <p className="text-white/80 leading-relaxed max-w-2xl mx-auto">
                The concerns that come up most on intro calls, and how we answer them.
              </p>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-in-up" delay={100}>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-white/10">
                  <AccordionTrigger className="text-left text-lg md:text-xl font-semibold text-white hover:text-white/80 hover:no-underline py-7">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed text-white/80 pb-7">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 bg-black" id="Contact">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <ContactForm />
        </div>
      </section>
    </main>
  )
}
