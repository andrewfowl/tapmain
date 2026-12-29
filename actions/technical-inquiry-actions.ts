"use server"

import { createServerClient } from "@supabase/ssr"
import { cookies, headers } from "next/headers"
import { sendTechnicalInquiryEmails } from "@/lib/email"

const MAX_INQUIRIES_PER_HOUR = 3
const EMAIL_PATTERN = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/
const FIELD_LIMITS: Record<string, number> = {
  title: 50,
  firstName: 100,
  lastName: 100,
  email: 254,
  phone: 50,
  position: 150,
  company: 200,
  subject: 200,
  subcategory: 200,
}
const LONG_TEXT_LIMIT = 10000

function field(formData: FormData, name: string): string {
  const value = formData.get(name)
  return typeof value === "string" ? value.trim() : ""
}

export async function submitTechnicalInquiry(formData: FormData) {
  // Bots fill every field, including this hidden one, which real visitors never see.
  if (field(formData, "website")) {
    return { success: false, error: "Invalid submission" }
  }

  const email = field(formData, "email")
  if (!field(formData, "firstName") || !field(formData, "lastName") || !email) {
    return { success: false, error: "Please fill in all required fields" }
  }
  if (!EMAIL_PATTERN.test(email)) {
    return { success: false, error: "Please provide a valid email address" }
  }
  for (const [name, limit] of Object.entries(FIELD_LIMITS)) {
    if (field(formData, name).length > limit) return { success: false, error: `The ${name} field is too long` }
  }
  for (const [name, value] of formData.entries()) {
    if (typeof value === "string" && value.length > LONG_TEXT_LIMIT) {
      return { success: false, error: `The ${name} field is too long` }
    }
  }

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
      title: formData.get("title") as string,
      first_name: formData.get("firstName") as string,
      last_name: formData.get("lastName") as string,
      email: email.toLowerCase(),
      phone: (formData.get("phone") as string) || null,
      position: formData.get("position") as string,
      company: formData.get("company") as string,
      subject: formData.get("subject") as string,
      subcategory: (formData.get("subcategory") as string) || null,
      background: (formData.get("background") as string) || null,
      support_documentation: (formData.get("supportDocumentation") as string) || null,
      inquiry_questions: (formData.get("inquiryQuestions") as string) || null,
      authoritative_references: (formData.get("authoritativeReferences") as string) || null,
      preliminary_conclusions: (formData.get("preliminaryConclusions") as string) || null,
      affirmative_evidence: (formData.get("affirmativeEvidence") as string) || null,
      contradictive_evidence: (formData.get("contradictiveEvidence") as string) || null,
      terms_accepted: formData.get("termsAccepted") === "true",
      privacy_accepted: formData.get("privacyAccepted") === "true",
      status: "pending",
    }

    const { data, error } = await supabase.from("technical_inquiries").insert(inquiryData).select()

    if (error) {
      console.error("Error submitting technical inquiry:", error)
      return { success: false, error: error.message }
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

    return { success: true, data }
  } catch (error) {
    console.error("Unexpected error:", error)
    return { success: false, error: "An unexpected error occurred" }
  }
}
