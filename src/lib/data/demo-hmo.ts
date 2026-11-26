/* Synthetic claims and payer fixture for Finance → HMO Management. Every
   record is invented; no facility or patient record may appear here. */

export type ClaimLine = {
  id: string
  description: string
  quantity: number
  payerAmount: number
}

export type ClaimDetail = {
  id: string
  patientName: string
  mrn: string
  policy: string
  createdAt: string
  amount: number
  currency: string
  items: ClaimLine[]
}

export type PayerLedger = {
  id: string
  name: string
  claimsCount: number
  totalOutstanding: number
  currency: string
  claims: ClaimDetail[]
}

export type InvoiceClaim = {
  id: string
  patientName: string
  amount: number
  status: 'SENT' | 'PAID'
}

export type InProgressInvoice = {
  id: string
  number: string
  hmoId: string
  hmoName: string
  status: 'DRAFT' | 'PARTIALLY_PAID'
  dateCreated: string
  claimsCount: number
  totalAmount: number
  amountPaid: number
  currency: string
  claims: InvoiceClaim[]
}

export type ClaimHistoryStatus =
  | 'PAID'
  | 'PARTIALLY_PAID'
  | 'OVERDUE'
  | 'DISPUTED'
  | 'REJECTED'
  | 'CANCELLED'

export type ClaimHistoryItem = {
  id: string
  hmoName: string
  hmoId: string
  claimAmount: number
  amountPaid: number
  status: ClaimHistoryStatus
  dateFinalized: string
  invoiceNumber: string | null
  currency: string
}

const patients = [
  'Amara Okonkwo',
  'Chinedu Okafor',
  'Fatima Abdullahi',
  'Temitope Bello',
  'Ngozi Eze',
  'Musa Ibrahim',
  'Bisi Adebayo',
  'Ifeoma Nwosu',
  'Yusuf Musa',
  'Halima Sani',
] as const

const policyFor = (index: number) => (index % 3 === 0 ? 'NHIS-884210' : `POL-2026-${1040 + index}`)

function claim(id: string, patientIndex: number, amount: number, items: ClaimLine[]): ClaimDetail {
  return {
    id,
    patientName: patients[patientIndex % patients.length],
    mrn: `MRN-${447100 + patientIndex}`,
    policy: policyFor(patientIndex),
    createdAt: `2026-03-${String(2 + (patientIndex % 9)).padStart(2, '0')}`,
    amount,
    currency: 'NGN',
    items,
  }
}

export const claimablePayers: PayerLedger[] = [
  {
    id: 'hmo-01', name: 'Ashford Health HMO', currency: 'NGN', claimsCount: 3, totalOutstanding: 184500,
    claims: [
      claim('clm-001', 0, 85000, [{ id: 'li-1', description: 'Specialist Consultation', quantity: 1, payerAmount: 13500 }, { id: 'li-2', description: 'Abdominal Ultrasound', quantity: 1, payerAmount: 18000 }]),
      claim('clm-002', 3, 62000, [{ id: 'li-3', description: 'General Ward Bed', quantity: 2, payerAmount: 48000 }]),
      claim('clm-003', 6, 37500, [{ id: 'li-4', description: 'Full Blood Count', quantity: 1, payerAmount: 4500 }, { id: 'li-5', description: 'Malaria Parasite Test', quantity: 1, payerAmount: 3000 }]),
    ],
  },
  {
    id: 'hmo-02', name: 'Brightpath Care HMO', currency: 'NGN', claimsCount: 2, totalOutstanding: 142000,
    claims: [
      claim('clm-004', 1, 95000, [{ id: 'li-6', description: 'Caesarean Section', quantity: 1, payerAmount: 95000 }]),
      claim('clm-005', 4, 47000, [{ id: 'li-7', description: 'Chest X-Ray', quantity: 1, payerAmount: 9500 }, { id: 'li-8', description: 'Minor Dressing', quantity: 2, payerAmount: 15000 }]),
    ],
  },
  {
    id: 'hmo-03', name: 'Lakeshore Mutual HMO', currency: 'NGN', claimsCount: 2, totalOutstanding: 98000,
    claims: [
      claim('clm-006', 2, 56000, [{ id: 'li-9', description: 'Liver Function Test', quantity: 1, payerAmount: 12500 }, { id: 'li-10', description: 'General Consultation', quantity: 1, payerAmount: 8500 }]),
      claim('clm-007', 7, 42000, [{ id: 'li-11', description: 'Intensive Care Bed', quantity: 1, payerAmount: 42000 }]),
    ],
  },
  {
    id: 'hmo-04', name: 'Meridian Care Plan', currency: 'NGN', claimsCount: 1, totalOutstanding: 64000,
    claims: [claim('clm-008', 5, 64000, [{ id: 'li-12', description: 'Suturing', quantity: 2, payerAmount: 24000 }])],
  },
  {
    id: 'hmo-05', name: 'Northfield Health Plan', currency: 'NGN', claimsCount: 2, totalOutstanding: 117500,
    claims: [
      claim('clm-009', 8, 72500, [{ id: 'li-13', description: 'Normal Delivery', quantity: 1, payerAmount: 72500 }]),
      claim('clm-010', 9, 45000, [{ id: 'li-14', description: 'Optometry Refraction', quantity: 1, payerAmount: 7000 }]),
    ],
  },
  {
    id: 'hmo-06', name: 'Willowbend Plan', currency: 'NGN', claimsCount: 1, totalOutstanding: 38500,
    claims: [claim('clm-011', 1, 38500, [{ id: 'li-15', description: 'Prescription Dispensing', quantity: 4, payerAmount: 6000 }])],
  },
  {
    id: 'hmo-07', name: 'Arcadia Wellness', currency: 'NGN', claimsCount: 1, totalOutstanding: 51000,
    claims: [claim('clm-012', 4, 51000, [{ id: 'li-16', description: 'Ambulance Transfer', quantity: 12, payerAmount: 10200 }])],
  },
  {
    id: 'hmo-08', name: 'Peakline Care Plan', currency: 'NGN', claimsCount: 1, totalOutstanding: 76000,
    claims: [claim('clm-013', 6, 76000, [{ id: 'li-17', description: 'Medical Certificate', quantity: 1, payerAmount: 5000 }])],
  },
  {
    id: 'hmo-09', name: 'Verity Health HMO', currency: 'NGN', claimsCount: 1, totalOutstanding: 43000,
    claims: [claim('clm-014', 2, 43000, [{ id: 'li-18', description: 'New Patient Registration', quantity: 1, payerAmount: 2500 }])],
  },
  {
    id: 'hmo-10', name: 'Unity care plan', currency: 'NGN', claimsCount: 1, totalOutstanding: 29500,
    claims: [claim('clm-015', 9, 29500, [{ id: 'li-19', description: 'Record Retrieval', quantity: 1, payerAmount: 1500 }])],
  },
  {
    id: 'hmo-11', name: 'Beacon Health', currency: 'NGN', claimsCount: 1, totalOutstanding: 68000,
    claims: [claim('clm-016', 7, 68000, [{ id: 'li-20', description: 'General Ward Bed', quantity: 2, payerAmount: 48000 }])],
  },
  {
    id: 'hmo-12', name: 'Evergreen Plan', currency: 'NGN', claimsCount: 1, totalOutstanding: 34000,
    claims: [claim('clm-017', 3, 34000, [{ id: 'li-21', description: 'Full Blood Count', quantity: 1, payerAmount: 4500 }])],
  },
]

export const inProgressInvoices: InProgressInvoice[] = [
  {
    id: 'inv-01', number: 'INV-2603-001', hmoId: 'hmo-01', hmoName: 'Ashford Health HMO', status: 'PARTIALLY_PAID',
    dateCreated: '2026-03-04', claimsCount: 3, totalAmount: 184500, amountPaid: 55000, currency: 'NGN',
    claims: [
      { id: 'clm-101', patientName: 'Amara Okonkwo', amount: 85000, status: 'PAID' },
      { id: 'clm-102', patientName: 'Temitope Bello', amount: 62000, status: 'SENT' },
      { id: 'clm-103', patientName: 'Bisi Adebayo', amount: 37500, status: 'SENT' },
    ],
  },
  {
    id: 'inv-02', number: 'INV-2603-002', hmoId: 'hmo-02', hmoName: 'Brightpath Care HMO', status: 'DRAFT',
    dateCreated: '2026-03-05', claimsCount: 2, totalAmount: 142000, amountPaid: 0, currency: 'NGN',
    claims: [
      { id: 'clm-104', patientName: 'Chinedu Okafor', amount: 95000, status: 'SENT' },
      { id: 'clm-105', patientName: 'Ngozi Eze', amount: 47000, status: 'SENT' },
    ],
  },
  {
    id: 'inv-03', number: 'INV-2603-003', hmoId: 'hmo-03', hmoName: 'Lakeshore Mutual HMO', status: 'PARTIALLY_PAID',
    dateCreated: '2026-03-06', claimsCount: 2, totalAmount: 98000, amountPaid: 42000, currency: 'NGN',
    claims: [
      { id: 'clm-106', patientName: 'Fatima Abdullahi', amount: 56000, status: 'SENT' },
      { id: 'clm-107', patientName: 'Ifeoma Nwosu', amount: 42000, status: 'PAID' },
    ],
  },
  {
    id: 'inv-04', number: 'INV-2603-004', hmoId: 'hmo-04', hmoName: 'Meridian Care Plan', status: 'DRAFT',
    dateCreated: '2026-03-07', claimsCount: 1, totalAmount: 64000, amountPaid: 0, currency: 'NGN',
    claims: [{ id: 'clm-108', patientName: 'Musa Ibrahim', amount: 64000, status: 'SENT' }],
  },
  {
    id: 'inv-05', number: 'INV-2603-005', hmoId: 'hmo-05', hmoName: 'Northfield Health Plan', status: 'PARTIALLY_PAID',
    dateCreated: '2026-03-08', claimsCount: 2, totalAmount: 117500, amountPaid: 72500, currency: 'NGN',
    claims: [
      { id: 'clm-109', patientName: 'Yusuf Musa', amount: 72500, status: 'PAID' },
      { id: 'clm-110', patientName: 'Halima Sani', amount: 45000, status: 'SENT' },
    ],
  },
  {
    id: 'inv-06', number: 'INV-2603-006', hmoId: 'hmo-06', hmoName: 'Willowbend Plan', status: 'DRAFT',
    dateCreated: '2026-03-09', claimsCount: 1, totalAmount: 38500, amountPaid: 0, currency: 'NGN',
    claims: [{ id: 'clm-111', patientName: 'Chinedu Okafor', amount: 38500, status: 'SENT' }],
  },
]

const historyStatuses: ClaimHistoryStatus[] = [
  'PAID', 'PAID', 'PAID', 'PAID', 'PAID', 'PARTIALLY_PAID', 'PARTIALLY_PAID', 'OVERDUE',
  'OVERDUE', 'DISPUTED', 'DISPUTED', 'REJECTED', 'CANCELLED', 'PAID', 'OVERDUE',
  'PARTIALLY_PAID', 'PAID', 'DISPUTED', 'CANCELLED', 'PAID',
]

export const claimHistory: ClaimHistoryItem[] = historyStatuses.map((status, index) => ({
  id: `clm-h-${String(index + 1).padStart(3, '0')}`,
  hmoId: claimablePayers[index % claimablePayers.length].id,
  hmoName: claimablePayers[index % claimablePayers.length].name,
  claimAmount: 28000 + index * 6200,
  amountPaid: status === 'PAID' ? 28000 + index * 6200 : status === 'PARTIALLY_PAID' ? Math.round((28000 + index * 6200) * 0.6) : 0,
  status,
  dateFinalized: `2026-02-${String(3 + (index % 24)).padStart(2, '0')}`,
  invoiceNumber: index % 4 === 0 ? null : `INV-2602-${String(41 + index).padStart(3, '0')}`,
  currency: 'NGN',
}))

export const HISTORY_FILTERS = ['ALL', 'PAID', 'PARTIALLY_PAID', 'OVERDUE', 'DISPUTED', 'REJECTED', 'CANCELLED'] as const
export type HistoryFilter = (typeof HISTORY_FILTERS)[number]

export function historyCounts() {
  return {
    paid: claimHistory.filter((item) => item.status === 'PAID').length,
    overdue: claimHistory.filter((item) => item.status === 'OVERDUE').length,
    disputed: claimHistory.filter((item) => item.status === 'DISPUTED').length,
    cancelled: claimHistory.filter((item) => item.status === 'CANCELLED').length,
  }
}

export function formatNgn(amount: number) {
  return `₦${Math.round(amount).toLocaleString('en-NG')}`
}

export function createdLabel(date: string) {
  const parsed = new Date(`${date}T00:00:00`)
  return Number.isNaN(parsed.getTime())
    ? 'N/A'
    : parsed.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: '2-digit' })
}
