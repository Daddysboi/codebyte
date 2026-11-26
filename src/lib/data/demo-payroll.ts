/* Payroll fixture for the preview's HR screens. Field names, statuses and
   wording follow the shipped Southward payroll pages. Every VALUE is synthetic
   — no run, salary or account belongs to a real facility (AGENTS.md rule 8,
   NDPA 2023). */

import { DEPARTMENTS, employees } from '@/lib/data/demo-employees'

export type PayrollRunStatus =
  | 'PAID'
  | 'PARTIALLY_PAID'
  | 'FINALIZED'
  | 'REVIEW'
  | 'DRAFT'
  | 'CANCELLED'

export type PayrollItemStatus =
  | 'PAID'
  | 'PARTIALLY_PAID'
  | 'PENDING'
  | 'FAILED'
  | 'GENERATED'
  | 'ON_HOLD'

export type PayrollItem = {
  id: string
  employeeId: string
  employeeName: string
  identifier: string
  departmentName: string
  baseSalary: number
  grossPay: number
  bonuses: number
  allowances: number
  deductions: number
  netPay: number
  amountPaid: number
  outstandingBalance: number
  status: PayrollItemStatus
}

export type PayrollRun = {
  id: string
  identifier: string
  runTitle: string
  payPeriodStart: string
  payPeriodEnd: string
  status: PayrollRunStatus
  payrollRunStatus: PayrollRunStatus
  totalEmployees: number
  totalGrossPay: number
  totalNetPay: number
  totalLiability: number
  createdAt: string
  items: PayrollItem[]
}

export type FundingAccount = {
  id: string
  name: string
  balance: number
}

export const PAYROLL_PAGE_SIZE = 10

export const PAYROLL_PERIOD = { start: '2026-03-01', end: '2026-03-31' }

export const BANK_TRANSFER_DEFAULTS = {
  bankName: 'Optimus Bank Plc',
  accountNumber: '1000253940',
  accountName: 'Southward Hospital & Diagnostic Centre',
  signatoryName: '',
  signatoryRole: 'Medical Director',
}

export const FUNDING_ACCOUNTS: FundingAccount[] = [
  { id: 'acc-1', name: 'General Operations Account', balance: 18500000 },
  { id: 'acc-2', name: 'Payroll Clearing Account', balance: 9200000 },
  { id: 'acc-3', name: 'Staff Loan Account', balance: 3400000 },
]

type RunSeed = {
  id: string
  identifier: string
  runTitle: string
  payPeriodStart: string
  payPeriodEnd: string
  status: PayrollRunStatus
}

const RUN_SEEDS: RunSeed[] = [
  { id: 'pr-1', identifier: 'PAYROLL-2026-02', runTitle: 'February 2026 Payroll', payPeriodStart: '2026-02-01', payPeriodEnd: '2026-02-28', status: 'PAID' },
  { id: 'pr-2', identifier: 'PAYROLL-2026-01', runTitle: 'January 2026 Payroll', payPeriodStart: '2026-01-01', payPeriodEnd: '2026-01-31', status: 'PARTIALLY_PAID' },
  { id: 'pr-3', identifier: 'PAYROLL-2025-12', runTitle: 'December 2025 Payroll', payPeriodStart: '2025-12-01', payPeriodEnd: '2025-12-31', status: 'FINALIZED' },
  { id: 'pr-4', identifier: 'PAYROLL-2025-11', runTitle: 'November 2025 Payroll', payPeriodStart: '2025-11-01', payPeriodEnd: '2025-11-30', status: 'REVIEW' },
  { id: 'pr-5', identifier: 'PAYROLL-2025-10', runTitle: 'October 2025 Payroll', payPeriodStart: '2025-10-01', payPeriodEnd: '2025-10-31', status: 'DRAFT' },
  { id: 'pr-6', identifier: 'PAYROLL-2025-09', runTitle: 'September 2025 Payroll', payPeriodStart: '2025-09-01', payPeriodEnd: '2025-09-30', status: 'CANCELLED' },
  { id: 'pr-7', identifier: 'PAYROLL-2025-08', runTitle: 'August 2025 Payroll', payPeriodStart: '2025-08-01', payPeriodEnd: '2025-08-31', status: 'PAID' },
  { id: 'pr-8', identifier: 'PAYROLL-2025-07', runTitle: 'July 2025 Payroll', payPeriodStart: '2025-07-01', payPeriodEnd: '2025-07-31', status: 'PAID' },
  { id: 'pr-9', identifier: 'PAYROLL-2025-06', runTitle: 'June 2025 Payroll', payPeriodStart: '2025-06-01', payPeriodEnd: '2025-06-30', status: 'PAID' },
  { id: 'pr-10', identifier: 'PAYROLL-2025-05', runTitle: 'May 2025 Payroll', payPeriodStart: '2025-05-01', payPeriodEnd: '2025-05-31', status: 'PARTIALLY_PAID' },
  { id: 'pr-11', identifier: 'PAYROLL-2025-04', runTitle: 'April 2025 Payroll', payPeriodStart: '2025-04-01', payPeriodEnd: '2025-04-30', status: 'FINALIZED' },
  { id: 'pr-12', identifier: 'PAYROLL-2025-03', runTitle: 'March 2025 Payroll', payPeriodStart: '2025-03-01', payPeriodEnd: '2025-03-31', status: 'PAID' },
]

const round2 = (value: number) => Math.round(value * 100) / 100

const payrollEmployees = employees.filter((employee) => employee.status === 'ACTIVE')

function itemStatus(status: PayrollRunStatus, index: number): PayrollItemStatus {
  if (status === 'PAID') return 'PAID'
  if (status === 'PARTIALLY_PAID') return index % 2 === 0 ? 'PAID' : 'PENDING'
  if (status === 'FINALIZED') return 'GENERATED'
  if (status === 'CANCELLED') return 'FAILED'
  return 'PENDING'
}

function amountPaid(netPay: number, status: PayrollRunStatus, index: number) {
  if (status === 'PAID') return netPay
  if (status === 'PARTIALLY_PAID') return index % 2 === 0 ? netPay : round2(netPay * 0.45)
  return 0
}

function buildItems(seed: RunSeed, runIndex: number): PayrollItem[] {
  return payrollEmployees.map((employee, index) => {
    const baseSalary = employee.baseSalary ?? 0
    const bonuses = ((runIndex + index) % 4) * 15000
    const allowances = 20000 + ((runIndex * 2 + index) % 5) * 5000
    const deductions = 35000 + ((runIndex + index * 2) % 6) * 7000
    const grossPay = baseSalary + bonuses + allowances
    const netPay = grossPay - deductions
    const paid = amountPaid(netPay, seed.status, index)

    return {
      id: `${seed.id}-item-${index + 1}`,
      employeeId: employee.id,
      employeeName: `${employee.firstName} ${employee.lastName}`,
      identifier: employee.identifier,
      departmentName: DEPARTMENTS.find((entry) => entry.id === employee.departmentId)?.name ?? '',
      baseSalary,
      grossPay,
      bonuses,
      allowances,
      deductions,
      netPay,
      amountPaid: paid,
      outstandingBalance: round2(netPay - paid),
      status: itemStatus(seed.status, index),
    }
  })
}

export const payrollRuns: PayrollRun[] = RUN_SEEDS.map((seed, index) => {
  const items = buildItems(seed, index)
  const totalGrossPay = items.reduce((sum, item) => sum + item.grossPay, 0)
  const totalNetPay = items.reduce((sum, item) => sum + item.netPay, 0)

  return {
    ...seed,
    payrollRunStatus: seed.status,
    totalEmployees: items.length,
    totalGrossPay,
    totalNetPay,
    totalLiability: totalNetPay,
    createdAt: `${seed.payPeriodEnd}T17:00:00`,
    items,
  }
})

export const totalNetDisbursement = payrollRuns.reduce(
  (sum, run) => sum + run.items.reduce((paid, item) => paid + item.amountPaid, 0),
  0,
)
