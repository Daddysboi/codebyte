'use client'

import { useEffect, useMemo, useState, type FormEvent } from 'react'
import {
  AlertTriangle,
  ArrowDownToLine,
  ArrowRight,
  Ban,
  Calendar,
  CheckCircle,
  ChevronDown,
  Clock,
  DollarSign,
  Eye,
  Filter,
  RefreshCw,
  Search,
  Settings2,
  Undo2,
  Wallet,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { prod } from '@/components/demo/ui'
import type { DemoNav } from '@/components/demo/screens/clinical'
import {
  BILLING_TODAY,
  billDateKey,
  billingStatsFor,
  bills,
  dischargeRequests,
  formatBillDate,
  formatCurrency,
  formatShortBillDate,
  walletOwners,
  walletTransactions,
  type Bill,
  type BillingStatus,
  type WalletOwner,
} from '@/lib/data/demo-billing'

type BillingTab = 'today' | 'bills' | 'discharge' | 'wallets'
type StatusFilter = 'ALL' | BillingStatus

const PAGE_SIZES = [5, 10, 20, 50, 100]

const STATUS_CLASS: Record<BillingStatus, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  PAID: 'bg-green-100 text-green-800',
  PARTIALLY_PAID: 'bg-blue-100 text-blue-800',
  CANCELLED: 'bg-red-100 text-red-800',
}

const STAT_CARDS = [
  { label: 'Total Received', key: 'totalReceived', icon: DollarSign, tint: 'bg-emerald-50 text-emerald-600' },
  { label: 'Unpaid Balance', key: 'unpaidBills', icon: Clock, tint: 'bg-amber-50 text-amber-600' },
  { label: 'Cancelled Bills', key: 'cancelledPayments', icon: Ban, tint: 'bg-red-50 text-red-600' },
  { label: 'Newly Billed', key: 'totalBilled', icon: CheckCircle, tint: 'bg-blue-50 text-blue-600' },
] as const

function HeldNotice({ text, onDismiss }: { text: string; onDismiss: () => void }) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-600">
      <span>{text} This is outside this preview — nothing was saved and no bill changed.</span>
      <button type="button" onClick={onDismiss} className="shrink-0 font-semibold text-[#243062]">Dismiss</button>
    </div>
  )
}

function StatusBadge({ status, className }: { status: BillingStatus; className?: string }) {
  return (
    <span className={cn('inline-flex rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide whitespace-nowrap', STATUS_CLASS[status], className)}>
      {status.replace('_', ' ')}
    </span>
  )
}

function PatientBadge({ patient }: { patient: Bill['patient'] }) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[10px] font-bold text-blue-600">
        {patient.initials}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-xs font-semibold text-gray-900">{patient.name}</span>
        <span className="block truncate text-[10px] text-gray-400">{patient.mrn}</span>
      </span>
    </div>
  )
}

function WalletCell({ bill }: { bill: Bill }) {
  if (bill.walletBalance <= 0 && bill.familyWalletBalance <= 0) {
    return <span className="text-gray-300">—</span>
  }
  return (
    <span className="text-teal-700">
      {bill.walletBalance > 0 ? <span className="block">{formatCurrency(bill.walletBalance)}</span> : null}
      {bill.familyWalletBalance > 0 ? <span className="block text-[10px]">Fam: {formatCurrency(bill.familyWalletBalance)}</span> : null}
    </span>
  )
}

export function BillingPagination({
  page,
  pageCount,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
}: {
  page: number
  pageCount: number
  pageSize: number
  total: number
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
}) {
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)
  const numbers = Array.from({ length: pageCount }, (_, index) => index + 1)
  const box = 'inline-flex min-h-[44px] min-w-[32px] items-center justify-center rounded-md border px-1.5 py-1.5 text-xs font-medium transition-colors sm:min-h-[36px] sm:min-w-[36px]'

  return (
    <div className="flex flex-col gap-2 border-t border-gray-200 bg-white px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <div className="flex items-center gap-3 text-xs text-gray-700">
        <label className="flex items-center gap-2">
          <span className="whitespace-nowrap">Rows per page:</span>
          <select
            value={pageSize}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
            aria-label="Rows per page"
            className="min-h-[36px] rounded-md border border-gray-300 bg-white px-2 text-xs font-semibold"
          >
            {PAGE_SIZES.map((size) => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </label>
        <span className="whitespace-nowrap">{from}-{to} of {total}</span>
      </div>
      <div className="flex items-center justify-center gap-0.5 overflow-x-auto">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page === 1}
          aria-label="Previous page"
          className={cn(box, 'border-gray-300 bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-50')}
        >
          ‹
        </button>
        {numbers.map((number) => (
          <button
            key={number}
            type="button"
            onClick={() => onPageChange(number)}
            aria-current={number === page ? 'page' : undefined}
            className={cn(
              box,
              number === page
                ? 'border-blue-500 bg-blue-50 text-blue-600'
                : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50',
            )}
          >
            {number}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onPageChange(Math.min(pageCount, page + 1))}
          disabled={page === pageCount}
          aria-label="Next page"
          className={cn(box, 'border-gray-300 bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-50')}
        >
          ›
        </button>
      </div>
    </div>
  )
}

function CancelBillModal({ bill, onClose, onConfirm }: { bill: Bill; onClose: () => void; onConfirm: () => void }) {
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/50 md:items-center md:p-4">
      <div role="dialog" aria-modal="true" aria-label="Cancel Bill" className="w-full max-w-lg rounded-t-3xl bg-white shadow-2xl md:rounded-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-gray-100 p-4 md:p-6">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <AlertTriangle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </span>
            <h3 className="text-lg font-bold tracking-tight text-gray-900 md:text-xl">Cancel Bill</h3>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100">
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
        <div className="px-4 py-5 md:px-6">
          <p className="text-sm leading-relaxed text-slate-600">
            Are you sure you want to cancel bill {bill.identifier}? This action cannot be undone.
          </p>
        </div>
        <div className="flex flex-col gap-3 border-t border-gray-200 p-4 sm:flex-row sm:justify-end md:p-6">
          <button type="button" onClick={onClose} className="min-h-[44px] rounded-md bg-gray-300 px-4 text-sm font-bold text-gray-700">Cancel</button>
          <button type="button" onClick={onConfirm} className="min-h-[44px] rounded-md bg-red-600 px-4 text-sm font-bold text-white hover:bg-red-700">Cancel Bill</button>
        </div>
      </div>
    </div>
  )
}

function ReconciliationModal({
  open,
  onClose,
  onNotice,
}: {
  open: boolean
  onClose: () => void
  onNotice: (text: string) => void
}) {
  const [patient, setPatient] = useState('')
  const [amount, setAmount] = useState('')
  const [method, setMethod] = useState('Cash')
  const [account, setAccount] = useState('')
  const [reason, setReason] = useState('')
  const [error, setError] = useState<string | null>(null)

  if (!open) return null

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = Number(amount)
    if (!Number.isFinite(value) || value <= 0) return setError('Please enter a valid amount.')
    if (!patient) return setError('Please select a patient. All reconciliations must be linked to a patient profile.')
    if (reason.trim().length < 5) return setError('Please provide a meaningful reason for this reconciliation (at least 5 characters).')
    if (!account) return setError(method === 'Cash' || method === 'Salary Deduction' ? 'Please select the destination cash box.' : 'Please select the destination bank account.')
    setError(null)
    onNotice('Reconciliation submitted for approval!')
    setPatient('')
    setAmount('')
    setAccount('')
    setReason('')
    onClose()
  }

  const accounts = method === 'Cash' || method === 'Salary Deduction'
    ? ['Hospital Main Operations', 'Outpatient Cash Box']
    : ['Hospital Main Account', 'Petty Cash Bank Account']

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/50 md:items-center md:p-4">
      <div role="dialog" aria-modal="true" aria-label="General Reconciliation" className="flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl md:rounded-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-gray-100 px-5 py-4 md:px-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900 md:text-xl">General Reconciliation</h3>
            <p className="hidden text-xs text-gray-500 sm:block md:text-sm">Record manual financial adjustments or bill reconciliations</p>
            <p className="text-xs text-gray-500 sm:hidden">Record financial adjustments</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100">
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4 md:px-6">
            <label className="block">
              <span className="mb-1 block text-[10px] font-bold tracking-widest text-gray-500 uppercase">Linked Patient</span>
              <select value={patient} onChange={(event) => setPatient(event.target.value)} className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm" aria-label="Linked Patient">
                <option value="">Search patient by name or MRN...</option>
                {bills.map((bill) => (
                  <option key={bill.patient.id} value={bill.patient.id}>{bill.patient.name} · {bill.patient.mrn}</option>
                )).filter((option, index, options) => options.findIndex((entry) => entry.key === option.key) === index)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-[10px] font-bold tracking-widest text-gray-500 uppercase">Amount</span>
              <input type="number" step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0.00" className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm" aria-label="Amount" />
            </label>
            <label className="block">
              <span className="mb-1 block text-[10px] font-bold tracking-widest text-gray-500 uppercase">Payment Method</span>
              <select value={method} onChange={(event) => { setMethod(event.target.value); setAccount('') }} className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm" aria-label="Payment Method">
                {['Cash', 'POS', 'Transfer', 'Salary Deduction'].map((entry) => <option key={entry} value={entry}>{entry}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-[10px] font-bold tracking-widest text-gray-500 uppercase">Destination Account</span>
              <select value={account} onChange={(event) => setAccount(event.target.value)} className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm" aria-label="Destination Account">
                <option value="">Select Account...</option>
                {accounts.map((entry) => <option key={entry} value={entry}>{entry}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-[10px] font-bold tracking-widest text-gray-500 uppercase">Reason for Reconciliation *</span>
              <textarea rows={4} value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Provide a detailed reason for this adjustment..." className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm" aria-label="Reason for Reconciliation" />
            </label>
            {error ? <p className="text-xs font-semibold text-red-600" role="alert">{error}</p> : null}
          </div>
          <div className="flex shrink-0 flex-col gap-2 border-t border-gray-100 bg-white px-5 py-4 sm:flex-row sm:justify-end md:px-6">
            <button type="button" onClick={onClose} className="min-h-[44px] rounded-xl bg-gray-300 px-4 text-sm font-bold text-gray-800">Cancel</button>
            <button type="submit" className="min-h-[44px] rounded-xl bg-blue-600 px-4 text-sm font-bold text-white hover:bg-blue-700">Submit Request</button>
          </div>
        </form>
      </div>
    </div>
  )
}

function DischargeRequestsView({ onProcess }: { onProcess: (request: typeof dischargeRequests[number]) => void }) {
  if (!dischargeRequests.length) {
    return (
      <div className="rounded-2xl border border-gray-100 bg-white py-16 text-center">
        <p className="text-sm font-bold text-gray-900">No Discharge Requests</p>
        <p className="mt-1 text-xs text-gray-500">There are currently no patients waiting for discharge payment.</p>
      </div>
    )
  }
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {dischargeRequests.map((request) => (
        <div key={request.id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <PatientBadge patient={request.patient} />
          <div className="mt-4 flex items-center justify-between gap-2">
            <span className="rounded-md bg-yellow-100 px-2 py-0.5 text-[10px] font-bold text-yellow-800">Pending Payment</span>
            <span className="text-[10px] text-gray-400">Requested: {formatBillDate(request.requestedAt)}</span>
          </div>
          <p className="mt-4 text-[11px] text-gray-500">Admitted: {formatShortBillDate(request.admittedAt)}</p>
          <button
            type="button"
            onClick={() => onProcess(request)}
            className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-xs font-bold text-white hover:bg-blue-700"
          >
            Process Bills <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  )
}

function WalletBoard({ notice, setNotice }: { notice: string | null; setNotice: (text: string | null) => void }) {
  const [kind, setKind] = useState<'PATIENT' | 'FAMILY'>('PATIENT')
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState('')
  const [amount, setAmount] = useState('')
  const [method, setMethod] = useState('Cash')
  const [account, setAccount] = useState('')
  const [refundOpen, setRefundOpen] = useState(false)
  const [refundAmount, setRefundAmount] = useState('')
  const [refundReason, setRefundReason] = useState('')

  const owners = walletOwners.filter((owner) => owner.kind === kind)
  const filtered = owners.filter((owner) => `${owner.name} ${owner.detail}`.toLowerCase().includes(search.toLowerCase()))
  const selected: WalletOwner | undefined = owners.find((owner) => owner.id === selectedId)
  const transactions = selected ? (walletTransactions[selected.id] ?? []) : []

  const changeKind = (next: 'PATIENT' | 'FAMILY') => {
    setKind(next)
    setSelectedId('')
    setSearch('')
    setAmount('')
    setAccount('')
  }

  const submitDeposit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!selected) return setNotice('Select a patient or family first.')
    if (!Number(amount) || Number(amount) <= 0) return setNotice('Enter a valid amount greater than zero.')
    if (!account) return setNotice('Select the destination internal account.')
    setNotice('Wallet funded successfully.')
    setAmount('')
  }

  const submitRefund = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!selected) return setNotice('Select a patient or family first.')
    if (!Number(refundAmount) || Number(refundAmount) <= 0) return setNotice('Enter a valid refund amount greater than zero.')
    if (Number(refundAmount) > selected.balance) return setNotice(`Refund amount cannot exceed the available balance (${formatCurrency(selected.balance)}).`)
    setNotice('Refund request submitted for approval.')
    setRefundOpen(false)
    setRefundAmount('')
    setRefundReason('')
  }

  const destinationAccounts = method === 'Cash' || method === 'Salary Deduction'
    ? ['Hospital Main Operations', 'Outpatient Cash Box']
    : ['Hospital Main Account', 'Petty Cash Bank Account']

  return (
    <div className="space-y-5">
      {notice ? <HeldNotice text={notice} onDismiss={() => setNotice(null)} /> : null}

      <div className="flex flex-wrap gap-2">
        {(['PATIENT', 'FAMILY'] as const).map((entry) => (
          <button
            key={entry}
            type="button"
            onClick={() => changeKind(entry)}
            className={cn(
              'min-h-[44px] rounded-full border px-4 text-[11px] font-bold uppercase tracking-wider',
              kind === entry ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-600',
            )}
          >
            {entry === 'PATIENT' ? 'Patient Wallet' : 'Family Wallet'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <p className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">{kind === 'PATIENT' ? 'Search patient' : 'Select family'}</p>
          <p className="mt-1 text-[11px] text-gray-400">{kind === 'PATIENT' ? 'Type a name or MRN, or pick from the list below.' : 'Choose a family wallet to manage.'}</p>
          <div className="relative mt-3">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" strokeWidth={2} aria-hidden="true" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={kind === 'PATIENT' ? 'Search by name or MRN...' : 'Search by family name...'}
              aria-label={kind === 'PATIENT' ? 'Search patient' : 'Select family'}
              className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50/50 pr-3 pl-9 text-sm outline-none focus:bg-white"
            />
          </div>
          <div className="mt-3 space-y-2">
            {filtered.length ? filtered.map((owner) => (
              <button
                key={owner.id}
                type="button"
                onClick={() => { setSelectedId(owner.id); setAccount('') }}
                className={cn(
                  'flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl border px-3 py-2 text-left text-xs',
                  selectedId === owner.id
                    ? kind === 'PATIENT' ? 'border-teal-200 bg-teal-50' : 'border-blue-200 bg-blue-50'
                    : 'border-gray-100 bg-white hover:bg-gray-50',
                )}
              >
                <span className="min-w-0">
                  <span className="block truncate font-bold text-gray-900">{owner.name}</span>
                  <span className="block truncate text-[10px] text-gray-400">{owner.detail}</span>
                </span>
                <span className="shrink-0 text-[10px] font-bold text-gray-500">{formatCurrency(owner.balance)}</span>
              </button>
            )) : (
              <p className="py-6 text-center text-xs text-gray-400">
                {kind === 'PATIENT' ? `No patient matches "${search}".` : 'No families registered yet.'}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-gray-900">{kind === 'PATIENT' ? 'Patient Wallet' : 'Family Wallet'}</h3>
                <p className="text-xs text-gray-500">{selected ? selected.name : kind === 'PATIENT' ? 'Select a patient to view' : 'Select a family to view'}</p>
              </div>
              {selected && selected.balance > 0 ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setRefundOpen(true)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-amber-50 px-3 text-[10px] font-bold text-amber-700 uppercase hover:bg-amber-100"
                  >
                    <Undo2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" /> Refund
                  </button>
                  <button
                    type="button"
                    onClick={() => setNotice('Wallet balance refreshed.')}
                    title="Refresh"
                    aria-label="Refresh"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-gray-200"
                  >
                    <RefreshCw className="h-4 w-4 text-gray-500" strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
              ) : null}
            </div>
            {selected ? (
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  ['Available Balance', formatCurrency(selected.balance)],
                  ['Outstanding', formatCurrency(selected.outstanding)],
                  ['Total Deposited', formatCurrency(selected.totalDeposited)],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl border border-gray-100 bg-gray-50/60 p-4">
                    <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">{label}</p>
                    <p className="mt-1 text-sm font-bold text-gray-900">{value}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-xs text-gray-400">
                {kind === 'PATIENT' ? 'Search and select a patient to manage their wallet.' : 'Select a family to manage their wallet.'}
              </p>
            )}
          </div>

          <form onSubmit={submitDeposit} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <ArrowDownToLine className="h-4 w-4 text-blue-600" strokeWidth={2} aria-hidden="true" />
              <h3 className="text-sm font-bold text-gray-900">Deposit Funds</h3>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <label className="block">
                <span className="mb-1 block text-[10px] font-bold tracking-widest text-gray-500 uppercase">Amount (₦)</span>
                <input type="number" min="0" step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0.00" disabled={!selected} aria-label="Amount" className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm disabled:bg-gray-50" />
              </label>
              <label className="block">
                <span className="mb-1 block text-[10px] font-bold tracking-widest text-gray-500 uppercase">Destination account</span>
                <select value={account} onChange={(event) => setAccount(event.target.value)} aria-label="Destination account" className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm">
                  <option value="">Select Account...</option>
                  {destinationAccounts.map((entry) => <option key={entry} value={entry}>{entry}</option>)}
                </select>
              </label>
            </div>
            <div className="mt-4">
              <p className="mb-2 text-[10px] font-bold tracking-widest text-gray-500 uppercase">Payment method</p>
              <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                {['Cash', 'Transfer', 'POS', 'Salary'].map((entry) => (
                  <button
                    key={entry}
                    type="button"
                    onClick={() => { setMethod(entry); setAccount('') }}
                    className={cn(
                      'min-h-[72px] rounded-xl border text-xs font-bold',
                      method === entry ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 bg-white text-gray-600',
                    )}
                  >
                    {entry}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-[10px] text-gray-400">
                {method === 'Cash' ? 'Funds are credited to the selected cash vault.' : 'Crediting the selected account for tracking. The wallet balance updates immediately.'}
              </p>
            </div>
            <button type="submit" className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-blue-600 px-4 text-[11px] font-bold tracking-wider text-white uppercase active:scale-[0.99] sm:w-auto">
              Fund Wallet
            </button>
          </form>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm font-bold text-gray-900">Transaction History</h3>
              <span className="text-[10px] text-gray-400">{transactions.length} entries</span>
            </div>
            {!selected ? (
              <p className="mt-4 text-xs text-gray-400">Transactions appear once a patient or family is selected.</p>
            ) : transactions.length === 0 ? (
              <p className="mt-4 text-xs text-gray-400">No wallet activity yet</p>
            ) : (
              <ul className="mt-4 divide-y divide-gray-100">
                {transactions.map((transaction) => (
                  <li key={transaction.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-gray-900">{transaction.type} · {transaction.channel}</p>
                      <p className="truncate text-[10px] text-gray-400">{transaction.notes} · {transaction.reference}</p>
                    </div>
                    <div className="text-right">
                      <p className={cn('text-xs font-bold', transaction.amount >= 0 ? 'text-emerald-600' : 'text-red-600')}>
                        {transaction.amount >= 0 ? '+' : '-'}{formatCurrency(Math.abs(transaction.amount))}
                      </p>
                      <p className="text-[10px] text-gray-400">{formatShortBillDate(transaction.createdAt)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {refundOpen && selected ? (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/50 md:items-center md:p-4">
          <form onSubmit={submitRefund} role="dialog" aria-modal="true" aria-label="Request Refund" className="w-full max-w-lg rounded-t-3xl bg-white p-5 shadow-2xl md:rounded-2xl md:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Request Refund</h3>
                <p className="text-xs text-gray-500">Refund from {selected.name}&apos;s wallet</p>
              </div>
              <button type="button" onClick={() => setRefundOpen(false)} aria-label="Close" className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100">
                <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
            <p className="mt-4 rounded-xl bg-gray-50 px-3 py-2 text-xs text-gray-600">Available balance: <span className="font-bold text-gray-900">{formatCurrency(selected.balance)}</span></p>
            <label className="mt-4 block">
              <span className="mb-1 block text-[10px] font-bold tracking-widest text-gray-500 uppercase">Amount (₦)</span>
              <input type="number" min="0" step="0.01" value={refundAmount} onChange={(event) => setRefundAmount(event.target.value)} placeholder="0.00" className="h-11 w-full rounded-xl border border-gray-200 px-3 text-sm" aria-label="Refund amount" />
            </label>
            <label className="mt-4 block">
              <span className="mb-1 block text-[10px] font-bold tracking-widest text-gray-500 uppercase">Reason</span>
              <textarea rows={3} value={refundReason} onChange={(event) => setRefundReason(event.target.value)} placeholder="Optional reason for the refund" className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm" aria-label="Reason" />
            </label>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button type="button" onClick={() => setRefundOpen(false)} className="min-h-[44px] rounded-xl bg-gray-300 px-4 text-sm font-bold text-gray-800">Cancel</button>
              <button type="submit" className="min-h-[44px] rounded-xl bg-amber-600 px-4 text-sm font-bold text-white hover:bg-amber-700">Submit Refund Request</button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  )
}

export function BillingScreen({
  nav,
  reconciliationOpen,
  onReconciliationClose,
}: {
  nav: DemoNav
  reconciliationOpen: boolean
  onReconciliationClose: () => void
}) {
  const [tab, setTab] = useState<BillingTab>('today')
  const [status, setStatus] = useState<StatusFilter>('ALL')
  const [searchTerm, setSearchTerm] = useState('')
  const [search, setSearch] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [cancelTarget, setCancelTarget] = useState<Bill | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  useEffect(() => {
    const timer = window.setTimeout(() => setSearch(searchTerm), 1500)
    return () => window.clearTimeout(timer)
  }, [searchTerm])

  useEffect(() => {
    setPage(1)
  }, [tab, status, search, startDate, endDate])

  const dateRows = useMemo(() => {
    if (tab === 'today') return bills.filter((bill) => billDateKey(bill.createdAt) === BILLING_TODAY)
    return bills.filter((bill) => {
      const key = billDateKey(bill.createdAt)
      return (!startDate || key >= startDate) && (!endDate || key <= endDate)
    })
  }, [tab, startDate, endDate])

  const stats = useMemo(() => billingStatsFor(dateRows), [dateRows])

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return dateRows.filter((bill) => {
      const matchesTerm = !term || `${bill.identifier} ${bill.patient.name} ${bill.patient.mrn}`.toLowerCase().includes(term)
      return matchesTerm && (status === 'ALL' || bill.status === status)
    })
  }, [dateRows, search, status])

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const currentPage = Math.min(page, pageCount)
  const visible = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  const contextLabel =
    tab === 'today'
      ? 'Today'
      : startDate && endDate
        ? startDate === endDate
          ? formatShortBillDate(startDate)
          : 'From - To'
        : 'All Time'

  const tabs: { id: BillingTab; label: string }[] = [
    { id: 'today', label: "Today's Bills" },
    { id: 'bills', label: 'All Bills' },
    ...(dischargeRequests.length ? [{ id: 'discharge' as const, label: 'Discharge Requests' }] : []),
    { id: 'wallets', label: 'Wallets' },
  ]

  const showStats = tab === 'today' || tab === 'bills'
  const showFiltersRow = tab === 'today' || tab === 'bills'

  const switchTab = (next: BillingTab) => {
    setTab(next)
    if (next === 'today') {
      setStartDate(BILLING_TODAY)
      setEndDate(BILLING_TODAY)
    }
    if (next === 'bills') {
      setStartDate('')
      setEndDate('')
    }
  }

  const processDischarge = (request: typeof dischargeRequests[number]) => {
    setTab('bills')
    setStartDate('')
    setEndDate('')
    setSearchTerm(request.patient.mrn)
    setSearch(request.patient.mrn)
    setPage(1)
  }

  return (
    <div className={cn('mx-auto max-w-7xl space-y-6 px-4 pb-24 md:p-4 md:pb-12', prod.font)}>
      {notice ? <HeldNotice text={notice} onDismiss={() => setNotice(null)} /> : null}

      {showStats ? (
        <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible lg:grid-cols-4">
          {STAT_CARDS.map((card) => {
            const Icon = card.icon
            return (
              <div key={card.key} className="min-w-[160px] rounded-xl border border-gray-100 bg-white p-5 shadow-sm md:min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-[10px] font-bold tracking-wider text-gray-500 uppercase">{card.label}</p>
                  <span className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-lg', card.tint)}>
                    <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 text-lg font-black text-gray-900 tabular-nums">{formatCurrency(stats[card.key])}</p>
                <span className="mt-2 inline-flex rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-bold text-gray-500">{contextLabel}</span>
              </div>
            )
          })}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        {tabs.map((entry) => (
          <button
            key={entry.id}
            type="button"
            onClick={() => switchTab(entry.id)}
            className={cn(
              'inline-flex min-h-[36px] items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider',
              tab === entry.id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300',
            )}
          >
            {entry.id === 'wallets' ? <Wallet className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> : null}
            {entry.label}
            {entry.id === 'discharge' ? (
              <span className={cn(
                'flex h-5 w-5 items-center justify-center rounded-full text-[10px]',
                tab === entry.id ? 'bg-white text-slate-900' : 'animate-pulse bg-red-500 text-white',
              )}>
                {dischargeRequests.length}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {showFiltersRow ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-[240px] flex-1">
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" strokeWidth={2} aria-hidden="true" />
              <input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search by Bill ID, Patient Name or MRN..."
                aria-label="Search bills"
                className="h-10 min-h-[40px] w-full rounded-xl border border-gray-200 bg-white pr-10 pl-9 text-sm outline-none focus:border-blue-500"
              />
              {searchTerm ? (
                <button
                  type="button"
                  onClick={() => { setSearchTerm(''); setSearch('') }}
                  title="Clear search"
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-700"
                >
                  <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </button>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => setShowFilters((open) => !open)}
              title="Toggle filters"
              aria-label={showFilters ? 'Hide filters' : 'Show filters'}
              aria-expanded={showFilters}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-gray-200 bg-white lg:hidden"
            >
              <Settings2 className="h-4 w-4 text-gray-500" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <div className={cn('flex-wrap items-center gap-2', showFilters ? 'flex' : 'hidden lg:flex')}>
            {tab === 'today' ? (
              <span className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 text-xs font-semibold text-gray-600">
                <Calendar className="h-4 w-4 text-gray-400" strokeWidth={2} aria-hidden="true" />
                Today: {formatShortBillDate(BILLING_TODAY)}
              </span>
            ) : (
              <div className="flex items-center gap-2">
                <input type="date" value={startDate} max={endDate || undefined} onChange={(event) => setStartDate(event.target.value)} title="Start Date" aria-label="Start Date" className="h-10 min-h-[40px] rounded-xl border border-gray-200 bg-white px-3 text-xs" />
                <span className="text-gray-300">|</span>
                <input type="date" value={endDate} min={startDate || undefined} onChange={(event) => setEndDate(event.target.value)} title="End Date" aria-label="End Date" className="h-10 min-h-[40px] rounded-xl border border-gray-200 bg-white px-3 text-xs" />
              </div>
            )}
            <div className="relative">
              <Filter className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" strokeWidth={2} aria-hidden="true" />
              <select
                value={status}
                onChange={(event) => setStatus(event.target.value as StatusFilter)}
                aria-label="Status"
                className="h-10 min-h-[40px] appearance-none rounded-xl border border-gray-200 bg-white pr-8 pl-9 text-xs font-semibold text-gray-600"
              >
                <option value="ALL">All Statuses</option>
                <option value="PENDING">Pending</option>
                <option value="PARTIALLY_PAID">Partially Paid</option>
                <option value="PAID">Paid</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-2 h-4 w-4 -translate-y-1/2 text-gray-400" strokeWidth={2} aria-hidden="true" />
            </div>
          </div>
        </div>
      ) : null}

      {tab === 'discharge' ? <DischargeRequestsView onProcess={processDischarge} /> : null}
      {tab === 'wallets' ? <WalletBoard notice={notice} setNotice={setNotice} /> : null}

      {showStats ? (
        <>
          <div className="hidden overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm md:block">
            <table className="w-full min-w-[840px] table-fixed border-collapse">
              <colgroup>
                <col className="w-[110px]" />
                <col className="w-[200px]" />
                <col className="w-[130px]" />
                <col className="w-[130px]" />
                <col className="w-[130px]" />
                <col className="w-[150px]" />
                <col className="w-[90px]" />
              </colgroup>
              <thead className="bg-gray-50/60">
                <tr>
                  {['Bill ID', 'Patient', 'Amount', 'Wallet', 'Status', 'Date Created', 'Actions'].map((heading) => (
                    <th key={heading} scope="col" className="border-b border-gray-100 px-4 py-3 text-left text-[10px] font-bold tracking-wider text-gray-500 uppercase whitespace-nowrap">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.length ? visible.map((bill) => (
                  <tr key={bill.id} className="hover:bg-gray-50/50">
                    <td className="border-b border-gray-50 px-4 py-3 text-xs font-semibold font-mono whitespace-nowrap text-gray-900">{bill.identifier}</td>
                    <td className="border-b border-gray-50 px-4 py-3"><PatientBadge patient={bill.patient} /></td>
                    <td className="border-b border-gray-50 px-4 py-3 text-xs text-gray-900 tabular-nums">
                      <span className="block font-semibold">{formatCurrency(bill.totalAmount)}</span>
                      {bill.balance > 0 ? <span className="block text-[10px] text-red-600">Bal: {formatCurrency(bill.balance)}</span> : null}
                    </td>
                    <td className="border-b border-gray-50 px-4 py-3 text-xs"><WalletCell bill={bill} /></td>
                    <td className="border-b border-gray-50 px-4 py-3"><StatusBadge status={bill.status} /></td>
                    <td className="border-b border-gray-50 px-4 py-3 text-xs whitespace-nowrap text-gray-600 tabular-nums">{formatBillDate(bill.createdAt)}</td>
                    <td className="border-b border-gray-50 px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => nav('bill-detail', bill.id)}
                          title="View Details"
                          aria-label={`View details for ${bill.identifier}`}
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md bg-blue-50 text-blue-600 sm:min-h-[36px] sm:min-w-[36px]"
                        >
                          <Eye className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                        </button>
                        {bill.status !== 'PAID' && bill.status !== 'CANCELLED' ? (
                          <button
                            type="button"
                            onClick={() => setCancelTarget(bill)}
                            title="Cancel Bill"
                            aria-label={`Cancel bill ${bill.identifier}`}
                            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md bg-red-50 text-red-600 sm:min-h-[36px] sm:min-w-[36px]"
                          >
                            <Ban className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                          </button>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={7} className="px-4 py-16 text-center text-xs text-gray-400">No billing records found matching your criteria.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 md:hidden">
            {visible.length ? visible.map((bill) => (
              <div key={bill.id} className="rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-sm font-bold text-blue-700">{bill.identifier}</p>
                  <StatusBadge status={bill.status} className="text-[10px]" />
                </div>
                <div className="mt-2"><PatientBadge patient={bill.patient} /></div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Amount</p>
                    <p className="text-xs font-semibold text-gray-900">{formatCurrency(bill.totalAmount)}</p>
                    {bill.balance > 0 ? <p className="text-[10px] text-red-600">Bal: {formatCurrency(bill.balance)}</p> : null}
                  </div>
                  <div>
                    <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Wallet</p>
                    <p className="text-xs"><WalletCell bill={bill} /></p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 border-t border-gray-100 pt-3">
                  <span className="text-[10px] text-gray-400 tabular-nums">{formatBillDate(bill.createdAt)}</span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => nav('bill-detail', bill.id)}
                      title="View Details"
                      aria-label={`View details for ${bill.identifier}`}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg bg-blue-50 text-blue-600 active:scale-[0.98]"
                    >
                      <Eye className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </button>
                    {bill.status !== 'PAID' && bill.status !== 'CANCELLED' ? (
                      <button
                        type="button"
                        onClick={() => setCancelTarget(bill)}
                        title="Cancel Bill"
                        aria-label={`Cancel bill ${bill.identifier}`}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg bg-red-50 text-red-600 active:scale-[0.98]"
                      >
                        <Ban className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      </button>
                    ) : null}
                  </div>
                </div>
              </div>
            )) : (
              <div className="py-16 text-center">
                <Search className="mx-auto h-8 w-8 text-gray-200" strokeWidth={2} aria-hidden="true" />
                <p className="mt-3 text-sm font-bold text-gray-700">No billing records found</p>
                <p className="mt-1 text-xs text-gray-400">Try adjusting your search criteria</p>
              </div>
            )}
          </div>

          {visible.length ? (
            <div className="rounded-xl border border-gray-200 bg-white">
              <BillingPagination
                page={currentPage}
                pageCount={pageCount}
                pageSize={pageSize}
                total={filtered.length}
                onPageChange={setPage}
                onPageSizeChange={(size) => { setPageSize(size); setPage(1) }}
              />
            </div>
          ) : null}
        </>
      ) : null}

      {cancelTarget ? (
        <CancelBillModal
          bill={cancelTarget}
          onClose={() => setCancelTarget(null)}
          onConfirm={() => {
            setNotice(`Bill ${cancelTarget.identifier} was cancelled.`)
            setCancelTarget(null)
          }}
        />
      ) : null}

      <ReconciliationModal
        open={reconciliationOpen}
        onClose={onReconciliationClose}
        onNotice={setNotice}
      />
    </div>
  )
}
