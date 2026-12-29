"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BOOKING_URL } from "@/lib/site"
import { Checkbox } from "@/components/ui/checkbox"
import { submitContactForm } from "@/actions/contact-actions"
import { trackLead } from "@/lib/analytics"

export default function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    subject: "",
    message: "",
    privacyConsent: false,
    honeypot: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.privacyConsent) {
      setSubmitMessage({
        type: "error",
        text: "Please agree to the Privacy Policy to continue",
      })
      return
    }

    setIsSubmitting(true)
    setSubmitMessage(null)

    const result = await submitContactForm(formData)

    setIsSubmitting(false)

    if (result.success) {
      trackLead("contact_form")
      setSubmitMessage({
        type: "success",
        text: result.message,
      })

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        company: "",
        subject: "",
        message: "",
        privacyConsent: false,
        honeypot: "",
      })
    } else {
      setSubmitMessage({
        type: "error",
        text: result.message,
      })
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className="space-y-12 py-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white">Get in touch</h2>
        <p className="text-white/80 text-lg max-w-xl mx-auto">
          Tell us about your accounting question or upcoming audit.
        </p>
        <p className="text-sm text-white/60 max-w-xl mx-auto">
          Have a detailed question that needs research?{" "}
          <Link href="/contact/technical-inquiry" data-entry-point="contact_form_inquiry" className="text-white underline hover:text-brand">
            Submit a technical inquiry
          </Link>
        </p>
      </div>

      <div className="max-w-2xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="firstName" className="text-sm font-medium text-white/80">
                First Name
              </label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                autoComplete="given-name"
                maxLength={100}
                value={formData.firstName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent text-white placeholder-white/30 transition-all"
                placeholder="John"
                required
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="lastName" className="text-sm font-medium text-white/80">
                Last Name
              </label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                autoComplete="family-name"
                maxLength={100}
                value={formData.lastName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent text-white placeholder-white/30 transition-all"
                placeholder="Doe"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-white/80">
              Work email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              maxLength={254}
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent text-white placeholder-white/30 transition-all"
              placeholder="john@company.com"
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="company" className="text-sm font-medium text-white/80">
              Company <span className="font-normal text-white/50">(optional)</span>
            </label>
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              maxLength={200}
              value={formData.company}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent text-white placeholder-white/30 transition-all"
              placeholder="Your company name"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="subject" className="text-sm font-medium text-white/80">
              Subject <span className="font-normal text-white/50">(optional)</span>
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              autoComplete="off"
              maxLength={200}
              value={formData.subject}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent text-white placeholder-white/30 transition-all"
              placeholder="What would you like to discuss?"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium text-white/80">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              minLength={10}
              maxLength={5000}
              value={formData.message}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent text-white placeholder-white/30 transition-all resize-none"
              placeholder="Tell us about your needs..."
            ></textarea>
          </div>

          <input
            type="text"
            name="honeypot"
            value={formData.honeypot}
            onChange={handleInputChange}
            style={{ position: "absolute", left: "-9999px" }}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          {submitMessage && (
            <div
              role={submitMessage.type === "error" ? "alert" : "status"}
              className={`p-4 rounded-lg ${
                submitMessage.type === "success"
                  ? "bg-green-500/10 border border-green-500/30 text-green-400"
                  : "bg-red-500/10 border border-red-500/30 text-red-400"
              }`}
            >
              {submitMessage.text}
              {submitMessage.type === "success" && (
                <>
                  {" "}
                  Want to talk sooner?{" "}
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium underline hover:text-green-300"
                  >
                    Book a 30-min call
                  </a>
                  .
                </>
              )}
            </div>
          )}

          <div className="flex items-start space-x-3">
            <Checkbox
              id="privacy"
              checked={formData.privacyConsent}
              onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, privacyConsent: checked as boolean }))}
              className="mt-1 border-white/20 data-[state=checked]:bg-white data-[state=checked]:text-black"
              required
            />
            <label htmlFor="privacy" className="text-sm text-white/70 leading-relaxed">
              I agree to the{" "}
              <Link href="/privacy" target="_blank" className="text-white/85 hover:text-white underline">
                Privacy Policy
              </Link>{" "}
              and consent to being contacted about our services.
            </label>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button
              type="submit"
              size="lg"
              className="bg-white text-black hover:bg-white/90 rounded-full px-8 font-medium transition-all hover:scale-105"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send my question"}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              className="border-white/20 text-white hover:bg-white/10 rounded-full px-8 bg-transparent"
              asChild
            >
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Book a meeting
              </a>
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
