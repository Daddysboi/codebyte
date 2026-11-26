'use client'

import { useMemo, useState, type FormEvent } from 'react'
import {
  ArrowLeft,
  Check,
  ChevronDown,
  DollarSign,
  Download,
  HandHeart,
  Receipt,
  Search,
  Share2,
  Smartphone,
  Wallet,
  X,
  XCircle,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { prod } from '@/components/demo/ui'
import type { DemoNav } from '@/components/demo/screens/clinical'
import { BillingPagination } from '@/components/demo/screens/billing'
import {
  findBill,
  formatBillDate,
  formatCurrency,
  type Bill,
  type BillingItemStatus,
} from '@/lib/data/demo-billing'

type DetailTab = 'items' | 'payments'
type ItemStatusFilter = 'ALL' | BillingItemStatus
type ModalState =
  | { kind: 'payment'; amount: number; description: string }
  | { kind: 'reason'; title: string; description: string; confirm: string; reasonLabel: string }
  | { kind: 'share'; title: string; description: string }
  | { kind: 'fund' }

const ITEM_STATUS_CLASS: Record<BillingItemStatus, string> = {
  PAID: 'bg-green-100 text-green-800',
  PARTIALLY_PAID: 'bg-yellow-100 text-yellow-800',
  PENDING: 'bg-blue-100 text-blue-800',
  COVERED: 'bg-purple-100 text-purple-800',
  CANCELLED: 'bg-red-100 text-red-800',
  WAIVED: 'bg-orange-100 text-orange-800',
  REVERSED: 'bg-gray-100 text-gray-800',
}

const ITEM_STATUS_OPTIONS: ItemStatusFilter[] = [
  'ALL',
  'PENDING',
  'PAID',
  'PARTIALLY_PAID',
  'CANCELLED',
  'COVERED',
  'REVERSED',
  'WAIVED',
]

function HeldNotice({ text, onDismiss }: { text: string; onDismiss: () => void }) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-600">
      <span>{text} This is outside this preview — nothing was saved and no payment or bill item changed.</span>
      <button type="button" onClick={onDismiss} className="shrink-0 font-semibold text-[#243062]">Dismiss</button>
    </div>
  )
}

function ItemStatusBadge({ status }: { status: BillingItemStatus }) {
  return (
    <span className={cn('inline-flex rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide whitespace-nowrap', ITEM_STATUS_CLASS[status])}>
      {status.replace('_', ' ')}
    </span>
  )
}

function PaymentModal({ amount, description, onClose, onConfirm }: {
  amount: number
  description: string
  onClose: () => void
  onConfirm: () => void
}) {
  const [method, setMethod] = useState('CASH')
  const [account, setAccount] = useState('')
  const methods = [
    { value: 'CASH', label: 'Cash' },
    { value: 'BANK_TRANSFER', label: 'Transfer' },
    { value: 'POS', label: 'POS' },
    { value: 'SALARY_DEDUCTION', label: 'Salary Deduction' },
  ]
  const accounts = method === 'CASH' || method === 'SALARY_DEDUCTION'
    ? ['Hospital Main Operations', 'Outpatient Cash Box']
    : ['Hospital Main Account', 'Petty Cash Bank Account']

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!account) return
    onConfirm()
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/50 md:items-center md:p-4">
      <form onSubmit={submit} role="dialog" aria-modal="true" aria-label="Payment" className="flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl md:grid md:grid-cols-[260px_minmax(0,1fr)] md:rounded-2xl">
        <div className="bg-slate-900 p-5 text-white md:p-6">
          <p className="text-xs font-bold tracking-widest uppercase opacity-70">Payment</p>
          <p className="mt-1 text-xl font-bold">Confirm &amp; complete</p>
          <div className="mt-8 space-y-3 text-xs">
            <div className="flex items-center justify-between gap-3"><span className="opacity-70">Item</span><span className="text-right font-semibold">{description}</span></div>
            <div className="flex items-center justify-between gap-3"><span className="opacity-70">Total amount</span><span className="font-bold">{formatCurrency(amount)}</span></div>
          </div>
          <p className="mt-8 text-[10px] leading-relaxed opacity-70">All payments are securely processed.</p>
        </div>
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 space-y-4 overflow-y-auto p-5 md:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-gray-900">Payment method</h3>
                <p className="text-[11px] text-gray-500">Choose how this payment was received.</p>
              </div>
              <button type="button" onClick={onClose} aria-label="Close" className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100">
                <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {methods.map((entry) => (
                <button
                  key={entry.value}
                  type="button"
                  onClick={() => { setMethod(entry.value); setAccount('') }}
                  className={cn(
                    'min-h-[72px] rounded-xl border text-xs font-bold',
                    method === entry.value ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 bg-white text-gray-600',
                  )}
                >
                  {entry.label}
                </button>
              ))}
            </div>
            <label className="block">
              <span className="mb-1 block text-[10px] font-bold tracking-widest text-gray-500 uppercase">Destination account</span>
              <select value={account} onChange={(event) => setAccount(event.target.value)} aria-label="Destination account" className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm">
                <option value="">Select Account...</option>
                {accounts.map((entry) => <option key={entry} value={entry}>{entry}</option>)}
              </select>
            </label>
          </div>
          <div className="flex shrink-0 flex-col gap-2 border-t border-gray-100 p-5 sm:flex-row sm:justify-end md:p-6">
            <button type="button" onClick={onClose} className="min-h-[44px] rounded-xl bg-gray-300 px-4 text-sm font-bold text-gray-800">Cancel</button>
            <button type="submit" className="min-h-[44px] rounded-xl bg-blue-600 px-4 text-sm font-bold text-white hover:bg-blue-700">Confirm</button>
          </div>
        </div>
      </form>
    </div>
  )
}

function ReasonModal({ modal, onClose, onConfirm }: {
  modal: Extract<ModalState, { kind: 'reason' }>
  onClose: () => void
  onConfirm: () => void
}) {
  const [reason, setReason] = useState('')
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/50 md:items-center md:p-4">
      <form onSubmit={(event) => { event.preventDefault(); onConfirm() }} role="dialog" aria-modal="true" aria-label={modal.title} className="w-full max-w-lg rounded-t-3xl bg-white shadow-2xl md:rounded-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-gray-100 p-4 md:p-6">
          <h3 className="text-lg font-bold text-gray-900 md:text-xl">{modal.title}</h3>
          <button type="button" onClick={onClose} aria-label="Close" className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100">
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
        <div className="p-4 md:p-6">
          <p className="text-sm leading-relaxed text-slate-600">{modal.description}</p>
          <label className="mt-5 block">
            <span className="mb-1 block text-[10px] font-bold tracking-widest text-gray-500 uppercase">{modal.reasonLabel}</span>
            <textarea rows={4} required value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Please explain the reason for cancellation..." className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm" aria-label={modal.reasonLabel} />
          </label>
        </div>
        <div className="flex flex-col gap-3 border-t border-gray-200 p-4 sm:flex-row sm:justify-end md:p-6">
          <button type="button" onClick={onClose} className="min-h-[44px] rounded-md bg-gray-300 px-4 text-sm font-bold text-gray-700">Go Back</button>
          <button type="submit" disabled={!reason.trim()} className="min-h-[44px] rounded-md bg-red-600 px-4 text-sm font-bold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50">{modal.confirm}</button>
        </div>
      </form>
    </div>
  )
}

function ShareModal({ modal, onClose, onConfirm }: {
  modal: Extract<ModalState, { kind: 'share' }>
  onClose: () => void
  onConfirm: () => void
}) {
  const [email, setEmail] = useState('')
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/50 md:items-center md:p-4">
      <form onSubmit={(event) => { event.preventDefault(); onConfirm() }} role="dialog" aria-modal="true" aria-label={modal.title} className="w-full max-w-lg rounded-t-3xl bg-white p-5 shadow-2xl md:rounded-2xl md:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-gray-900">{modal.title}</h3>
            <p className="mt-1 text-xs text-gray-500">{modal.description}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100">
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
        <label className="mt-5 block">
          <span className="mb-1 block text-[10px] font-bold tracking-widest text-gray-500 uppercase">Recipient Email(s)</span>
          <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="e.g., patient@example.com" className="h-11 w-full rounded-xl border border-gray-200 px-3 text-sm" aria-label="Recipient Email(s)" />
        </label>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <button type="button" onClick={onClose} className="min-h-[44px] rounded-xl bg-gray-300 px-4 text-sm font-bold text-gray-800">Cancel</button>
          <button type="submit" className="min-h-[44px] rounded-xl bg-blue-600 px-4 text-sm font-bold text-white">Share Document</button>
        </div>
      </form>
    </div>
  )
}

function FundWalletModal({ onClose, onConfirm }: { onClose: () => void; onConfirm: () => void }) {
  const [amount, setAmount] = useState('')
  const [method, setMethod] = useState('CASH')
  const [account, setAccount] = useState('')
  const accounts = method === 'CASH' || method === 'SALARY_DEDUCTION'
    ? ['Hospital Main Operations', 'Outpatient Cash Box']
    : ['Hospital Main Account', 'Petty Cash Bank Account']

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/50 md:items-center md:p-4">
      <form onSubmit={(event) => { event.preventDefault(); onConfirm() }} role="dialog" aria-modal="true" aria-label="Fund Wallet" className="w-full max-w-lg rounded-t-3xl bg-white shadow-2xl md:rounded-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-gray-100 p-4 md:p-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Fund Wallet</h3>
            <p className="text-xs text-gray-500">Add funds</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100">
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
        <div className="space-y-4 p-4 md:p-6">
          <p className="text-xs font-bold text-gray-700">Patient Wallet</p>
          <label className="block">
            <span className="mb-1 block text-[10px] font-bold tracking-widest text-gray-500 uppercase">Amount (₦)</span>
            <input type="number" min="0" step="0.01" required value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0.00" className="h-11 w-full rounded-xl border border-gray-200 px-3 text-sm" aria-label="Amount to fund" />
          </label>
          <div>
            <p className="mb-2 text-[10px] font-bold tracking-widest text-gray-500 uppercase">Payment method</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                ['CASH', 'Cash'],
                ['BANK_TRANSFER', 'Transfer'],
                ['POS', 'POS'],
                ['SALARY_DEDUCTION', 'Salary Deduction'],
              ].map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => { setMethod(value); setAccount('') }}
                  className={cn(
                    'min-h-[64px] rounded-xl border text-[11px] font-bold',
                    method === value ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600',
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <label className="block">
            <span className="mb-1 block text-[10px] font-bold tracking-widest text-gray-500 uppercase">Destination account</span>
            <select required value={account} onChange={(event) => setAccount(event.target.value)} aria-label="Destination account" className="h-11 w-full rounded-xl border border-gray-200 px-3 text-sm">
              <option value="">Select Account...</option>
              {accounts.map((entry) => <option key={entry} value={entry}>{entry}</option>)}
            </select>
          </label>
          <p className="text-[10px] text-gray-400">Funds will be added to the patient&apos;s wallet and automatically apply to bills.</p>
        </div>
        <div className="flex flex-col gap-3 border-t border-gray-200 p-4 sm:flex-row sm:justify-end md:p-6">
          <button type="button" onClick={onClose} className="min-h-[44px] rounded-md bg-gray-300 px-4 text-sm font-bold text-gray-700">Cancel</button>
          <button type="submit" className="min-h-[44px] rounded-md bg-emerald-600 px-4 text-sm font-bold text-white hover:bg-emerald-700">Fund Wallet</button>
        </div>
      </form>
    </div>
  )
}

export function BillDetailScreen({ id, nav }: { id?: string; nav: DemoNav }) {
  const bill: Bill = findBill(id)
  const [tab, setTab] = useState<DetailTab>('items')
  const [itemSearch, setItemSearch] = useState('')
  const [itemStatus, setItemStatus] = useState<ItemStatusFilter>('ALL')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [notice, setNotice] = useState<string | null>(null)
  const [modal, setModal] = useState<ModalState | null>(null)

  const recentlyUpdated = bill.updatedAt !== bill.createdAt
  const canPerform = bill.status !== 'CANCELLED'
  const canReconcile = bill.balance > 0 || recentlyUpdated

  const items = useMemo(() => {
    const term = itemSearch.trim().toLowerCase()
    return bill.items.filter((item) => {
      const matchesTerm = !term || `${item.description} ${item.identifier}`.toLowerCase().includes(term)
      return matchesTerm && (itemStatus === 'ALL' || item.status === itemStatus)
    })
  }, [bill.items, itemSearch, itemStatus])

  const pageCount = Math.max(1, Math.ceil(items.length / pageSize))
  const currentPage = Math.min(page, pageCount)
  const visibleItems = items.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  const openPayment = (amount: number, description: string) => setModal({ kind: 'payment', amount, description })
  const openReason = (next: Extract<ModalState, { kind: 'reason' }>) => setModal(next)

  return (
    <div className={cn('mx-auto max-w-7xl space-y-5 p-4 sm:p-6', prod.font)}>
      {notice ? <HeldNotice text={notice} onDismiss={() => setNotice(null)} /> : null}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={() => nav('billing')}
            title="Go Back"
            aria-label="Go Back"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-gray-200 bg-white md:hidden"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
          <div className="min-w-0">
            <h2 className="truncate text-xl font-bold text-gray-900">Bill Details: {bill.identifier}</h2>
            <p className="text-[11px] text-gray-500">Manage documents and view payment history</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2">
            <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Invoice</span>
            <button
              type="button"
              title="Download Invoice PDF"
              onClick={() => setNotice('Invoice PDF prepared.')}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-blue-600 hover:bg-blue-50"
            >
              <Download className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              title="Share A4 Invoice"
              onClick={() => setModal({ kind: 'share', title: 'Share Invoice', description: `Share invoice for bill ${bill.identifier} via email.` })}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-blue-600 hover:bg-blue-50"
            >
              <Share2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2">
            <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Receipt</span>
            <button
              type="button"
              title="Download Receipt PDF"
              disabled={bill.amountPaid === 0}
              onClick={() => setNotice('Receipt PDF prepared.')}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-blue-600 hover:bg-blue-50 disabled:opacity-40"
            >
              <Download className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              title="Thermal Print (80mm)"
              disabled={bill.amountPaid === 0}
              onClick={() => setNotice('Receipt sent to the 80mm printer.')}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-blue-600 hover:bg-blue-50 disabled:opacity-40"
            >
              <Receipt className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              title="Share A4 Receipt"
              disabled={bill.amountPaid === 0}
              onClick={() => setModal({ kind: 'share', title: 'Share Receipt', description: `Share payment receipt for bill ${bill.identifier} via email.` })}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-blue-600 hover:bg-blue-50 disabled:opacity-40"
            >
              <Share2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => nav('billing')}
            title="Go Back"
            className="hidden min-h-[44px] items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 text-xs font-bold text-gray-600 md:inline-flex"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" /> Back
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['Bill Identifier:', bill.identifier],
            ['Total Amount:', formatCurrency(bill.totalAmount)],
            ['Amount Paid:', formatCurrency(bill.amountPaid)],
            ['Balance Due:', formatCurrency(bill.balance)],
            ['Created At:', formatBillDate(bill.createdAt)],
          ].map(([label, value]) => (
            <div key={label} className="min-w-0">
              <dt className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">{label}</dt>
              <dd className={cn(
                'mt-1 truncate text-sm font-semibold',
                label === 'Amount Paid:' ? 'text-green-700' : label === 'Balance Due:' ? 'font-black text-red-600' : 'text-gray-900',
              )}>
                {value}
              </dd>
            </div>
          ))}
          <div className="min-w-0">
            <dt className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Status:</dt>
            <dd className="mt-1 flex flex-wrap items-center gap-2">
              <span className={cn(
                'inline-flex rounded-md px-2 py-0.5 text-[10px] font-black tracking-widest uppercase',
                bill.status === 'PAID' ? 'bg-green-100 text-green-800' : bill.status === 'PARTIALLY_PAID' ? 'bg-blue-100 text-blue-800' : bill.status === 'CANCELLED' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800',
              )}>
                {bill.status.replace('_', ' ')}
              </span>
              {recentlyUpdated ? <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-700">Recently Updated</span> : null}
            </dd>
          </div>
        </dl>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div>
          <h3 className="text-sm font-bold text-gray-900">Add Wallet Funds</h3>
          <p className="text-[11px] text-gray-500">Accept payment and credit wallet</p>
        </div>
        <button
          type="button"
          onClick={() => setModal({ kind: 'fund' })}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-4 text-xs font-bold text-white hover:bg-emerald-700"
        >
          <DollarSign className="h-4 w-4" strokeWidth={2} aria-hidden="true" /> Fund Wallet
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {([
          ['items', 'Bill Items'],
          ['payments', 'Payment History'],
        ] as const).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={cn(
              'min-h-[36px] rounded-full border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider',
              tab === id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-600',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'items' ? (
        <div className="space-y-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm font-bold text-gray-900">Items on this Bill</h3>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" strokeWidth={2} aria-hidden="true" />
                  <input
                    value={itemSearch}
                    onChange={(event) => { setItemSearch(event.target.value); setPage(1) }}
                    placeholder="Search items..."
                    aria-label="Search items"
                    className="h-10 w-[180px] rounded-xl border border-gray-200 pr-3 pl-9 text-xs"
                  />
                </div>
                <div className="relative">
                  <select
                    value={itemStatus}
                    onChange={(event) => { setItemStatus(event.target.value as ItemStatusFilter); setPage(1) }}
                    aria-label="Item status"
                    className="h-10 appearance-none rounded-xl border border-gray-200 bg-white pr-8 pl-3 text-xs font-semibold text-gray-600"
                  >
                    {ITEM_STATUS_OPTIONS.map((entry) => (
                      <option key={entry} value={entry}>{entry === 'ALL' ? 'All Status' : entry}</option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-2 h-4 w-4 -translate-y-1/2 text-gray-400" strokeWidth={2} aria-hidden="true" />
                </div>
                <button
                  type="button"
                  disabled={!canReconcile}
                  title={canReconcile ? undefined : 'Reconciliation is only available within 24 hours of settlement'}
                  onClick={() => setNotice('Reconciliation submitted for approval!')}
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-gray-200 px-3 text-[10px] font-bold uppercase text-gray-700 disabled:opacity-40"
                >
                  Reconcile
                </button>
                {bill.balance > 0 && canPerform ? (
                  <button
                    type="button"
                    onClick={() => openReason({ kind: 'reason', title: 'Waive All Pending Items', description: 'Waive all pending items on this bill without creating a ledger entry.', confirm: 'Confirm Waive All', reasonLabel: 'Reason for Waiver' })}
                    className="inline-flex min-h-[44px] items-center rounded-xl border border-orange-200 px-3 text-[10px] font-bold uppercase text-orange-700"
                  >
                    Waive All
                  </button>
                ) : null}
                {bill.balance > 0 && canPerform ? (
                  <button
                    type="button"
                    onClick={() => openPayment(bill.balance, `Settle bill ${bill.identifier} (Balance)`)}
                    className="inline-flex min-h-[44px] items-center rounded-xl bg-blue-600 px-3 text-[10px] font-bold uppercase text-white"
                  >
                    Settle All
                  </button>
                ) : null}
              </div>
            </div>
          </div>

          <div className="hidden overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm md:block">
            <table className="w-full min-w-[1000px] border-collapse">
              <thead className="bg-gray-50/60">
                <tr>
                  {['S/N', 'Description', 'QTY', 'Gross', 'Covered/Disc.', 'Owed', 'Status', 'Processed', 'Actions'].map((heading) => (
                    <th key={heading} scope="col" className="border-b border-gray-100 px-3 py-3 text-left text-[10px] font-bold tracking-wider text-gray-500 uppercase whitespace-nowrap">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visibleItems.length ? visibleItems.map((item, index) => {
                  const actionable = canPerform && (item.status === 'PENDING' || item.status === 'PARTIALLY_PAID')
                  const paid = item.status === 'PAID'
                  return (
                    <tr key={item.id} className="hover:bg-gray-50/50">
                      <td className="border-b border-gray-50 px-3 py-3 text-xs text-gray-500 tabular-nums">{(currentPage - 1) * pageSize + index + 1}</td>
                      <td className="border-b border-gray-50 px-3 py-3 text-xs text-gray-900">
                        <span className="block font-semibold">{item.description}</span>
                        {item.freeReason ? <span className="text-[10px] text-purple-700">FREE ({item.freeReason})</span> : null}
                        {item.isRecentlyUpdated ? <span className="text-[10px] text-blue-600">Recently Updated</span> : null}
                        <span className="block font-mono text-[10px] text-gray-400">{item.identifier}</span>
                      </td>
                      <td className="border-b border-gray-50 px-3 py-3 text-xs text-gray-700 tabular-nums">{item.quantity}<span className="block text-[10px] text-gray-400">{formatCurrency(item.unitPrice)}</span></td>
                      <td className="border-b border-gray-50 px-3 py-3 text-xs font-semibold text-gray-900 tabular-nums">{formatCurrency(item.totalPrice)}</td>
                      <td className="border-b border-gray-50 px-3 py-3 text-xs text-blue-700 tabular-nums">-{formatCurrency(item.payerAmount)}</td>
                      <td className="border-b border-gray-50 px-3 py-3 text-xs font-bold text-gray-900 tabular-nums">{formatCurrency(item.patientAmount)}</td>
                      <td className="border-b border-gray-50 px-3 py-3"><ItemStatusBadge status={item.status} /></td>
                      <td className="border-b border-gray-50 px-3 py-3 text-[10px] text-gray-500">
                        {paid ? <span className="font-bold text-green-700">Settled · {item.paidBy ?? 'Cash'}</span> : item.paidBy ? item.paidBy : '—'}
                        {item.paidAt ? <span className="block">{formatBillDate(item.paidAt)}</span> : null}
                      </td>
                      <td className="border-b border-gray-50 px-3 py-3">
                        {paid ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-green-700"><Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Settled</span>
                        ) : actionable ? (
                          <div className="flex items-center gap-1">
                            <button type="button" title="Mark as paid" aria-label="Mark as paid" onClick={() => openPayment(item.patientAmount, item.description || `Item ${item.identifier}`)} className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md text-green-600 hover:bg-green-50"><Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                            <button type="button" title="Push this item to the Moniepoint POS terminal" aria-label="Push to POS" onClick={() => setNotice('Payment request sent to the POS terminal.')} className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md text-blue-600 hover:bg-blue-50"><Smartphone className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                            <button type="button" title="Waive this item" aria-label="Waive this item" onClick={() => openReason({ kind: 'reason', title: 'Waive Billing Item', description: `Waive "${item.description}"? No payment ledger entry will be created.`, confirm: 'Confirm Waive', reasonLabel: 'Reason for Waiver' })} className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md text-orange-600 hover:bg-orange-50"><HandHeart className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                            <button type="button" title="Cancel this item" aria-label="Cancel this item" onClick={() => openReason({ kind: 'reason', title: 'Cancel Billing Item', description: `Are you sure you want to cancel "${item.description}"? This action will reverse the billing and cannot be undone.`, confirm: 'Confirm Cancellation', reasonLabel: 'Reason for Cancellation' })} className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md text-red-600 hover:bg-red-50"><XCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                          </div>
                        ) : (
                          <span className="text-[10px] text-gray-400">No actions</span>
                        )}
                      </td>
                    </tr>
                  )
                }) : (
                  <tr>
                    <td colSpan={9} className="px-4 py-16 text-center text-xs text-gray-400">
                      {itemSearch || itemStatus !== 'ALL' ? 'No items match your search or filter.' : 'No items on this bill.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 md:hidden">
            {visibleItems.length ? visibleItems.map((item, index) => {
              const actionable = canPerform && (item.status === 'PENDING' || item.status === 'PARTIALLY_PAID')
              return (
                <div key={item.id} className="space-y-2.5 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-gray-900">{item.description}</p>
                      <p className="font-mono text-[10px] text-gray-400">{item.identifier}</p>
                    </div>
                    <ItemStatusBadge status={item.status} />
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    {[
                      ['S/N', String((currentPage - 1) * pageSize + index + 1)],
                      ['QTY', String(item.quantity)],
                      ['Unit Price', formatCurrency(item.unitPrice)],
                      ['Gross', formatCurrency(item.totalPrice)],
                      ['Covered/Disc.', `-${formatCurrency(item.payerAmount)}`],
                      ['Owed', formatCurrency(item.patientAmount)],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <span className="block font-bold tracking-wider text-gray-400 uppercase">{label}</span>
                        <span className="text-xs font-semibold text-gray-800">{value}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[10px] text-gray-500">Processed: {item.paidBy ?? '—'}{item.paidAt ? ` · ${formatBillDate(item.paidAt)}` : ''}</p>
                  <div className="flex flex-wrap items-center gap-1 border-t border-gray-100 pt-2">
                    {actionable ? (
                      <>
                        <button type="button" onClick={() => openPayment(item.patientAmount, item.description || `Item ${item.identifier}`)} className="min-h-[44px] rounded-lg bg-green-50 px-3 text-[10px] font-bold text-green-700">Mark as paid</button>
                        <button type="button" onClick={() => setNotice('Payment request sent to the POS terminal.')} className="min-h-[44px] rounded-lg bg-blue-50 px-3 text-[10px] font-bold text-blue-700">Push to POS</button>
                        <button type="button" onClick={() => openReason({ kind: 'reason', title: 'Waive Billing Item', description: `Waive "${item.description}"? No payment ledger entry will be created.`, confirm: 'Confirm Waive', reasonLabel: 'Reason for Waiver' })} className="min-h-[44px] rounded-lg bg-orange-50 px-3 text-[10px] font-bold text-orange-700">Waive</button>
                        <button type="button" onClick={() => openReason({ kind: 'reason', title: 'Cancel Billing Item', description: `Are you sure you want to cancel "${item.description}"? This action will reverse the billing and cannot be undone.`, confirm: 'Confirm Cancellation', reasonLabel: 'Reason for Cancellation' })} className="min-h-[44px] rounded-lg bg-red-50 px-3 text-[10px] font-bold text-red-700">Cancel</button>
                      </>
                    ) : (
                      <span className="text-[10px] text-gray-400">{item.status === 'PAID' ? 'Settled' : 'No actions'}</span>
                    )}
                  </div>
                </div>
              )
            }) : (
              <div className="py-12 text-center text-xs text-gray-400">
                {itemSearch || itemStatus !== 'ALL' ? 'No items match your search or filter.' : 'No items on this bill.'}
              </div>
            )}
          </div>

          {items.length ? (
            <div className="rounded-xl border border-gray-200 bg-white">
              <BillingPagination
                page={currentPage}
                pageCount={pageCount}
                pageSize={pageSize}
                total={items.length}
                onPageChange={setPage}
                onPageSizeChange={(size) => { setPageSize(size); setPage(1) }}
              />
            </div>
          ) : null}
        </div>
      ) : null}

      {tab === 'payments' ? (
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
          {bill.payments.length ? (
            <>
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[760px] border-collapse">
                  <thead className="bg-gray-50/60">
                    <tr>
                      {['Date', 'Method', 'Account', 'Received By', 'Amount', 'Actions'].map((heading) => (
                        <th key={heading} scope="col" className="border-b border-gray-100 px-4 py-3 text-left text-[10px] font-bold tracking-wider text-gray-500 uppercase whitespace-nowrap">
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {bill.payments.map((payment) => (
                      <tr key={payment.id} className="hover:bg-gray-50/50">
                        <td className="border-b border-gray-50 px-4 py-3 text-xs text-gray-600 tabular-nums">{formatBillDate(payment.createdAt)}</td>
                        <td className="border-b border-gray-50 px-4 py-3 text-xs font-semibold text-gray-900 uppercase">{payment.method.toLowerCase().replace(/_/g, ' ')}</td>
                        <td className="border-b border-gray-50 px-4 py-3 text-xs text-gray-600">{payment.account}</td>
                        <td className="border-b border-gray-50 px-4 py-3 text-xs text-gray-600">{payment.receivedBy}</td>
                        <td className="border-b border-gray-50 px-4 py-3 text-xs font-bold text-green-700 tabular-nums">{formatCurrency(payment.amount)}</td>
                        <td className="border-b border-gray-50 px-4 py-3">
                          <div className="flex items-center gap-1">
                            <button type="button" title="Download Receipt PDF" aria-label="Download Receipt PDF" onClick={() => setNotice('Receipt PDF prepared.')} className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md text-blue-600 hover:bg-blue-50"><Download className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                            <button type="button" title="Thermal Print (80mm)" aria-label="Thermal Print (80mm)" onClick={() => setNotice('Receipt sent to the 80mm printer.')} className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md text-blue-600 hover:bg-blue-50"><Receipt className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                            <button type="button" title="Share Receipt" aria-label="Share Receipt" onClick={() => setModal({ kind: 'share', title: 'Share Receipt', description: `Share payment receipt for bill ${bill.identifier} via email.` })} className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md text-blue-600 hover:bg-blue-50"><Share2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="space-y-3 p-3 md:hidden">
                {bill.payments.map((payment) => (
                  <div key={payment.id} className="space-y-2 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[11px] text-gray-500 tabular-nums">{formatBillDate(payment.createdAt)}</span>
                      <span className="text-xs font-bold text-green-700">{formatCurrency(payment.amount)}</span>
                    </div>
                    <p className="text-xs font-bold text-gray-900 uppercase">{payment.method.toLowerCase().replace(/_/g, ' ')}</p>
                    <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-500">
                      <span>Account: {payment.account}</span>
                      <span>Received By: {payment.receivedBy}</span>
                    </div>
                    <div className="flex items-center gap-1 border-t border-gray-100 pt-2">
                      <button type="button" onClick={() => setNotice('Receipt PDF prepared.')} className="min-h-[44px] min-w-[44px] rounded-lg bg-blue-50 text-[10px] font-bold text-blue-700">PDF</button>
                      <button type="button" onClick={() => setNotice('Receipt sent to the 80mm printer.')} className="min-h-[44px] min-w-[44px] rounded-lg bg-blue-50 text-[10px] font-bold text-blue-700">Thermal</button>
                      <button type="button" onClick={() => setModal({ kind: 'share', title: 'Share Receipt', description: `Share payment receipt for bill ${bill.identifier} via email.` })} className="min-h-[44px] min-w-[44px] rounded-lg bg-blue-50 text-[10px] font-bold text-blue-700">Share</button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="py-16 text-center text-xs text-gray-400">No payment history found for this bill.</div>
          )}
        </div>
      ) : null}

      {modal?.kind === 'payment' ? (
        <PaymentModal
          amount={modal.amount}
          description={modal.description}
          onClose={() => setModal(null)}
          onConfirm={() => { setNotice('Payment recorded successfully.'); setModal(null) }}
        />
      ) : null}
      {modal?.kind === 'reason' ? (
        <ReasonModal
          modal={modal}
          onClose={() => setModal(null)}
          onConfirm={() => { setNotice(`${modal.confirm} request recorded.`); setModal(null) }}
        />
      ) : null}
      {modal?.kind === 'share' ? (
        <ShareModal
          modal={modal}
          onClose={() => setModal(null)}
          onConfirm={() => { setNotice('Document shared successfully.'); setModal(null) }}
        />
      ) : null}
      {modal?.kind === 'fund' ? (
        <FundWalletModal
          onClose={() => setModal(null)}
          onConfirm={() => { setNotice('Wallet funded successfully.'); setModal(null) }}
        />
      ) : null}
    </div>
  )
}
