"use server"

import { createServerClient } from "@supabase/ssr"
import { cookies, headers } from "next/headers"
import { sendTechnicalInquiryEmails } from "@/lib/email"
import {
  INQUIRY_FIELD_LIMITS,
  INQUIRY_LONG_TEXT_LIMIT,
  INQUIRY_SUBJECTS,
  INQUIRY_TITLES,
} from "@/lib/technical-inquiry"

const MAX_INQUIRIES_PER_HOUR = 3
const EMAIL_PATTERN = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/
const PHONE_PATTERN = /^[+\d\s().-]*$/
const REQUIRED_FIELDS = [
  "title",
  "firstName",
  "lastName",
  "email",
  "position",
  "company",
  "subject",
  "background",
  "inquiryQuestions",
]
const LONG_TEXT_FIELDS = [
  "background",
  "supportDocumentation",
  "inquiryQuestions",
  "authoritativeReferences",
  "preliminaryConclusions",
  "affirmativeEvidence",
  "contradictiveEvidence",
]

function field(formData: FormData, name: string): string {
  const value = formData.get(name)
  return typeof value === "string" ? value.trim() : ""
}

export async function submitTechnicalInquiry(formData: FormData) {
  // Bots fill every field, including this hidden one, which real visitors never see.
  if (field(formData, "website")) {
    return { success: false, error: "Invalid submission" }
  }

  if (REQUIRED_FIELDS.some((name) => !field(formData, name))) {
    return { success: false, error: "Please fill in all required fields" }
  }
  const email = field(formData, "email")
  if (!EMAIL_PATTERN.test(email)) {
    return { success: false, error: "Please provide a valid email address" }
  }
  if (!PHONE_PATTERN.test(field(formData, "phone"))) {
    return { success: false, error: "Please provide a valid phone number" }
  }
  if (!(INQUIRY_TITLES as readonly string[]).includes(field(formData, "title"))) {
    return { success: false, error: "Please select a title" }
  }
  if (!(INQUIRY_SUBJECTS as readonly string[]).includes(field(formData, "subject"))) {
    return { success: false, error: "Please select a framework" }
  }
  for (const [name, limit] of Object.entries(INQUIRY_FIELD_LIMITS)) {
    if (field(formData, name).length > limit) return { success: false, error: `The ${name} field is too long` }
  }
  if (LONG_TEXT_FIELDS.some((name) => field(formData, name).length > INQUIRY_LONG_TEXT_LIMIT)) {
    return { success: false, error: "One of the text fields is too long" }
  }
  if (
    field(formData, "preliminaryConclusions") &&
    (!field(formData, "affirmativeEvidence") || !field(formData, "contradictiveEvidence"))
  ) {
    return { success: false, error: "Please add supporting and contradicting evidence for your conclusion" }
  }
  if (formData.get("termsAccepted") !== "true" || formData.get("privacyAccepted") !== "true") {
    return { success: false, error: "Please accept the Terms of Service and Privacy Policy" }
  }

  const optional = (name: string) => field(formData, name) || null

  const headersList = await headers()
  const ipAddress = headersList.get("x-forwarded-for")?.split(",")[0]?.trim() || headersList.get("x-real-ip") || ""
  if (!ipAddress) {
    return { success: false, error: "We couldn't verify your request. Please email info@techaccountingpro.com." }
  }

  const cookieStore = await cookies()

  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    cookies: {
      get(name: string) {
        return cookieStore.get(name)?.value
      },
    },
  })

  try {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString()
    const { count, error: rateError } = await supabase
      .from("technical_inquiries")
      .select("id", { count: "exact", head: true })
      .eq("ip_address", ipAddress)
      .gte("created_at", oneHourAgo)

    if (rateError) {
      console.error("Rate limit check failed:", rateError)
      return { success: false, error: "Please try again in a few minutes." }
    }
    if ((count ?? 0) >= MAX_INQUIRIES_PER_HOUR) {
      return { success: false, error: "Too many submissions. Please try again later." }
    }

    const inquiryData = {
      ip_address: ipAddress,
      title: field(formData, "title"),
      first_name: field(formData, "firstName"),
      last_name: field(formData, "lastName"),
      email: email.toLowerCase(),
      phone: optional("phone"),
      position: field(formData, "position"),
      company: field(formData, "company"),
      subject: field(formData, "subject"),
      subcategory: optional("subcategory"),
      background: optional("background"),
      support_documentation: optional("supportDocumentation"),
      inquiry_questions: optional("inquiryQuestions"),
      authoritative_references: optional("authoritativeReferences"),
      preliminary_conclusions: optional("preliminaryConclusions"),
      affirmative_evidence: optional("affirmativeEvidence"),
      contradictive_evidence: optional("contradictiveEvidence"),
      terms_accepted: true,
      privacy_accepted: true,
      status: "pending",
    }

    const { error } = await supabase.from("technical_inquiries").insert(inquiryData)

    if (error) {
      console.error("Error submitting technical inquiry:", error)
      return { success: false, error: "We couldn't save your inquiry. Please try again or email us." }
    }

    const emailData = {
      firstName: inquiryData.first_name,
      lastName: inquiryData.last_name,
      email: inquiryData.email,
      phone: inquiryData.phone || undefined,
      title: inquiryData.position,
      company: inquiryData.company,
      subject: inquiryData.subject,
      subcategory: inquiryData.subcategory || "",
      background: inquiryData.background || "",
      supportDocumentation: inquiryData.support_documentation || "",
      inquiry: inquiryData.inquiry_questions || "",
      authoritativeReferences: inquiryData.authoritative_references || undefined,
      preliminaryConclusion: inquiryData.preliminary_conclusions || undefined,
      affirmativeEvidence: inquiryData.affirmative_evidence || undefined,
      contradictiveEvidence: inquiryData.contradictive_evidence || undefined,
    }

    const emailResult = await sendTechnicalInquiryEmails(emailData)

    if (!emailResult.success) {
      console.error("Failed to send emails:", emailResult.error)
      // Don't fail the submission if emails fail, just log the error
    }

    return { success: true }
  } catch (error) {
    console.error("Unexpected error:", error)
    return { success: false, error: "An unexpected error occurred" }
  }
}
