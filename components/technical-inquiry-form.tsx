"use client"

import type React from "react"
import { useState, useTransition } from "react"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { submitTechnicalInquiry } from "@/actions/technical-inquiry-actions"
import { trackLead } from "@/lib/analytics"
import { BOOKING_URL } from "@/lib/site"
import {
  INQUIRY_SUBJECTS,
  INQUIRY_TITLES,
  INQUIRY_FIELD_LIMITS,
  INQUIRY_LONG_TEXT_LIMIT,
} from "@/lib/technical-inquiry"

const inputClass =
  "w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent text-white placeholder-white/30 transition-all"
const labelClass = "text-sm font-medium text-white/80"

function Required() {
  return (
    <span className="text-brand" aria-hidden="true">
      {" *"}
    </span>
  )
}

function Optional() {
  return <span className="font-normal text-white/50"> (optional)</span>
}

function TextField({
  id,
  label,
  required,
  type = "text",
  autoComplete,
  placeholder,
}: {
  id: keyof typeof INQUIRY_FIELD_LIMITS
  label: string
  required?: boolean
  type?: string
  autoComplete?: string
  placeholder?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={labelClass}>
        {label}
        {required ? <Required /> : <Optional />}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        maxLength={INQUIRY_FIELD_LIMITS[id]}
        required={required}
        placeholder={placeholder}
        spellCheck={type === "email" ? false : undefined}
        className={inputClass}
      />
    </div>
  )
}

function TextArea({
  id,
  label,
  hint,
  required,
  rows = 4,
  value,
  onChange,
}: {
  id: string
  label: string
  hint: string
  required?: boolean
  rows?: number
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={labelClass}>
        {label}
        {required ? <Required /> : <Optional />}
      </label>
      <p id={`${id}-hint`} className="text-sm text-white/50 leading-relaxed">
        {hint}
      </p>
      <textarea
        id={id}
        name={id}
        rows={rows}
        required={required}
        maxLength={INQUIRY_LONG_TEXT_LIMIT}
        aria-describedby={`${id}-hint`}
        value={value}
        onChange={onChange}
        className={`${inputClass} resize-y`}
      />
    </div>
  )
}

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-6 rounded-lg border border-white/10 bg-white/5 p-6 md:p-8">
      <legend className="sr-only">{title}</legend>
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold text-white" aria-hidden="true">
          {title}
        </h2>
        {description && <p className="text-sm text-white/60 leading-relaxed">{description}</p>}
      </div>
      {children}
    </fieldset>
  )
}

export default function TechnicalInquiryForm() {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [preliminaryConclusions, setPreliminaryConclusions] = useState("")

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    setError(null)

    startTransition(async () => {
      const result = await submitTechnicalInquiry(formData)
      if (result.success) {
        trackLead("technical_inquiry")
        setSubmitted(true)
        window.scrollTo({ top: 0, behavior: "smooth" })
      } else {
        setError(result.error ?? "Something went wrong. Please try again.")
      }
    })
  }

  if (submitted) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-lg border border-white/10 bg-white/5 p-8">
        <CheckCircle2 className="h-8 w-8 text-brand" aria-hidden="true" />
        <h2 className="text-2xl font-semibold text-white">Inquiry received</h2>
        <p className="text-white/70 leading-relaxed max-w-xl">
          Thanks. Andrei will review your question and reply within 2 to 3 business days. A copy of your submission is
          on its way to your inbox.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <Button asChild size="lg" className="bg-brand text-black hover:bg-brand/90 rounded-full px-8 font-medium">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Book a call to discuss
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white/20 text-white hover:bg-white/10 rounded-full px-8 bg-transparent"
          >
            <Link href="/">Back to home</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8" noValidate={false}>
      <Section title="About you">
        <div className="grid grid-cols-1 md:grid-cols-[10rem_1fr_1fr] gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="title" className={labelClass}>
              Title
              <Required />
            </label>
            <select id="title" name="title" required defaultValue="" className={inputClass}>
              <option value="" disabled>
                Select
              </option>
              {INQUIRY_TITLES.map((t) => (
                <option key={t} value={t} className="bg-background text-foreground">
                  {t}
                </option>
              ))}
            </select>
          </div>
          <TextField id="firstName" label="First name" required autoComplete="given-name" />
          <TextField id="lastName" label="Last name" required autoComplete="family-name" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TextField id="email" label="Work email" type="email" required autoComplete="email" placeholder="you@company.com" />
          <TextField id="phone" label="Phone" type="tel" autoComplete="tel" placeholder="+1 555 123 4567" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TextField
            id="position"
            label="Position"
            required
            autoComplete="organization-title"
            placeholder="e.g. Controller, CFO"
          />
          <TextField id="company" label="Company" required autoComplete="organization" />
        </div>
      </Section>

      <Section
        title="Your question"
        description="The more context you give, the faster we can get to a clear answer. Don't include confidential figures you aren't comfortable sharing yet."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="subject" className={labelClass}>
              Framework
              <Required />
            </label>
            <select id="subject" name="subject" required defaultValue="" className={inputClass}>
              <option value="" disabled>
                Select a framework
              </option>
              {INQUIRY_SUBJECTS.map((s) => (
                <option key={s} value={s} className="bg-background text-foreground">
                  {s}
                </option>
              ))}
            </select>
          </div>
          <TextField id="subcategory" label="Topic" placeholder="e.g. ASC 606, ASC 718, ASC 350-60" />
        </div>
        <TextArea
          id="background"
          label="Background"
          hint="The facts: the transaction or arrangement, the parties involved, key dates and amounts."
          required
          rows={5}
        />
        <TextArea
          id="inquiryQuestions"
          label="Questions"
          hint="The specific accounting questions you need answered."
          required
        />
        <TextArea
          id="supportDocumentation"
          label="Supporting documentation"
          hint="Contracts, token agreements, or schedules you can share. List them here and we'll ask for copies."
          rows={3}
        />
        <TextArea
          id="authoritativeReferences"
          label="Authoritative references"
          hint="Standards or guidance you've already looked at, e.g. ASC 606-10-25-1."
          rows={3}
        />
      </Section>

      <Section
        title="Your preliminary view"
        description="Optional. If you already have a conclusion, share it along with the evidence for and against."
      >
        <TextArea
          id="preliminaryConclusions"
          label="Preliminary conclusion"
          hint="Your current view on the right accounting treatment."
          value={preliminaryConclusions}
          onChange={(e) => setPreliminaryConclusions(e.target.value)}
        />
        {preliminaryConclusions.trim() && (
          <>
            <TextArea
              id="affirmativeEvidence"
              label="Supporting evidence"
              hint="Facts and guidance that support your conclusion."
              required
            />
            <TextArea
              id="contradictiveEvidence"
              label="Contradicting evidence"
              hint="Facts and guidance that point the other way."
              required
            />
          </>
        )}
      </Section>

      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px opacity-0"
      />

      <div className="flex flex-col gap-4">
        <label className="flex items-start gap-3 text-sm text-white/70 leading-relaxed">
          <input
            type="checkbox"
            name="termsAccepted"
            value="true"
            required
            className="mt-1 h-4 w-4 shrink-0 accent-[var(--brand)]"
          />
          <span>
            I accept the{" "}
            <Link href="/terms" target="_blank" className="text-white/85 underline hover:text-white">
              Terms of Service
            </Link>
            <Required />
          </span>
        </label>
        <label className="flex items-start gap-3 text-sm text-white/70 leading-relaxed">
          <input
            type="checkbox"
            name="privacyAccepted"
            value="true"
            required
            className="mt-1 h-4 w-4 shrink-0 accent-[var(--brand)]"
          />
          <span>
            I agree to the{" "}
            <Link href="/privacy" target="_blank" className="text-white/85 underline hover:text-white">
              Privacy Policy
            </Link>{" "}
            and consent to being contacted about this inquiry.
            <Required />
          </span>
        </label>
      </div>

      {error && (
        <div role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm text-white">
          {error}
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <Button
          type="submit"
          size="lg"
          disabled={isPending}
          className="bg-brand text-black hover:bg-brand/90 rounded-full px-8 font-medium"
        >
          {isPending ? "Submitting..." : "Submit inquiry"}
        </Button>
        <p className="text-sm text-white/50">Fields marked * are required.</p>
      </div>
    </form>
  )
}
