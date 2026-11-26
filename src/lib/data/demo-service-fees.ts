/* Synthetic payer-rule fixture for Finance → Service Fees. No facility record
   may appear here (AGENTS.md rule 8, NDPA 2023). */

export const SERVICE_CATEGORIES = [
  'CONSULTATION',
  'LABORATORY',
  'RADIOLOGY',
  'PHARMACY',
  'PROCEDURE',
  'ADMISSION',
  'REGISTRATION',
  'DELIVERY',
  'CERTIFICATE',
  'ADMINISTRATIVE',
  'TRANSPORT',
  'OPTOMETRY',
  'OTHER',
] as const

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number]

export const BILLING_TYPES = ['FLAT_FEE', 'PER_HOUR', 'PER_DAY', 'PER_UNIT', 'PER_KM'] as const

export type BillingType = (typeof BILLING_TYPES)[number]

export type ServiceFeeItem = {
  id: string
  code: string
  name: string
  category: ServiceCategory
  billingType: BillingType
  standardAmount: number
  labAmount: number | null
  nhisPrice: number | null
  nhisCode: string | null
}

export type PayerRule = {
  id: string
  payerKey: string
  payerLabel: string
  price: number | null
  coverage: number | null
  applicable: boolean
  free: boolean
  limitType: string
  annualLimit: number | null
  bedGraceMode: 'STANDARD' | 'CUSTOM' | 'FREE'
  bedGraceHours: string
  repeatPolicy: string
  freeItems: FreeItem[]
}

export type FreeItem = {
  id: string
  type: 'DRUG' | 'LAB_TEST' | 'RADIOLOGY_SCAN' | 'SERVICE'
  name: string
  code: string
  quantity: number
  price: number | null
}

export const serviceFeeItems: ServiceFeeItem[] = [
  { id: 'sf-01', code: 'CON-GEN', name: 'General Consultation', category: 'CONSULTATION', billingType: 'FLAT_FEE', standardAmount: 8500, labAmount: null, nhisPrice: 7200, nhisCode: 'CON-GEN' },
  { id: 'sf-02', code: 'CON-SPE', name: 'Specialist Consultation', category: 'CONSULTATION', billingType: 'FLAT_FEE', standardAmount: 15000, labAmount: null, nhisPrice: 12500, nhisCode: 'CON-SPE' },
  { id: 'sf-03', code: 'CON-PED', name: 'Pediatric Consultation', category: 'CONSULTATION', billingType: 'FLAT_FEE', standardAmount: 10000, labAmount: null, nhisPrice: 8500, nhisCode: 'CON-PED' },
  { id: 'sf-04', code: 'LAB-FBC', name: 'Full Blood Count', category: 'LABORATORY', billingType: 'FLAT_FEE', standardAmount: 4500, labAmount: 3200, nhisPrice: 3800, nhisCode: 'LAB-FBC' },
  { id: 'sf-05', code: 'LAB-MP', name: 'Malaria Parasite Test', category: 'LABORATORY', billingType: 'FLAT_FEE', standardAmount: 3000, labAmount: 2200, nhisPrice: null, nhisCode: null },
  { id: 'sf-06', code: 'LAB-LFT', name: 'Liver Function Test', category: 'LABORATORY', billingType: 'FLAT_FEE', standardAmount: 12500, labAmount: 9500, nhisPrice: 11000, nhisCode: 'LAB-LFT' },
  { id: 'sf-07', code: 'RAD-CXR', name: 'Chest X-Ray', category: 'RADIOLOGY', billingType: 'FLAT_FEE', standardAmount: 9500, labAmount: 7000, nhisPrice: 8200, nhisCode: 'RAD-CXR' },
  { id: 'sf-08', code: 'RAD-USG', name: 'Abdominal Ultrasound', category: 'RADIOLOGY', billingType: 'FLAT_FEE', standardAmount: 18000, labAmount: 13500, nhisPrice: null, nhisCode: null },
  { id: 'sf-09', code: 'PHA-DSP', name: 'Prescription Dispensing', category: 'PHARMACY', billingType: 'PER_UNIT', standardAmount: 1500, labAmount: null, nhisPrice: 0, nhisCode: 'PHA-DSP' },
  { id: 'sf-10', code: 'PHA-IVF', name: 'IV Fluid Administration', category: 'PHARMACY', billingType: 'PER_HOUR', standardAmount: 6500, labAmount: null, nhisPrice: 5800, nhisCode: 'PHA-IVF' },
  { id: 'sf-11', code: 'PRC-DRS', name: 'Minor Dressing', category: 'PROCEDURE', billingType: 'FLAT_FEE', standardAmount: 7500, labAmount: null, nhisPrice: 6500, nhisCode: 'PRC-DRS' },
  { id: 'sf-12', code: 'PRC-SUT', name: 'Suturing', category: 'PROCEDURE', billingType: 'PER_UNIT', standardAmount: 12000, labAmount: null, nhisPrice: 10500, nhisCode: 'PRC-SUT' },
  { id: 'sf-13', code: 'ADM-WRD', name: 'General Ward Bed', category: 'ADMISSION', billingType: 'PER_DAY', standardAmount: 24000, labAmount: null, nhisPrice: 20000, nhisCode: 'ADM-WRD' },
  { id: 'sf-14', code: 'ADM-ICU', name: 'Intensive Care Bed', category: 'ADMISSION', billingType: 'PER_DAY', standardAmount: 95000, labAmount: null, nhisPrice: 78000, nhisCode: 'ADM-ICU' },
  { id: 'sf-15', code: 'REG-NEW', name: 'New Patient Registration', category: 'REGISTRATION', billingType: 'FLAT_FEE', standardAmount: 2500, labAmount: null, nhisPrice: 0, nhisCode: 'REG-NEW' },
  { id: 'sf-16', code: 'REG-REV', name: 'Record Retrieval', category: 'REGISTRATION', billingType: 'FLAT_FEE', standardAmount: 1500, labAmount: null, nhisPrice: null, nhisCode: null },
  { id: 'sf-17', code: 'DEL-NRM', name: 'Normal Delivery', category: 'DELIVERY', billingType: 'FLAT_FEE', standardAmount: 145000, labAmount: null, nhisPrice: 120000, nhisCode: 'DEL-NRM' },
  { id: 'sf-18', code: 'DEL-CES', name: 'Caesarean Section', category: 'DELIVERY', billingType: 'FLAT_FEE', standardAmount: 285000, labAmount: null, nhisPrice: 235000, nhisCode: 'DEL-CES' },
  { id: 'sf-19', code: 'CER-BIR', name: 'Birth Certificate', category: 'CERTIFICATE', billingType: 'FLAT_FEE', standardAmount: 3500, labAmount: null, nhisPrice: null, nhisCode: null },
  { id: 'sf-20', code: 'CER-MED', name: 'Medical Certificate', category: 'CERTIFICATE', billingType: 'FLAT_FEE', standardAmount: 5000, labAmount: null, nhisPrice: 4500, nhisCode: 'CER-MED' },
  { id: 'sf-21', code: 'ADM-FILE', name: 'File Handling', category: 'ADMINISTRATIVE', billingType: 'FLAT_FEE', standardAmount: 1200, labAmount: null, nhisPrice: 0, nhisCode: 'ADM-FILE' },
  { id: 'sf-22', code: 'TRN-AMB', name: 'Ambulance Transfer', category: 'TRANSPORT', billingType: 'PER_KM', standardAmount: 850, labAmount: null, nhisPrice: null, nhisCode: null },
  { id: 'sf-23', code: 'OPT-REF', name: 'Optometry Refraction', category: 'OPTOMETRY', billingType: 'FLAT_FEE', standardAmount: 7000, labAmount: null, nhisPrice: 6000, nhisCode: 'OPT-REF' },
  { id: 'sf-24', code: 'OTH-MISC', name: 'Miscellaneous Service', category: 'OTHER', billingType: 'FLAT_FEE', standardAmount: 2000, labAmount: null, nhisPrice: null, nhisCode: null },
]

export const payerRuleSeeds: Record<string, PayerRule[]> = {
  'sf-01': [
    {
      id: 'rule-nhis-sf-01', payerKey: 'NHIS', payerLabel: 'NHIS / NHIA', price: 7200, coverage: 100,
      applicable: true, free: false, limitType: 'ANNUAL', annualLimit: 12, bedGraceMode: 'STANDARD',
      bedGraceHours: '24', repeatPolicy: 'FIRST_VISIT_ONLY',
      freeItems: [
        { id: 'fi-01', type: 'DRUG', name: 'Paracetamol 500mg', code: 'DRG-PAR', quantity: 2, price: null },
        { id: 'fi-02', type: 'LAB_TEST', name: 'Full Blood Count', code: 'LAB-FBC', quantity: 1, price: 0 },
      ],
    },
    {
      id: 'rule-cash-sf-01', payerKey: 'CASH', payerLabel: 'Cash / Self-Pay', price: 8500, coverage: null,
      applicable: true, free: false, limitType: 'NONE', annualLimit: null, bedGraceMode: 'STANDARD',
      bedGraceHours: '24', repeatPolicy: '', freeItems: [],
    },
    {
      id: 'rule-hmo-sf-01', payerKey: 'HMO:hmo-01', payerLabel: 'Ashford Health HMO', price: 8000, coverage: 90,
      applicable: true, free: false, limitType: 'NONE', annualLimit: null, bedGraceMode: 'STANDARD',
      bedGraceHours: '24', repeatPolicy: 'FOLLOW_UP_DISCOUNT', freeItems: [],
    },
  ],
  'sf-17': [
    {
      id: 'rule-nhis-sf-17', payerKey: 'NHIS', payerLabel: 'NHIS / NHIA', price: 120000, coverage: 100,
      applicable: true, free: false, limitType: 'LIFETIME', annualLimit: 1, bedGraceMode: 'CUSTOM',
      bedGraceHours: '48', repeatPolicy: '',
      freeItems: [
        { id: 'fi-03', type: 'DRUG', name: 'Oxytocin', code: 'DRG-OXY', quantity: 1, price: null },
      ],
    },
    {
      id: 'rule-cash-sf-17', payerKey: 'CASH', payerLabel: 'Cash / Self-Pay', price: 145000, coverage: null,
      applicable: true, free: false, limitType: 'NONE', annualLimit: null, bedGraceMode: 'STANDARD',
      bedGraceHours: '24', repeatPolicy: '', freeItems: [],
    },
  ],
}

export const serviceFeePayers = [
  { id: 'hmo-01', name: 'Ashford Health HMO', coverage: 90 },
  { id: 'hmo-02', name: 'Leadstone HMO', coverage: 85 },
  { id: 'hmo-03', name: 'Wellnest Health', coverage: 100 },
] as const

export const freeItemCatalogue: FreeItem[] = [
  { id: 'cat-drug-1', type: 'DRUG', name: 'Paracetamol 500mg', code: 'DRG-PAR', quantity: 1, price: null },
  { id: 'cat-drug-2', type: 'DRUG', name: 'Amoxicillin 500mg', code: 'DRG-AMX', quantity: 1, price: null },
  { id: 'cat-lab-1', type: 'LAB_TEST', name: 'Full Blood Count', code: 'LAB-FBC', quantity: 1, price: null },
  { id: 'cat-lab-2', type: 'LAB_TEST', name: 'Malaria Parasite Test', code: 'LAB-MP', quantity: 1, price: null },
  { id: 'cat-scan-1', type: 'RADIOLOGY_SCAN', name: 'Chest X-Ray', code: 'RAD-CXR', quantity: 1, price: null },
  { id: 'cat-svc-1', type: 'SERVICE', name: 'General Consultation', code: 'CON-GEN', quantity: 1, price: null },
]

export const NHIS_LIMIT_TYPES = ['ANNUAL', 'LIFETIME', 'PER_ADMISSION'] as const
export const NHIS_LIMIT_LABELS: Record<(typeof NHIS_LIMIT_TYPES)[number], string> = {
  ANNUAL: 'Annual Limit',
  LIFETIME: 'Lifetime Limit',
  PER_ADMISSION: 'Per Admission',
}

export const CONSULTATION_REPEAT_POLICIES = ['FIRST_VISIT_ONLY', 'EVERY_VISIT', 'FOLLOW_UP_DISCOUNT', 'NO_FOLLOW_UP'] as const
export const CONSULTATION_REPEAT_LABELS: Record<(typeof CONSULTATION_REPEAT_POLICIES)[number], string> = {
  FIRST_VISIT_ONLY: 'Bill once per payer',
  EVERY_VISIT: 'Bill at every visit',
  FOLLOW_UP_DISCOUNT: 'Follow-up after first visit',
  NO_FOLLOW_UP: 'No follow-up billing',
}

export const CONSULTATION_CODES = ['CON-GEN', 'CON-SPE', 'CON-PED'] as const

export function categoryLabel(category: ServiceCategory) {
  return category.replace(/_/g, ' ')
}

export function billingLabel(type: BillingType) {
  return type.replace('_', ' ')
}

export function serviceMoney(amount: number | null | undefined) {
  if (amount == null) return '—'
  if (amount === 0) return 'Free'
  return `₦${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}
