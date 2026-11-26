'use client'

import { useState, type FormEvent, type ReactNode } from 'react'
import {
  AlertTriangle,
  Banknote,
  CheckCircle2,
  ChevronDown,
  Clock,
  CreditCard,
  DollarSign,
  Download,
  Eye,
  Landmark,
  Mail,
  ShieldCheck,
  Smartphone,
  X,
  XCircle,
  type LucideIcon,
} from 'lucide-react'
import { TablePagination } from '@/components/emr/data-table'
import { cn } from '@/lib/utils'
import {
  HISTORY_FILTERS,
  claimHistory,
  claimablePayers,
  createdLabel,
  formatNgn,
  historyCounts,
  inProgressInvoices,
  type ClaimDetail,
  type ClaimHistoryItem,
  type ClaimHistoryStatus,
  type HistoryFilter,
  type InProgressInvoice,
  type PayerLedger,
} from '@/lib/data/demo-hmo'

type Notice = (text: string) => void

const HELD = 'This is outside this preview — nothing was saved and no HMO record changed.'

export function HmoNotice({ text, onDismiss }: { text: string; onDismiss: () => void }) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-600">
      <span>{text} {HELD}</span>
      <button type="button" onClick={onDismiss} className="shrink-0 font-semibold text-[#243062]">Dismiss</button>
    </div>
  )
}

const card = 'rounded-2xl border border-gray-100 bg-white shadow-sm'
const sectionLabel = 'text-[9px] font-bold tracking-wider text-gray-400 uppercase'
const fieldLabel = 'mb-1 block text-[9px] font-bold tracking-wider text-gray-500 uppercase'
const fieldClass = 'h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-xs outline-none focus:border-blue-500'

function Sheet({
  label,
  children,
  className,
}: {
  label: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 md:items-center md:p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className={cn(
          'flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl md:max-h-[85vh] md:rounded-2xl',
          className,
        )}
      >
        <div className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-gray-200 md:hidden" aria-hidden="true" />
        {children}
      </div>
    </div>
  )
}

function SheetHeader({ title, subtitle, onClose }: { title: string; subtitle: string; onClose: () => void }) {
  return (
    <div className="flex shrink-0 items-start justify-between gap-3 border-b border-gray-100 px-5 py-4 md:px-6">
      <div className="min-w-0">
        <h3 className="text-lg leading-tight font-bold text-gray-900 md:text-xl">{title}</h3>
        <p className="mt-0.5 truncate font-mono text-[10px] text-gray-500">{subtitle}</p>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100"
      >
        <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  )
}

function ClaimCard({ claim, selected, onToggle }: { claim: ClaimDetail; selected: boolean; onToggle: () => void }) {
  return (
    <div className={cn('rounded-xl border p-3', selected ? 'border-blue-200 bg-blue-50/40' : 'border-gray-100 bg-white')}>
      <label className="flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          checked={selected}
          onChange={onToggle}
          aria-label={`Select claim for ${claim.patientName}`}
          className="mt-0.5 h-4 w-4 shrink-0 accent-blue-600"
        />
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-gray-900">{claim.patientName}</span>
            <span className="text-[11px] font-bold text-gray-900 tabular-nums">{formatNgn(claim.amount)}</span>
          </span>
          <span className="mt-0.5 block text-[10px] text-gray-400">{claim.mrn} · {claim.policy} · {claim.createdAt}</span>
        </span>
      </label>
      <div className="mt-3 border-t border-gray-100 pt-2">
        {claim.items.length ? (
          <ul className="space-y-1">
            {claim.items.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
                <span className="min-w-0 truncate text-gray-600">{item.description} <span className="text-gray-400">x{item.quantity}</span></span>
                <span className="shrink-0 font-semibold text-gray-700 tabular-nums">{formatNgn(item.payerAmount)} (HMO share)</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[10px] text-gray-400">No items</p>
        )}
        <div className="mt-2 flex items-center justify-between border-t border-gray-100 pt-2">
          <span className={sectionLabel}>Total</span>
          <span className="text-[11px] font-bold text-gray-900 tabular-nums">{formatNgn(claim.amount)}</span>
        </div>
      </div>
    </div>
  )
}

function PayerCard({
  payer,
  expanded,
  selected,
  onToggleExpand,
  onToggleClaim,
  onSelectAll,
  onGenerate,
}: {
  payer: PayerLedger
  expanded: boolean
  selected: string[]
  onToggleExpand: () => void
  onToggleClaim: (id: string) => void
  onSelectAll: () => void
  onGenerate: () => void
}) {
  const allSelected = payer.claims.length > 0 && selected.length === payer.claims.length

  return (
    <div className={cn(card, 'overflow-hidden')}>
      <div className="flex flex-wrap items-center gap-3 p-4">
        <button
          type="button"
          onClick={onToggleExpand}
          aria-expanded={expanded}
          className="flex min-h-[44px] min-w-[180px] flex-1 items-center gap-2 text-left"
        >
          <ChevronDown
            className={cn('h-4 w-4 shrink-0 text-gray-400 transition-transform', expanded && 'rotate-180')}
            strokeWidth={2}
            aria-hidden="true"
          />
          <span className="min-w-0">
            <span className="block truncate text-[12px] font-bold text-gray-900">{payer.name}</span>
            <span className="block font-mono text-[10px] text-gray-400">Ref: {payer.id.slice(0, 8)}</span>
          </span>
        </button>
        <div className="grid w-full grid-cols-3 gap-2 sm:w-[260px]">
          {[
            ['Claims', String(payer.claimsCount)],
            ['Amount Due', formatNgn(payer.totalOutstanding)],
            ['Currency', payer.currency],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl bg-gray-50 px-2 py-2">
              <p className={sectionLabel}>{label}</p>
              <p className="mt-0.5 truncate text-[10px] font-bold text-gray-800 tabular-nums">{value}</p>
            </div>
          ))}
        </div>
        <div className="w-full sm:w-auto">
          <button
            type="button"
            onClick={onGenerate}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#243062] px-3 text-[10px] font-bold tracking-wider text-white uppercase sm:w-auto"
          >
            Generate invoice{selected.length ? ` (${selected.length} selected)` : ''}
          </button>
          <p className="mt-1 text-[9px] leading-relaxed text-gray-400">
            Creates 1 invoice for review · nothing is emailed · {payer.claimsCount} claim(s) available
          </p>
        </div>
      </div>
      {expanded ? (
        <div className="border-t border-gray-100 bg-gray-50/40 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={onSelectAll}
              className={cn(
                'inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 text-[10px] font-bold',
                allSelected ? 'border-blue-200 bg-blue-50 text-blue-700' : 'border-gray-200 bg-white text-gray-600',
              )}
            >
              {allSelected ? `✓ All ${payer.claims.length} claims selected` : `Select all ${payer.claims.length} claims`}
            </button>
            <div className="flex items-center gap-2 text-[10px]">
              <span className="text-gray-400">Choose which claims to send</span>
              <span className="rounded-full bg-blue-50 px-2 py-0.5 font-bold text-blue-700">{selected.length} selected</span>
            </div>
          </div>
          <div className="mt-3 space-y-2">
            {payer.claims.length ? payer.claims.map((claim) => (
              <ClaimCard
                key={claim.id}
                claim={claim}
                selected={selected.includes(claim.id)}
                onToggle={() => onToggleClaim(claim.id)}
              />
            )) : <p className="py-6 text-center text-[10px] text-gray-400">No items</p>}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export function ClaimableClaimsTab({ onNotice }: { onNotice: Notice }) {
  const [page, setPage] = useState(1)
  const [expandedId, setExpandedId] = useState('')
  const [selected, setSelected] = useState<Record<string, string[]>>({})
  const pageSize = 10
  const pageCount = Math.max(1, Math.ceil(claimablePayers.length / pageSize))
  const current = Math.min(page, pageCount)
  const visible = claimablePayers.slice((current - 1) * pageSize, current * pageSize)
  const totalClaimable = claimablePayers.reduce((sum, payer) => sum + payer.totalOutstanding, 0)
  const totalClaims = claimablePayers.reduce((sum, payer) => sum + payer.claimsCount, 0)

  const toggleClaim = (payerId: string, claimId: string) =>
    setSelected((prev) => {
      const ids = prev[payerId] ?? []
      return {
        ...prev,
        [payerId]: ids.includes(claimId) ? ids.filter((id) => id !== claimId) : [...ids, claimId],
      }
    })

  const toggleAll = (payer: PayerLedger) =>
    setSelected((prev) => ({
      ...prev,
      [payer.id]: (prev[payer.id]?.length ?? 0) === payer.claims.length
        ? []
        : payer.claims.map((claim) => claim.id),
    }))

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 p-5 text-white shadow-sm">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ['Total Claimable Payers', String(claimablePayers.length)],
            ['Total Claimable Amount', formatNgn(totalClaimable)],
            ['Total Claims Pending', String(totalClaims)],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="text-[9px] font-bold tracking-wider text-white/70 uppercase">{label}</p>
              <p className="mt-1 text-xl font-black tabular-nums">{value}</p>
            </div>
          ))}
        </div>
      </div>

      {visible.length ? (
        <div className="space-y-3">
          {visible.map((payer) => (
            <PayerCard
              key={payer.id}
              payer={payer}
              expanded={expandedId === payer.id}
              selected={selected[payer.id] ?? []}
              onToggleExpand={() => setExpandedId(expandedId === payer.id ? '' : payer.id)}
              onToggleClaim={(claimId) => toggleClaim(payer.id, claimId)}
              onSelectAll={() => toggleAll(payer)}
              onGenerate={() => onNotice('Generating invoice')}
            />
          ))}
        </div>
      ) : (
        <div className={cn(card, 'px-4 py-16 text-center')}>
          <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-500" strokeWidth={2} aria-hidden="true" />
          <p className="mt-3 text-sm font-bold text-gray-900">All Claims Processed</p>
          <p className="mt-1 text-xs text-gray-400">No pending claims available to invoice.</p>
        </div>
      )}

      {pageCount > 1 ? (
        <div className={cn(card, 'overflow-hidden')}>
          <TablePagination
            page={current}
            pageCount={pageCount}
            from={(current - 1) * pageSize + 1}
            to={Math.min(current * pageSize, claimablePayers.length)}
            total={claimablePayers.length}
            onPageChange={setPage}
          />
        </div>
      ) : null}
    </div>
  )
}

function InvoiceStatusPill({ status }: { status: InProgressInvoice['status'] }) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2 py-0.5 text-[9px] font-bold uppercase whitespace-nowrap',
        status === 'DRAFT' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800',
      )}
    >
      {status}
    </span>
  )
}

function InvoiceCard({
  invoice,
  onView,
  onDownload,
  onEmail,
  onSettle,
}: {
  invoice: InProgressInvoice
  onView: () => void
  onDownload: () => void
  onEmail: () => void
  onSettle: () => void
}) {
  const outstanding = invoice.totalAmount - invoice.amountPaid
  const percent = invoice.totalAmount ? Math.min(100, Math.round((invoice.amountPaid / invoice.totalAmount) * 100)) : 0
  const action = 'inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3 text-[10px] font-bold text-gray-600'

  return (
    <div className={cn(card, 'p-4')}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[12px] font-bold text-gray-900">{invoice.number}</span>
            <InvoiceStatusPill status={invoice.status} />
          </div>
          <p className="mt-1 text-[11px] font-semibold text-gray-700">{invoice.hmoName}</p>
          <p className="mt-0.5 font-mono text-[10px] text-gray-400">Ref: {invoice.id.slice(0, 8)} • Created {createdLabel(invoice.dateCreated)}</p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button type="button" onClick={onView} className={action}>
            <Eye className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> View Invoice
          </button>
          <button type="button" onClick={onDownload} className={action}>
            <Download className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Download Invoice
          </button>
          <button type="button" onClick={onEmail} className={action}>
            <Mail className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Send Invoice via Email
          </button>
          <button
            type="button"
            onClick={onSettle}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 text-[10px] font-bold text-white"
          >
            <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Settle
          </button>
        </div>
      </div>
      <div className="mt-4">
        <div className="flex items-center justify-between text-[10px] font-semibold text-gray-500">
          <span>{invoice.claimsCount} claim(s)</span>
          <span className="tabular-nums">{percent}%</span>
        </div>
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-gray-100">
          <div className="h-full rounded-full bg-emerald-500" style={{ width: `${percent}%` }} />
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-gray-50 p-3">
        {[
          ['Due', formatNgn(invoice.totalAmount), 'text-gray-900'],
          ['Paid', formatNgn(invoice.amountPaid), 'text-emerald-600'],
          ['Outstanding', formatNgn(outstanding), 'text-red-600'],
        ].map(([label, value, tone]) => (
          <div key={label}>
            <p className={sectionLabel}>{label}</p>
            <p className={cn('mt-0.5 truncate text-[11px] font-bold tabular-nums', tone)}>{value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function InvoiceDrawer({
  invoice,
  onClose,
  onDownload,
  onEmail,
  onSettle,
}: {
  invoice: InProgressInvoice
  onClose: () => void
  onDownload: () => void
  onEmail: () => void
  onSettle: () => void
}) {
  return (
    <div className="fixed inset-0 z-[90] flex justify-end bg-black/40 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Invoice ${invoice.number}`}
        className="flex h-full w-full flex-col bg-white shadow-2xl sm:w-[500px]"
      >
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-gray-100 px-5 py-4">
          <div className="min-w-0">
            <p className="font-mono text-[13px] font-bold text-gray-900">{invoice.number}</p>
            <p className="mt-0.5 text-[11px] text-gray-500">{invoice.hmoName} • {invoice.status}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-gray-50 p-3">
              <p className={sectionLabel}>Total Amount</p>
              <p className="mt-1 text-sm font-bold text-gray-900 tabular-nums">{formatNgn(invoice.totalAmount)}</p>
            </div>
            <div className="rounded-xl bg-gray-50 p-3">
              <p className={sectionLabel}>Date Created</p>
              <p className="mt-1 text-sm font-bold text-gray-900">{createdLabel(invoice.dateCreated)}</p>
            </div>
          </div>
          <h4 className="mt-5 text-[11px] font-bold text-gray-700">Claims ({invoice.claims.length})</h4>
          <ul className="mt-2 divide-y divide-gray-100">
            {invoice.claims.map((claim) => (
              <li key={claim.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-semibold text-gray-900">{claim.patientName}</p>
                  <p className="font-mono text-[10px] text-gray-400">Ref: {claim.id.slice(0, 8)}</p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-bold text-gray-900 tabular-nums">{formatNgn(claim.amount)}</p>
                  <p className={cn('text-[9px] font-bold uppercase', claim.status === 'PAID' ? 'text-emerald-600' : 'text-blue-600')}>{claim.status}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="sticky bottom-0 flex shrink-0 items-center gap-2 border-t border-gray-100 bg-white px-5 py-4">
          <button
            type="button"
            onClick={onDownload}
            title="Download PDF"
            aria-label="Download PDF"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-gray-200 text-gray-600"
          >
            <Download className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onEmail}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-gray-200 text-[10px] font-bold text-gray-700"
          >
            <Mail className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Send Email
          </button>
          <button
            type="button"
            onClick={onSettle}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 text-[10px] font-bold text-white"
          >
            <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Settle
          </button>
        </div>
      </div>
    </div>
  )
}

function SendInvoiceModal({
  invoice,
  onClose,
  onNotice,
}: {
  invoice: InProgressInvoice
  onClose: () => void
  onNotice: Notice
}) {
  const [emails, setEmails] = useState<string[]>([])
  const [draft, setDraft] = useState('')
  const [sending, setSending] = useState(false)

  const addEmail = () => {
    const value = draft.trim().replace(/,$/, '')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      onNotice('Please enter at least one valid email address')
      return
    }
    if (emails.length >= 50) return
    setEmails((prev) => (prev.includes(value) ? prev : [...prev, value]))
    setDraft('')
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!emails.length) {
      onNotice('Please enter at least one valid email address')
      return
    }
    setSending(true)
    const count = emails.length
    window.setTimeout(() => {
      onNotice(`Invoice sent to ${count} recipient(s)`)
      onClose()
    }, 600)
  }

  return (
    <Sheet label="Send Invoice" className="max-w-md">
      <SheetHeader title="Send Invoice" subtitle={invoice.number} onClose={onClose} />
      <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4 md:px-6">
          <label htmlFor="hmo-invoice-email" className={fieldLabel}>Enter Recipient Emails and Press Enter</label>
          <div className="flex min-h-[44px] flex-wrap items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-2 py-1 focus-within:border-blue-500">
            {emails.map((email, index) => (
              <span key={`${email}-${index}`} className="inline-flex min-h-[44px] items-center gap-1 rounded-full bg-blue-50 px-2 text-[10px] font-semibold text-blue-700">
                {email}
                <button
                  type="button"
                  onClick={() => setEmails((prev) => prev.filter((_, position) => position !== index))}
                  aria-label={`Remove ${email}`}
                  className="inline-flex min-h-[44px] min-w-[24px] items-center justify-center"
                >
                  <X className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                </button>
              </span>
            ))}
            <input
              id="hmo-invoice-email"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ',') {
                  event.preventDefault()
                  if (draft.trim()) addEmail()
                }
              }}
              placeholder="Enter email addresses..."
              disabled={emails.length >= 50 || sending}
              className="min-h-[44px] min-w-[150px] flex-1 bg-transparent text-xs outline-none"
            />
          </div>
          <p className="mt-2 text-[10px] text-gray-400">{emails.length} recipient(s) · max 50</p>
        </div>
        <div className="flex shrink-0 flex-col gap-2 border-t border-gray-100 px-5 py-4 sm:flex-row sm:justify-end md:px-6">
          <button type="button" onClick={onClose} disabled={sending} className="min-h-[44px] rounded-xl bg-gray-300 px-4 text-xs font-bold text-gray-800 disabled:opacity-50">Cancel</button>
          <button type="submit" disabled={sending} className="min-h-[44px] rounded-xl bg-blue-600 px-4 text-xs font-bold text-white disabled:opacity-50">
            {sending ? 'Sending...' : 'Send'}
          </button>
        </div>
      </form>
    </Sheet>
  )
}

type PaymentMethod = 'CASH' | 'TRANSFER' | 'POS' | 'CARD'

const PAYMENT_METHODS: { label: string; value: PaymentMethod; icon: LucideIcon; tint: string; disabled?: string }[] = [
  { label: 'Cash', value: 'CASH', icon: Banknote, tint: 'text-emerald-600' },
  { label: 'Transfer', value: 'TRANSFER', icon: Landmark, tint: 'text-blue-600' },
  { label: 'POS', value: 'POS', icon: Smartphone, tint: 'text-purple-600' },
  { label: 'Card', value: 'CARD', icon: CreditCard, tint: 'text-amber-500', disabled: 'Card payment is not yet supported' },
]

const PAYMENT_LABEL: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  TRANSFER: 'Transfer',
  POS: 'POS',
  CARD: 'Card',
}

const CASH_ACCOUNTS = [
  { id: 'main-ops', name: 'Hospital Main Operations', detail: 'Primary cash vault' },
]

const BANK_ACCOUNTS = [
  { id: 'hospital-main', name: 'Hospital Main Account', detail: 'Primary settlement account' },
  { id: 'petty-bank', name: 'Petty Cash Bank Account', detail: 'Secondary settlement account' },
]

export function ReconciliationModal({
  invoice,
  onClose,
  onNotice,
}: {
  invoice: InProgressInvoice
  onClose: () => void
  onNotice: Notice
}) {
  const [detailsOpen, setDetailsOpen] = useState(true)
  const [reference, setReference] = useState('')
  const [dateReceived, setDateReceived] = useState(() => new Date().toISOString().slice(0, 10))
  const [method, setMethod] = useState<PaymentMethod>('TRANSFER')
  const [account, setAccount] = useState('')
  const [expandedClaims, setExpandedClaims] = useState<string[]>([])
  const [amounts, setAmounts] = useState<Record<string, string>>({})
  const [claimError, setClaimError] = useState(false)
  const [banner, setBanner] = useState(false)
  const [processing, setProcessing] = useState(false)

  const destinationAccounts = method === 'CASH' ? CASH_ACCOUNTS : method === 'CARD' ? [] : BANK_ACCOUNTS
  const totalReceiving = invoice.claims.reduce(
    (sum, claim) => sum + Math.min(Number(amounts[claim.id]) || 0, claim.amount),
    0,
  )

  const toggleClaimRow = (id: string) =>
    setExpandedClaims((prev) => (prev.includes(id) ? prev.filter((entry) => entry !== id) : [...prev, id]))

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const amountsValid = invoice.claims.every((claim) => (Number(amounts[claim.id]) || 0) > 0)
    if (!reference.trim()) {
      setBanner(true)
      onNotice('Payment reference is required')
      return
    }
    if (!amountsValid) {
      setBanner(true)
      setClaimError(true)
      setExpandedClaims(invoice.claims.map((claim) => claim.id))
      onNotice('Enter the amount the HMO approved and paid for every claim.')
      return
    }
    if (!method) {
      setBanner(true)
      onNotice('Payment method is required')
      return
    }
    if (!account) {
      setBanner(true)
      onNotice('Destination account is required')
      return
    }
    setBanner(false)
    setClaimError(false)
    setProcessing(true)
    window.setTimeout(() => {
      onNotice('Invoice reconciled successfully')
      onClose()
    }, 600)
  }

  return (
    <Sheet label="Reconcile Invoice" className="md:max-w-4xl">
      <SheetHeader title="Reconcile Invoice" subtitle="Confirm & settle claims" onClose={onClose} />
      <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden md:grid-cols-[minmax(0,38%)_minmax(0,1fr)]">
        <aside className="min-h-0 overflow-y-auto border-b border-gray-100 bg-gray-50/60 p-5 md:border-r md:border-b-0">
          <p className={sectionLabel}>Invoice</p>
          <p className="mt-1 font-mono text-[12px] font-bold text-gray-900">{invoice.number}</p>
          <dl className="mt-4 space-y-4">
            <div>
              <dt className={sectionLabel}>Claims Count</dt>
              <dd className="mt-0.5 text-[12px] font-bold text-gray-900 tabular-nums">{invoice.claims.length}</dd>
            </div>
            <div>
              <dt className={sectionLabel}>Total Invoice Amount</dt>
              <dd className="mt-0.5 text-[12px] font-bold text-gray-900 tabular-nums">{formatNgn(invoice.totalAmount)}</dd>
            </div>
            {totalReceiving > 0 && account ? (
              <div>
                <dt className={sectionLabel}>Total Receiving</dt>
                <dd className="mt-0.5 text-[12px] font-bold text-blue-700 tabular-nums">{formatNgn(totalReceiving)}</dd>
              </div>
            ) : null}
            <div>
              <dt className={sectionLabel}>Payment via</dt>
              <dd className="mt-0.5 text-[12px] font-bold text-gray-900">{PAYMENT_LABEL[method]}</dd>
            </div>
          </dl>
          <div className="mt-6 flex items-start gap-2 rounded-xl bg-white p-3 text-[10px] leading-relaxed text-gray-500">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" strokeWidth={2} aria-hidden="true" />
            All payments are securely processed.
          </div>
        </aside>

        <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5">
            <div className="rounded-xl border border-gray-200">
              <button
                type="button"
                onClick={() => setDetailsOpen((open) => !open)}
                aria-expanded={detailsOpen}
                className="flex min-h-[48px] w-full items-center justify-between gap-2 px-3 text-[11px] font-bold text-gray-700"
              >
                Payment details
                <ChevronDown className={cn('h-4 w-4 text-gray-400 transition-transform', detailsOpen && 'rotate-180')} strokeWidth={2} aria-hidden="true" />
              </button>
              {detailsOpen ? (
                <div className="space-y-3 border-t border-gray-100 p-3">
                  <label className="block">
                    <span className={fieldLabel}>Payment Reference *</span>
                    <input
                      value={reference}
                      onChange={(event) => setReference(event.target.value)}
                      placeholder="e.g., Bank transfer ref, check number"
                      className={fieldClass}
                      aria-label="Payment Reference"
                    />
                  </label>
                  <label className="block">
                    <span className={fieldLabel}>Date Received</span>
                    <input
                      type="date"
                      value={dateReceived}
                      onChange={(event) => setDateReceived(event.target.value)}
                      className={fieldClass}
                      aria-label="Date Received"
                    />
                  </label>
                  <div>
                    <p className={fieldLabel}>Payment Method *</p>
                    <div className="grid grid-cols-2 gap-2">
                      {PAYMENT_METHODS.map((entry) => {
                        const Icon = entry.icon
                        const disabled = Boolean(entry.disabled)
                        return (
                          <button
                            key={entry.value}
                            type="button"
                            disabled={disabled}
                            title={entry.disabled}
                            onClick={() => { setMethod(entry.value); setAccount('') }}
                            className={cn(
                              'flex min-h-[64px] flex-col items-center justify-center gap-1 rounded-xl border text-[10px] font-bold',
                              disabled
                                ? 'cursor-not-allowed border-amber-100 bg-amber-50 text-amber-600'
                                : method === entry.value
                                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                                  : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50',
                            )}
                          >
                            <Icon className={cn('h-4 w-4', entry.tint)} strokeWidth={2} aria-hidden="true" />
                            {entry.label}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                  <label className="block">
                    <span className={fieldLabel}>Destination Account *</span>
                    <select value={account} onChange={(event) => setAccount(event.target.value)} className={fieldClass} aria-label="Destination Account">
                      <option value="">Select account…</option>
                      {destinationAccounts.map((entry) => (
                        <option key={entry.id} value={entry.name}>{entry.name} · {entry.detail}</option>
                      ))}
                    </select>
                    {!destinationAccounts.length ? <span className="mt-1 block text-[10px] text-gray-400">No accounts configured</span> : null}
                  </label>
                </div>
              ) : null}
            </div>

            <div>
              <h4 className="text-[11px] font-bold text-gray-700">Per-Claim Payment Distribution</h4>
              <p className="mt-1 text-[10px] leading-relaxed text-gray-500">
                Enter the amount the HMO approved and paid. Whatever is approved is treated as paid — the claim clears at that amount.
              </p>
              <div className="mt-3 space-y-2">
                {invoice.claims.map((claim, index) => {
                  const expanded = expandedClaims.includes(claim.id)
                  const value = amounts[claim.id] ?? ''
                  const settling = Math.min(Number(value) || 0, claim.amount)
                  const alreadyPaid = claim.status === 'PAID' ? claim.amount : 0
                  const invalid = claimError && !(Number(value) > 0)
                  return (
                    <div key={claim.id} className={cn('rounded-xl border', invalid ? 'border-rose-300 bg-rose-50/40' : 'border-gray-200')}>
                      <button
                        type="button"
                        onClick={() => toggleClaimRow(claim.id)}
                        aria-expanded={expanded}
                        className="flex min-h-[56px] w-full items-center justify-between gap-2 px-3 py-2 text-left"
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-[11px] font-bold text-gray-900">{claim.patientName} · Claim {index + 1}</span>
                          <span className="mt-0.5 block text-[10px] text-gray-500 tabular-nums">
                            Billed: {formatNgn(claim.amount)} · Already paid: {formatNgn(alreadyPaid)} · Settling: {formatNgn(settling)}
                          </span>
                        </span>
                        <span className="flex shrink-0 items-center gap-2">
                          <span className={cn('rounded-full px-2 py-0.5 text-[9px] font-bold', claim.status === 'PAID' ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700')}>
                            {claim.status}
                          </span>
                          <ChevronDown className={cn('h-4 w-4 text-gray-400 transition-transform', expanded && 'rotate-180')} strokeWidth={2} aria-hidden="true" />
                        </span>
                      </button>
                      {expanded ? (
                        <div className="border-t border-gray-100 px-3 py-3">
                          <label className="block">
                            <span className={fieldLabel}>Amount approved &amp; paid (₦) *</span>
                            <input
                              type="number"
                              min="0"
                              max={claim.amount}
                              step="0.01"
                              value={value}
                              onChange={(event) => {
                                const raw = Number(event.target.value)
                                const clamped = Number.isFinite(raw) ? Math.min(Math.max(raw, 0), claim.amount) : 0
                                setAmounts((prev) => ({ ...prev, [claim.id]: event.target.value === '' ? '' : String(clamped) }))
                              }}
                              placeholder="Enter what the HMO paid"
                              aria-label={`Amount approved and paid for ${claim.patientName}`}
                              className={cn(fieldClass, invalid && 'border-rose-400')}
                            />
                          </label>
                          <p className="mt-1 text-[10px] leading-relaxed text-gray-500">
                            Enter the amount the HMO approved and paid. Whatever is approved is treated as paid — the claim clears at that amount.
                          </p>
                        </div>
                      ) : null}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="shrink-0 border-t border-gray-100 bg-white px-5 py-4">
            {banner ? (
              <div role="alert" className="mb-3 flex items-start gap-2 rounded-xl border border-rose-100 bg-rose-50 px-3 py-2 text-[10px] font-semibold text-rose-700">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                Please fix the highlighted claim errors above.
              </div>
            ) : null}
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="text-xs font-bold text-gray-700">Total approved &amp; paid:</span>
              <span className="text-sm font-black text-blue-700 tabular-nums">{formatNgn(totalReceiving)}</span>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button type="button" onClick={onClose} disabled={processing} className="min-h-[44px] rounded-xl bg-gray-300 px-4 text-xs font-bold text-gray-800 disabled:opacity-50">Cancel</button>
              <button type="submit" disabled={processing} className="min-h-[44px] rounded-xl bg-blue-600 px-4 text-xs font-bold text-white disabled:opacity-50">
                {processing ? 'Processing...' : 'Confirm & Settle Claims'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </Sheet>
  )
}

export function InProgressInvoicesTab({ onNotice }: { onNotice: Notice }) {
  const [page, setPage] = useState(1)
  const [detail, setDetail] = useState<InProgressInvoice | null>(null)
  const [emailTarget, setEmailTarget] = useState<InProgressInvoice | null>(null)
  const [settleTarget, setSettleTarget] = useState<InProgressInvoice | null>(null)
  const pageSize = 4
  const pageCount = Math.max(1, Math.ceil(inProgressInvoices.length / pageSize))
  const current = Math.min(page, pageCount)
  const visible = inProgressInvoices.slice((current - 1) * pageSize, current * pageSize)
  const outstanding = inProgressInvoices.reduce((sum, invoice) => sum + invoice.totalAmount - invoice.amountPaid, 0)
  const totalInvoiced = inProgressInvoices.reduce((sum, invoice) => sum + invoice.totalAmount, 0)

  const download = (invoice: InProgressInvoice) => onNotice(`Invoice ${invoice.number} PDF downloaded`)

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 p-5 text-white shadow-sm">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ['In-Progress', String(inProgressInvoices.length), 'text-white'],
            ['Outstanding', formatNgn(outstanding), 'text-red-50'],
            ['Total Invoiced', formatNgn(totalInvoiced), 'text-white'],
          ].map(([label, value, tone]) => (
            <div key={label}>
              <p className="text-[9px] font-bold tracking-wider text-white/70 uppercase">{label}</p>
              <p className={cn('mt-1 text-xl font-black tabular-nums', tone)}>{value}</p>
            </div>
          ))}
        </div>
      </div>

      {visible.length ? (
        <div className="space-y-3">
          {visible.map((invoice) => (
            <InvoiceCard
              key={invoice.id}
              invoice={invoice}
              onView={() => setDetail(invoice)}
              onDownload={() => download(invoice)}
              onEmail={() => setEmailTarget(invoice)}
              onSettle={() => setSettleTarget(invoice)}
            />
          ))}
        </div>
      ) : (
        <div className={cn(card, 'px-4 py-16 text-center')}>
          <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-500" strokeWidth={2} aria-hidden="true" />
          <p className="mt-3 text-sm font-bold text-gray-900">All Paid</p>
          <p className="mt-1 text-xs text-gray-400">No invoices awaiting payment.</p>
        </div>
      )}

      {pageCount > 1 ? (
        <div className={cn(card, 'overflow-hidden')}>
          <TablePagination
            page={current}
            pageCount={pageCount}
            from={(current - 1) * pageSize + 1}
            to={Math.min(current * pageSize, inProgressInvoices.length)}
            total={inProgressInvoices.length}
            onPageChange={setPage}
          />
        </div>
      ) : null}

      {detail ? (
        <InvoiceDrawer
          invoice={detail}
          onClose={() => setDetail(null)}
          onDownload={() => download(detail)}
          onEmail={() => { setEmailTarget(detail); setDetail(null) }}
          onSettle={() => { setSettleTarget(detail); setDetail(null) }}
        />
      ) : null}
      {emailTarget ? (
        <SendInvoiceModal invoice={emailTarget} onClose={() => setEmailTarget(null)} onNotice={onNotice} />
      ) : null}
      {settleTarget ? (
        <ReconciliationModal invoice={settleTarget} onClose={() => setSettleTarget(null)} onNotice={onNotice} />
      ) : null}
    </div>
  )
}

const HISTORY_STATUS: Record<ClaimHistoryStatus, { icon: LucideIcon; tone: string }> = {
  PAID: { icon: CheckCircle2, tone: 'bg-emerald-50 text-emerald-700' },
  PARTIALLY_PAID: { icon: Clock, tone: 'bg-amber-50 text-amber-700' },
  OVERDUE: { icon: Clock, tone: 'bg-orange-50 text-orange-700' },
  DISPUTED: { icon: AlertTriangle, tone: 'bg-red-50 text-red-700' },
  REJECTED: { icon: XCircle, tone: 'bg-red-50 text-red-700' },
  CANCELLED: { icon: XCircle, tone: 'bg-gray-100 text-gray-500' },
}

function HistoryStatusPill({ status }: { status: ClaimHistoryStatus }) {
  const cfg = HISTORY_STATUS[status]
  const Icon = cfg.icon
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold whitespace-nowrap uppercase', cfg.tone)}>
      <Icon className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
      {status.replace('_', ' ')}
    </span>
  )
}

function HistoryMobileCard({ item, onNotice }: { item: ClaimHistoryItem; onNotice: Notice }) {
  return (
    <div className="space-y-3 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-[11px] font-bold text-gray-900">{item.hmoName}</p>
          <p className="font-mono text-[10px] text-gray-400">Ref: {item.hmoId.slice(0, 8)}</p>
        </div>
        <HistoryStatusPill status={item.status} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <p className="text-[9px] font-bold tracking-wider text-gray-400 uppercase">Claim Amount</p>
          <p className="mt-0.5 text-[11px] font-bold text-gray-900 tabular-nums">{formatNgn(item.claimAmount)}</p>
        </div>
        <div>
          <p className="text-[9px] font-bold tracking-wider text-gray-400 uppercase">Amount Paid</p>
          <p className="mt-0.5 text-[11px] font-bold text-emerald-600 tabular-nums">{formatNgn(item.amountPaid)}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-3">
        <div>
          <p className="text-[9px] font-bold tracking-wider text-gray-400 uppercase">Date Finalized</p>
          <p className="mt-0.5 text-[11px] font-semibold text-gray-700">{createdLabel(item.dateFinalized)}</p>
        </div>
        <div>
          <p className="text-[9px] font-bold tracking-wider text-gray-400 uppercase">Invoice #</p>
          <p className="mt-0.5 truncate text-[11px] font-semibold text-gray-700">{item.invoiceNumber ?? '-'}</p>
        </div>
      </div>
      <p className="font-mono text-[9px] text-gray-400">Claim ID: {item.id.slice(0, 8)}</p>
      {item.invoiceNumber ? (
        <button
          type="button"
          onClick={() => onNotice(`Opening invoice ${item.invoiceNumber}`)}
          className="min-h-[44px] w-full rounded-xl border border-gray-200 text-[10px] font-bold text-[#243062]"
        >
          View Invoice
        </button>
      ) : null}
    </div>
  )
}

export function ClaimHistoryTab({ onNotice }: { onNotice: Notice }) {
  const [filter, setFilter] = useState<HistoryFilter>('ALL')
  const [page, setPage] = useState(1)
  const pageSize = 10
  const counts = historyCounts()
  const filterCounts: Record<HistoryFilter, number> = {
    ALL: claimHistory.length,
    PAID: counts.paid,
    PARTIALLY_PAID: claimHistory.filter((item) => item.status === 'PARTIALLY_PAID').length,
    OVERDUE: counts.overdue,
    DISPUTED: counts.disputed,
    REJECTED: claimHistory.filter((item) => item.status === 'REJECTED').length,
    CANCELLED: counts.cancelled,
  }
  const rows = filter === 'ALL' ? claimHistory : claimHistory.filter((item) => item.status === filter)
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize))
  const current = Math.min(page, pageCount)
  const visible = rows.slice((current - 1) * pageSize, current * pageSize)
  const paidVisible = visible.reduce((sum, item) => sum + item.amountPaid, 0)

  const statCards: { label: string; value: string; icon: LucideIcon; tone: string }[] = [
    { label: 'Paid Claims', value: String(counts.paid), icon: CheckCircle2, tone: 'bg-emerald-50 text-emerald-600' },
    { label: 'Overdue', value: String(counts.overdue), icon: Clock, tone: 'bg-orange-50 text-orange-600' },
    { label: 'Disputed', value: String(counts.disputed), icon: AlertTriangle, tone: 'bg-red-50 text-red-600' },
    { label: 'Cancelled', value: String(counts.cancelled), icon: XCircle, tone: 'bg-gray-100 text-gray-500' },
    { label: 'Total Amount Paid', value: formatNgn(paidVisible), icon: DollarSign, tone: 'bg-blue-50 text-blue-600' },
  ]

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {statCards.map((entry) => {
          const Icon = entry.icon
          return (
            <div key={entry.label} className={cn(card, 'p-4')}>
              <div className="flex items-center justify-between gap-2">
                <p className={cn(sectionLabel, 'truncate')}>{entry.label}</p>
                <span className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-lg', entry.tone)}>
                  <Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                </span>
              </div>
              <p className="mt-2 truncate text-base font-bold text-gray-900 tabular-nums">{entry.value}</p>
            </div>
          )
        })}
      </div>

      <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0">
        {HISTORY_FILTERS.map((entry) => (
          <button
            key={entry}
            type="button"
            onClick={() => { setFilter(entry); setPage(1) }}
            className={cn(
              'inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border px-3 text-[10px] font-bold uppercase',
              filter === entry ? 'border-[#243062] bg-[#243062] text-white' : 'border-gray-200 bg-white text-gray-600',
            )}
          >
            {entry}
            <span className={cn('rounded-full px-1.5 py-0.5 text-[9px] tabular-nums', filter === entry ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500')}>
              {filterCounts[entry]}
            </span>
          </button>
        ))}
      </div>

      <div className={cn(card, 'overflow-hidden')}>
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[900px] border-collapse">
            <thead className="bg-gray-50/60">
              <tr>
                {['Claim ID', 'HMO / NHIS', 'Claim Amount', 'Amount Paid', 'Status', 'Date Finalized', 'Invoice #'].map((heading, index) => (
                  <th
                    key={heading}
                    scope="col"
                    className={cn(
                      'border-b border-gray-100 px-4 py-3 text-left text-[9px] font-bold tracking-wider text-gray-400 uppercase whitespace-nowrap',
                      (index === 2 || index === 3) && 'text-right',
                    )}
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.length ? visible.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/50">
                  <td className="border-b border-gray-50 px-4 py-3 font-mono text-[10px] text-gray-600">{item.id.slice(0, 8)}</td>
                  <td className="border-b border-gray-50 px-4 py-3">
                    <span className="block text-[11px] font-semibold text-gray-900">{item.hmoName}</span>
                    <span className="block font-mono text-[10px] text-gray-400">Ref: {item.hmoId.slice(0, 8)}</span>
                  </td>
                  <td className="border-b border-gray-50 px-4 py-3 text-right text-[11px] font-bold text-gray-900 tabular-nums">{formatNgn(item.claimAmount)}</td>
                  <td className="border-b border-gray-50 px-4 py-3 text-right text-[11px] font-bold text-emerald-600 tabular-nums">{formatNgn(item.amountPaid)}</td>
                  <td className="border-b border-gray-50 px-4 py-3"><HistoryStatusPill status={item.status} /></td>
                  <td className="border-b border-gray-50 px-4 py-3 text-[11px] text-gray-600 tabular-nums">{createdLabel(item.dateFinalized)}</td>
                  <td className="border-b border-gray-50 px-4 py-3 text-[11px] font-semibold text-gray-700">
                    {item.invoiceNumber ? (
                      <button
                        type="button"
                        onClick={() => onNotice(`Opening invoice ${item.invoiceNumber}`)}
                        className="min-h-[36px] text-left font-mono text-[10px] text-blue-600 hover:underline"
                      >
                        {item.invoiceNumber}
                      </button>
                    ) : '-'}
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={7} className="px-4 py-16 text-center">
                    <p className="text-sm font-bold text-gray-900">No Records Found</p>
                    <p className="mt-1 text-xs text-gray-400">No claims match the selected filter.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="space-y-3 p-3 md:hidden">
          {visible.length ? visible.map((item) => (
            <HistoryMobileCard key={item.id} item={item} onNotice={onNotice} />
          )) : (
            <div className="px-2 py-12 text-center">
              <p className="text-sm font-bold text-gray-900">No Records Found</p>
              <p className="mt-1 text-xs text-gray-400">No claims match the selected filter.</p>
            </div>
          )}
        </div>
      </div>

      {pageCount > 1 ? (
        <div className={cn(card, 'overflow-hidden')}>
          <TablePagination
            page={current}
            pageCount={pageCount}
            from={(current - 1) * pageSize + 1}
            to={Math.min(current * pageSize, rows.length)}
            total={rows.length}
            onPageChange={setPage}
          />
        </div>
      ) : null}
    </div>
  )
}
