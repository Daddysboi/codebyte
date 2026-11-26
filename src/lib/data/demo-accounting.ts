/* Accounting records for the preview's Finance → Accounting screen. Field names,
   statuses and enum values follow the shipped Southward accounting types. Every
   VALUE is synthetic — no facility record may appear here (AGENTS.md rule 8,
   NDPA 2023). */

export type GroupBy = 'daily' | 'weekly' | 'monthly'
export type AccountingTabId =
  | 'transactions'
  | 'payables'
  | 'daily-audit'
  | 'aging'
  | 'bank-recon'
  | 'general-ledger'

export type InternalAccountType =
  | 'OPERATIONAL'
  | 'BANK_ACCOUNT'
  | 'DIRECTOR_LOAN'
  | 'SAVINGS'
  | 'EQUITY'
  | 'NON_CASH'

export type InternalAccount = {
  id: string
  name: string
  type: InternalAccountType
  balance: number
  bankName: string
  accountNumber: string
}

export type LedgerCategory = 'REVENUE' | 'EXPENSE' | 'FUNDING'
export type AccountingFlow = 'DEBIT' | 'CREDIT'
export type PaymentMethod =
  | 'CASH'
  | 'BANK_TRANSFER'
  | 'POS'
  | 'CARD'
  | 'MOBILE'
  | 'CHEQUE'
  | 'INSURANCE'
  | 'SALARY_DEDUCTION'
  | 'UNKNOWN'

export type Transaction = {
  id: string
  identifier: string
  transactionDate: string
  serviceName: string
  accountCode?: string
  accountName: string
  internalAccountId?: string
  accountType: string
  department?: string
  category: LedgerCategory
  flowType: AccountingFlow
  amount: number
  runningBalance: number
  recordedByUser: string
  patient?: string
  description: string
}

export type TrendPoint = { label: string; revenue: number; expenses: number }
export type NamedAmount = { name: string; amount: number }
export type DepartmentRevenue = {
  name: string
  revenue: number
  transactions: number
  growth: number
}

export type DashboardChartData = {
  revenueTrend: Record<GroupBy, TrendPoint[]>
  paymentMethodBreakdown: { method: PaymentMethod; amount: number; count: number }[]
  expenseBreakdown: NamedAmount[]
  departmentRevenue: DepartmentRevenue[]
}

export type PayableStatus =
  | 'PENDING'
  | 'PAID'
  | 'PARTIALLY_PAID'
  | 'CANCELLED'
  | 'SCHEDULED'
  | 'OVERDUE'

export type AccountPayable = {
  id: string
  identifier: string
  title: string
  beneficiary: string
  beneficiaryEmail: string
  dueDate: string
  totalAmount: number
  balanceDue: number
  status: PayableStatus
  payroll: boolean
  liabilityCode: string
  expenseType: string
  internalReference: string
  notes: string
  attachments: number
  creator: string
}

export type ExpenseCode = {
  id: string
  code: string
  name: string
  type: string
  category:
    | 'UTILITIES'
    | 'OPERATING'
    | 'MAINTENANCE'
    | 'MEDICAL SUPPLY'
    | 'SERVICES'
    | 'OTHER'
  glAccountCode: string
  inventoryLinked: boolean
  active: boolean
}

export type AuditCollection = {
  id: string
  reference: string
  time: string
  serviceName: string
  patient: string
  department: string
  method: PaymentMethod
  accountName: string
  amount: number
  waived: number
  nonCash: boolean
}

export type AgingBucketKey = '0_30' | '31_60' | '61_90' | '90_PLUS'
export type AgingKind = 'ar' | 'ap'

export type AgingBucket = {
  key: AgingBucketKey
  label: string
  pill: string
  amount: number
  count: number
}

export type AgingDetail = {
  id: string
  source?: string
  account: string
  ref: string
  date: string
  age: number
  bucket: AgingBucketKey
  status: string
  balance: number
}

export type AgingReportData = {
  buckets: AgingBucket[]
  details: AgingDetail[]
  total: number
}

export type BankStatementLine = {
  id: string
  date: string
  description: string
  note?: string
  debit: number
  credit: number
  balance: number
  matchStatus: 'MATCHED' | 'MANUAL' | 'UNMATCHED'
  confidence?: number
  paymentId?: string
}

export type BankStatementUpload = {
  id: string
  identifier: string
  status: 'UPLOADED' | 'MATCHED'
  internalAccountId: string
  bankName: string
  accountNumber: string
  periodStart: string
  periodEnd: string
  openingBalance: number
  closingBalance: number
  totalIn: number
  totalOut: number
  matchedCount: number
  createdAt: string
  lines: BankStatementLine[]
}

export type BankPayment = {
  id: string
  reference: string
  amount: number
  date: string
}

export type LedgerAccountType =
  | 'ASSET'
  | 'LIABILITY'
  | 'EQUITY'
  | 'REVENUE'
  | 'EXPENSE'

export type LedgerTrialRow = {
  code: string
  name: string
  type: LedgerAccountType
  debit: number
  credit: number
  balance: number
}

export type LedgerEntryLine = {
  account: string
  code: string
  debit: number
  credit: number
  memo: string
}

export type LedgerEntry = {
  id: string
  identifier: string
  postingType: string
  entryDate: string
  sourceType: string
  memo: string
  lines: LedgerEntryLine[]
}

export type LedgerAssertion = {
  balanced: boolean
  totalDebits: number
  totalCredits: number
  entryCount: number
  revenueInLedger: number
  patientInsuranceRevenue: number
  cashCollected: number
  waivers: number
  tradePayables: number
  payrollLiabilities: number
}

export type PayrollAllocation = {
  id: string
  name: string
  role: string
  balance: number
}

export const ACCOUNTING_TODAY = '2026-03-12'

export const internalAccounts: InternalAccount[] = [
  { id: 'acct-1', name: 'Hospital Main Operations', type: 'OPERATIONAL', balance: 1842500, bankName: 'Internal vault', accountNumber: 'CASH-001' },
  { id: 'acct-2', name: 'Zenith Main Inflow', type: 'BANK_ACCOUNT', balance: 3260800, bankName: 'Zenith Bank', accountNumber: '0123456789' },
  { id: 'acct-3', name: 'Access Collections', type: 'BANK_ACCOUNT', balance: 967400, bankName: 'Access Bank', accountNumber: '0691234567' },
  { id: 'acct-4', name: 'Petty Cash Box', type: 'OPERATIONAL', balance: 185000, bankName: 'Internal vault', accountNumber: 'CASH-014' },
  { id: 'acct-5', name: 'Director Loan Account', type: 'DIRECTOR_LOAN', balance: -420000, bankName: 'Internal ledger', accountNumber: 'LOAN-001' },
  { id: 'acct-6', name: 'Fixed Deposit Reserve', type: 'SAVINGS', balance: 2500000, bankName: 'Zenith Bank', accountNumber: '0987654321' },
  { id: 'acct-7', name: 'Sample Test Account', type: 'BANK_ACCOUNT', balance: 12000, bankName: 'Sample Bank', accountNumber: '0000000000' },
]

export const findInternalAccount = (id?: string): InternalAccount | undefined =>
  internalAccounts.find((account) => account.id === id)

export const visibleAccountOptions = internalAccounts.filter(
  (account) => !/test|sample/i.test(account.name),
)

type TransactionSeed = Omit<Transaction, 'id'>

const transactionSeeds: TransactionSeed[] = [
  { identifier: 'TXN-884210', transactionDate: '2026-03-12', serviceName: 'Consultation fee — general outpatient', accountCode: '1100', accountName: 'Hospital Main Operations', internalAccountId: 'acct-1', accountType: 'ASSET', department: 'General Outpatient', category: 'REVENUE', flowType: 'DEBIT', amount: 15000, runningBalance: 1857500, recordedByUser: 'T. Adeyemi', patient: 'Amara Okonkwo', description: 'Consultation billed against BILL-2026-0342 and settled at counter 2.' },
  { identifier: 'TXN-884209', transactionDate: '2026-03-12', serviceName: 'Full blood count', accountCode: '4100', accountName: 'Laboratory Services', accountType: 'REVENUE', department: 'Laboratory', category: 'REVENUE', flowType: 'CREDIT', amount: 12500, runningBalance: 1870000, recordedByUser: 'K. Adeleke', patient: 'Amara Okonkwo', description: 'Haematology panel released and posted to the patient bill.' },
  { identifier: 'TXN-884208', transactionDate: '2026-03-12', serviceName: 'Bank transfer — Zenith Health HMO', accountCode: '1200', accountName: 'Zenith Main Inflow', internalAccountId: 'acct-2', accountType: 'ASSET', category: 'REVENUE', flowType: 'DEBIT', amount: 248000, runningBalance: 3508800, recordedByUser: 'A. Nwosu', description: 'HMO remittance for the February claims batch.' },
  { identifier: 'TXN-884207', transactionDate: '2026-03-12', serviceName: 'Electricity supply — GENCO', accountCode: '5100', accountName: 'Utilities Expense', accountType: 'EXPENSE', category: 'EXPENSE', flowType: 'CREDIT', amount: 184500, runningBalance: 3324300, recordedByUser: 'A. Nwosu', description: 'March electricity invoice paid from the main operating account.' },
  { identifier: 'TXN-884206', transactionDate: '2026-03-12', serviceName: 'Card terminal settlement', accountCode: '1200', accountName: 'Access Collections', internalAccountId: 'acct-3', accountType: 'ASSET', category: 'REVENUE', flowType: 'DEBIT', amount: 76300, runningBalance: 1043700, recordedByUser: 'N. Eze', description: 'Daily POS terminal settlement across counters 1 to 4.' },
  { identifier: 'TXN-884205', transactionDate: '2026-03-12', serviceName: 'Medical supplies — Orthopaedics', accountCode: '5200', accountName: 'Medical Supplies', accountType: 'EXPENSE', category: 'EXPENSE', flowType: 'CREDIT', amount: 96200, runningBalance: 947500, recordedByUser: 'S. Bello', description: 'Consumables restocked for the orthopaedic ward.' },
  { identifier: 'TXN-884204', transactionDate: '2026-03-12', serviceName: 'Cash box funding', accountCode: '1100', accountName: 'Petty Cash Box', internalAccountId: 'acct-4', accountType: 'ASSET', category: 'FUNDING', flowType: 'DEBIT', amount: 50000, runningBalance: 235000, recordedByUser: 'A. Nwosu', description: 'Petty cash top-up for out-of-hours purchases.' },
  { identifier: 'TXN-884203', transactionDate: '2026-03-12', serviceName: 'Radiology report — chest X-ray', accountCode: '4100', accountName: 'Radiology Services', accountType: 'REVENUE', department: 'Radiology', category: 'REVENUE', flowType: 'CREDIT', amount: 28500, runningBalance: 1012200, recordedByUser: 'Dr. A. Aduma', patient: 'Tunde Balogun', description: 'Report released against BILL-2026-0334.' },
  { identifier: 'TXN-884202', transactionDate: '2026-03-11', serviceName: 'Insurance settlement — Leadway', accountCode: '1200', accountName: 'Zenith Main Inflow', internalAccountId: 'acct-2', accountType: 'ASSET', category: 'REVENUE', flowType: 'DEBIT', amount: 186400, runningBalance: 3262400, recordedByUser: 'A. Nwosu', description: 'Claim CLM-2026-0182 settled in full.' },
  { identifier: 'TXN-884201', transactionDate: '2026-03-11', serviceName: 'Staff overtime', accountCode: '5300', accountName: 'Salaries & Wages', accountType: 'EXPENSE', category: 'EXPENSE', flowType: 'CREDIT', amount: 147800, runningBalance: 3114600, recordedByUser: 'H. Musa', description: 'February overtime for nursing and security staff.' },
  { identifier: 'TXN-884200', transactionDate: '2026-03-11', serviceName: 'Pharmacy cash sales', accountCode: '4100', accountName: 'Pharmacy Sales', accountType: 'REVENUE', department: 'Pharmacy', category: 'REVENUE', flowType: 'CREDIT', amount: 54200, runningBalance: 3168800, recordedByUser: 'P. Okafor', description: 'Walk-in dispensing settled by cash and POS.' },
  { identifier: 'TXN-884199', transactionDate: '2026-03-11', serviceName: 'Internet service — fibre', accountCode: '5100', accountName: 'Utilities Expense', accountType: 'EXPENSE', category: 'EXPENSE', flowType: 'CREDIT', amount: 42500, runningBalance: 3126300, recordedByUser: 'A. Nwosu', description: 'Monthly fibre subscription for the hospital network.' },
  { identifier: 'TXN-884198', transactionDate: '2026-03-10', serviceName: 'Emergency consultation', accountCode: '4100', accountName: 'Emergency Services', accountType: 'REVENUE', department: 'Emergency', category: 'REVENUE', flowType: 'CREDIT', amount: 120000, runningBalance: 3247100, recordedByUser: 'Dr. T. Adeyemi', patient: 'Musa Ibrahim', description: 'Emergency consultation posted to BILL-2026-0337.' },
  { identifier: 'TXN-884197', transactionDate: '2026-03-10', serviceName: 'Ward bed charges', accountCode: '4100', accountName: 'Ward Services', accountType: 'REVENUE', department: 'Wards', category: 'REVENUE', flowType: 'CREDIT', amount: 96000, runningBalance: 3367100, recordedByUser: 'N. Eze', description: 'Two-day observation bed charges.' },
  { identifier: 'TXN-884196', transactionDate: '2026-03-10', serviceName: 'Generator diesel', accountCode: '5200', accountName: 'Medical Supplies', accountType: 'EXPENSE', category: 'EXPENSE', flowType: 'CREDIT', amount: 138000, runningBalance: 3229100, recordedByUser: 'S. Bello', description: 'Diesel refill for the backup generator.' },
  { identifier: 'TXN-884195', transactionDate: '2026-03-09', serviceName: 'NHIS capitation payment', accountCode: '1200', accountName: 'Access Collections', internalAccountId: 'acct-3', accountType: 'ASSET', category: 'REVENUE', flowType: 'DEBIT', amount: 312000, runningBalance: 1355700, recordedByUser: 'A. Nwosu', description: 'Quarterly capitation received from NHIS.' },
  { identifier: 'TXN-884194', transactionDate: '2026-03-09', serviceName: 'Laundry and cleaning', accountCode: '5400', accountName: 'Housekeeping', accountType: 'EXPENSE', category: 'EXPENSE', flowType: 'CREDIT', amount: 38500, runningBalance: 1317200, recordedByUser: 'H. Musa', description: 'Monthly laundry and housekeeping contract.' },
  { identifier: 'TXN-884193', transactionDate: '2026-03-08', serviceName: 'Salary deduction remittance', accountCode: '2100', accountName: 'Staff Salary Deductions', accountType: 'LIABILITY', category: 'FUNDING', flowType: 'CREDIT', amount: 45000, runningBalance: 1272200, recordedByUser: 'H. Musa', description: 'March staff deductions moved to the family wallet pool.' },
  { identifier: 'TXN-884192', transactionDate: '2026-03-08', serviceName: 'Dental cleaning', accountCode: '4100', accountName: 'Dental Services', accountType: 'REVENUE', department: 'Dental', category: 'REVENUE', flowType: 'CREDIT', amount: 26000, runningBalance: 1298200, recordedByUser: 'Dr. N. Eze', patient: 'Emeka Nwosu', description: 'Dental cleaning settled at the counter.' },
  { identifier: 'TXN-884191', transactionDate: '2026-03-07', serviceName: 'Supplier payment — Medplus', accountCode: '2000', accountName: 'Trade Payables', accountType: 'LIABILITY', category: 'EXPENSE', flowType: 'CREDIT', amount: 274600, runningBalance: 1023600, recordedByUser: 'A. Nwosu', description: 'Supplier invoice SUP-2026-0219 settled by bank transfer.' },
  { identifier: 'TXN-884190', transactionDate: '2026-03-06', serviceName: 'Laboratory panel — lipid profile', accountCode: '4100', accountName: 'Laboratory Services', accountType: 'REVENUE', department: 'Laboratory', category: 'REVENUE', flowType: 'CREDIT', amount: 18400, runningBalance: 1042000, recordedByUser: 'K. Adeleke', patient: 'Chinedu Okafor', description: 'Lipid profile added to BILL-2026-0333.' },
  { identifier: 'TXN-884189', transactionDate: '2026-03-05', serviceName: 'Directorate loan inflow', accountCode: '2100', accountName: 'Director Loan Account', accountType: 'LIABILITY', category: 'FUNDING', flowType: 'CREDIT', amount: 200000, runningBalance: 1242000, recordedByUser: 'A. Nwosu', description: 'Working capital loan from the director.' },
  { identifier: 'TXN-884188', transactionDate: '2026-03-04', serviceName: 'Optical consultation', accountCode: '4100', accountName: 'Optical Services', accountType: 'REVENUE', department: 'Optical', category: 'REVENUE', flowType: 'CREDIT', amount: 24500, runningBalance: 1266500, recordedByUser: 'Dr. F. Bello', patient: 'Ngozi Eze', description: 'Eye consultation and visual acuity test.' },
  { identifier: 'TXN-884187', transactionDate: '2026-03-03', serviceName: 'Maintenance — air conditioners', accountCode: '5500', accountName: 'Repairs & Maintenance', accountType: 'EXPENSE', category: 'EXPENSE', flowType: 'CREDIT', amount: 67000, runningBalance: 1199500, recordedByUser: 'S. Bello', description: 'Quarterly servicing of ward air conditioners.' },
  { identifier: 'TXN-884186', transactionDate: '2026-03-02', serviceName: 'Cash sale — urinalysis', accountCode: '1100', accountName: 'Hospital Main Operations', internalAccountId: 'acct-1', accountType: 'ASSET', category: 'REVENUE', flowType: 'DEBIT', amount: 4750, runningBalance: 1854250, recordedByUser: 'N. Eze', patient: 'Zainab Bello', description: 'Urinalysis paid in cash at the laboratory counter.' },
  { identifier: 'TXN-884185', transactionDate: '2026-02-27', serviceName: 'Rehabilitation equipment', accountCode: '5200', accountName: 'Medical Supplies', accountType: 'EXPENSE', category: 'EXPENSE', flowType: 'CREDIT', amount: 215000, runningBalance: 1639250, recordedByUser: 'S. Bello', description: 'Physiotherapy equipment purchased for the rehab unit.' },
  { identifier: 'TXN-884184', transactionDate: '2026-02-24', serviceName: 'HMO settlement — Total Health', accountCode: '1200', accountName: 'Zenith Main Inflow', internalAccountId: 'acct-2', accountType: 'ASSET', category: 'REVENUE', flowType: 'DEBIT', amount: 278000, runningBalance: 3078400, recordedByUser: 'A. Nwosu', description: 'February HMO settlement batch.' },
  { identifier: 'TXN-884183', transactionDate: '2026-02-18', serviceName: 'Antenatal package', accountCode: '4100', accountName: 'Ward Services', accountType: 'REVENUE', department: 'Wards', category: 'REVENUE', flowType: 'CREDIT', amount: 75000, runningBalance: 3153400, recordedByUser: 'N. Eze', patient: 'Fatima Abdullahi', description: 'Antenatal package posted to the patient bill.' },
  { identifier: 'TXN-884182', transactionDate: '2026-02-11', serviceName: 'Security services', accountCode: '5400', accountName: 'Housekeeping', accountType: 'EXPENSE', category: 'EXPENSE', flowType: 'CREDIT', amount: 128000, runningBalance: 3025400, recordedByUser: 'H. Musa', description: 'February security contract.' },
  { identifier: 'TXN-884181', transactionDate: '2026-01-29', serviceName: 'Pharmacy restock', accountCode: '5200', accountName: 'Medical Supplies', accountType: 'EXPENSE', category: 'EXPENSE', flowType: 'CREDIT', amount: 364000, runningBalance: 2661400, recordedByUser: 'S. Bello', description: 'Essential medicines restocked for January.' },
  { identifier: 'TXN-884180', transactionDate: '2026-01-21', serviceName: 'Consultation and diagnostics', accountCode: '4100', accountName: 'General Outpatient', accountType: 'REVENUE', department: 'General Outpatient', category: 'REVENUE', flowType: 'CREDIT', amount: 421500, runningBalance: 3025400, recordedByUser: 'T. Adeyemi', description: 'January outpatient revenue summary.' },
  { identifier: 'TXN-884179', transactionDate: '2026-01-08', serviceName: 'Opening capital injection', accountCode: '2100', accountName: 'Director Loan Account', accountType: 'LIABILITY', category: 'FUNDING', flowType: 'CREDIT', amount: 1500000, runningBalance: 2603900, recordedByUser: 'A. Nwosu', description: 'Opening working capital for the financial year.' },
]

export const transactions: Transaction[] = transactionSeeds.map((seed, index) => ({
  ...seed,
  id: `tx-${index + 1}`,
}))

export const chartData: DashboardChartData = {
  revenueTrend: {
    daily: [
      { label: '06 Mar', revenue: 118000, expenses: 43000 },
      { label: '07 Mar', revenue: 96000, expenses: 57000 },
      { label: '08 Mar', revenue: 141000, expenses: 68000 },
      { label: '09 Mar', revenue: 338000, expenses: 38500 },
      { label: '10 Mar', revenue: 216000, expenses: 138000 },
      { label: '11 Mar', revenue: 242600, expenses: 190300 },
      { label: '12 Mar', revenue: 323300, expenses: 280700 },
    ],
    weekly: [
      { label: 'Week 1', revenue: 642000, expenses: 401000 },
      { label: 'Week 2', revenue: 788400, expenses: 455000 },
      { label: 'Week 3', revenue: 695200, expenses: 397000 },
      { label: 'Week 4', revenue: 921600, expenses: 512000 },
    ],
    monthly: [
      { label: 'Oct', revenue: 1280000, expenses: 790000 },
      { label: 'Nov', revenue: 1420000, expenses: 860000 },
      { label: 'Dec', revenue: 1610000, expenses: 940000 },
      { label: 'Jan', revenue: 1921500, expenses: 812000 },
      { label: 'Feb', revenue: 1536400, expenses: 823200 },
      { label: 'Mar', revenue: 1874300, expenses: 1014500 },
    ],
  },
  paymentMethodBreakdown: [
    { method: 'CASH', amount: 842500, count: 412 },
    { method: 'BANK_TRANSFER', amount: 1240000, count: 96 },
    { method: 'POS', amount: 486300, count: 284 },
    { method: 'INSURANCE', amount: 968000, count: 74 },
    { method: 'SALARY_DEDUCTION', amount: 145000, count: 38 },
    { method: 'CARD', amount: 62000, count: 21 },
  ],
  expenseBreakdown: [
    { name: 'Utilities', amount: 268000 },
    { name: 'Medical supplies', amount: 641800 },
    { name: 'Salaries & wages', amount: 147800 },
    { name: 'Repairs & maintenance', amount: 205000 },
    { name: 'Housekeeping', amount: 166500 },
    { name: 'Transport', amount: 74300 },
  ],
  departmentRevenue: [
    { name: 'General Outpatient', revenue: 742000, transactions: 412, growth: 12.4 },
    { name: 'Laboratory', revenue: 486500, transactions: 296, growth: 8.1 },
    { name: 'Emergency', revenue: 412300, transactions: 184, growth: 19.6 },
    { name: 'Radiology', revenue: 318400, transactions: 142, growth: 4.3 },
    { name: 'Pharmacy', revenue: 286200, transactions: 388, growth: -2.7 },
    { name: 'Wards', revenue: 264800, transactions: 96, growth: 6.9 },
    { name: 'Dental', revenue: 118600, transactions: 74, growth: 3.2 },
    { name: 'Optical', revenue: 94500, transactions: 51, growth: -1.4 },
  ],
}

export const paymentMethodLabels: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  POS: 'POS Terminal',
  CARD: 'Card Payment',
  MOBILE: 'Mobile Money',
  CHEQUE: 'Cheque',
  INSURANCE: 'Insurance',
  SALARY_DEDUCTION: 'Salary Deduction',
  UNKNOWN: 'Other',
}

export const payables: AccountPayable[] = [
  { id: 'pay-1', identifier: 'PAY-2026-0142', title: 'Electricity supply — March', beneficiary: 'GENCO Distribution', beneficiaryEmail: 'accounts@genco.example.test', dueDate: '2026-03-18', totalAmount: 184500, balanceDue: 184500, status: 'PENDING', payroll: false, liabilityCode: 'UTL', expenseType: 'UTILITIES', internalReference: 'SUP-2026-0218', notes: 'March electricity invoice for the main building.', attachments: 2, creator: 'A. Nwosu' },
  { id: 'pay-2', identifier: 'PAY-2026-0141', title: 'Medical supplies — Orthopaedics', beneficiary: 'Medplus Nigeria', beneficiaryEmail: 'supplier@medplus.example.test', dueDate: '2026-03-21', totalAmount: 96200, balanceDue: 96200, status: 'PENDING', payroll: false, liabilityCode: 'MED', expenseType: 'MEDICAL SUPPLY', internalReference: 'SUP-2026-0219', notes: 'Consumables delivered to the orthopaedic ward.', attachments: 1, creator: 'S. Bello' },
  { id: 'pay-3', identifier: 'PAY-2026-0140', title: 'February salary disbursement', beneficiary: 'Hospital staff', beneficiaryEmail: 'hr@meridian.example.test', dueDate: '2026-03-15', totalAmount: 147800, balanceDue: 147800, status: 'PENDING', payroll: true, liabilityCode: 'SAL', expenseType: 'SALARIES', internalReference: 'PAYROLL-FEB-2026', notes: 'Overtime and salary arrears for February.', attachments: 0, creator: 'H. Musa' },
  { id: 'pay-4', identifier: 'PAY-2026-0139', title: 'Fibre internet subscription', beneficiary: 'NetLink Services', beneficiaryEmail: 'billing@netlink.example.test', dueDate: '2026-03-14', totalAmount: 42500, balanceDue: 12000, status: 'PARTIALLY_PAID', payroll: false, liabilityCode: 'INT', expenseType: 'OPERATING', internalReference: 'SUP-2026-0204', notes: 'Balance outstanding after part payment.', attachments: 1, creator: 'A. Nwosu' },
  { id: 'pay-5', identifier: 'PAY-2026-0138', title: 'Generator diesel', beneficiary: 'Fuel Depot Ltd', beneficiaryEmail: 'sales@fueldepot.example.test', dueDate: '2026-03-08', totalAmount: 138000, balanceDue: 138000, status: 'OVERDUE', payroll: false, liabilityCode: 'OTH', expenseType: 'OPERATING', internalReference: 'MANUAL-2026-0088', notes: 'Diesel delivered to the main generator tank.', attachments: 1, creator: 'S. Bello' },
  { id: 'pay-6', identifier: 'PAY-2026-0137', title: 'Laundry and cleaning — February', beneficiary: 'CleanCare Services', beneficiaryEmail: 'invoices@cleancare.example.test', dueDate: '2026-03-25', totalAmount: 38500, balanceDue: 38500, status: 'SCHEDULED', payroll: false, liabilityCode: 'SRV', expenseType: 'SERVICES', internalReference: 'SUP-2026-0201', notes: 'Scheduled for the March payment run.', attachments: 0, creator: 'H. Musa' },
  { id: 'pay-7', identifier: 'PAY-2026-0136', title: 'Air conditioner servicing', beneficiary: 'CoolTech Engineering', beneficiaryEmail: 'admin@cooltech.example.test', dueDate: '2026-03-04', totalAmount: 67000, balanceDue: 0, status: 'PAID', payroll: false, liabilityCode: 'MNT', expenseType: 'MAINTENANCE', internalReference: 'SUP-2026-0194', notes: 'Quarterly servicing completed.', attachments: 1, creator: 'S. Bello' },
  { id: 'pay-8', identifier: 'PAY-2026-0135', title: 'Security services — February', beneficiary: 'Guardian Sec', beneficiaryEmail: 'accounts@guardian.example.test', dueDate: '2026-02-28', totalAmount: 128000, balanceDue: 0, status: 'PAID', payroll: false, liabilityCode: 'SRV', expenseType: 'SERVICES', internalReference: 'SUP-2026-0188', notes: 'February security contract settled.', attachments: 2, creator: 'H. Musa' },
  { id: 'pay-9', identifier: 'PAY-2026-0134', title: 'Duplicate supply invoice', beneficiary: 'Medplus Nigeria', beneficiaryEmail: 'supplier@medplus.example.test', dueDate: '2026-02-20', totalAmount: 24000, balanceDue: 24000, status: 'CANCELLED', payroll: false, liabilityCode: 'MED', expenseType: 'MEDICAL SUPPLY', internalReference: 'SUP-2026-0182', notes: 'Duplicate of PAY-2026-0131.', attachments: 0, creator: 'S. Bello' },
  { id: 'pay-10', identifier: 'PAY-2026-0133', title: 'Rehabilitation equipment', beneficiary: 'Rehab Equipment Co', beneficiaryEmail: 'sales@rehab.example.test', dueDate: '2026-02-27', totalAmount: 215000, balanceDue: 215000, status: 'PENDING', payroll: false, liabilityCode: 'OTH', expenseType: 'OTHER', internalReference: 'SUP-2026-0179', notes: 'Physiotherapy equipment delivered and awaiting payment.', attachments: 3, creator: 'S. Bello' },
  { id: 'pay-11', identifier: 'PAY-2026-0132', title: 'January salary disbursement', beneficiary: 'Hospital staff', beneficiaryEmail: 'hr@meridian.example.test', dueDate: '2026-02-15', totalAmount: 132400, balanceDue: 0, status: 'PAID', payroll: true, liabilityCode: 'SAL', expenseType: 'SALARIES', internalReference: 'PAYROLL-JAN-2026', notes: 'January payroll settled in full.', attachments: 0, creator: 'H. Musa' },
  { id: 'pay-12', identifier: 'PAY-2026-0131', title: 'Pharmacy consumables', beneficiary: 'Medplus Nigeria', beneficiaryEmail: 'supplier@medplus.example.test', dueDate: '2026-03-30', totalAmount: 74000, balanceDue: 74000, status: 'PENDING', payroll: false, liabilityCode: 'MED', expenseType: 'MEDICAL SUPPLY', internalReference: 'SUP-2026-0210', notes: 'Pharmacy restock delivered this morning.', attachments: 1, creator: 'S. Bello' },
]

export const expenseCodes: ExpenseCode[] = [
  { id: 'code-1', code: 'UTL', name: 'Utilities', type: 'UTILITIES', category: 'UTILITIES', glAccountCode: '5100', inventoryLinked: false, active: true },
  { id: 'code-2', code: 'MED', name: 'Medical Supplies', type: 'MEDICAL_SUPPLY', category: 'MEDICAL SUPPLY', glAccountCode: '5200', inventoryLinked: true, active: true },
  { id: 'code-3', code: 'SAL', name: 'Salaries', type: 'SALARIES', category: 'OTHER', glAccountCode: '5300', inventoryLinked: false, active: true },
  { id: 'code-4', code: 'MNT', name: 'Maintenance', type: 'MAINTENANCE', category: 'MAINTENANCE', glAccountCode: '5500', inventoryLinked: false, active: true },
  { id: 'code-5', code: 'SRV', name: 'Services', type: 'SERVICES', category: 'SERVICES', glAccountCode: '5400', inventoryLinked: false, active: true },
  { id: 'code-6', code: 'INT', name: 'Internet', type: 'OPERATING', category: 'OPERATING', glAccountCode: '5100', inventoryLinked: false, active: true },
  { id: 'code-7', code: 'OLD', name: 'Legacy sundry', type: 'OTHER', category: 'OTHER', glAccountCode: '5900', inventoryLinked: false, active: false },
]

export const auditCollections: AuditCollection[] = [
  { id: 'aud-1', reference: 'PAY-88210', time: '08:10', serviceName: 'Cash deposit at counter 2', patient: 'Amara Okonkwo', department: 'Cashier', method: 'CASH', accountName: 'Hospital Main Operations', amount: 20000, waived: 0, nonCash: false },
  { id: 'aud-2', reference: 'PAY-88211', time: '08:31', serviceName: 'Consultation fee', patient: 'Tunde Balogun', department: 'General Outpatient', method: 'POS', accountName: 'Access Collections', amount: 15000, waived: 0, nonCash: false },
  { id: 'aud-3', reference: 'PAY-88212', time: '08:55', serviceName: 'Dressing change', patient: 'Fatima Abdullahi', department: 'Nursing', method: 'CASH', accountName: 'Hospital Main Operations', amount: 7800, waived: 0, nonCash: false },
  { id: 'aud-4', reference: 'PAY-88213', time: '09:16', serviceName: 'Electrocardiogram', patient: 'Chinedu Okafor', department: 'Laboratory', method: 'BANK_TRANSFER', accountName: 'Zenith Main Inflow', amount: 23200, waived: 0, nonCash: false },
  { id: 'aud-5', reference: 'PAY-88214', time: '09:42', serviceName: 'Full blood count', patient: 'Amara Okonkwo', department: 'Laboratory', method: 'INSURANCE', accountName: 'Zenith Main Inflow', amount: 12500, waived: 0, nonCash: false },
  { id: 'aud-6', reference: 'PAY-88215', time: '10:04', serviceName: 'Wallet applied to bill', patient: 'Musa Ibrahim', department: 'Cashier', method: 'CASH', accountName: 'Patient Wallet', amount: 12500, waived: 0, nonCash: true },
  { id: 'aud-7', reference: 'PAY-88216', time: '10:18', serviceName: 'Salary deduction applied', patient: 'Zainab Bello', department: 'Cashier', method: 'SALARY_DEDUCTION', accountName: 'Payroll Liabilities', amount: 9500, waived: 0, nonCash: true },
  { id: 'aud-8', reference: 'PAY-88217', time: '10:44', serviceName: 'Review consultation', patient: 'Ngozi Eze', department: 'General Outpatient', method: 'CASH', accountName: 'Hospital Main Operations', amount: 18500, waived: 2500, nonCash: false },
  { id: 'aud-9', reference: 'PAY-88218', time: '11:02', serviceName: 'Card payment — pharmacy', patient: 'Emeka Nwosu', department: 'Pharmacy', method: 'CARD', accountName: 'Access Collections', amount: 6400, waived: 0, nonCash: false },
  { id: 'aud-10', reference: 'PAY-88219', time: '11:28', serviceName: 'Ultrasound scan', patient: 'Fatima Abdullahi', department: 'Radiology', method: 'POS', accountName: 'Access Collections', amount: 24000, waived: 0, nonCash: false },
]

export const agingReportData: Record<AgingKind, AgingReportData> = {
  ar: {
    total: 412800,
    buckets: [
      { key: '0_30', label: 'Current (0–30 days)', pill: 'bg-sky-50 text-sky-600', amount: 184600, count: 42 },
      { key: '31_60', label: '31–60 days', pill: 'bg-indigo-50 text-indigo-600', amount: 112400, count: 27 },
      { key: '61_90', label: '61–90 days', pill: 'bg-violet-50 text-violet-600', amount: 68400, count: 15 },
      { key: '90_PLUS', label: 'Over 90 days', pill: 'bg-rose-50 text-rose-600', amount: 47400, count: 9 },
    ],
    details: [
      { id: 'ar-1', source: 'HMO', account: 'Zenith Health HMO', ref: 'CLM-2026-0184', date: '2025-11-18', age: 115, bucket: '90_PLUS', status: 'OVERDUE', balance: 24800 },
      { id: 'ar-2', source: 'HMO', account: 'Leadway Health HMO', ref: 'CLM-2026-0185', date: '2025-12-24', age: 79, bucket: '61_90', status: 'QUERY', balance: 18600 },
      { id: 'ar-3', source: 'PATIENT', account: 'Chinedu Okafor', ref: 'BILL-2026-0333', date: '2026-01-11', age: 61, bucket: '61_90', status: 'PARTIALLY_PAID', balance: 31200 },
      { id: 'ar-4', source: 'NHIS', account: 'NHIS', ref: 'CLM-2026-0191', date: '2026-01-26', age: 46, bucket: '31_60', status: 'PENDING', balance: 42800 },
      { id: 'ar-5', source: 'PATIENT', account: 'Tunde Balogun', ref: 'BILL-2026-0334', date: '2026-02-10', age: 31, bucket: '31_60', status: 'PARTIALLY_PAID', balance: 68500 },
      { id: 'ar-6', source: 'HMO', account: 'Total Health HMO', ref: 'CLM-2026-0198', date: '2026-02-24', age: 17, bucket: '0_30', status: 'PENDING', balance: 52000 },
      { id: 'ar-7', source: 'PATIENT', account: 'Amara Okonkwo', ref: 'BILL-2026-0342', date: '2026-03-12', age: 0, bucket: '0_30', status: 'PENDING', balance: 42500 },
      { id: 'ar-8', source: 'PATIENT', account: 'Musa Ibrahim', ref: 'BILL-2026-0337', date: '2026-03-10', age: 2, bucket: '0_30', status: 'PARTIALLY_PAID', balance: 72000 },
      { id: 'ar-9', source: 'HMO', account: 'Zenith Health HMO', ref: 'CLM-2026-0201', date: '2026-03-04', age: 8, bucket: '0_30', status: 'APPROVED', balance: 20400 },
    ],
  },
  ap: {
    total: 796300,
    buckets: [
      { key: '0_30', label: 'Current (0–30 days)', pill: 'bg-sky-50 text-sky-600', amount: 298500, count: 18 },
      { key: '31_60', label: '31–60 days', pill: 'bg-indigo-50 text-indigo-600', amount: 214800, count: 13 },
      { key: '61_90', label: '61–90 days', pill: 'bg-violet-50 text-violet-600', amount: 168000, count: 8 },
      { key: '90_PLUS', label: 'Over 90 days', pill: 'bg-rose-50 text-rose-600', amount: 115000, count: 4 },
    ],
    details: [
      { id: 'ap-1', account: 'Fuel Depot Ltd', ref: 'PAY-2026-0138', date: '2026-03-08', age: 4, bucket: '0_30', status: 'OVERDUE', balance: 138000 },
      { id: 'ap-2', account: 'GENCO Distribution', ref: 'PAY-2026-0142', date: '2026-03-18', age: 0, bucket: '0_30', status: 'PENDING', balance: 184500 },
      { id: 'ap-3', account: 'Medplus Nigeria', ref: 'PAY-2026-0141', date: '2026-03-21', age: 0, bucket: '0_30', status: 'PENDING', balance: 96200 },
      { id: 'ap-4', account: 'CleanCare Services', ref: 'PAY-2026-0137', date: '2026-02-25', age: 15, bucket: '0_30', status: 'SCHEDULED', balance: 38500 },
      { id: 'ap-5', account: 'Rehab Equipment Co', ref: 'PAY-2026-0133', date: '2026-02-27', age: 13, bucket: '0_30', status: 'PENDING', balance: 215000 },
      { id: 'ap-6', account: 'Guardian Sec', ref: 'PAY-2026-0132', date: '2026-01-28', age: 43, bucket: '31_60', status: 'PARTIALLY_PAID', balance: 128000 },
      { id: 'ap-7', account: 'CoolTech Engineering', ref: 'PAY-2026-0131', date: '2025-12-29', age: 74, bucket: '61_90', status: 'PENDING', balance: 67000 },
      { id: 'ap-8', account: 'NetLink Services', ref: 'PAY-2026-0130', date: '2025-10-16', age: 147, bucket: '90_PLUS', status: 'OVERDUE', balance: 115000 },
    ],
  },
}

export const bankPayments: BankPayment[] = [
  { id: 'bpay-1', reference: 'PAY-88210 · Amara Okonkwo', amount: 20000, date: '2026-03-12' },
  { id: 'bpay-2', reference: 'PAY-88211 · Tunde Balogun', amount: 15000, date: '2026-03-12' },
  { id: 'bpay-3', reference: 'PAY-88212 · Fatima Abdullahi', amount: 7800, date: '2026-03-12' },
  { id: 'bpay-4', reference: 'PAY-88213 · Chinedu Okafor', amount: 23200, date: '2026-03-12' },
  { id: 'bpay-5', reference: 'PAY-88218 · Ngozi Eze', amount: 18500, date: '2026-03-12' },
  { id: 'bpay-6', reference: 'PAY-88219 · Fatima Abdullahi', amount: 24000, date: '2026-03-12' },
]

export const bankStatements: BankStatementUpload[] = [
  {
    id: 'stmt-1',
    identifier: 'STMT-2026-0312',
    status: 'UPLOADED',
    internalAccountId: 'acct-3',
    bankName: 'Access Bank',
    accountNumber: '0691234567',
    periodStart: '2026-03-01',
    periodEnd: '2026-03-12',
    openingBalance: 965400,
    closingBalance: 1072500,
    totalIn: 208400,
    totalOut: 106300,
    matchedCount: 4,
    createdAt: '2026-03-12T11:04:00',
    lines: [
      { id: 'line-1', date: '2026-03-12', description: 'POS SETTLEMENT 0142', note: 'Terminal batch 0142', debit: 0, credit: 76300, balance: 1072500, matchStatus: 'MATCHED', confidence: 96, paymentId: 'bpay-2' },
      { id: 'line-2', date: '2026-03-12', description: 'CASH DEPOSIT COUNTER 2', debit: 0, credit: 20000, balance: 996200, matchStatus: 'MATCHED', confidence: 92, paymentId: 'bpay-1' },
      { id: 'line-3', date: '2026-03-12', description: 'TRANSFER CHINEDU OKAFOR', debit: 0, credit: 23200, balance: 976200, matchStatus: 'MATCHED', confidence: 88, paymentId: 'bpay-4' },
      { id: 'line-4', date: '2026-03-11', description: 'BANK CHARGE — SMS', debit: 2500, credit: 0, balance: 953000, matchStatus: 'UNMATCHED' },
      { id: 'line-5', date: '2026-03-10', description: 'TRANSFER FATIMA ABDULLAHI', debit: 0, credit: 24000, balance: 955500, matchStatus: 'UNMATCHED' },
      { id: 'line-6', date: '2026-03-09', description: 'CARD SETTLEMENT', debit: 0, credit: 6400, balance: 931500, matchStatus: 'UNMATCHED' },
    ],
  },
  {
    id: 'stmt-2',
    identifier: 'STMT-2026-0228',
    status: 'MATCHED',
    internalAccountId: 'acct-2',
    bankName: 'Zenith Bank',
    accountNumber: '0123456789',
    periodStart: '2026-02-01',
    periodEnd: '2026-02-28',
    openingBalance: 2800000,
    closingBalance: 3078400,
    totalIn: 278000,
    totalOut: 19600,
    matchedCount: 2,
    createdAt: '2026-02-28T16:20:00',
    lines: [
      { id: 'line-7', date: '2026-02-24', description: 'HMO SETTLEMENT TOTAL HEALTH', debit: 0, credit: 278000, balance: 3078400, matchStatus: 'MANUAL', confidence: 100, paymentId: 'bpay-5' },
      { id: 'line-8', date: '2026-02-18', description: 'TRANSFER LEDGER FEE', debit: 19600, credit: 0, balance: 2800400, matchStatus: 'MATCHED', confidence: 99, paymentId: 'bpay-6' },
    ],
  },
]

export const ledgerTrial: { rows: LedgerTrialRow[]; balanced: boolean } = {
  balanced: true,
  rows: [
    { code: '1100', name: 'Cash in Hand', type: 'ASSET', debit: 2024500, credit: 0, balance: 2024500 },
    { code: '1200', name: 'Bank Accounts', type: 'ASSET', debit: 4220200, credit: 0, balance: 4220200 },
    { code: '1300', name: 'Accounts Receivable', type: 'ASSET', debit: 412800, credit: 0, balance: 412800 },
    { code: '2000', name: 'Trade Payables', type: 'LIABILITY', debit: 0, credit: 681300, balance: 681300 },
    { code: '2100', name: 'Payroll Liabilities', type: 'LIABILITY', debit: 0, credit: 115000, balance: 115000 },
    { code: '3000', name: 'Directors Equity', type: 'EQUITY', debit: 0, credit: 2500000, balance: 2500000 },
    { code: '4100', name: 'Consultation & Services Revenue', type: 'REVENUE', debit: 0, credit: 1874300, balance: 1874300 },
    { code: '4200', name: 'Laboratory Revenue', type: 'REVENUE', debit: 0, credit: 486500, balance: 486500 },
    { code: '5100', name: 'Utilities', type: 'EXPENSE', debit: 268000, credit: 0, balance: 268000 },
    { code: '5200', name: 'Medical Supplies', type: 'EXPENSE', debit: 641800, credit: 0, balance: 641800 },
    { code: '5300', name: 'Salaries & Wages', type: 'EXPENSE', debit: 147800, credit: 0, balance: 147800 },
    { code: '5500', name: 'Repairs & Maintenance', type: 'EXPENSE', debit: 205000, credit: 0, balance: 205000 },
  ],
}

export const ledgerEntries: LedgerEntry[] = [
  {
    id: 'je-1',
    identifier: 'JE-2026-0088',
    postingType: 'PAYMENT_RECEIPT',
    entryDate: '2026-03-12',
    sourceType: 'PAYMENT',
    memo: 'Cash and POS collections posted from the daily audit.',
    lines: [
      { account: 'Cash in Hand', code: '1100', debit: 20000, credit: 0, memo: 'Counter 2 cash deposit' },
      { account: 'Bank Accounts', code: '1200', debit: 76300, credit: 0, memo: 'POS terminal settlement' },
      { account: 'Consultation & Services Revenue', code: '4100', debit: 0, credit: 96300, memo: 'Revenue recognised' },
    ],
  },
  {
    id: 'je-2',
    identifier: 'JE-2026-0087',
    postingType: 'SUPPLIER_INVOICE',
    entryDate: '2026-03-12',
    sourceType: 'PAYABLE',
    memo: 'March electricity invoice accrued.',
    lines: [
      { account: 'Utilities', code: '5100', debit: 184500, credit: 0, memo: 'GENCO March invoice' },
      { account: 'Trade Payables', code: '2000', debit: 0, credit: 184500, memo: 'Accrued liability' },
    ],
  },
  {
    id: 'je-3',
    identifier: 'JE-2026-0086',
    postingType: 'HMO_SETTLEMENT',
    entryDate: '2026-03-11',
    sourceType: 'PAYMENT',
    memo: 'Leadway Health HMO claim settlement.',
    lines: [
      { account: 'Bank Accounts', code: '1200', debit: 186400, credit: 0, memo: 'Bank remittance' },
      { account: 'Accounts Receivable', code: '1300', debit: 0, credit: 186400, memo: 'Claim cleared' },
    ],
  },
  {
    id: 'je-4',
    identifier: 'JE-2026-0085',
    postingType: 'PAYROLL_ACCRUAL',
    entryDate: '2026-03-11',
    sourceType: 'PAYROLL',
    memo: 'February overtime accrued.',
    lines: [
      { account: 'Salaries & Wages', code: '5300', debit: 147800, credit: 0, memo: 'Overtime' },
      { account: 'Payroll Liabilities', code: '2100', debit: 0, credit: 147800, memo: 'Salary payable' },
    ],
  },
]

export const payrollAllocations: PayrollAllocation[] = [
  { id: 'emp-1', name: 'Nurse O. Bello', role: 'Nursing', balance: 24500 },
  { id: 'emp-2', name: 'K. Adeleke', role: 'Laboratory', balance: 31200 },
  { id: 'emp-3', name: 'S. Bello', role: 'Store', balance: 18800 },
  { id: 'emp-4', name: 'H. Musa', role: 'Administration', balance: 22300 },
  { id: 'emp-5', name: 'P. Okafor', role: 'Pharmacy', balance: 23000 },
  { id: 'emp-6', name: 'A. Balogun', role: 'Clinic', balance: 28000 },
]

export const ledgerAssertion: LedgerAssertion = {
  balanced: true,
  totalDebits: 8328100,
  totalCredits: 8328100,
  entryCount: 186,
  revenueInLedger: 2358800,
  patientInsuranceRevenue: 2383100,
  cashCollected: 1472200,
  waivers: 24500,
  tradePayables: 681300,
  payrollLiabilities: 115000,
}

export const formatMoney = (value: number) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 2,
  }).format(value)

const parseAccountingDate = (value: string) =>
  new Date(value.length === 10 ? `${value}T00:00:00` : value)

export const formatAccountingDate = (value: string) =>
  parseAccountingDate(value).toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  })

export const formatAccountingShortDate = (value: string) =>
  parseAccountingDate(value).toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
  })

export const formatAccountingTime = (value: string) =>
  parseAccountingDate(value).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })

export const statusLabel = (status: string) =>
  status.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())

export function totalsForRange(startDate: string, endDate: string) {
  const rows = transactions.filter((row) => {
    const key = row.transactionDate.slice(0, 10)
    return (!startDate || key >= startDate) && (!endDate || key <= endDate)
  })
  return {
    revenue: rows
      .filter((row) => row.category === 'REVENUE')
      .reduce((sum, row) => sum + row.amount, 0),
    expenses: rows
      .filter((row) => row.category === 'EXPENSE')
      .reduce((sum, row) => sum + row.amount, 0),
    count: rows.length,
  }
}

export function accountingStatsFor(startDate: string, endDate: string, accountId: string) {
  const totals = totalsForRange(startDate, endDate)
  const selected = findInternalAccount(accountId)
  const totalBalance = selected
    ? selected.balance
    : internalAccounts
        .filter((account) => account.type !== 'DIRECTOR_LOAN')
        .reduce((sum, account) => sum + account.balance, 0)
  const totalPayables = payables
    .filter((payable) => payable.status !== 'PAID' && payable.status !== 'CANCELLED')
    .reduce((sum, payable) => sum + payable.balanceDue, 0)

  return {
    totalRevenue: totals.revenue,
    totalExpenses: totals.expenses,
    netProfit: totals.revenue - totals.expenses,
    totalBalance,
    totalPayables,
  }
}

export function previousDateRange(startDate: string, endDate: string) {
  if (!startDate || !endDate) return { start: '', end: '' }
  const end = parseAccountingDate(startDate)
  const start = parseAccountingDate(startDate)
  const days = Math.max(
    1,
    Math.round((parseAccountingDate(endDate).getTime() - parseAccountingDate(startDate).getTime()) / 86400000),
  )
  end.setDate(end.getDate() - 1)
  start.setDate(start.getDate() - days)
  const key = (date: Date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  return { start: key(start), end: key(end) }
}

export function percentChange(current: number, previous: number) {
  if (!previous) return 0
  return Math.round(((current - previous) / previous) * 1000) / 10
}

export function auditStatsFor(startDate: string, endDate: string) {
  const selected = auditCollections.filter((collection) => {
    const date = ACCOUNTING_TODAY
    return (!startDate || date >= startDate) && (!endDate || date <= endDate)
  })
  return {
    revenueEarned: selected.reduce((sum, row) => sum + row.amount, 0),
    totalWaivers: selected.reduce((sum, row) => sum + row.waived, 0),
    cashCollected: selected
      .filter((row) => !row.nonCash)
      .reduce((sum, row) => sum + row.amount, 0),
    transactionCount: selected.length,
    rows: selected,
  }
}
