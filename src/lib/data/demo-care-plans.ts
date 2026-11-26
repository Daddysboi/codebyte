/* Synthetic payer and insurance configuration for Finance → Care Plans. Every
   insurer, code and document is invented; no facility record may appear here
   (AGENTS.md rule 8, NDPA 2023). */

export type CarePlanStatus = 'ACTIVE' | 'INACTIVE'

export type HmoProvider = {
  id: string
  name: string
  contactPerson: string
  contactEmail: string
  contactPhone: string
  servicePercentage: number
  drugPercentage: number
  state: string
  lga: string
  expiryDate: string | null
  status: CarePlanStatus
  claimsbyteEnabled: boolean
  claimsbytePayerCode: string | null
  documentCount: number
}

export type InsuranceDocument = {
  id: string
  name: string
  size: string
  uploadedAt: string
}

export type NhiaConfiguration = {
  hcpProviderCode: string
  hospitalName: string
  globalCoverage: number
  drugCoverage: number
  effectiveDate: string
  expiryDate: string
}

export type StaffDiscountConfiguration = {
  percentage: number
  effectiveDate: string
  expiryDate: string
}

export const carePlanStates = [
  'Lagos',
  'Ogun',
  'Oyo',
  'Kano',
  'Rivers',
  'Enugu',
  'FCT',
] as const

export const carePlanLgas: Record<string, string[]> = {
  Lagos: ['Ikeja', 'Lagos Island', 'Surulere', 'Eti-Osa', 'Alimosho'],
  Ogun: ['Abeokuta North', 'Abeokuta South', 'Ifo', 'Sagamu'],
  Oyo: ['Ibadan North', 'Ibadan South-West', 'Egbeda', 'Ogbomosho North'],
  Kano: ['Kano Municipal', 'Nassarawa', 'Fagge', 'Tarauni'],
  Rivers: ['Port Harcourt', 'Obio/Akpor', 'Eleme', 'Ikwerre'],
  Enugu: ['Enugu North', 'Enugu South', 'Nsukka', 'Udi'],
  FCT: ['Abuja Municipal', 'Bwari', 'Gwagwalada', 'Kuje'],
}

export const hmoProviders: HmoProvider[] = [
  {
    id: 'hmo-01',
    name: 'Ashford Health HMO',
    contactPerson: 'Nkechi Adeleke',
    contactEmail: 'claims@ashford.example',
    contactPhone: '0803 441 0198',
    servicePercentage: 100,
    drugPercentage: 90,
    state: 'Lagos',
    lga: 'Ikeja',
    expiryDate: '2026-12-31',
    status: 'ACTIVE',
    claimsbyteEnabled: true,
    claimsbytePayerCode: 'ASHFORD-HMO',
    documentCount: 2,
  },
  {
    id: 'hmo-02',
    name: 'Brightpath Care HMO',
    contactPerson: 'Tunde Bakare',
    contactEmail: 'claims@brightpath.example',
    contactPhone: '0805 220 6614',
    servicePercentage: 95,
    drugPercentage: 85,
    state: 'Lagos',
    lga: 'Surulere',
    expiryDate: '2026-09-30',
    status: 'ACTIVE',
    claimsbyteEnabled: true,
    claimsbytePayerCode: 'BRIGHTPATH',
    documentCount: 1,
  },
  {
    id: 'hmo-03',
    name: 'Lakeshore Mutual HMO',
    contactPerson: 'Aisha Bello',
    contactEmail: 'claims@lakeshore.example',
    contactPhone: '0806 778 1203',
    servicePercentage: 100,
    drugPercentage: 100,
    state: 'Ogun',
    lga: 'Ifo',
    expiryDate: '2027-01-31',
    status: 'ACTIVE',
    claimsbyteEnabled: false,
    claimsbytePayerCode: null,
    documentCount: 3,
  },
  {
    id: 'hmo-04',
    name: 'Meridian Care Plan',
    contactPerson: 'Chidi Okafor',
    contactEmail: 'claims@meridiancare.example',
    contactPhone: '0812 904 7751',
    servicePercentage: 90,
    drugPercentage: 80,
    state: 'FCT',
    lga: 'Abuja Municipal',
    expiryDate: null,
    status: 'ACTIVE',
    claimsbyteEnabled: false,
    claimsbytePayerCode: 'MERIDIAN-CP',
    documentCount: 0,
  },
  {
    id: 'hmo-05',
    name: 'Northfield Health Plan',
    contactPerson: 'Halima Sani',
    contactEmail: 'claims@northfield.example',
    contactPhone: '0809 332 4187',
    servicePercentage: 85,
    drugPercentage: 75,
    state: 'Kano',
    lga: 'Nassarawa',
    expiryDate: '2026-02-28',
    status: 'INACTIVE',
    claimsbyteEnabled: false,
    claimsbytePayerCode: null,
    documentCount: 1,
  },
  {
    id: 'hmo-06',
    name: 'Willowbend Plan',
    contactPerson: 'Bisi Adebayo',
    contactEmail: 'claims@willowbend.example',
    contactPhone: '0814 625 9032',
    servicePercentage: 100,
    drugPercentage: 90,
    state: 'Rivers',
    lga: 'Port Harcourt',
    expiryDate: '2026-11-30',
    status: 'ACTIVE',
    claimsbyteEnabled: true,
    claimsbytePayerCode: 'WILLOWBEND',
    documentCount: 2,
  },
  {
    id: 'hmo-07',
    name: 'Arcadia Care HMO',
    contactPerson: 'Ifeoma Nwosu',
    contactEmail: 'claims@arcadia.example',
    contactPhone: '0807 118 4406',
    servicePercentage: 80,
    drugPercentage: 70,
    state: 'Enugu',
    lga: 'Enugu North',
    expiryDate: '2026-08-31',
    status: 'ACTIVE',
    claimsbyteEnabled: false,
    claimsbytePayerCode: null,
    documentCount: 1,
  },
]

export const nhiaConfiguration: NhiaConfiguration = {
  hcpProviderCode: 'HCP-84219',
  hospitalName: 'Meridian General Hospital',
  globalCoverage: 100,
  drugCoverage: 90,
  effectiveDate: '2025-01-01',
  expiryDate: '2026-12-31',
}

export const staffDiscountConfiguration: StaffDiscountConfiguration = {
  percentage: 25,
  effectiveDate: '2025-06-01',
  expiryDate: '2026-12-31',
}

export const hmoDocuments: InsuranceDocument[] = [
  { id: 'doc-hmo-1', name: 'Ashford approval letter.pdf', size: '248 KB', uploadedAt: '2026-01-14' },
  { id: 'doc-hmo-2', name: 'Ashford tariff schedule.pdf', size: '512 KB', uploadedAt: '2026-01-14' },
  { id: 'doc-hmo-3', name: 'Brightpath approval letter.pdf', size: '196 KB', uploadedAt: '2026-02-03' },
  { id: 'doc-hmo-4', name: 'Lakeshore approval letter.pdf', size: '274 KB', uploadedAt: '2026-01-22' },
  { id: 'doc-hmo-5', name: 'Lakeshore tariff schedule.pdf', size: '438 KB', uploadedAt: '2026-01-22' },
  { id: 'doc-hmo-6', name: 'Lakeshore MOU.pdf', size: '122 KB', uploadedAt: '2026-01-22' },
  { id: 'doc-hmo-7', name: 'Northfield approval letter.pdf', size: '208 KB', uploadedAt: '2025-11-18' },
  { id: 'doc-hmo-8', name: 'Willowbend approval letter.pdf', size: '264 KB', uploadedAt: '2026-03-02' },
  { id: 'doc-hmo-9', name: 'Willowbend tariff schedule.pdf', size: '496 KB', uploadedAt: '2026-03-02' },
  { id: 'doc-hmo-10', name: 'Arcadia approval letter.pdf', size: '184 KB', uploadedAt: '2026-02-17' },
  { id: 'doc-nhis-1', name: 'NHIA provider certificate.pdf', size: '332 KB', uploadedAt: '2025-12-02' },
  { id: 'doc-nhis-2', name: 'NHIA renewal acknowledgement.pdf', size: '186 KB', uploadedAt: '2025-12-02' },
]

export const CAREPLAN_TAB_IDS = ['hmo', 'nhis', 'staff-discount'] as const
export type CarePlanTabId = (typeof CAREPLAN_TAB_IDS)[number]

export function suggestPayerCode(name: string, existingCodes: string[]) {
  const base = name.toUpperCase().replace(/[^A-Z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 32)
  if (!base) return ''
  if (!existingCodes.includes(base)) return base
  let suffix = 2
  while (existingCodes.includes(`${base}-${suffix}`)) suffix += 1
  return `${base.slice(0, 32 - String(suffix).length - 1)}-${suffix}`
}

export function carePlanDate(value: string | null) {
  if (!value) return 'No Expiry'
  const parsed = new Date(`${value}T00:00:00`)
  return Number.isNaN(parsed.getTime()) ? 'No Expiry' : parsed.toLocaleDateString()
}

export function isExpired(value: string | null) {
  if (!value) return false
  return value < new Date().toISOString().slice(0, 10)
}

export function documentsFor(name: string) {
  return hmoDocuments.filter((document) => document.name.toLowerCase().includes(name.split(' ')[0].toLowerCase()))
}
