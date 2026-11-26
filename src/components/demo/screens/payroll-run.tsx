'use client'

import { useMemo, useState, type ReactNode } from 'react'
import {
  ArrowLeft,
  Building,
  Building2,
  Calendar,
  Check,
  CheckCircle,
  ChevronDown,
  CreditCard,
  Download,
  Edit3,
  FileDown,
  FileText,
  Hash,
  Landmark,
  MessageSquare,
  Settings2,
  User,
  UserCheck,
  Wallet,
  X,
} from 'lucide-react'
import { prod } from '@/components/demo/ui'
import type { DemoNav } from '@/components/demo/screens/clinical'
import {
  PayrollNotice,
  detailCurrency,
  monthYear,
  shortDate,
} from '@/components/demo/screens/payroll'
import { cn } from '@/lib/utils'
import {
  BANK_TRANSFER_DEFAULTS,
  FUNDING_ACCOUNTS,
  payrollRuns,
  type PayrollItem,
  type PayrollItemStatus,
} from '@/lib/data/demo-payroll'

type AdjustmentField = 'bonuses' | 'allowances' | 'deductions'
type Adjustments = Partial<Record<AdjustmentField, number>>
type Modal = 'liability' | 'bank' | 'disbursement' | null

type ItemValues = {
  baseSalary: number
  bonuses: number
  allowances: number
  deductions: number
  grossPay: number
  netPay: number
  outstandingBalance: number
}

const round2 = (value: number) => Math.round(value * 100) / 100

function valuesFor(item: PayrollItem, adjustments?: Adjustments): ItemValues {
  const bonuses = adjustments?.bonuses ?? item.bonuses
  const allowances = adjustments?.allowances ?? item.allowances
  const deductions = adjustments?.deductions ?? item.deductions
  const grossPay = item.baseSalary + bonuses + allowances
  const netPay = grossPay - deductions
  const amountPaid = Math.min(item.amountPaid, netPay)

  return {
    baseSalary: item.baseSalary,
    bonuses,
    allowances,
    deductions,
    grossPay,
    netPay,
    outstandingBalance: round2(netPay - amountPaid),
  }
}

const ITEM_BADGE: Record<PayrollItemStatus, string> = {
  PAID: 'border border-green-100/80 bg-green-50 text-green-700',
  PARTIALLY_PAID: 'border border-blue-100/80 bg-blue-50 text-blue-700',
  GENERATED: 'border border-indigo-100/80 bg-indigo-50 text-indigo-700',
  PENDING: 'border border-gray-100/80 bg-gray-50 text-gray-600',
  FAILED: 'border border-red-100/80 bg-red-50 text-red-700',
  ON_HOLD: 'border border-gray-100/80 bg-gray-50 text-gray-600',
}

function ItemBadge({ status }: { status: PayrollItemStatus }) {
  return <span className={cn('inline-flex rounded-2xl px-2.5 py-1 text-[9px] font-semibold', ITEM_BADGE[status])}>{status}</span>
}

function MobileItemBadge({ status }: { status: PayrollItemStatus }) {
  return <span className={cn('inline-flex rounded-lg px-2.5 py-1 text-[9px] font-black uppercase tracking-widest', ITEM_BADGE[status])}>{status}</span>
}

function Avatar({ name }: { name: string }) {
  const initials = name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-100 to-blue-100 text-[10px] font-semibold text-indigo-600 md:h-8 md:w-8">
      {initials}
    </span>
  )
}

function ModalShell({
  label,
  children,
  panelClass,
}: {
  label: string
  children: ReactNode
  panelClass: string
}) {
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/50 sm:items-center sm:p-4">
      <div role="dialog" aria-modal="true" aria-label={label} className={cn('max-h-[90dvh] w-full overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-[2.5rem]', panelClass)}>
        <div className="mx-auto mt-3 h-1.5 w-12 rounded-full bg-gray-300" />
        {children}
      </div>
    </div>
  )
}

export function PayrollRunScreen({ id, nav }: { id?: string; nav: DemoNav }) {
  const run = payrollRuns.find((entry) => entry.id === id) ?? payrollRuns[0]
  const [showActions, setShowActions] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState<Record<string, Adjustments>>({})
  const [notice, setNotice] = useState<string | null>(null)
  const [modal, setModal] = useState<Modal>(null)
  const [bankDetails, setBankDetails] = useState({ ...BANK_TRANSFER_DEFAULTS })
  const [allocations, setAllocations] = useState<Record<string, string>>({})
  const [fundingAccount, setFundingAccount] = useState(FUNDING_ACCOUNTS[0].id)
  const [paymentDate, setPaymentDate] = useState('2026-03-12')
  const [reference, setReference] = useState('')
  const [notes, setNotes] = useState('')
  const [formNotice, setFormNotice] = useState<string | null>(null)

  const computedItems = useMemo(
    () => run.items.map((item) => ({ item, values: valuesFor(item, draft[item.id]) })),
    [run, draft],
  )
  const totals = useMemo(() => computedItems.reduce(
    (sum, entry) => ({
      baseSalary: sum.baseSalary + entry.values.baseSalary,
      grossPay: sum.grossPay + entry.values.grossPay,
      bonuses: sum.bonuses + entry.values.bonuses,
      allowances: sum.allowances + entry.values.allowances,
      deductions: sum.deductions + entry.values.deductions,
      netPay: sum.netPay + entry.values.netPay,
      outstanding: sum.outstanding + entry.values.outstandingBalance,
    }),
    { baseSalary: 0, grossPay: 0, bonuses: 0, allowances: 0, deductions: 0, netPay: 0, outstanding: 0 },
  ), [computedItems])

  const canCreateLiability = run.payrollRunStatus === 'DRAFT' || run.payrollRunStatus === 'REVIEW'
  const canProcessPayments = run.payrollRunStatus === 'FINALIZED' || run.status === 'PARTIALLY_PAID'
  const canEditPayroll = canCreateLiability

  const updateAdjustment = (item: PayrollItem, field: AdjustmentField, raw: string) => {
    const value = round2(Math.max(0, Number(raw) || 0))
    setDraft((prev) => ({ ...prev, [item.id]: { ...prev[item.id], [field]: value } }))
  }

  const startEdit = (item: PayrollItem) => {
    if (!canEditPayroll) return
    const current = valuesFor(item, draft[item.id])
    setDraft((prev) => ({
      ...prev,
      [item.id]: { bonuses: current.bonuses, allowances: current.allowances, deductions: current.deductions },
    }))
    setEditingId(item.id)
  }

  const saveEdit = () => {
    setNotice('Payroll updated successfully!')
    setEditingId(null)
  }

  const cancelEdit = (item: PayrollItem) => {
    setDraft((prev) => {
      const next = { ...prev }
      delete next[item.id]
      return next
    })
    setEditingId(null)
  }

  const setAllocation = (item: PayrollItem, raw: string) => {
    const max = valuesFor(item, draft[item.id]).outstandingBalance
    const value = round2(Math.max(0, Math.min(max, Number(raw) || 0)))
    setAllocations((prev) => ({ ...prev, [item.id]: value > 0 ? String(value) : '' }))
    setFormNotice(null)
  }

  const paymentAmount = round2(computedItems.reduce(
    (sum, entry) => sum + (Number(allocations[entry.item.id]) || 0),
    0,
  ))
  const progress = totals.outstanding > 0 ? Math.min(100, (paymentAmount / totals.outstanding) * 100) : 0

  const fullSettlement = () => {
    let remaining = totals.outstanding
    const next: Record<string, string> = {}
    computedItems.forEach(({ item, values }) => {
      const amount = round2(Math.min(values.outstandingBalance, remaining))
      next[item.id] = amount > 0 ? String(amount) : ''
      remaining = round2(remaining - amount)
    })
    setAllocations(next)
    setFormNotice(null)
  }

  const completeDisbursement = () => {
    if (!run.id) {
      setFormNotice('Payroll run reference is missing. Please reopen the modal.')
      return
    }
    if (paymentAmount <= 0) {
      setFormNotice('Please allocate payment amounts to employees')
      return
    }
    if (!fundingAccount) {
      setFormNotice('Please select a funding source (account)')
      return
    }
    setModal(null)
    setNotice('Payroll disbursement processed successfully')
  }

  return (
    <div className={cn('px-4 sm:px-6 py-6 space-y-6 animate-in fade-in duration-700', prod.font)}>
      {notice ? <PayrollNotice text={notice} onDismiss={() => setNotice(null)} /> : null}

      <div className="hidden px-4 sm:block">
        <button
          type="button"
          onClick={() => nav('payroll')}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-gray-100/80 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" /> Back
        </button>
      </div>

      <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 sm:mx-0 sm:px-0 md:grid md:grid-cols-4">
        <div className="flex min-w-[155px] flex-shrink-0 items-center gap-3 rounded-2xl border border-gray-100/80 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:min-w-0 md:shrink">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-50"><User className="h-5 w-5 text-indigo-600" strokeWidth={2} aria-hidden="true" /></div>
          <div className="min-w-0">
            <p className="truncate text-[9px] font-semibold tracking-wider text-gray-400 uppercase">Employees</p>
            <p className="text-lg font-semibold tabular-nums text-gray-900">{run.totalEmployees}</p>
          </div>
        </div>
        <div className="flex min-w-[155px] flex-shrink-0 items-center gap-3 rounded-2xl border border-gray-100/80 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:min-w-0 md:shrink">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50"><Wallet className="h-5 w-5 text-emerald-600" strokeWidth={2} aria-hidden="true" /></div>
          <div className="min-w-0">
            <p className="truncate text-[9px] font-semibold tracking-wider text-gray-400 uppercase">Gross Pay</p>
            <p className="text-lg font-semibold tabular-nums text-gray-900">{detailCurrency(totals.grossPay)}</p>
          </div>
        </div>
        <div className="flex min-w-[155px] flex-shrink-0 items-center gap-3 rounded-2xl border border-gray-100/80 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:min-w-0 md:shrink">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50"><Wallet className="h-5 w-5 text-blue-600" strokeWidth={2} aria-hidden="true" /></div>
          <div className="min-w-0">
            <p className="truncate text-[9px] font-semibold tracking-wider text-gray-400 uppercase">Net Pay</p>
            <p className="text-lg font-semibold tabular-nums text-gray-900">{detailCurrency(totals.netPay)}</p>
          </div>
        </div>
        <div className="flex min-w-[155px] flex-shrink-0 items-center gap-3 rounded-2xl border border-gray-100/80 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:min-w-0 md:shrink">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-50"><Calendar className="h-5 w-5 text-amber-600" strokeWidth={2} aria-hidden="true" /></div>
          <div className="min-w-0">
            <p className="truncate text-[9px] font-semibold tracking-wider text-gray-400 uppercase">Pay Period</p>
            <p className="truncate text-sm font-semibold text-gray-900">{shortDate(run.payPeriodStart)} - {shortDate(run.payPeriodEnd)}</p>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-0">
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="hidden text-[10px] font-black tracking-widest text-gray-400 uppercase sm:block">Actions</p>
          <p className="text-[10px] font-black tracking-widest text-gray-400 uppercase sm:hidden">
            {canCreateLiability ? 'Finalize run & create liability' : canProcessPayments ? 'Payroll disbursement' : 'Actions'}
          </p>
          <button
            type="button"
            onClick={() => setShowActions((open) => !open)}
            title="Toggle actions"
            aria-label="Toggle actions"
            aria-expanded={showActions}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-gray-200 sm:hidden"
          >
            <Settings2 className={cn('h-4 w-4', showActions ? 'text-blue-600' : 'text-gray-400')} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className={cn(showActions ? 'space-y-3' : 'hidden sm:block sm:space-y-3')}>
          {canCreateLiability ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-gray-100/80 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-bold text-gray-900">Finalize run &amp; create liability</p>
                <p className="text-xs font-medium text-gray-400">Net: {detailCurrency(totals.netPay)}</p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <button type="button" onClick={() => setModal('liability')} className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl bg-blue-600 px-5 text-xs font-bold text-white shadow-[0_1px_3px_rgba(0,0,0,0.04)]">Create Account Payable</button>
                <button type="button" onClick={() => setModal('bank')} className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl border border-gray-200 bg-white px-5 text-xs font-bold text-gray-700"><FileDown className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Download PDF</button>
              </div>
            </div>
          ) : null}

          {canProcessPayments ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-gray-100/80 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="flex items-center gap-2 text-sm font-bold text-green-700"><span className="h-2 w-2 rounded-full bg-green-500" /> Liability active</p>
                <p className="text-xs font-medium text-gray-400">Outstanding: {detailCurrency(totals.outstanding)}</p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <button type="button" onClick={() => setModal('disbursement')} className="inline-flex min-h-[44px] items-center justify-center rounded-2xl bg-emerald-600 px-5 text-xs font-bold text-white shadow-[0_1px_3px_rgba(0,0,0,0.04)]">Process Disbursement</button>
                <button type="button" onClick={() => nav('outside-preview', undefined, 'Accounting')} className="inline-flex min-h-[44px] items-center justify-center rounded-2xl bg-gray-900 px-5 text-xs font-bold text-white">Accounting View</button>
                <button type="button" onClick={() => setModal('bank')} className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl border border-gray-200 bg-white px-5 text-xs font-bold text-gray-700"><FileDown className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Download PDF</button>
              </div>
            </div>
          ) : null}

          {!canCreateLiability && !canProcessPayments ? (
            <div className="flex justify-end">
              <button type="button" onClick={() => setModal('bank')} className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl border border-gray-200 bg-white px-5 text-xs font-bold text-gray-700"><FileDown className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Download PDF</button>
            </div>
          ) : null}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-100/80 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-gray-100/80">
                {['Staff', 'Base Salary', 'Gross Pay', 'Bonuses', 'Allowances', 'Deductions', 'Net Pay', 'Balance', 'Status', 'Actions'].map((heading, index) => (
                  <th key={heading} scope="col" className={cn('px-5 py-3 text-[10px] font-semibold tracking-wider text-gray-400 uppercase', index > 0 && index < 8 && 'text-right', index === 8 && 'text-center', index === 9 && 'text-right')}>
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {computedItems.map(({ item, values }) => {
                const editing = editingId === item.id
                const money = (value: number) => <span className="tabular-nums">{detailCurrency(value)}</span>
                const editableCell = (field: AdjustmentField, label: string) => editing ? (
                  <input
                    type="number"
                    min={0}
                    value={draft[item.id]?.[field] ?? values[field]}
                    onChange={(event) => updateAdjustment(item, field, event.target.value)}
                    aria-label={`${label} for ${item.employeeName}`}
                    className="w-24 rounded-lg border border-blue-300 px-2 py-1 text-right text-xs font-semibold tabular-nums outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => startEdit(item)}
                    disabled={!canEditPayroll}
                    className={cn('text-xs font-medium tabular-nums', canEditPayroll ? 'cursor-pointer text-gray-600 hover:text-blue-600' : 'text-gray-400')}
                  >
                    {money(values[field])}
                  </button>
                )

                return (
                  <tr key={item.id} className={cn('hover:bg-gray-50/50', editing && 'bg-blue-50/30')}>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={item.employeeName} />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-gray-900">{item.employeeName}</p>
                          <p className="text-[9px] font-medium text-gray-400">{item.identifier}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-right text-xs font-medium text-gray-500">{money(values.baseSalary)}</td>
                    <td className="px-5 py-3 text-right text-xs font-semibold text-gray-900">{money(values.grossPay)}</td>
                    <td className="px-5 py-3 text-right">{editableCell('bonuses', 'Bonuses')}</td>
                    <td className="px-5 py-3 text-right">{editableCell('allowances', 'Allowances')}</td>
                    <td className="px-5 py-3 text-right">{editableCell('deductions', 'Deductions')}</td>
                    <td className="px-5 py-3 text-right text-xs font-semibold text-blue-600">{money(values.netPay)}</td>
                    <td className={cn('px-5 py-3 text-right text-xs font-semibold tabular-nums', values.outstandingBalance > 0 ? 'text-amber-600' : 'text-green-600')}>{money(values.outstandingBalance)}</td>
                    <td className="px-5 py-3 text-center"><ItemBadge status={item.status} /></td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-1">
                        {editing ? (
                          <>
                            <button type="button" onClick={saveEdit} title="Save" aria-label={`Save ${item.employeeName}`} className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-green-600 hover:bg-green-50"><Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                            <button type="button" onClick={() => cancelEdit(item)} title="Cancel" aria-label={`Cancel editing ${item.employeeName}`} className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100"><X className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                          </>
                        ) : (
                          <>
                            <button type="button" onClick={() => setNotice('Payslip download requested')} title="Download Payslip" aria-label={`Download payslip for ${item.employeeName}`} className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-blue-50 hover:text-blue-600"><FileText className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                            {canEditPayroll ? (
                              <button type="button" onClick={() => startEdit(item)} title="Edit" aria-label={`Edit ${item.employeeName}`} className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-indigo-50 hover:text-indigo-600"><Edit3 className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                            ) : null}
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot>
              <tr className="border-t border-gray-100/80 bg-gray-50/50">
                <td className="px-5 py-3 text-[11px] font-bold tracking-wider text-gray-400 uppercase">Totals ({computedItems.length} staff)</td>
                <td className="px-5 py-3 text-right text-sm font-bold text-gray-500 tabular-nums">{detailCurrency(totals.baseSalary)}</td>
                <td className="px-5 py-3 text-right text-sm font-bold text-gray-900 tabular-nums">{detailCurrency(totals.grossPay)}</td>
                <td className="px-5 py-3 text-right text-sm font-bold text-gray-600 tabular-nums">{detailCurrency(totals.bonuses)}</td>
                <td className="px-5 py-3 text-right text-sm font-bold text-gray-600 tabular-nums">{detailCurrency(totals.allowances)}</td>
                <td className="px-5 py-3 text-right text-sm font-bold text-gray-600 tabular-nums">{detailCurrency(totals.deductions)}</td>
                <td className="px-5 py-3 text-right text-sm font-bold text-blue-600 tabular-nums">{detailCurrency(totals.netPay)}</td>
                <td className={cn('px-5 py-3 text-right text-sm font-bold tabular-nums', totals.outstanding > 0 ? 'text-amber-600' : 'text-green-600')}>{detailCurrency(totals.outstanding)}</td>
                <td className="px-5 py-3" />
                <td className="px-5 py-3" />
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="space-y-3 p-4 md:hidden">
          {computedItems.length ? computedItems.map(({ item, values }) => {
            const editing = editingId === item.id
            return (
              <div key={item.id} className="space-y-3 border-b border-gray-100 pb-3 last:border-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar name={item.employeeName} />
                    <div className="min-w-0">
                      <p className="truncate text-sm leading-tight font-black text-gray-900">{item.employeeName}</p>
                      <p className="mt-0.5 text-[10px] font-bold tracking-wider text-gray-400 uppercase">{item.identifier}</p>
                    </div>
                  </div>
                  <MobileItemBadge status={item.status} />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl bg-gray-50/70 px-3 py-2">
                    <p className="text-[9px] font-bold tracking-wider text-gray-400 uppercase">Base Salary</p>
                    <p className="truncate text-sm font-bold text-gray-900 tabular-nums">{detailCurrency(values.baseSalary)}</p>
                  </div>
                  <div className="rounded-xl bg-gray-50/70 px-3 py-2">
                    <p className="text-[9px] font-bold tracking-wider text-gray-400 uppercase">Gross Pay</p>
                    <p className="truncate text-sm font-bold text-gray-900 tabular-nums">{detailCurrency(values.grossPay)}</p>
                  </div>
                  <div className="rounded-xl bg-blue-50/50 px-3 py-2">
                    <p className="text-[9px] font-bold tracking-wider text-blue-400 uppercase">Net Pay</p>
                    <p className="truncate text-sm font-bold text-blue-700 tabular-nums">{detailCurrency(values.netPay)}</p>
                  </div>
                  <div className="rounded-xl bg-amber-50/50 px-3 py-2">
                    <p className="text-[9px] font-bold tracking-wider text-amber-400 uppercase">Balance</p>
                    <p className={cn('truncate text-sm font-bold tabular-nums', values.outstandingBalance > 0 ? 'text-amber-600' : 'text-green-600')}>{detailCurrency(values.outstandingBalance)}</p>
                  </div>
                </div>

                {editing ? (
                  <div className="space-y-2.5 border-t border-gray-100 pt-2">
                    {(['bonuses', 'allowances', 'deductions'] as const).map((field) => (
                      <label key={field} className="flex items-center justify-between gap-3">
                        <span className="text-[9px] font-bold tracking-wider text-gray-400 uppercase">{field}</span>
                        <input
                          type="number"
                          min={0}
                          value={draft[item.id]?.[field] ?? values[field]}
                          onChange={(event) => updateAdjustment(item, field, event.target.value)}
                          aria-label={`${field} for ${item.employeeName}`}
                          className="h-11 w-32 rounded-xl border border-blue-300 px-3 text-right text-sm font-bold tabular-nums text-gray-900 outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                      </label>
                    ))}
                    <div className="flex gap-2">
                      <button type="button" onClick={saveEdit} className="min-h-[44px] flex-1 rounded-xl bg-green-600 text-[13px] font-bold text-white">Save</button>
                      <button type="button" onClick={() => cancelEdit(item)} className="min-h-[44px] flex-1 rounded-xl bg-gray-100 text-[13px] font-bold text-gray-600">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-3 gap-2 border-t border-gray-100 pt-2">
                      {(['bonuses', 'allowances', 'deductions'] as const).map((field) => (
                        <div key={field}>
                          <p className="text-[9px] font-bold tracking-wider text-gray-400 uppercase">{field}</p>
                          <p className="truncate text-xs font-bold text-gray-900 tabular-nums">{detailCurrency(values[field])}</p>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2 pt-1">
                      <button type="button" onClick={() => setNotice('Payslip download requested')} className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-gray-100 text-[13px] font-bold text-gray-700"><FileText className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Payslip</button>
                      {canEditPayroll ? (
                        <button type="button" onClick={() => startEdit(item)} className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-indigo-50 text-[13px] font-bold text-indigo-600"><Edit3 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Edit</button>
                      ) : null}
                    </div>
                  </>
                )}
              </div>
            )
          }) : (
            <div className="p-8 text-center">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 text-gray-300"><User className="h-7 w-7" strokeWidth={2} aria-hidden="true" /></div>
              <p className="text-xs font-bold text-gray-400">No staff records for this run.</p>
            </div>
          )}

          <div className="space-y-3 rounded-2xl bg-gray-900 p-4">
            <p className="text-[9px] font-black tracking-widest text-white/50 uppercase">Totals ({computedItems.length} staff)</p>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <p className="text-[9px] font-bold tracking-wider text-white/40 uppercase">Gross</p>
                <p className="truncate text-sm font-bold text-white tabular-nums">{detailCurrency(totals.grossPay)}</p>
              </div>
              <div>
                <p className="text-[9px] font-bold tracking-wider text-white/40 uppercase">Net</p>
                <p className="truncate text-sm font-bold text-blue-400 tabular-nums">{detailCurrency(totals.netPay)}</p>
              </div>
              <div>
                <p className="text-[9px] font-bold tracking-wider text-white/40 uppercase">Balance</p>
                <p className={cn('truncate text-sm font-bold tabular-nums', totals.outstanding > 0 ? 'text-amber-400' : 'text-emerald-400')}>{detailCurrency(totals.outstanding)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {modal === 'liability' ? (
        <div className="fixed inset-0 z-[70] flex min-h-screen items-center justify-center bg-black/50 p-4">
          <div role="dialog" aria-modal="true" aria-label="Finalize Run & Create Account Payable" className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-gray-100 p-4 sm:p-6">
              <h3 className="text-lg font-bold text-gray-900 sm:text-xl">Finalize Run &amp; Create Account Payable</h3>
              <button type="button" onClick={() => setModal(null)} aria-label="Close" className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100"><X className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
            </div>
            <div className="px-4 py-5 sm:px-6">
              <p className="text-sm leading-relaxed text-slate-600">
                Confirm you want to finalize &quot;{run.runTitle}&quot; ({shortDate(run.payPeriodStart)} — {shortDate(run.payPeriodEnd)}) and create an account payable of <span className="font-bold text-blue-700">{detailCurrency(totals.netPay)}</span>. This locks the run status to FINALIZED and makes it ready for disbursement.
              </p>
            </div>
            <div className="flex flex-col gap-3 border-t border-gray-200 p-4 sm:flex-row sm:justify-end sm:p-6">
              <button type="button" onClick={() => setModal(null)} className="min-h-[44px] rounded-md bg-gray-300 px-4 text-sm font-bold text-gray-700">Cancel</button>
              <button
                type="button"
                onClick={() => {
                  setNotice('Payroll liability created. The run is finalized and ready for payment.')
                  setModal(null)
                }}
                className="min-h-[44px] rounded-md bg-red-600 px-4 text-sm font-bold text-white"
              >
                Create Account Payable
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {modal === 'bank' ? (
        <ModalShell label="TRANSFER INSTRUCTION" panelClass="max-w-md sm:rounded-2xl">
          <div className="flex items-start justify-between gap-3 border-b border-gray-100 px-5 py-4">
            <h3 className="text-base font-black tracking-tight text-gray-900 uppercase sm:text-xl">TRANSFER INSTRUCTION</h3>
            <button type="button" onClick={() => setModal(null)} aria-label="Close" className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100"><X className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
          </div>
          <div className="max-h-[70dvh] space-y-5 overflow-y-auto px-5 py-5">
            <div className="space-y-2 rounded-2xl border border-blue-100 bg-blue-50/50 p-5">
              <div>
                <p className="text-[10px] font-black tracking-widest text-blue-400 uppercase">Pay Period</p>
                <p className="text-sm font-black text-gray-900">{monthYear(run.payPeriodStart)}</p>
              </div>
              <div>
                <p className="text-[10px] font-black tracking-widest text-blue-400 uppercase">Total Net Pay</p>
                <p className="text-sm font-black text-blue-700">₦{totals.netPay.toLocaleString('en-NG')}</p>
              </div>
            </div>

            <div>
              <p className="mb-3 flex items-center gap-1.5 text-[9px] font-black tracking-widest text-slate-400 uppercase"><Landmark className="h-3 w-3" strokeWidth={2} aria-hidden="true" /> Target Bank &amp; Account</p>
              <div className="space-y-3">
                <label className="block">
                  <span className="ml-1 mb-1 block text-[10px] font-black tracking-widest text-slate-500 uppercase">Bank Name</span>
                  <div className="relative">
                    <Building className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" strokeWidth={2} aria-hidden="true" />
                    <input
                      type="text"
                      value={bankDetails.bankName}
                      onChange={(event) => setBankDetails({ ...bankDetails, bankName: event.target.value })}
                      placeholder="e.g. Optimus Bank Plc"
                      aria-label="Bank Name"
                      className="h-12 w-full rounded-xl border border-slate-200 bg-white pr-3 pl-10 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                </label>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="ml-1 mb-1 block text-[10px] font-black tracking-widest text-slate-500 uppercase">Account Number</span>
                    <div className="relative">
                      <CreditCard className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" strokeWidth={2} aria-hidden="true" />
                      <input
                        type="text"
                        value={bankDetails.accountNumber}
                        onChange={(event) => setBankDetails({ ...bankDetails, accountNumber: event.target.value })}
                        placeholder="10-digit number"
                        aria-label="Account Number"
                        className="h-12 w-full rounded-xl border border-slate-200 bg-white pr-3 pl-10 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                  </label>
                  <label className="block">
                    <span className="ml-1 mb-1 block text-[10px] font-black tracking-widest text-slate-500 uppercase">Account Name</span>
                    <input
                      type="text"
                      value={bankDetails.accountName}
                      onChange={(event) => setBankDetails({ ...bankDetails, accountName: event.target.value })}
                      placeholder="Hospital account name"
                      aria-label="Account Name"
                      className="h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="h-px bg-slate-100" />

            <div>
              <p className="mb-3 flex items-center gap-1.5 text-[9px] font-black tracking-widest text-slate-400 uppercase"><UserCheck className="h-3 w-3" strokeWidth={2} aria-hidden="true" /> Authorization Signatory</p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="ml-1 mb-1 block text-[10px] font-black tracking-widest text-slate-500 uppercase">Name</span>
                  <input
                    type="text"
                    value={bankDetails.signatoryName}
                    onChange={(event) => setBankDetails({ ...bankDetails, signatoryName: event.target.value })}
                    placeholder="Enter Name"
                    aria-label="Signatory Name"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </label>
                <label className="block">
                  <span className="ml-1 mb-1 block text-[10px] font-black tracking-widest text-slate-500 uppercase">Role / Position</span>
                  <input
                    type="text"
                    value={bankDetails.signatoryRole}
                    onChange={(event) => setBankDetails({ ...bankDetails, signatoryRole: event.target.value })}
                    placeholder="e.g. Medical Director"
                    aria-label="Signatory Role"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </label>
              </div>
            </div>
          </div>
          <div className="flex flex-col-reverse gap-2 border-t border-gray-50 px-5 py-4 md:flex-row md:justify-end">
            <button type="button" onClick={() => setModal(null)} className="min-h-[44px] rounded-xl border border-gray-200 px-4 text-[10px] font-black tracking-widest text-gray-600 uppercase">Cancel</button>
            <button
              type="button"
              onClick={() => {
                setNotice('Transfer instruction downloaded successfully')
                setModal(null)
              }}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-5 text-[10px] font-black tracking-widest text-white uppercase shadow-lg shadow-blue-200"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Download Instruction
            </button>
          </div>
        </ModalShell>
      ) : null}

      {modal === 'disbursement' ? (
        <ModalShell label="Staff Payroll Disbursement" panelClass="max-w-4xl sm:rounded-[2.5rem]">
          <div className="flex items-start gap-3 border-b border-gray-100 px-4 py-4 sm:px-8">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 sm:h-12 sm:w-12"><Wallet className="h-5 w-5 text-white" strokeWidth={2} aria-hidden="true" /></div>
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-semibold tracking-tight text-gray-900 sm:text-xl">Staff Payroll Disbursement</h3>
              <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Reconcile and Pay Monthly Salaries</p>
            </div>
            <button type="button" onClick={() => setModal(null)} aria-label="Close" className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:text-rose-500"><X className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
          </div>

          <div className="max-h-[68dvh] space-y-6 overflow-y-auto px-4 pb-4 sm:space-y-8 sm:px-8 sm:pb-8">
            <div className="flex items-center justify-between gap-4 rounded-3xl border border-indigo-100/50 bg-indigo-50/50 p-5">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold tracking-wider text-indigo-500 uppercase">Payroll Run</p>
                <p className="truncate text-sm font-semibold text-gray-900">Account Payable</p>
                <p className="truncate text-[9px] text-gray-400">{run.identifier}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-semibold tracking-wider text-indigo-500 uppercase">Outstanding</p>
                <p className="text-lg font-semibold text-indigo-900 tabular-nums">₦{totals.outstanding.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <h4 className="text-xs font-semibold tracking-wider text-gray-900 uppercase">Employee Allocations</h4>
                <div className="flex gap-2">
                  <button type="button" onClick={fullSettlement} className="min-h-[44px] rounded-lg border border-emerald-100 bg-emerald-50 px-4 py-3 text-[9px] font-semibold text-emerald-600 uppercase hover:bg-emerald-100">Full Settlement</button>
                  <button type="button" onClick={() => { setAllocations({}); setFormNotice(null) }} className="min-h-[44px] rounded-lg border border-gray-100 bg-gray-50 px-4 py-3 text-[9px] font-semibold text-gray-600 uppercase hover:bg-gray-100">Clear</button>
                </div>
              </div>

              <div className="hidden overflow-hidden rounded-[1.5rem] border border-gray-100 shadow-sm md:block">
                <table className="w-full border-collapse text-left">
                  <thead className="border-b border-gray-100 bg-gray-50/50">
                    <tr>
                      <th scope="col" className="px-5 py-3 text-[9px] font-semibold tracking-wider text-gray-400 uppercase">Employee</th>
                      <th scope="col" className="px-5 py-3 text-right text-[9px] font-semibold tracking-wider text-gray-400 uppercase">Balance</th>
                      <th scope="col" className="w-40 px-5 py-3 text-[9px] font-semibold tracking-wider text-gray-400 uppercase">Payment</th>
                    </tr>
                  </thead>
                  <tbody>
                    {computedItems.map(({ item, values }) => (
                      <tr key={item.id} className="border-b border-gray-50 last:border-0">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50"><User className="h-4 w-4 text-indigo-600" strokeWidth={2} aria-hidden="true" /></span>
                            <div>
                              <p className="text-[11px] leading-none font-semibold text-gray-900">{item.employeeName}</p>
                              <p className="mt-1 text-[9px] font-bold tracking-wider text-gray-400 uppercase">{item.identifier} • {item.departmentName}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-right text-[11px] font-semibold text-gray-900 tabular-nums">₦{values.outstandingBalance.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        <td className="px-5 py-3">
                          <div className="relative">
                            <span className="absolute top-1/2 left-2.5 -translate-y-1/2 text-[10px] font-semibold text-gray-400">₦</span>
                            <input
                              type="number"
                              min={0}
                              max={values.outstandingBalance}
                              step={0.01}
                              value={allocations[item.id] ?? ''}
                              onChange={(event) => setAllocation(item, event.target.value)}
                              placeholder="0.00"
                              aria-label={`Payment for ${item.employeeName}`}
                              className="w-full rounded-xl border border-gray-100 bg-white py-1.5 pr-3 pl-6 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-3 md:hidden">
                {computedItems.map(({ item, values }) => (
                  <div key={item.id} className="space-y-3 rounded-xl border border-gray-100 bg-white p-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50"><User className="h-4 w-4 text-indigo-600" strokeWidth={2} aria-hidden="true" /></span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-gray-900">{item.employeeName}</p>
                        <p className="text-[9px] font-bold tracking-wider text-gray-400 uppercase">{item.identifier} • {item.departmentName}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-2">
                      <div>
                        <p className="text-[9px] font-semibold tracking-wider text-gray-400 uppercase">Balance</p>
                        <p className="text-sm font-semibold text-gray-900 tabular-nums">₦{values.outstandingBalance.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                      </div>
                      <label className="block">
                        <span className="mb-1 block text-[9px] font-semibold tracking-wider text-gray-400 uppercase">Payment</span>
                        <div className="relative">
                          <span className="absolute top-1/2 left-2.5 -translate-y-1/2 text-[10px] font-semibold text-gray-400">₦</span>
                          <input
                            type="number"
                            min={0}
                            max={values.outstandingBalance}
                            step={0.01}
                            value={allocations[item.id] ?? ''}
                            onChange={(event) => setAllocation(item, event.target.value)}
                            placeholder="0.00"
                            aria-label={`Payment for ${item.employeeName}`}
                            className="h-11 w-full rounded-xl border border-gray-100 bg-white py-3 pr-3 pl-6 text-base font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
                          />
                        </div>
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-gray-400 uppercase"><Building2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Funding Source (Wallet)</span>
                <div className="relative">
                  <Building2 className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-gray-400" strokeWidth={2} aria-hidden="true" />
                  <select
                    value={fundingAccount}
                    onChange={(event) => setFundingAccount(event.target.value)}
                    aria-label="Funding Source (Wallet)"
                    className="h-14 w-full appearance-none rounded-2xl border border-gray-100 bg-gray-50 pr-10 pl-12 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
                  >
                    <option value="" disabled>Select Source Account</option>
                    {FUNDING_ACCOUNTS.map((account) => (
                      <option key={account.id} value={account.id}>{account.name} (₦{account.balance.toLocaleString('en-NG')})</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-gray-400" strokeWidth={2} aria-hidden="true" />
                </div>
              </label>
              <label className="block">
                <span className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-gray-400 uppercase"><Calendar className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Payment Date</span>
                <input
                  type="date"
                  value={paymentDate}
                  onChange={(event) => setPaymentDate(event.target.value)}
                  aria-label="Payment date"
                  className="min-h-[44px] w-full rounded-2xl border border-gray-100 bg-gray-50 p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white sm:text-base"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-gray-400 uppercase"><Hash className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Transaction Reference</span>
                <input
                  type="text"
                  value={reference}
                  onChange={(event) => setReference(event.target.value)}
                  placeholder="e.g. TRF/PAY/2024/001"
                  aria-label="Transaction Reference"
                  className="min-h-[44px] w-full rounded-2xl border border-gray-100 bg-gray-50 p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white sm:text-base"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-gray-400 uppercase"><MessageSquare className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Remarks / Notes</span>
                <input
                  type="text"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Optional disbursement notes"
                  aria-label="Remarks / Notes"
                  className="min-h-[44px] w-full rounded-2xl border border-gray-100 bg-gray-50 p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white sm:text-base"
                />
              </label>
            </div>
          </div>

          <div className="space-y-4 border-t border-gray-50 bg-gray-50/30 p-4 pb-[env(safe-area-inset-bottom,16px)] sm:p-8 sm:pb-8">
            {formNotice ? <p className="text-xs font-bold text-rose-600">{formNotice}</p> : null}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold tracking-wider text-gray-400 uppercase">Total To Process</p>
                <p className={cn('text-2xl font-semibold tabular-nums sm:text-3xl', paymentAmount > 0 ? 'text-indigo-600' : 'text-gray-300')}>
                  ₦{paymentAmount.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
                {totals.outstanding > 0 && paymentAmount > 0 ? (
                  <div className="mt-2 max-w-xs">
                    <div className="h-1.5 w-full rounded-full bg-gray-200">
                      <div className={cn('h-1.5 rounded-full', paymentAmount > totals.outstanding ? 'bg-rose-500' : 'bg-indigo-600')} style={{ width: `${progress}%` }} />
                    </div>
                    <p className="mt-1 text-[9px] font-bold uppercase">{progress.toFixed(0)}% of balance</p>
                  </div>
                ) : null}
              </div>
              <div className="flex flex-col gap-2 md:flex-row">
                <button type="button" onClick={() => setModal(null)} className="min-h-[44px] flex-1 rounded-2xl border border-gray-200 bg-white px-8 py-3 text-[10px] font-semibold text-gray-500 uppercase sm:py-4">Cancel</button>
                <button
                  type="button"
                  onClick={completeDisbursement}
                  disabled={paymentAmount <= 0}
                  className="inline-flex min-h-[44px] flex-[2] items-center justify-center gap-1.5 rounded-2xl bg-indigo-900 px-8 py-3 text-[10px] font-semibold text-white uppercase shadow-xl shadow-indigo-200 disabled:cursor-not-allowed disabled:opacity-50 sm:py-4 sm:px-12"
                >
                  <CheckCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" /> Complete Disbursement
                </button>
              </div>
            </div>
          </div>
        </ModalShell>
      ) : null}
    </div>
  )
}
