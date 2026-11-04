/**
 * Single source of truth for the contact form. The server action validates
 * against this; the client renders its labels and placeholders from the same
 * object, so a field can never be labelled one thing and required as another.
 */

type LeadFieldDef = {
  label: string
  optional?: string
  placeholder?: string
  autocomplete?: string
}

export const leadFields: Record<'name' | 'email' | 'facility' | 'phone' | 'message', LeadFieldDef> = {
  name: {
    label: 'Your name',
    placeholder: 'Dr Amaka Obi',
    autocomplete: 'name',
  },
  email: {
    // "Email", not "Work email". The visitor may be writing from a personal
    // address and a form that presumes otherwise is telling them, before they
    // have typed anything, that their reply might not be wanted.
    label: 'Email',
    placeholder: 'you@facility.ng',
    autocomplete: 'email',
  },
  facility: {
    label: 'Organisation / facility',
    placeholder: 'General Hospital, Abuja',
    autocomplete: 'organization',
  },
  phone: {
    label: 'Phone',
    optional: 'Phone (optional)',
    placeholder: '0800 000 0000',
    autocomplete: 'tel',
  },
  message: {
    label: 'How can we help?',
    placeholder: 'Tell us what you need, and what is getting in the way.',
  },
} as const

export type LeadField = keyof typeof leadFields

export type LeadInput = {
  name: string
  email: string
  facility: string
  phone: string
  message: string
}

/**
 * "Number of facilities", "Target go-live" and the "Modules you need" chip
 * list were all removed rather than hidden. The first defaulted to 1 and asked
 * a question a visitor could not answer honestly; the second put a deadline in
 * front of someone who had not agreed to one; the third was a menu of this
 * site's own module pages, which pre-filtered the conversation before it
 * started. A scoping conversation opens with what the visitor wants, not with
 * what they intend to buy.
 *
 * `phone` is optional on purpose. An email address is the reply channel; a
 * Nigerian mobile number is a courtesy, and a required one turns a two-minute
 * message into a typing exercise.
 */
export const leadLimits = {
  name: 120,
  email: 200,
  facility: 160,
  phone: 40,
  message: 4000,
} as const

export type LeadFieldErrors = Partial<Record<LeadField, string>>

/**
 * Deliberately permissive: the point is to find out whether this is worth a
 * reply, not to police the format of a Nigerian mobile number or a Gmail
 * address. We ask only for what we cannot scope without.
 */
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function emptyLead(): LeadInput {
  return {
    name: '',
    email: '',
    facility: '',
    phone: '',
    message: '',
  }
}

function clean(value: unknown, limit: number): string {
  if (typeof value !== 'string') return ''
  return value.trim().slice(0, limit)
}

export function parseLead(formData: FormData): {
  input: LeadInput
  errors: LeadFieldErrors
} {
  const input: LeadInput = {
    name: clean(formData.get('name'), leadLimits.name),
    email: clean(formData.get('email'), leadLimits.email),
    facility: clean(formData.get('facility'), leadLimits.facility),
    phone: clean(formData.get('phone'), leadLimits.phone),
    message: clean(formData.get('message'), leadLimits.message),
  }

  const errors: LeadFieldErrors = {}
  if (!input.name) errors.name = 'Tell us who to reply to.'
  if (!input.email) errors.email = 'We need an address to reply to.'
  else if (!emailPattern.test(input.email)) {
    errors.email = 'That address is missing an @ or a domain.'
  }
  if (!input.facility) errors.facility = 'Which organisation is this about?'
  if (input.message.length < 20) {
    errors.message = 'A couple of sentences is enough to be useful.'
  }

  return { input, errors }
}

export function hasErrors(errors: LeadFieldErrors): boolean {
  return Object.keys(errors).length > 0
}
