export const INQUIRY_TITLES = ["Mr.", "Ms.", "Mrs.", "Mx.", "Dr.", "Prof."] as const

export const INQUIRY_SUBJECTS = ["US GAAP", "IFRS", "Operational accounting"] as const

// Mirrors the varchar lengths in public.technical_inquiries.
export const INQUIRY_FIELD_LIMITS = {
  firstName: 100,
  lastName: 100,
  email: 255,
  phone: 20,
  position: 255,
  company: 255,
  subcategory: 255,
} as const

export const INQUIRY_LONG_TEXT_LIMIT = 10000
