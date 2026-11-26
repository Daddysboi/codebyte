/* Synthetic hospital configuration for Administrative → Hospital Settings.
   Every value below belongs to the fictional Meridian General Hospital; no real
   facility, tax identifier or accreditation record appears here (AGENTS.md rule 8). */

export type AuthMethodId = 'PIN' | 'EMAIL_OTP'
export type CurrencyId = 'NGN' | 'USD' | 'GBP' | 'EUR'
export type SettingsSectionId = 'general' | 'operations' | 'portal' | 'location' | 'compliance' | 'social'

export type HospitalSettings = {
  hospitalName: string
  taxId: string
  email: string
  phone: string
  website: string
  description: string
  consultationValidityDays: string
  maximumOpenEncounters: string
  currency: CurrencyId
  patientPortalEnabled: boolean
  authenticationMethod: AuthMethodId
  streetAddress: string
  city: string
  state: string
  country: string
  licenseNumber: string
  accreditationBody: string
  accreditationNumber: string
  facebook: string
  twitter: string
  instagram: string
  linkedin: string
}

export type SettingsSection = {
  id: SettingsSectionId
  label: string
  description: string
}

export const demoHospitalSettings: HospitalSettings = {
  hospitalName: 'Meridian General Hospital',
  taxId: '',
  email: 'official@meridian.example',
  phone: '+234 800 000 0118',
  website: 'https://www.meridian.example',
  description: 'A fictional multi-speciality teaching hospital used only for this product preview.',
  consultationValidityDays: '30',
  maximumOpenEncounters: '250',
  currency: 'NGN',
  patientPortalEnabled: true,
  authenticationMethod: 'PIN',
  streetAddress: '14 Demo Avenue, Ikeja Industrial Estate',
  city: 'Ikeja',
  state: 'Lagos',
  country: 'Nigeria',
  licenseNumber: 'MGH-LIC-2046',
  accreditationBody: 'Meridian Care Standards Board (demo)',
  accreditationNumber: 'DEMO-ACC-00418',
  facebook: 'https://example.com/meridian/facebook',
  twitter: 'https://example.com/meridian/twitter',
  instagram: 'https://example.com/meridian/instagram',
  linkedin: 'https://example.com/meridian/linkedin',
}

export const SETTINGS_SECTIONS: SettingsSection[] = [
  { id: 'general', label: 'General Information', description: 'Core identity and contact details.' },
  { id: 'operations', label: 'Operational Settings', description: 'Billing and report defaults.' },
  { id: 'portal', label: 'Patient Portal & Security', description: 'How patients sign in and protect their online access.' },
  { id: 'location', label: 'Location & Address', description: 'Physical location of the facility.' },
  { id: 'compliance', label: 'Compliance & Accreditation', description: 'Licensing and accreditation records.' },
  { id: 'social', label: 'Social Presence', description: 'Official social media profiles.' },
]

export const CURRENCIES: { id: CurrencyId; label: string }[] = [
  { id: 'NGN', label: 'Nigerian Naira (NGN)' },
  { id: 'USD', label: 'US Dollar (USD)' },
  { id: 'GBP', label: 'British Pound (GBP)' },
  { id: 'EUR', label: 'Euro (EUR)' },
]

export const AUTH_METHODS: { id: AuthMethodId; label: string; description: string }[] = [
  {
    id: 'PIN',
    label: 'PIN',
    description: 'Each patient chooses a free 6-digit PIN at reception. They sign in with their MRN and this PIN.',
  },
  {
    id: 'EMAIL_OTP',
    label: 'Email OTP',
    description: 'A one-time code is emailed to the address on file. Patients sign in with their MRN and the code, so they need no PIN.',
  },
]

export const SECURITY_NOTES = [
  'Credential length, sign-in attempts, lockout windows and rate limits are fixed server-side.',
  'Lockouts are tracked against the patient’s MRN.',
  'PIN set, change and reset events are audited.',
  'Setting a new PIN signs the patient out everywhere.',
] as const

export const mdsReport = {
  title: 'MDS Executive Dashboard',
  subtitle: 'Weekly Medical Data Summary',
  copy: 'Generates the weekly Medical Data Summary for the Medical Director — financial trends, clinical volumes, and facility occupancy for the last 7 days.',
  schedule: 'Automated Sundays @ 8PM',
  cta: 'Send Report Now',
  modalTitle: 'Send MDS Report',
  modalMessage: 'Are you sure you want to generate and send the Weekly MDS Report to the Medical Director now? This will use the email address configured below.',
  confirm: 'Send Report Now',
  progress: 'Generating and sending MDS Executive Report...',
} as const
