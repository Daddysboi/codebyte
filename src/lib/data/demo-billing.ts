/* Billing records for the preview's Finance → Billing screens. Field names and
   status values follow the shipped Southward Billing, BillingItem and Payment
   types. Every VALUE is synthetic — no facility record may appear here
   (AGENTS.md rule 8, NDPA 2023). */

export type BillingStatus = 'PENDING' | 'PARTIALLY_PAID' | 'PAID' | 'CANCELLED'

export type BillingItemStatus =
  | 'PENDING'
  | 'PARTIALLY_PAID'
  | 'PAID'
  | 'CANCELLED'
  | 'COVERED'
  | 'REVERSED'
  | 'WAIVED'

export type BillingPatient = {
  id: string
  name: string
  mrn: string
  initials: string
  email: string
}

export type BillingItem = {
  id: string
  identifier: string
  description: string
  quantity: number
  unitPrice: number
  totalPrice: number
  payerAmount: number
  patientAmount: number
  status: BillingItemStatus
  paidBy?: string
  paidAt?: string
  freeReason?: string
  isRecentlyUpdated?: boolean
}

export type BillingPayment = {
  id: string
  amount: number
  method: string
  account: string
  receivedBy: string
  createdAt: string
}

export type Bill = {
  id: string
  identifier: string
  patient: BillingPatient
  totalAmount: number
  amountPaid: number
  balance: number
  walletBalance: number
  familyWalletBalance: number
  status: BillingStatus
  createdAt: string
  updatedAt: string
  items: BillingItem[]
  payments: BillingPayment[]
}

export type DischargeRequest = {
  id: string
  patient: BillingPatient
  admittedAt: string
  requestedAt: string
}

export type WalletOwner = {
  id: string
  kind: 'PATIENT' | 'FAMILY'
  name: string
  detail: string
  balance: number
  outstanding: number
  totalDeposited: number
  members?: BillingPatient[]
}

export type WalletTransaction = {
  id: string
  type: 'DEPOSIT' | 'APPLICATION' | 'REFUND' | 'REVERSAL'
  channel: string
  reference: string
  amount: number
  notes: string
  createdAt: string
}

export const BILLING_TODAY = '2026-03-12'

const patients = {
  amara: { id: 'bp-1', name: 'Amara Okonkwo', mrn: 'MRN-447129', initials: 'AO', email: 'amara.okonkwo@example.test' },
  chinedu: { id: 'bp-2', name: 'Chinedu Okafor', mrn: 'MRN-447088', initials: 'CO', email: 'chinedu.okafor@example.test' },
  fatima: { id: 'bp-3', name: 'Fatima Abdullahi', mrn: 'MRN-447203', initials: 'FA', email: 'fatima.abdullahi@example.test' },
  tunde: { id: 'bp-4', name: 'Tunde Balogun', mrn: 'MRN-447311', initials: 'TB', email: 'tunde.balogun@example.test' },
  ngozi: { id: 'bp-5', name: 'Ngozi Eze', mrn: 'MRN-447402', initials: 'NE', email: 'ngozi.eze@example.test' },
  musa: { id: 'bp-6', name: 'Musa Ibrahim', mrn: 'MRN-447518', initials: 'MI', email: 'musa.ibrahim@example.test' },
  zainab: { id: 'bp-7', name: 'Zainab Bello', mrn: 'MRN-447620', initials: 'ZB', email: 'zainab.bello@example.test' },
  emeka: { id: 'bp-8', name: 'Emeka Nwosu', mrn: 'MRN-447733', initials: 'EN', email: 'emeka.nwosu@example.test' },
} satisfies Record<string, BillingPatient>

const itemStatuses: Record<BillingStatus, [BillingItemStatus, BillingItemStatus]> = {
  PENDING: ['PENDING', 'PENDING'],
  PARTIALLY_PAID: ['PARTIALLY_PAID', 'PENDING'],
  PAID: ['PAID', 'PAID'],
  CANCELLED: ['CANCELLED', 'CANCELLED'],
}

type BillSeed = {
  id: string
  identifier: string
  patient: BillingPatient
  createdAt: string
  status: BillingStatus
  descriptions: [string, string]
  amounts: [number, number]
  payerAmounts?: [number, number]
  walletBalance?: number
  familyWalletBalance?: number
  method?: string
}

function makeBill(seed: BillSeed): Bill {
  const payer = seed.payerAmounts ?? [0, 0]
  const items = seed.descriptions.map((description, index) => {
    const payerAmount = payer[index]
    const patientAmount = seed.amounts[index]
    return {
      id: `${seed.id}-item-${index + 1}`,
      identifier: `${seed.identifier}-I${index + 1}`,
      description,
      quantity: 1,
      unitPrice: patientAmount + payerAmount,
      totalPrice: patientAmount + payerAmount,
      payerAmount,
      patientAmount,
      status: itemStatuses[seed.status][index],
      ...(payerAmount > 0 && seed.status === 'PENDING'
        ? { status: 'COVERED' as const, paidBy: 'Care plan', paidAt: seed.createdAt }
        : {}),
    }
  })
  const totalAmount = items.reduce((sum, item) => sum + item.totalPrice, 0)
  const amountPaid =
    seed.status === 'PAID'
      ? totalAmount
      : seed.status === 'PARTIALLY_PAID'
        ? Math.round((totalAmount * 0.45) / 100) * 100
        : 0
  const payments: BillingPayment[] =
    amountPaid > 0
      ? [
          {
            id: `${seed.id}-payment-1`,
            amount: amountPaid,
            method: seed.method ?? 'CASH',
            account: 'Main Operations Cash Box',
            receivedBy: 'T. Adeyemi',
            createdAt: seed.createdAt,
          },
        ]
      : []
  return {
    id: seed.id,
    identifier: seed.identifier,
    patient: seed.patient,
    totalAmount,
    amountPaid,
    balance: totalAmount - amountPaid,
    walletBalance: seed.walletBalance ?? 0,
    familyWalletBalance: seed.familyWalletBalance ?? 0,
    status:
      amountPaid === totalAmount && seed.status === 'PARTIALLY_PAID' ? 'PAID' : seed.status,
    createdAt: seed.createdAt,
    updatedAt: seed.createdAt,
    items,
    payments,
  }
}

const seeds: BillSeed[] = [
  { id: 'bill-1', identifier: 'BILL-2026-0342', patient: patients.amara, createdAt: '2026-03-12T09:42:00', status: 'PENDING', descriptions: ['Full blood count', 'Consultation fee'], amounts: [12500, 30000], walletBalance: 8400, familyWalletBalance: 15000 },
  { id: 'bill-2', identifier: 'BILL-2026-0341', patient: patients.chinedu, createdAt: '2026-03-12T09:16:00', status: 'PARTIALLY_PAID', descriptions: ['Electrocardiogram', 'Cardiology review'], amounts: [23200, 45000], walletBalance: 3200 },
  { id: 'bill-3', identifier: 'BILL-2026-0340', patient: patients.fatima, createdAt: '2026-03-12T08:55:00', status: 'PAID', descriptions: ['Dressing change', 'Nursing charge'], amounts: [7800, 24000], method: 'POS' },
  { id: 'bill-4', identifier: 'BILL-2026-0339', patient: patients.tunde, createdAt: '2026-03-12T08:31:00', status: 'PENDING', descriptions: ['Chest X-ray', 'Radiology report'], amounts: [28500, 68000], payerAmounts: [0, 0] },
  { id: 'bill-5', identifier: 'BILL-2026-0338', patient: patients.ngozi, createdAt: '2026-03-12T08:04:00', status: 'CANCELLED', descriptions: ['Ultrasound scan', 'Sonographer fee'], amounts: [24000, 30000] },
  { id: 'bill-6', identifier: 'BILL-2026-0337', patient: patients.musa, createdAt: '2026-03-12T07:48:00', status: 'PARTIALLY_PAID', descriptions: ['Malaria parasite test', 'Emergency consultation'], amounts: [6000, 120000], walletBalance: 12500, method: 'BANK_TRANSFER' },
  { id: 'bill-7', identifier: 'BILL-2026-0336', patient: patients.zainab, createdAt: '2026-03-12T07:20:00', status: 'PAID', descriptions: ['Urinalysis', 'Midwife review'], amounts: [4750, 23000] },
  { id: 'bill-8', identifier: 'BILL-2026-0335', patient: patients.emeka, createdAt: '2026-03-12T07:02:00', status: 'PENDING', descriptions: ['Ward bed charge', 'Observation vitals'], amounts: [24000, 14900], familyWalletBalance: 8000 },
  { id: 'bill-9', identifier: 'BILL-2026-0334', patient: patients.amara, createdAt: '2026-03-11T16:34:00', status: 'PAID', descriptions: ['Repeat FBC', 'Review consultation'], amounts: [12500, 20000] },
  { id: 'bill-10', identifier: 'BILL-2026-0333', patient: patients.chinedu, createdAt: '2026-03-11T14:12:00', status: 'PENDING', descriptions: ['Lipid profile', 'Pharmacy supply'], amounts: [18400, 9600], familyWalletBalance: 4200 },
  { id: 'bill-11', identifier: 'BILL-2026-0332', patient: patients.fatima, createdAt: '2026-03-11T11:47:00', status: 'PARTIALLY_PAID', descriptions: ['Maternity package', 'Laboratory panel'], amounts: [75000, 26000], walletBalance: 10000 },
  { id: 'bill-12', identifier: 'BILL-2026-0331', patient: patients.tunde, createdAt: '2026-03-11T09:25:00', status: 'CANCELLED', descriptions: [' CT scan', 'Contrast medium'], amounts: [88000, 21000] },
  { id: 'bill-13', identifier: 'BILL-2026-0330', patient: patients.ngozi, createdAt: '2026-03-10T17:03:00', status: 'PAID', descriptions: ['Eye consultation', 'Visual acuity test'], amounts: [18000, 6500] },
  { id: 'bill-14', identifier: 'BILL-2026-0329', patient: patients.musa, createdAt: '2026-03-10T15:38:00', status: 'PENDING', descriptions: ['Typhoid test', 'Treatment charge'], amounts: [9200, 18500], walletBalance: 6200 },
  { id: 'bill-15', identifier: 'BILL-2026-0328', patient: patients.zainab, createdAt: '2026-03-10T12:19:00', status: 'PARTIALLY_PAID', descriptions: ['Antenatal review', 'Foetal scan'], amounts: [22500, 34000], method: 'POS' },
  { id: 'bill-16', identifier: 'BILL-2026-0327', patient: patients.emeka, createdAt: '2026-03-10T10:44:00', status: 'PAID', descriptions: ['Dental cleaning', 'Consultation fee'], amounts: [14000, 12000] },
  { id: 'bill-17', identifier: 'BILL-2026-0326', patient: patients.amara, createdAt: '2026-03-09T16:22:00', status: 'PENDING', descriptions: ['Allergy test', 'Pharmacy items'], amounts: [16500, 7400], familyWalletBalance: 3000 },
  { id: 'bill-18', identifier: 'BILL-2026-0325', patient: patients.chinedu, createdAt: '2026-03-09T13:09:00', status: 'PAID', descriptions: ['Blood pressure review', 'Medication review'], amounts: [11000, 18000] },
  { id: 'bill-19', identifier: 'BILL-2026-0324', patient: patients.fatima, createdAt: '2026-03-09T10:51:00', status: 'CANCELLED', descriptions: ['Private ward upgrade', 'Additional nursing'], amounts: [45000, 15000] },
  { id: 'bill-20', identifier: 'BILL-2026-0323', patient: patients.tunde, createdAt: '2026-03-09T08:36:00', status: 'PARTIALLY_PAID', descriptions: ['Sputum test', 'Chest physiotherapy'], amounts: [7800, 24000], walletBalance: 4500 },
  { id: 'bill-21', identifier: 'BILL-2026-0322', patient: patients.ngozi, createdAt: '2026-03-05T15:14:00', status: 'PAID', descriptions: ['Ear irrigation', 'Consultation fee'], amounts: [8500, 12000] },
  { id: 'bill-22', identifier: 'BILL-2026-0321', patient: patients.musa, createdAt: '2026-03-05T12:40:00', status: 'PENDING', descriptions: ['Stool microscopy', 'Consultation fee'], amounts: [6500, 13500] },
  { id: 'bill-23', identifier: 'BILL-2026-0320', patient: patients.zainab, createdAt: '2026-03-05T10:05:00', status: 'PARTIALLY_PAID', descriptions: ['Iron studies', 'Midwife review'], amounts: [19000, 21000], familyWalletBalance: 9500 },
  { id: 'bill-24', identifier: 'BILL-2026-0319', patient: patients.emeka, createdAt: '2026-03-05T08:27:00', status: 'CANCELLED', descriptions: ['Duplicate registration', 'Duplicate consultation'], amounts: [2500, 5000] },
]

export const bills: Bill[] = seeds.map(makeBill)

export const findBill = (id?: string): Bill => bills.find((bill) => bill.id === id) ?? bills[0]

bills[0].items[0] = {
  ...bills[0].items[0],
  status: 'PAID',
  paidBy: 'Cash',
  paidAt: '2026-03-12T09:48:00',
  isRecentlyUpdated: true,
}
bills[0].updatedAt = '2026-03-12T09:48:00'

export const dischargeRequests: DischargeRequest[] = [
  { id: 'dr-1', patient: patients.tunde, admittedAt: '2026-03-09', requestedAt: '2026-03-12T10:18:00' },
  { id: 'dr-2', patient: patients.zainab, admittedAt: '2026-03-10', requestedAt: '2026-03-12T09:55:00' },
  { id: 'dr-3', patient: patients.musa, admittedAt: '2026-03-11', requestedAt: '2026-03-12T08:42:00' },
]

export const walletOwners: WalletOwner[] = [
  { id: 'wallet-p-1', kind: 'PATIENT', name: patients.amara.name, detail: patients.amara.mrn, balance: 8400, outstanding: 42500, totalDeposited: 65000 },
  { id: 'wallet-p-2', kind: 'PATIENT', name: patients.chinedu.name, detail: patients.chinedu.mrn, balance: 3200, outstanding: 68200, totalDeposited: 42000 },
  { id: 'wallet-p-3', kind: 'PATIENT', name: patients.fatima.name, detail: patients.fatima.mrn, balance: 10000, outstanding: 0, totalDeposited: 120000 },
  {
    id: 'wallet-f-1',
    kind: 'FAMILY',
    name: 'Okonkwo Family',
    detail: 'FAM-20418 • 4 members',
    balance: 23500,
    outstanding: 42500,
    totalDeposited: 180000,
    members: [patients.amara, patients.emeka, patients.ngozi],
  },
  {
    id: 'wallet-f-2',
    kind: 'FAMILY',
    name: 'Bello Family',
    detail: 'FAM-20426 • 2 members',
    balance: 9500,
    outstanding: 55000,
    totalDeposited: 76000,
    members: [patients.zainab, patients.musa],
  },
]

export const walletTransactions: Record<string, WalletTransaction[]> = {
  'wallet-p-1': [
    { id: 'wt-1', type: 'DEPOSIT', channel: 'Cash', reference: 'DEP-88210', amount: 20000, notes: 'Cash deposit at counter 2', createdAt: '2026-03-12T08:10:00' },
    { id: 'wt-2', type: 'APPLICATION', channel: 'Cashier', reference: 'APP-77104', amount: -11600, notes: 'Applied to BILL-2026-0329', createdAt: '2026-03-11T16:35:00' },
  ],
  'wallet-p-2': [
    { id: 'wt-3', type: 'DEPOSIT', channel: 'Bank Transfer', reference: 'DEP-88196', amount: 15000, notes: 'Transfer reference TRF-30982', createdAt: '2026-03-11T13:20:00' },
  ],
  'wallet-p-3': [
    { id: 'wt-4', type: 'DEPOSIT', channel: 'POS', reference: 'DEP-88031', amount: 30000, notes: 'POS terminal 0142', createdAt: '2026-03-10T10:15:00' },
  ],
  'wallet-f-1': [
    { id: 'wt-5', type: 'DEPOSIT', channel: 'Salary Deduction', reference: 'DEP-87994', amount: 45000, notes: 'March salary deduction', createdAt: '2026-03-08T09:00:00' },
    { id: 'wt-6', type: 'APPLICATION', channel: 'Cashier', reference: 'APP-77081', amount: -21500, notes: 'Applied to BILL-2026-0335', createdAt: '2026-03-12T07:05:00' },
  ],
  'wallet-f-2': [
    { id: 'wt-7', type: 'DEPOSIT', channel: 'POS', reference: 'DEP-87902', amount: 25000, notes: 'Family wallet top-up', createdAt: '2026-03-07T14:32:00' },
  ],
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const billDateKey = (value: string) => value.slice(0, 10)

export const formatCurrency = (value: number) => `NGN ${value.toLocaleString('en-NG')}`

export const formatBillDate = (value: string) => {
  const date = new Date(value)
  const day = String(date.getDate()).padStart(2, '0')
  const hour = String(date.getHours()).padStart(2, '0')
  const minute = String(date.getMinutes()).padStart(2, '0')
  return `${MONTHS[date.getMonth()]} ${day}, ${date.getFullYear()} ${hour}:${minute}`
}

export const formatShortBillDate = (value: string) => {
  const date = new Date(value)
  return `${MONTHS[date.getMonth()]} ${String(date.getDate()).padStart(2, '0')}, ${date.getFullYear()}`
}

export function billingStatsFor(rows: readonly Bill[]) {
  return {
    totalReceived: rows.reduce((sum, bill) => sum + bill.amountPaid, 0),
    unpaidBills: rows
      .filter((bill) => bill.status !== 'CANCELLED')
      .reduce((sum, bill) => sum + bill.balance, 0),
    cancelledPayments: rows
      .filter((bill) => bill.status === 'CANCELLED')
      .reduce((sum, bill) => sum + bill.totalAmount, 0),
    totalBilled: rows
      .filter((bill) => bill.status !== 'CANCELLED')
      .reduce((sum, bill) => sum + bill.totalAmount, 0),
  }
}
