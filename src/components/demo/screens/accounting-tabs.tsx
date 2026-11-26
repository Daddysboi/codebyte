'use client'

import { Fragment, useEffect, useMemo, useState, type FormEvent } from 'react'
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  Banknote,
  BookOpen,
  Calendar,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  DollarSign,
  Download,
  FileText,
  Filter,
  Hash,
  Info,
  Landmark,
  Layers,
  ListChecks,
  Plus,
  Printer,
  Receipt,
  RefreshCw,
  Scale,
  Search,
  Settings2,
  ShieldCheck,
  Smartphone,
  TrendingDown,
  TrendingUp,
  UploadCloud,
  Wallet,
  WalletCards,
  X,
  XCircle,
  type LucideIcon,
} from 'lucide-react'
import { TablePagination } from '@/components/emr/data-table'
import { cn } from '@/lib/utils'
import {
  ACCOUNTING_TODAY,
  agingReportData,
  auditStatsFor,
  bankPayments,
  bankStatements,
  findInternalAccount,
  formatAccountingDate,
  formatAccountingShortDate,
  formatMoney,
  ledgerAssertion,
  ledgerEntries,
  ledgerTrial,
  payables,
  statusLabel,
  transactions,
  visibleAccountOptions,
  type AccountPayable,
  type AgingBucketKey,
  type AgingKind,
  type BankStatementLine,
  type BankStatementUpload,
  type LedgerEntry,
  type PaymentMethod,
  type Transaction,
} from '@/lib/data/demo-accounting'
import {
  CancelPayableModal,
  CreatePayableModal,
  ExpenseCodesModal,
  NewJournalModal,
  PayrollDisbursementModal,
  PaymentMethodModal,
  StatusPulse,
} from '@/components/demo/screens/accounting-modals'

type Notice = (text: string) => void

const card = 'rounded-2xl border border-slate-200 bg-white shadow-sm'
const sectionTitle = 'text-[10px] font-bold tracking-wider text-slate-400 uppercase'
const pillRow = 'flex items-center gap-0.5 rounded-full border border-slate-200 bg-slate-50 p-0.5'

function BareDate({
  value,
  onChange,
  label,
}: {
  value: string
  onChange: (value: string) => void
  label: string
}) {
  return (
    <div className="relative flex h-10 min-w-[132px] items-center gap-2 rounded-xl bg-white px-2">
      <Calendar className="h-3.5 w-3.5 shrink-0 text-gray-400" strokeWidth={2} aria-hidden="true" />
      <input
        type="date"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={label}
        className="min-w-0 flex-1 bg-transparent text-xs font-medium text-slate-600 outline-none"
      />
      {!value ? <span className="pointer-events-none absolute left-8 text-xs text-slate-400">dd/mm/yyyy</span> : null}
    </div>
  )
}

function RowsPagination({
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
  const box = 'inline-flex min-h-[44px] min-w-[36px] items-center justify-center rounded-md border border-gray-200 px-1.5 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-50 sm:min-h-[36px]'
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2 text-[11px] text-gray-600">
        <span className="font-semibold">Rows</span>
        <select value={pageSize} onChange={(event) => onPageSizeChange(Number(event.target.value))} aria-label="Rows per page" className="min-h-[36px] rounded-lg border border-gray-200 bg-white px-2 text-xs font-semibold">
          {[20, 50, 100].map((size) => <option key={size} value={size}>{size}</option>)}
        </select>
        <span className="ml-1 tabular-nums">{from}-{to} of {total}</span>
      </div>
      <div className="flex items-center justify-center gap-0.5 overflow-x-auto">
        <button type="button" onClick={() => onPageChange(Math.max(1, page - 1))} disabled={page === 1} className={cn(box, 'disabled:opacity-40')} aria-label="Previous page"><ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" /></button>
        {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
          <button
            key={number}
            type="button"
            onClick={() => onPageChange(number)}
            aria-current={number === page ? 'page' : undefined}
            className={cn(box, number === page ? 'border-slate-900 bg-slate-900 text-white hover:bg-slate-900' : 'bg-white')}
          >
            {number}
          </button>
        ))}
        <button type="button" onClick={() => onPageChange(Math.min(pageCount, page + 1))} disabled={page === pageCount} className={cn(box, 'disabled:opacity-40')} aria-label="Next page"><ChevronRight className="h-3.5 w-3.5" aria-hidden="true" /></button>
      </div>
    </div>
  )
}

function CategoryBadge({ category }: { category: string }) {
  const tone =
    category === 'REVENUE'
      ? 'bg-emerald-50 text-emerald-700'
      : category === 'EXPENSE'
        ? 'bg-rose-50 text-rose-700'
        : category === 'FUNDING'
          ? 'bg-blue-50 text-blue-700'
          : 'bg-gray-50 text-gray-600'
  return <span className={cn('inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap', tone)}>{category || '—'}</span>
}

function isInflow(row: Transaction) {
  const assetCash = row.accountType === 'ASSET' || Boolean(row.accountCode?.startsWith('1'))
  if (assetCash) return row.flowType === 'DEBIT'
  const creditNormal =
    row.accountType === 'REVENUE' ||
    row.accountType === 'LIABILITY' ||
    row.accountType === 'EQUITY' ||
    row.category === 'REVENUE' ||
    row.category === 'FUNDING'
  return creditNormal ? row.flowType === 'CREDIT' : row.flowType === 'CREDIT'
}

function FilterButton({ show, onClick }: { show: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title="Toggle filters"
      aria-label="Toggle filters"
      aria-expanded={show}
      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white lg:hidden"
    >
      <Settings2 className="h-4 w-4 text-gray-500" strokeWidth={2} aria-hidden="true" />
    </button>
  )
}

export function TransactionsTab({ accountId, onNotice }: { accountId: string; onNotice: Notice }) {
  const [flow, setFlow] = useState<'all' | 'inflow' | 'outflow'>('all')
  const [term, setTerm] = useState('')
  const [search, setSearch] = useState('')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [expandedId, setExpandedId] = useState('')

  useEffect(() => {
    const timer = window.setTimeout(() => setSearch(term), 500)
    return () => window.clearTimeout(timer)
  }, [term])

  useEffect(() => setPage(1), [flow, search, from, to, accountId])

  const account = findInternalAccount(accountId)
  const rows = useMemo(() => {
    const query = search.trim().toLowerCase()
    return transactions.filter((row) => {
      if (accountId && row.internalAccountId !== accountId && row.accountName !== account?.name) return false
      if (from && row.transactionDate.slice(0, 10) < from) return false
      if (to && row.transactionDate.slice(0, 10) > to) return false
      if (flow === 'inflow' && !isInflow(row)) return false
      if (flow === 'outflow' && isInflow(row)) return false
      if (!query) return true
      return `${row.identifier} ${row.serviceName} ${row.patient ?? ''} ${row.accountName}`.toLowerCase().includes(query)
    })
  }, [accountId, account?.name, from, to, flow, search])

  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize))
  const current = Math.min(page, pageCount)
  const visible = rows.slice((current - 1) * pageSize, current * pageSize)
  const showInflow = flow !== 'outflow'
  const showOutflow = flow !== 'inflow'

  const flowButtons: { id: typeof flow; label: string; icon: LucideIcon; active: string }[] = [
    { id: 'all', label: 'All', icon: Receipt, active: 'bg-slate-900 text-white shadow-sm' },
    { id: 'inflow', label: 'Inflow', icon: TrendingUp, active: 'bg-emerald-600 text-white shadow-sm' },
    { id: 'outflow', label: 'Outflow', icon: TrendingDown, active: 'bg-rose-500 text-white shadow-sm' },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-full sm:w-80">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" strokeWidth={2} aria-hidden="true" />
            <input
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              placeholder="Search reference, service or patient..."
              aria-label="Search transactions"
              className="h-10 min-h-[40px] w-full rounded-xl border border-slate-200 bg-white pr-9 pl-9 text-sm font-medium outline-none focus:border-slate-400"
            />
            {term ? (
              <button type="button" onClick={() => { setTerm(''); setSearch('') }} title="Clear search" aria-label="Clear search" className="absolute top-1/2 right-2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-700">
                <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              </button>
            ) : null}
          </div>
          <div className={pillRow}>
            {flowButtons.map((entry) => {
              const Icon = entry.icon
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setFlow(entry.id)}
                  className={cn('inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 text-[11px] font-semibold', flow === entry.id ? entry.active : 'text-slate-500 hover:text-slate-800')}
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> {entry.label}
                </button>
              )
            })}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <BareDate value={from} onChange={setFrom} label="Transaction from date" />
          <ArrowRight className="h-3.5 w-3.5 text-gray-300" aria-hidden="true" />
          <BareDate value={to} onChange={setTo} label="Transaction to date" />
          <button
            type="button"
            onClick={() => { setFrom(''); setTo('') }}
            title="Clear dates — show all transactions"
            className="min-h-[40px] rounded-full border border-slate-200 bg-white px-3 text-[11px] font-semibold text-slate-500"
          >
            All time
          </button>
          <FilterButton show={showFilters} onClick={() => setShowFilters((open) => !open)} />
          <button type="button" onClick={() => onNotice('Transactions PDF downloaded.')} title="Download PDF" aria-label="Download PDF" className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500">
            <Download className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className={cn('hidden overflow-x-auto border border-slate-200 bg-white shadow-sm md:block', card.replace('rounded-2xl ', ''))}>
        <table className="w-full min-w-[1000px] border-collapse">
          <thead className="bg-gray-50/60">
            <tr>
              {['#', 'Date', 'Ref', 'Description', 'Account', 'Type', 'Category', ...(showInflow ? ['Inflow'] : []), ...(showOutflow ? ['Outflow'] : []), 'Balance'].map((heading) => (
                <th key={heading} scope="col" className={cn('border-b border-gray-100 px-3 py-3 text-[9px] font-semibold tracking-wider text-gray-400 uppercase whitespace-nowrap', heading === '#' && 'w-8 text-center', (heading === 'Inflow' || heading === 'Outflow' || heading === 'Balance') && 'text-right', (heading === 'Account' || heading === 'Type' || heading === 'Category') && 'text-center')}>
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.length ? visible.map((row, index) => {
              const inflow = isInflow(row)
              const expanded = expandedId === row.id
              return (
                <Fragment key={row.id}>
                  <tr
                    onClick={() => setExpandedId(expanded ? '' : row.id)}
                    className={cn('cursor-pointer', expanded ? 'bg-blue-50/20' : 'hover:bg-gray-50/50')}
                  >
                    <td className="border-b border-gray-50 px-3 py-3 text-center text-[11px] text-gray-400 tabular-nums">{(current - 1) * pageSize + index + 1}</td>
                    <td className="border-b border-gray-50 px-3 py-3 text-[11px] whitespace-nowrap text-slate-600 tabular-nums">{formatAccountingDate(row.transactionDate)}</td>
                    <td className="border-b border-gray-50 px-3 py-3 font-mono text-[11px] whitespace-nowrap text-slate-600">{row.identifier.substring(0, 8)}</td>
                    <td className="max-w-[220px] border-b border-gray-50 px-3 py-3 text-[11px] font-semibold truncate text-gray-900" title={row.serviceName}>{row.serviceName}</td>
                    <td className="border-b border-gray-50 px-3 py-3 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        {row.accountCode ? <span className="rounded bg-blue-50 px-1.5 py-0.5 font-mono text-[9px] font-bold text-blue-600">{row.accountCode}</span> : null}
                        <span className="text-[10px] text-slate-600">{row.accountName}</span>
                      </div>
                    </td>
                    <td className="border-b border-gray-50 px-3 py-3 text-center">
                      {row.accountCode && !row.accountCode.startsWith('1') ? (
                        <span className="rounded bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-600">{row.accountCode} · {row.department ?? row.accountType}</span>
                      ) : (
                        <span className="rounded bg-gray-100 px-2 py-0.5 text-[10px] font-semibold text-gray-500">{row.department ?? row.accountType ?? '—'}</span>
                      )}
                    </td>
                    <td className="border-b border-gray-50 px-3 py-3 text-center"><CategoryBadge category={row.category} /></td>
                    {showInflow ? (
                      <td className="border-b border-gray-50 px-3 py-3 text-right text-[11px] font-bold whitespace-nowrap tabular-nums">
                        {inflow ? <span className="inline-flex items-center gap-1 text-emerald-600"><ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />{formatMoney(row.amount)}</span> : <span className="text-gray-300">—</span>}
                      </td>
                    ) : null}
                    {showOutflow ? (
                      <td className="border-b border-gray-50 px-3 py-3 text-right text-[11px] font-bold whitespace-nowrap tabular-nums">
                        {!inflow ? <span className="inline-flex items-center gap-1 text-rose-600"><ArrowDownLeft className="h-3.5 w-3.5" aria-hidden="true" />{formatMoney(row.amount)}</span> : <span className="text-gray-300">—</span>}
                      </td>
                    ) : null}
                    <td className={cn('border-b border-gray-50 px-3 py-3 text-right text-[11px] font-bold whitespace-nowrap tabular-nums', row.runningBalance >= 0 ? 'bg-blue-50/60 text-blue-700' : 'bg-rose-50/60 text-rose-600')}>
                      {formatMoney(row.runningBalance)}
                    </td>
                  </tr>
                  {expanded ? (
                    <tr className="bg-gray-50/30">
                      <td colSpan={9} className="px-6 py-5">
                        <div className="grid gap-5 md:grid-cols-2">
                          <div>
                            <p className="mb-3 flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-gray-500 uppercase"><Info className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Audit Information</p>
                            <dl className="grid gap-3 sm:grid-cols-2">
                              {[
                                ['Reference', row.identifier || row.id],
                                ['Target Account', row.accountName],
                                ['Recorded By', row.recordedByUser || 'System'],
                                ['Patient Link', row.patient || 'Direct Transaction'],
                              ].map(([label, value]) => (
                                <div key={label}>
                                  <dt className="text-[10px] font-semibold text-gray-400">{label}</dt>
                                  <dd className="mt-0.5 text-[11px] font-semibold text-gray-800">{value}</dd>
                                </div>
                              ))}
                            </dl>
                          </div>
                          <div>
                            <p className="mb-2 text-[10px] font-bold tracking-wider text-gray-500 uppercase">Full Description</p>
                            <p className="text-[11px] leading-relaxed text-slate-600">{row.description || 'No additional narrative provided for this record.'}</p>
                            <button type="button" onClick={() => onNotice('Voucher prepared for printing.')} className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-[10px] font-bold text-slate-600">
                              <Printer className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Print Voucher
                            </button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ) : null}
                </Fragment>
              )
            }) : (
              <tr>
                <td colSpan={9} className="px-4 py-16 text-center">
                  <p className="text-sm font-bold text-gray-900">No transactions found</p>
                  <p className="mt-1 text-xs text-gray-400">No records match your current filters</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {visible.length ? visible.map((row) => {
          const inflow = isInflow(row)
          const expanded = expandedId === row.id
          return (
            <div key={row.id} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-gray-900">{row.serviceName}</p>
                  <p className="mt-0.5 font-mono text-[10px] text-gray-400">{formatAccountingDate(row.transactionDate)} · {row.identifier.substring(0, 8)}</p>
                </div>
                <span className={cn('shrink-0 text-xs font-bold tabular-nums', row.runningBalance >= 0 ? 'text-blue-700' : 'text-rose-600')}>{formatMoney(row.runningBalance)}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-emerald-50/60 p-2"><p className="text-[10px] font-bold tracking-wider text-emerald-700 uppercase">Inflow</p><p className="mt-0.5 text-xs font-bold text-emerald-700">{inflow ? formatMoney(row.amount) : '—'}</p></div>
                <div className="rounded-xl bg-rose-50/60 p-2"><p className="text-[10px] font-bold tracking-wider text-rose-700 uppercase">Outflow</p><p className="mt-0.5 text-xs font-bold text-rose-700">{!inflow ? formatMoney(row.amount) : '—'}</p></div>
              </div>
              <button type="button" onClick={() => setExpandedId(expanded ? '' : row.id)} className="inline-flex min-h-[44px] w-full items-center justify-between rounded-xl border border-slate-200 px-3 text-[11px] font-bold text-slate-600">
                View Details <ChevronDown className={cn('h-4 w-4 transition-transform', expanded && 'rotate-180')} aria-hidden="true" />
              </button>
              {expanded ? (
                <div className="space-y-2 border-t border-gray-100 pt-3 text-[11px]">
                  <div className="flex justify-between gap-3"><span className="text-gray-400">Account</span><span className="font-semibold text-gray-800">{row.accountName}</span></div>
                  <div className="flex justify-between gap-3"><span className="text-gray-400">Category</span><CategoryBadge category={row.category} /></div>
                  <div className="flex justify-between gap-3"><span className="text-gray-400">Reference</span><span className="font-mono text-gray-700">{row.identifier}</span></div>
                  <p className="pt-1 italic text-gray-500">{row.description || 'No additional narrative provided.'}</p>
                  <button type="button" onClick={() => onNotice('Voucher prepared for printing.')} className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 text-[11px] font-bold text-slate-600"><Printer className="h-3.5 w-3.5" aria-hidden="true" /> Print Voucher</button>
                </div>
              ) : null}
            </div>
          )
        }) : (
          <div className={cn(card, 'px-4 py-16 text-center')}>
            <p className="text-sm font-bold text-gray-900">No transactions found</p>
            <p className="mt-1 text-xs text-gray-400">No records match your current filters</p>
          </div>
        )}
      </div>

      <RowsPagination page={current} pageCount={pageCount} pageSize={pageSize} total={rows.length} onPageChange={setPage} onPageSizeChange={(size) => { setPageSize(size); setPage(1) }} />
    </div>
  )
}

const PAYABLE_FILTERS: { label: string; value: string }[] = [
  { label: 'Pending', value: 'PENDING' },
  { label: 'All', value: '' },
  { label: 'Paid', value: 'PAID' },
  { label: 'Partial', value: 'PARTIALLY_PAID' },
  { label: 'Cancelled', value: 'CANCELLED' },
]

function PayableDetail({ payable: row }: { payable: AccountPayable }) {
  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-1.5">
        <p className="truncate text-[11px] font-bold text-gray-900">{row.title}</p>
        {row.payroll ? <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-[9px] font-bold text-indigo-600">PAYROLL</span> : null}
        <span className="rounded bg-blue-50 px-1.5 py-0.5 font-mono text-[9px] font-bold text-blue-600">{row.liabilityCode}</span>
      </div>
      <p className="mt-0.5 font-mono text-[10px] text-gray-400">{row.internalReference}</p>
      <p className="mt-0.5 truncate text-[10px] text-gray-500">{row.notes}</p>
      {row.attachments ? <button type="button" onClick={() => undefined} className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-blue-600">{row.attachments > 1 ? `Attachment ${row.attachments}` : 'Attachment 1'}</button> : null}
    </div>
  )
}

function BeneficiaryCell({ payable: row }: { payable: AccountPayable }) {
  const initials = row.beneficiary.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
  return (
    <div className="flex min-w-0 items-center gap-2">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-600">{initials}</span>
      <span className="min-w-0"><span className="block truncate text-[11px] font-semibold text-gray-900">{row.beneficiary}</span><span className="block truncate text-[10px] text-gray-400">{row.beneficiaryEmail}</span></span>
    </div>
  )
}

export function PayablesTab({ onNotice }: { onNotice: Notice }) {
  const [filter, setFilter] = useState('PENDING')
  const [showFilters, setShowFilters] = useState(false)
  const [page, setPage] = useState(1)
  const [createOpen, setCreateOpen] = useState(false)
  const [codesOpen, setCodesOpen] = useState(false)
  const [paymentTarget, setPaymentTarget] = useState<AccountPayable | null>(null)
  const [cancelTarget, setCancelTarget] = useState<AccountPayable | null>(null)

  const rows = payables.filter((row) => !filter || row.status === filter)
  const pageSize = 10
  const pages = Math.max(1, Math.ceil(rows.length / pageSize))
  const current = Math.min(page, pages)
  const visible = rows.slice((current - 1) * pageSize, current * pageSize)

  const pay = (row: AccountPayable) => setPaymentTarget(row)

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-400"><Wallet className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></span>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-gray-900">Account Payables</h3>
            <p className="text-[11px] text-gray-500">Manage hospital liabilities</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className={cn(pillRow, showFilters ? 'flex' : 'hidden sm:flex')}>
            <Filter className="mx-1 h-3.5 w-3.5 text-gray-400" strokeWidth={2} aria-hidden="true" />
            {PAYABLE_FILTERS.map((entry) => (
              <button
                key={entry.label}
                type="button"
                onClick={() => { setFilter(entry.value); setPage(1) }}
                className={cn('min-h-[36px] rounded-full px-3 text-[11px] font-semibold', filter === entry.value ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800')}
              >
                {entry.label}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setCodesOpen(true)} className="inline-flex min-h-[44px] items-center rounded-full border border-slate-200 bg-white px-3 text-[11px] font-bold text-slate-600 sm:min-h-[38px]">
            <span className="hidden sm:inline">Expense Codes</span><span className="sm:hidden">Codes</span>
          </button>
          <button type="button" onClick={() => setCreateOpen(true)} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#243062] px-3 text-[11px] font-bold text-white sm:min-h-[38px]">
            <Plus className="h-3.5 w-3.5" aria-hidden="true" /><span className="hidden sm:inline">New Liability</span><span className="sm:hidden">New</span>
          </button>
          <FilterButton show={showFilters} onClick={() => setShowFilters((open) => !open)} />
        </div>
      </div>

      <div className="hidden overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
        <table className="w-full min-w-[920px] table-fixed">
          <colgroup>
            <col className="w-10" /><col /><col /><col className="w-[120px]" /><col className="w-[120px]" /><col className="w-[120px]" /><col className="w-[110px]" /><col className="w-[110px]" />
          </colgroup>
          <thead className="bg-gray-50/60">
            <tr>
              {['#', 'Payable Detail', 'Beneficiary', 'Due Date', 'Total Amount', 'Balance Due', 'Status', 'Actions'].map((heading, index) => (
                <th key={heading} scope="col" className={cn('border-b border-gray-100 px-3 py-3 text-[9px] font-semibold tracking-wider text-gray-400 uppercase whitespace-nowrap', index === 4 || index === 5 ? 'text-right' : undefined, index === 6 || index === 7 ? 'text-center' : undefined)}>{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.length ? visible.map((row, index) => {
              const overdue = row.status === 'OVERDUE' || (row.balanceDue > 0 && row.dueDate < ACCOUNTING_TODAY)
              return (
                <tr key={row.id} className="hover:bg-gray-50/50">
                  <td className="border-b border-gray-50 px-3 py-3 text-center text-[11px] text-gray-400 tabular-nums">{(current - 1) * pageSize + index + 1}</td>
                  <td className="border-b border-gray-50 px-3 py-3"><PayableDetail payable={row} /></td>
                  <td className="border-b border-gray-50 px-3 py-3"><BeneficiaryCell payable={row} /></td>
                  <td className="border-b border-gray-50 px-3 py-3">
                    <span className={cn('block text-[11px] whitespace-nowrap tabular-nums', overdue ? 'text-rose-600' : 'text-slate-600')}>{overdue ? 'Overdue' : formatAccountingDate(row.dueDate)}</span>
                    <span className="text-[10px] text-gray-400">{overdue ? `Due ${formatAccountingShortDate(row.dueDate)}` : 'Scheduled'}</span>
                  </td>
                  <td className="border-b border-gray-50 px-3 py-3 text-right text-[11px] font-semibold tabular-nums text-gray-800">{formatMoney(row.totalAmount)}</td>
                  <td className={cn('border-b border-gray-50 px-3 py-3 text-right text-[11px] font-bold tabular-nums', row.balanceDue > 0 ? 'text-rose-600' : 'text-emerald-600')}>{formatMoney(row.balanceDue)}</td>
                  <td className="border-b border-gray-50 px-3 py-3 text-center"><StatusPulse status={row.status} /></td>
                  <td className="border-b border-gray-50 px-3 py-3">
                    <div className="flex items-center justify-center gap-1">
                      {row.status === 'CANCELLED' ? <span className="text-[10px] font-semibold text-gray-400">Cancelled</span> : row.balanceDue <= 0 ? <span className="text-[10px] font-semibold text-emerald-600">Settled</span> : (
                        <>
                          <button type="button" onClick={() => pay(row)} className="min-h-[36px] rounded-lg bg-[#243062] px-3 text-[10px] font-bold text-white">Pay</button>
                          <button type="button" onClick={() => setCancelTarget(row)} title="Cancel payable" aria-label={`Cancel ${row.identifier}`} className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-600"><X className="h-3.5 w-3.5" aria-hidden="true" /></button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              )
            }) : (
              <tr><td colSpan={8} className="px-4 py-16 text-center"><p className="text-sm font-bold text-gray-900">No payables found</p><p className="mt-1 text-xs text-gray-400">No outstanding debts or payrolls</p></td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {visible.length ? visible.map((row, index) => {
          const overdue = row.status === 'OVERDUE' || (row.balanceDue > 0 && row.dueDate < ACCOUNTING_TODAY)
          return (
            <div key={row.id} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm pb-[env(safe-area-inset-bottom,16px)]">
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-600">{(current - 1) * pageSize + index + 1}</span>
                  <div className="min-w-0"><p className="truncate text-xs font-bold text-gray-900">{row.title}</p><p className="font-mono text-[10px] text-gray-400">{row.identifier}</p></div>
                </div>
                <StatusPulse status={row.status} />
              </div>
              <BeneficiaryCell payable={row} />
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Due Date</p><p className={cn('text-xs font-semibold', overdue ? 'text-rose-600' : 'text-gray-800')}>{overdue ? 'Overdue' : formatAccountingShortDate(row.dueDate)}</p></div>
                <div><p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Balance Due</p><p className={cn('text-xs font-bold', row.balanceDue > 0 ? 'text-rose-600' : 'text-emerald-600')}>{formatMoney(row.balanceDue)}</p></div>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-gray-100 pt-3">
                <div><p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Total Amount</p><p className="text-xs font-semibold text-gray-800">{formatMoney(row.totalAmount)}</p></div>
                {row.status === 'CANCELLED' ? <span className="text-[10px] font-semibold text-gray-400">Cancelled</span> : row.balanceDue <= 0 ? <span className="text-[10px] font-semibold text-emerald-600">Settled</span> : (
                  <div className="flex gap-2">
                    <button type="button" onClick={() => pay(row)} className="min-h-[44px] rounded-xl bg-[#243062] px-4 text-xs font-bold text-white">Pay</button>
                    <button type="button" onClick={() => setCancelTarget(row)} className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 text-rose-600"><X className="mx-auto h-4 w-4" aria-hidden="true" /></button>
                  </div>
                )}
              </div>
              {row.attachments ? <button type="button" onClick={() => undefined} className="inline-flex items-center gap-1 text-[10px] font-semibold text-blue-600"><FileText className="h-3 w-3" aria-hidden="true" /> Attachment {row.attachments}</button> : null}
            </div>
          )
        }) : (
          <div className={cn(card, 'px-4 py-16 text-center')}><p className="text-sm font-bold text-gray-900">No payables found</p><p className="mt-1 text-xs text-gray-400">No outstanding debts or payrolls</p></div>
        )}
      </div>

      {pages > 1 ? (
        <div className={card}>
          <TablePagination page={current} pageCount={pages} from={(current - 1) * pageSize + 1} to={Math.min(current * pageSize, rows.length)} total={rows.length} onPageChange={setPage} />
        </div>
      ) : null}

      <CreatePayableModal open={createOpen} onClose={() => setCreateOpen(false)} onNotice={onNotice} />
      <ExpenseCodesModal open={codesOpen} onClose={() => setCodesOpen(false)} onNotice={onNotice} />
      {paymentTarget ? (
        paymentTarget.payroll
          ? <PayrollDisbursementModal payable={paymentTarget} onClose={() => setPaymentTarget(null)} onNotice={onNotice} />
          : <PaymentMethodModal payable={paymentTarget} onClose={() => setPaymentTarget(null)} onNotice={onNotice} />
      ) : null}
      {cancelTarget ? <CancelPayableModal payable={cancelTarget} onClose={() => setCancelTarget(null)} onNotice={onNotice} /> : null}
    </div>
  )
}

const AUDIT_METHOD_ICONS: Record<string, LucideIcon> = {
  CASH: Banknote,
  BANK_TRANSFER: Landmark,
  POS: Smartphone,
  CARD: CreditCard,
  SALARY_DEDUCTION: WalletCards,
}

const AUDIT_METHOD_TINTS: Record<string, string> = {
  CASH: 'bg-emerald-50 text-emerald-600',
  BANK_TRANSFER: 'bg-blue-50 text-blue-600',
  POS: 'bg-purple-50 text-purple-600',
  CARD: 'bg-orange-50 text-orange-600',
  SALARY_DEDUCTION: 'bg-sky-50 text-sky-600',
}

export function DailyAuditTab({ onNotice }: { onNotice: Notice }) {
  const [from, setFrom] = useState(ACCOUNTING_TODAY)
  const [to, setTo] = useState(ACCOUNTING_TODAY)
  const [showFilters, setShowFilters] = useState(false)
  const [showLog, setShowLog] = useState(false)
  const stats = useMemo(() => auditStatsFor(from, to), [from, to])

  const byMethod = useMemo(() => {
    const map = new Map<PaymentMethod, number>()
    stats.rows.filter((row) => !row.nonCash).forEach((row) => map.set(row.method, (map.get(row.method) ?? 0) + row.amount))
    return Array.from(map, ([method, amount]) => ({ method, amount })).sort((a, b) => b.amount - a.amount)
  }, [stats.rows])
  const byAccount = useMemo(() => {
    const map = new Map<string, number>()
    stats.rows.filter((row) => !row.nonCash).forEach((row) => map.set(row.accountName, (map.get(row.accountName) ?? 0) + row.amount))
    return Array.from(map, ([accountName, amount]) => ({ accountName, amount })).sort((a, b) => b.amount - a.amount)
  }, [stats.rows])
  const nonCash = stats.rows.filter((row) => row.nonCash)

  const cards = [
    { title: 'Revenue Earned', value: stats.revenueEarned, subtitle: 'Billed (4000 + 4100)', icon: TrendingUp, tint: 'bg-blue-50 text-blue-600' },
    { title: 'Total Waivers', value: stats.totalWaivers, subtitle: 'Discounts & Write-offs', icon: FileText, tint: 'bg-orange-50 text-orange-600' },
    { title: 'Cash Collected', value: stats.cashCollected, subtitle: 'Physical & Digital Cash', icon: DollarSign, tint: 'bg-emerald-50 text-emerald-600' },
  ] as const

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-400"><ShieldCheck className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></span>
          <div><h3 className="text-sm font-bold text-gray-900">Audit &amp; Reconciliation</h3><p className="text-[11px] text-gray-500">Verify collections by method and account</p></div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className={cn('flex flex-wrap items-center gap-2', showFilters ? 'flex' : 'hidden sm:flex')}>
            <BareDate value={from} onChange={setFrom} label="Audit start date" />
            <ArrowRight className="h-3.5 w-3.5 text-gray-300" aria-hidden="true" />
            <BareDate value={to} onChange={setTo} label="Audit end date" />
            <button type="button" onClick={() => { setFrom(ACCOUNTING_TODAY); setTo(ACCOUNTING_TODAY) }} title="Refresh audit" aria-label="Refresh audit" className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl bg-[#243062] text-white"><RefreshCw className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
          </div>
          <FilterButton show={showFilters} onClick={() => setShowFilters((open) => !open)} />
          <button type="button" onClick={() => onNotice('Audit PDF report downloaded.')} title="Download PDF Report" aria-label="Download PDF Report" className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500"><Printer className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map((entry) => {
          const Icon = entry.icon
          return (
            <div key={entry.title} className={cn(card, 'p-4')}>
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-[10px] font-bold tracking-wider text-gray-400 uppercase">{entry.title}</p>
                <span className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-lg', entry.tint)}><Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></span>
              </div>
              <p className="mt-2 truncate text-base font-bold text-gray-900 tabular-nums">{formatMoney(entry.value)}</p>
              <p className="mt-1 text-[10px] text-gray-400">{entry.subtitle}</p>
            </div>
          )
        })}
        <div className={cn(card, 'col-span-2 p-4 lg:col-span-1')}>
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[10px] font-bold tracking-wider text-gray-400 uppercase">Transactions</p>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600"><Hash className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></span>
          </div>
          <p className="mt-2 text-base font-bold text-gray-900 tabular-nums">{stats.transactionCount}</p>
          <p className="mt-1 text-[10px] text-gray-400">Total Volume</p>
        </div>
      </div>

      <div className={cn(card, 'p-4')}>
        <h4 className="mb-3 flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-gray-500 uppercase"><Filter className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> By Payment Method</h4>
        {byMethod.length ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {byMethod.map((entry) => {
              const Icon = AUDIT_METHOD_ICONS[entry.method] ?? DollarSign
              const tint = AUDIT_METHOD_TINTS[entry.method] ?? 'bg-gray-50 text-gray-500'
              const width = stats.cashCollected ? Math.round((entry.amount / stats.cashCollected) * 100) : 0
              return (
                <div key={entry.method} className="rounded-xl border border-gray-100 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2"><span className={cn('flex h-7 w-7 items-center justify-center rounded-lg', tint)}><Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></span><span className="text-[11px] font-semibold text-gray-800">{entry.method.replace(/_/g, ' ')}</span></span>
                    <span className="text-xs font-bold text-gray-900 tabular-nums">{formatMoney(entry.amount)}</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-gray-100"><div className="h-full rounded-full bg-slate-800" style={{ width: `${width}%` }} /></div>
                </div>
              )
            })}
          </div>
        ) : <p className="py-8 text-center text-xs text-gray-400">No collections found</p>}
      </div>

      <div className="rounded-2xl border border-amber-100 bg-amber-50/70 p-4">
        <h4 className="mb-2 flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-amber-700 uppercase"><WalletCards className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Non-Cash Settlements</h4>
        <p className="text-[11px] leading-relaxed text-amber-800">Bills settled from wallet balance or payroll — no new cash received. Excluded from Cash Collected.</p>
        {nonCash.length ? (
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {nonCash.map((row) => (
              <div key={row.id} className="flex items-center justify-between gap-2 rounded-lg bg-white/80 px-3 py-2">
                <span className="min-w-0 truncate text-[11px] text-amber-900">{row.serviceName} · {row.patient}</span>
                <span className="shrink-0 text-[11px] font-bold text-amber-900 tabular-nums">{formatMoney(row.amount)}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <div className={cn(card, 'overflow-hidden')}>
        <h4 className="flex items-center gap-1.5 border-b border-gray-100 px-4 py-3 text-[10px] font-bold tracking-wider text-gray-500 uppercase"><Landmark className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> By Destination Account</h4>
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full table-fixed">
            <thead className="bg-gray-50/60"><tr><th className="px-4 py-2.5 text-left text-[9px] font-semibold tracking-wider text-gray-400 uppercase">Account / Bank</th><th className="px-4 py-2.5 text-right text-[9px] font-semibold tracking-wider text-gray-400 uppercase">Total Collected</th></tr></thead>
            <tbody>
              {byAccount.length ? byAccount.map((entry) => (
                <tr key={entry.accountName} className="border-t border-gray-100"><td className="px-4 py-3 text-[11px] font-semibold text-gray-800">{entry.accountName}</td><td className="px-4 py-3 text-right text-[11px] font-bold text-gray-900 tabular-nums">{formatMoney(entry.amount)}</td></tr>
              )) : <tr><td colSpan={2} className="px-4 py-10 text-center text-xs text-gray-400">No collections found</td></tr>}
              {byAccount.length ? <tr className="border-t border-gray-200 bg-slate-900"><td className="px-4 py-3 text-[11px] font-bold text-white">Total Collected</td><td className="px-4 py-3 text-right text-[11px] font-bold text-white tabular-nums">{formatMoney(stats.cashCollected)}</td></tr> : null}
            </tbody>
          </table>
        </div>
        <div className="space-y-2 p-3 md:hidden">
          {byAccount.length ? byAccount.map((entry) => (
            <div key={entry.accountName} className="flex items-center justify-between gap-2 rounded-xl border border-gray-100 px-3 py-2"><span className="min-w-0 truncate text-[11px] font-semibold text-gray-800">{entry.accountName}</span><span className="shrink-0 text-[11px] font-bold text-gray-900">{formatMoney(entry.amount)}</span></div>
          )) : <p className="py-8 text-center text-xs text-gray-400">No collections found</p>}
          {byAccount.length ? <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-900 px-3 py-2"><span className="text-[11px] font-bold text-white">Total Collected</span><span className="text-[11px] font-bold text-white">{formatMoney(stats.cashCollected)}</span></div> : null}
        </div>
      </div>

      <div className={cn(card, 'overflow-hidden')}>
        <button type="button" onClick={() => setShowLog((open) => !open)} className="flex min-h-[48px] w-full items-center justify-between gap-2 px-4 py-3 text-left text-[11px] font-bold text-slate-600">
          {showLog ? 'Hide Detailed Transaction Log' : 'Show Detailed Transaction Log'}
          <ChevronDown className={cn('h-4 w-4 transition-transform', showLog && 'rotate-180')} aria-hidden="true" />
        </button>
        {showLog ? (
          <div className="border-t border-gray-100">
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[800px] table-fixed">
                <thead className="bg-gray-50/60"><tr>{['#', 'Ref', 'Time', 'Service/Item', 'Source', 'Method', 'Amount'].map((heading) => <th key={heading} className={cn('px-3 py-2 text-left text-[9px] font-semibold tracking-wider text-gray-400 uppercase whitespace-nowrap', heading === 'Amount' && 'text-right')}>{heading}</th>)}</tr></thead>
                <tbody>
                  {stats.rows.length ? stats.rows.map((row, index) => (
                    <tr key={row.id} className="border-t border-gray-100">
                      <td className="px-3 py-2.5 text-[11px] text-gray-400 tabular-nums">{index + 1}</td>
                      <td className="px-3 py-2.5 font-mono text-[10px] text-gray-500">{row.reference}</td>
                      <td className="px-3 py-2.5 text-[11px] text-gray-600 tabular-nums">{row.time}</td>
                      <td className="max-w-[200px] truncate px-3 py-2.5 text-[11px] font-semibold text-gray-800" title={row.serviceName}>{row.serviceName}</td>
                      <td className="px-3 py-2.5 text-[11px] text-gray-600"><span className="block font-semibold">{row.patient}</span><span className="text-[10px] text-gray-400">{row.department}</span></td>
                      <td className="px-3 py-2.5"><span className="rounded bg-gray-100 px-2 py-0.5 text-[9px] font-bold tracking-wider text-gray-500 uppercase">{row.method.replace(/_/g, ' ')}</span></td>
                      <td className="px-3 py-2.5 text-right text-[11px] font-bold text-gray-900 tabular-nums">{formatMoney(row.amount)}</td>
                    </tr>
                  )) : <tr><td colSpan={7} className="px-3 py-10 text-center text-xs text-gray-400">No transactions found for the selected period</td></tr>}
                </tbody>
              </table>
            </div>
            <div className="space-y-2 p-3 md:hidden">
              {stats.rows.length ? stats.rows.map((row) => (
                <div key={row.id} className="rounded-xl border border-gray-100 p-3">
                  <div className="flex items-start justify-between gap-2"><div className="min-w-0"><p className="truncate text-[11px] font-bold text-gray-900">{row.serviceName}</p><p className="font-mono text-[10px] text-gray-400">{row.reference} · {row.time}</p></div><span className="text-[11px] font-bold text-gray-900">{formatMoney(row.amount)}</span></div>
                  <p className="mt-1 text-[10px] text-gray-500">{row.patient} · {row.department} · {row.method.replace(/_/g, ' ')}</p>
                </div>
              )) : <p className="py-8 text-center text-xs text-gray-400">No transactions found for the selected period</p>}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}

const BUCKET_LABEL: Record<AgingBucketKey, string> = {
  '0_30': 'Current (0–30 days)',
  '31_60': '31–60 days',
  '61_90': '61–90 days',
  '90_PLUS': 'Over 90 days',
}

function AgingStatusPill({ status }: { status: string }) {
  const upper = status.toUpperCase()
  const tone = upper.includes('PAID') || upper.includes('COMPLETED')
    ? 'bg-emerald-50 text-emerald-700'
    : upper.includes('OVERDUE') || upper.includes('DISPUTED') || upper.includes('REJECTED')
      ? 'bg-rose-50 text-rose-700'
      : upper.includes('PARTIAL')
        ? 'bg-amber-50 text-amber-700'
        : upper.includes('CANCEL')
          ? 'bg-gray-50 text-gray-500'
          : 'bg-blue-50 text-blue-700'
  return <span className={cn('inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap', tone)}>{statusLabel(status)}</span>
}

export function AgingTab({ onNotice }: { onNotice: Notice }) {
  const [kind, setKind] = useState<AgingKind>('ar')
  const [asOf, setAsOf] = useState('')
  const [showAll, setShowAll] = useState(false)
  const report = agingReportData[kind]
  const visible = showAll ? report.details : report.details.slice(0, 6)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className={cn(pillRow, 'border-slate-200 bg-slate-100')}>
          {(['ar', 'ap'] as const).map((entry) => (
            <button
              key={entry}
              type="button"
              onClick={() => { setKind(entry); setShowAll(false) }}
              className={cn('min-h-[36px] rounded-full px-4 text-[11px] font-semibold', kind === entry ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800')}
            >
              {entry === 'ar' ? 'Receivables' : 'Payables'}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-gray-500"><CalendarClock className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> as of {formatAccountingDate(asOf || ACCOUNTING_TODAY)}</span>
          <BareDate value={asOf} onChange={setAsOf} label="As of date" />
          {asOf ? <button type="button" onClick={() => setAsOf('')} className="min-h-[40px] rounded-full border border-slate-200 bg-white px-3 text-[11px] font-semibold text-slate-500">Clear</button> : null}
          <button type="button" onClick={() => onNotice('Aging report refreshed.')} title="Refresh aging report" aria-label="Refresh aging report" className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500"><RefreshCw className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-bold text-gray-900">Accounts {kind === 'ar' ? 'Receivable' : 'Payable'} Aging</h3>
        <p className="text-[11px] text-gray-500">as of {formatAccountingDate(asOf || ACCOUNTING_TODAY)}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {report.buckets.map((bucket) => (
          <div key={bucket.key} className={cn(card, 'p-4')}>
            <span className={cn('inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold', bucket.pill)}>{bucket.label}</span>
            <p className="mt-2 text-base font-bold text-gray-900 tabular-nums">{formatMoney(bucket.amount)}</p>
            <p className="mt-1 text-[10px] text-gray-400">{bucket.count} records</p>
          </div>
        ))}
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 shadow-sm">
          <p className="text-[10px] font-bold tracking-wider text-indigo-600 uppercase">Total Outstanding</p>
          <p className="mt-2 text-base font-bold text-indigo-900 tabular-nums">{formatMoney(report.total)}</p>
          <p className="mt-1 text-[10px] text-indigo-500">Ledger-wide</p>
        </div>
      </div>

      <div className={cn(card, 'overflow-hidden')}>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 px-4 py-3">
          <h4 className="text-xs font-bold text-gray-900">{kind === 'ar' ? 'Open Receivables' : 'Open Payables'}</h4>
          <span className="text-[10px] text-gray-400">{visible.length === 0 ? '0 shown' : visible.length === report.details.length ? `${visible.length} shown` : `${visible.length} of ${report.details.length} shown (most aged first)`}</span>
        </div>
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[860px] table-fixed">
            <thead className="bg-gray-50/60"><tr>{[...(kind === 'ar' ? ['Source'] : []), 'Account', 'Ref', kind === 'ar' ? 'Bill Date' : 'Due Date', 'Age', 'Status', 'Balance'].map((heading) => <th key={heading} className={cn('px-3 py-2.5 text-left text-[9px] font-semibold tracking-wider text-gray-400 uppercase whitespace-nowrap', heading === 'Balance' && 'text-right')}>{heading}</th>)}</tr></thead>
            <tbody>
              {visible.length ? visible.map((row) => (
                <tr key={row.id} className="border-t border-gray-100">
                  {kind === 'ar' ? <td className="px-3 py-3"><span className={cn('rounded-full px-2 py-0.5 text-[10px] font-semibold', row.source === 'HMO' ? 'bg-violet-50 text-violet-700' : 'bg-blue-50 text-blue-700')}>{row.source}</span></td> : null}
                  <td className="px-3 py-3 text-[11px] font-semibold text-gray-800">{row.account}</td>
                  <td className="px-3 py-3 font-mono text-[10px] text-gray-500">{row.ref}</td>
                  <td className="px-3 py-3 text-[11px] text-gray-600 tabular-nums">{formatAccountingDate(row.date)}</td>
                  <td className="px-3 py-3"><span className={cn('rounded-full px-2 py-0.5 text-[10px] font-semibold', agingReportData[kind].buckets.find((bucket) => bucket.key === row.bucket)?.pill)}>{BUCKET_LABEL[row.bucket]}</span> <span className="text-[10px] text-gray-400 tabular-nums">{row.age}d</span></td>
                  <td className="px-3 py-3"><AgingStatusPill status={row.status} /></td>
                  <td className="px-3 py-3 text-right text-[11px] font-bold text-gray-900 tabular-nums">{formatMoney(row.balance)}</td>
                </tr>
              )) : <tr><td colSpan={7} className="px-3 py-12 text-center text-xs text-gray-400">{kind === 'ar' ? 'No open receivables — everything is current.' : 'No open payables — everything is current.'}</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="space-y-2 p-3 md:hidden">
          {visible.length ? visible.map((row) => (
            <div key={row.id} className="rounded-xl border border-gray-100 p-3">
              <div className="flex items-start justify-between gap-2"><div className="min-w-0"><p className="truncate text-[11px] font-bold text-gray-900">{row.account}</p><p className="font-mono text-[10px] text-gray-400">{row.ref}</p></div><span className="text-[11px] font-bold text-gray-900">{formatMoney(row.balance)}</span></div>
              <div className="mt-2 flex flex-wrap items-center gap-2"><span className={cn('rounded-full px-2 py-0.5 text-[10px] font-semibold', agingReportData[kind].buckets.find((bucket) => bucket.key === row.bucket)?.pill)}>{BUCKET_LABEL[row.bucket]} · {row.age}d</span><AgingStatusPill status={row.status} /></div>
              <p className="mt-1 text-[10px] text-gray-400">{formatAccountingDate(row.date)}</p>
            </div>
          )) : <p className="py-10 text-center text-xs text-gray-400">{kind === 'ar' ? 'No open receivables — everything is current.' : 'No open payables — everything is current.'}</p>}
        </div>
        {report.details.length > 6 ? (
          <div className="border-t border-gray-100 p-3 text-center">
            <button type="button" onClick={() => setShowAll((value) => !value)} className="min-h-[44px] rounded-full border border-slate-200 bg-white px-4 text-[11px] font-bold text-slate-600">
              {showAll ? 'Show fewer' : `Show all ${report.details.length} rows`}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  )
}

const STATEMENT_STATUS_PILL: Record<string, string> = {
  MATCHED: 'bg-emerald-50 text-emerald-600',
  UPLOADED: 'bg-amber-50 text-amber-600',
}

function LineMatchPill({ line }: { line: BankStatementLine }) {
  const tone = line.matchStatus === 'MATCHED' ? 'bg-emerald-50 text-emerald-600' : line.matchStatus === 'MANUAL' ? 'bg-indigo-50 text-indigo-600' : 'bg-gray-50 text-gray-400'
  return <span className={cn('inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap', tone)}>{line.matchStatus === 'UNMATCHED' ? 'Unmatched' : line.matchStatus === 'MANUAL' ? 'Manual' : 'Matched'}{line.confidence ? <span className="ml-1 text-[9px]">{line.confidence}%</span> : null}</span>
}

export function BankReconTab({ onNotice }: { onNotice: Notice }) {
  const [statements, setStatements] = useState<BankStatementUpload[]>(bankStatements)
  const [selectedId, setSelectedId] = useState(bankStatements[0].id)
  const [accountId, setAccountId] = useState('')
  const [fileName, setFileName] = useState('')
  const [bankName, setBankName] = useState('')
  const [accountNumber, setAccountNumber] = useState('')
  const [password, setPassword] = useState('')
  const [manualSelections, setManualSelections] = useState<Record<string, string>>({})

  const selected = statements.find((entry) => entry.id === selectedId)
  const matched = selected?.lines.filter((line) => line.matchStatus !== 'UNMATCHED').length ?? 0
  const balanced = selected ? selected.openingBalance + selected.totalIn - selected.totalOut === selected.closingBalance : false

  const upload = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!accountId || !fileName) {
      onNotice('Select an account and a CSV file.')
      return
    }
    onNotice(`Statement STMT-2026-0313 uploaded — 0 auto-matched.`)
    setFileName('')
    setBankName('')
    setAccountNumber('')
    setPassword('')
  }

  const autoMatch = () => {
    if (!selected) return
    const next = statements.map((entry) => entry.id === selected.id ? {
      ...entry,
      lines: entry.lines.map((line) => line.matchStatus === 'UNMATCHED' ? { ...line, matchStatus: 'MATCHED' as const, confidence: 94, paymentId: bankPayments[0].id } : line),
    } : entry)
    setStatements(next)
    onNotice('Auto-matched 3 line(s).')
  }

  const updateLine = (lineId: string, patch: Partial<BankStatementLine>) => {
    setStatements((prev) => prev.map((entry) => entry.id === selectedId ? {
      ...entry,
      lines: entry.lines.map((line) => line.id === lineId ? { ...line, ...patch } : line),
    } : entry))
  }

  const unmatchedCount = selected?.lines.filter((line) => line.matchStatus === 'UNMATCHED').length ?? 0

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <div className="space-y-4">
        <div className={cn(card, 'p-4')}>
          <h3 className="text-xs font-bold text-gray-900">Upload Statement</h3>
          <form onSubmit={upload} className="mt-3 space-y-3">
            <label className="block">
              <span className={fieldLabel}>Internal Account</span>
              <select value={accountId} onChange={(event) => setAccountId(event.target.value)} className={fieldClass} aria-label="Internal Account">
                <option value="">Select account…</option>
                {visibleAccountOptions.map((account) => <option key={account.id} value={account.id}>{account.name}</option>)}
              </select>
            </label>
            <label className="flex min-h-[88px] cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-slate-300 bg-slate-50/60 text-center">
              <UploadCloud className="h-4 w-4 text-slate-400" strokeWidth={2} aria-hidden="true" />
              <span className="text-[11px] font-semibold text-slate-600">{fileName || 'Choose CSV/PDF statement'}</span>
              <span className="text-[9px] text-slate-400">CSV or text-layer PDF · Date, Description, Withdrawal, Deposit, Balance</span>
              <input type="file" accept=".csv,text/csv,.pdf,application/pdf" className="sr-only" onChange={(event) => setFileName(event.target.files?.[0]?.name ?? '')} />
            </label>
            <input value={bankName} onChange={(event) => setBankName(event.target.value)} placeholder="Bank name (optional)" aria-label="Bank name" className={fieldClass} />
            <input value={accountNumber} onChange={(event) => setAccountNumber(event.target.value)} placeholder="Account number" aria-label="Account number" className={fieldClass} />
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="PDF password (if locked)" aria-label="PDF password" className={fieldClass} />
            <button type="submit" className="min-h-[44px] w-full rounded-xl bg-[#243062] text-[11px] font-bold text-white">Upload &amp; Auto-Match</button>
          </form>
        </div>
        <div className={cn(card, 'p-4')}>
          <h3 className="text-xs font-bold text-gray-900">Statements</h3>
          {statements.length ? (
            <div className="mt-3 space-y-2">
              {statements.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => { setSelectedId(entry.id); setManualSelections({}) }}
                  className={cn('w-full rounded-xl border p-3 text-left', selectedId === entry.id ? 'border-indigo-200 bg-indigo-50/50' : 'border-gray-100 bg-white hover:bg-gray-50')}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-gray-900">{entry.identifier}</span>
                    <span className={cn('rounded-full px-2 py-0.5 text-[9px] font-semibold', STATEMENT_STATUS_PILL[entry.status] ?? 'bg-gray-50 text-gray-600')}>{entry.status}</span>
                  </div>
                  <p className="mt-1 text-[10px] text-gray-500">{entry.bankName || 'Bank'} · {entry.accountNumber} · {entry.matchedCount}/{entry.lines.length} matched</p>
                  <p className="mt-0.5 text-[10px] text-gray-400">{formatAccountingDate(entry.createdAt)}</p>
                </button>
              ))}
            </div>
          ) : <p className="py-8 text-center text-xs text-gray-400">No statements uploaded yet.</p>}
        </div>
      </div>

      <div className="space-y-4 lg:col-span-2">
        {!selected ? (
          <div className={cn(card, 'px-4 py-16 text-center')}>
            <p className="text-sm font-bold text-gray-900">Select a statement to reconcile</p>
            <p className="mt-1 text-xs text-gray-500">Upload a CSV bank statement, then match its lines against recorded payments.</p>
          </div>
        ) : (
          <>
            <div className={cn(card, 'p-4')}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2"><h3 className="font-mono text-sm font-bold text-gray-900">{selected.identifier}</h3><span className={cn('rounded-full px-2 py-0.5 text-[9px] font-semibold', STATEMENT_STATUS_PILL[selected.status] ?? 'bg-gray-50 text-gray-600')}>{selected.status}</span></div>
                  <p className="mt-1 text-[10px] text-gray-500">{findInternalAccount(selected.internalAccountId)?.name} · {selected.bankName} · {selected.accountNumber} · {formatAccountingShortDate(selected.periodStart)} → {formatAccountingShortDate(selected.periodEnd)}</p>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={autoMatch} disabled={!unmatchedCount} className="min-h-[44px] rounded-xl border border-slate-200 bg-white px-3 text-[11px] font-bold text-slate-600 disabled:opacity-40">Auto-Match</button>
                  <button type="button" onClick={() => onNotice('Statement confirmed and reconciliation posted.')} disabled={!balanced} title={!balanced ? 'Statement does not balance — resolve the lines before confirming.' : undefined} className="min-h-[44px] rounded-xl bg-[#243062] px-3 text-[11px] font-bold text-white disabled:opacity-40">Confirm</button>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ['Opening Balance', selected.openingBalance],
                  ['Closing Balance', selected.closingBalance],
                  ['Total In (Credit)', selected.totalIn],
                  ['Total Out (Debit)', selected.totalOut],
                ].map(([label, value]) => (
                  <div key={label as string} className="rounded-xl bg-gray-50 p-3">
                    <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">{label as string}</p>
                    <p className="mt-1 truncate text-xs font-bold text-gray-900 tabular-nums">{formatMoney(value as number)}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 space-y-1 text-[11px]">
                {balanced ? <p className="text-emerald-700">Statement balances — closing {formatMoney(selected.closingBalance)} equals opening + inflows − outflows.</p> : <p className="text-rose-600">Does not balance — variance {formatMoney(Math.abs(selected.openingBalance + selected.totalIn - selected.totalOut - selected.closingBalance))}. Confirm stays locked until the lines are fixed.</p>}
                {unmatchedCount ? <p className="text-amber-700">{unmatchedCount} unmatched line(s) — charges and interest are journaled on Confirm.</p> : <p className="text-gray-500">{matched}/{selected.lines.length} lines matched — statement has no outstanding lines.</p>}
                <p className="text-gray-500">{matched}/{selected.lines.length} lines matched {unmatchedCount ? 'so far.' : ''}</p>
              </div>
            </div>

            <div className={cn(card, 'overflow-hidden')}>
              <h4 className="border-b border-gray-100 px-4 py-3 text-xs font-bold text-gray-900">Statement Lines</h4>
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[760px] table-fixed">
                  <thead className="bg-gray-50/60"><tr>{['Date', 'Description', 'Debit', 'Credit', 'Match', 'Action'].map((heading) => <th key={heading} className={cn('px-3 py-2 text-left text-[9px] font-semibold tracking-wider text-gray-400 uppercase whitespace-nowrap', (heading === 'Debit' || heading === 'Credit') && 'text-right')}>{heading}</th>)}</tr></thead>
                  <tbody>
                    {selected.lines.length ? selected.lines.map((line) => (
                      <tr key={line.id} className="border-t border-gray-100">
                        <td className="px-3 py-3 text-[11px] text-gray-600 tabular-nums">{formatAccountingDate(line.date)}</td>
                        <td className="px-3 py-3"><span className="block text-[11px] font-semibold text-gray-800">{line.description}</span><span className="text-[10px] text-gray-400">Ref: {line.paymentId ?? '—'}{line.note ? ` · ${line.note}` : ''}</span></td>
                        <td className="px-3 py-3 text-right text-[11px] font-semibold text-rose-600 tabular-nums">{line.debit ? formatMoney(line.debit) : '—'}</td>
                        <td className="px-3 py-3 text-right text-[11px] font-semibold text-emerald-600 tabular-nums">{line.credit ? formatMoney(line.credit) : '—'}</td>
                        <td className="px-3 py-3"><LineMatchPill line={line} /></td>
                        <td className="px-3 py-3">
                          {line.matchStatus === 'UNMATCHED' ? (
                            <div className="flex items-center gap-1.5">
                              <select value={manualSelections[line.id] ?? ''} onChange={(event) => setManualSelections((prev) => ({ ...prev, [line.id]: event.target.value }))} aria-label="Payment to match" className="h-10 min-w-[130px] rounded-lg border border-gray-200 px-2 text-[10px]"><option value="">Payment…</option>{bankPayments.map((payment) => <option key={payment.id} value={payment.id}>{payment.reference}</option>)}</select>
                              <button type="button" disabled={!manualSelections[line.id]} onClick={() => { updateLine(line.id, { matchStatus: 'MANUAL', paymentId: manualSelections[line.id] }); onNotice('Line matched.') }} title="Manually match" className="min-h-[40px] rounded-lg bg-slate-900 px-2 text-[10px] font-bold text-white disabled:opacity-40">Match</button>
                            </div>
                          ) : (
                            <button type="button" onClick={() => { updateLine(line.id, { matchStatus: 'UNMATCHED', paymentId: undefined, confidence: undefined }); onNotice('Line unmatched.') }} title="Unmatch" className="min-h-[40px] rounded-lg border border-slate-200 px-2 text-[10px] font-bold text-slate-600">Unmatch</button>
                          )}
                        </td>
                      </tr>
                    )) : <tr><td colSpan={6} className="px-3 py-10 text-center text-xs text-gray-400">No statement lines.</td></tr>}
                  </tbody>
                </table>
              </div>
              <div className="space-y-2 p-3 md:hidden">
                {selected.lines.length ? selected.lines.map((line) => (
                  <div key={line.id} className="rounded-xl border border-gray-100 p-3">
                    <div className="flex items-start justify-between gap-2"><div className="min-w-0"><p className="text-[11px] font-bold text-gray-900">{line.description}</p><p className="text-[10px] text-gray-400">{formatAccountingDate(line.date)}</p></div><LineMatchPill line={line} /></div>
                    <div className="mt-2 grid grid-cols-2 gap-2"><div><p className="text-[10px] text-gray-400">Debit</p><p className="text-[11px] font-bold text-rose-600">{line.debit ? formatMoney(line.debit) : '—'}</p></div><div><p className="text-[10px] text-gray-400">Credit</p><p className="text-[11px] font-bold text-emerald-600">{line.credit ? formatMoney(line.credit) : '—'}</p></div></div>
                    <div className="mt-2 flex gap-2">
                      {line.matchStatus === 'UNMATCHED' ? (
                        <>
                          <select value={manualSelections[line.id] ?? ''} onChange={(event) => setManualSelections((prev) => ({ ...prev, [line.id]: event.target.value }))} aria-label="Payment to match" className="h-11 min-w-0 flex-1 rounded-lg border border-gray-200 px-2 text-[10px]"><option value="">Select payment to match…</option>{bankPayments.map((payment) => <option key={payment.id} value={payment.id}>{payment.reference}</option>)}</select>
                          <button type="button" disabled={!manualSelections[line.id]} onClick={() => { updateLine(line.id, { matchStatus: 'MANUAL', paymentId: manualSelections[line.id] }); onNotice('Line matched.') }} className="min-h-[44px] rounded-lg bg-slate-900 px-3 text-[10px] font-bold text-white disabled:opacity-40">Match</button>
                        </>
                      ) : <button type="button" onClick={() => { updateLine(line.id, { matchStatus: 'UNMATCHED', paymentId: undefined }); onNotice('Line unmatched.') }} className="min-h-[44px] rounded-lg border border-slate-200 px-3 text-[10px] font-bold text-slate-600">Unmatch</button>}
                    </div>
                  </div>
                )) : <p className="py-10 text-center text-xs text-gray-400">No statement lines.</p>}
                {!bankPayments.length ? <p className="text-[10px] text-gray-400">No settled payments found for {findInternalAccount(selected.internalAccountId)?.name} — manual matching needs at least one payment.</p> : null}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

const fieldLabel = 'mb-1 block text-[10px] font-bold tracking-widest text-gray-500 uppercase'
const fieldClass = 'h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm outline-none focus:border-slate-400'

const LEDGER_TYPE_PILL: Record<string, string> = {
  ASSET: 'bg-blue-50 text-blue-600',
  LIABILITY: 'bg-amber-50 text-amber-600',
  EQUITY: 'bg-violet-50 text-violet-600',
  REVENUE: 'bg-emerald-50 text-emerald-600',
  EXPENSE: 'bg-rose-50 text-rose-600',
}

function BalanceBadge({ balanced }: { balanced: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold', balanced ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600')}>
      {balanced ? <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> : <XCircle className="h-3 w-3" aria-hidden="true" />}
      {balanced ? 'Balanced' : 'Unbalanced'}
    </span>
  )
}

function JournalCard({ entry, expanded, onToggle }: { entry: LedgerEntry; expanded: boolean; onToggle: () => void }) {
  const debit = entry.lines.reduce((sum, line) => sum + line.debit, 0)
  return (
    <div className="rounded-xl border border-gray-200 bg-white">
      <button type="button" onClick={onToggle} className="flex min-h-[64px] w-full items-start justify-between gap-3 px-4 py-3 text-left">
        <span className="flex min-w-0 items-start gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><Layers className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></span>
          <span className="min-w-0">
            <span className="block truncate font-mono text-[11px] font-bold text-gray-900">{entry.identifier || entry.id.slice(0, 8)} · {entry.postingType.replace(/_/g, ' ')}</span>
            <span className="block truncate text-[10px] text-gray-400">{formatAccountingDate(entry.entryDate)} — {entry.sourceType}{entry.memo ? ` — ${entry.memo}` : ''}</span>
          </span>
        </span>
        <span className="shrink-0 text-right"><span className="block text-xs font-bold text-gray-900 tabular-nums">{formatMoney(debit)}</span><span className="block text-[10px] text-gray-400">{entry.lines.length} lines</span></span>
      </button>
      {expanded ? (
        <div className="border-t border-gray-100 bg-gray-50/40 p-4">
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full table-fixed"><thead><tr>{['Account', 'Code', 'Debit', 'Credit'].map((heading) => <th key={heading} className={cn('px-3 py-2 text-left text-[9px] font-semibold tracking-wider text-gray-400 uppercase', (heading === 'Debit' || heading === 'Credit') && 'text-right')}>{heading}</th>)}</tr></thead>
              <tbody>{entry.lines.map((line, index) => <tr key={index} className="border-t border-gray-100"><td className="px-3 py-2 text-[11px] font-semibold text-gray-800">{line.account}<span className="block text-[10px] font-normal text-gray-400">{line.memo}</span></td><td className="px-3 py-2 font-mono text-[10px] text-gray-500">{line.code}</td><td className="px-3 py-2 text-right text-[11px] text-rose-600 tabular-nums">{line.debit ? formatMoney(line.debit) : '—'}</td><td className="px-3 py-2 text-right text-[11px] text-emerald-600 tabular-nums">{line.credit ? formatMoney(line.credit) : '—'}</td></tr>)}</tbody>
            </table>
          </div>
          <div className="space-y-2 md:hidden">{entry.lines.map((line, index) => <div key={index} className="rounded-lg border border-gray-200 bg-white p-2"><p className="text-[11px] font-bold text-gray-900">{line.account} · {line.code}</p><div className="mt-1 grid grid-cols-2 gap-2"><p className="text-[10px] text-rose-600">Debit {line.debit ? formatMoney(line.debit) : '—'}</p><p className="text-[10px] text-emerald-600">Credit {line.credit ? formatMoney(line.credit) : '—'}</p></div></div>)}</div>
        </div>
      ) : null}
    </div>
  )
}

export function GeneralLedgerTab({ onNotice }: { onNotice: Notice }) {
  const [view, setView] = useState<'trial' | 'journal' | 'assertion'>('trial')
  const [asOf, setAsOf] = useState('')
  const [journalPage, setJournalPage] = useState(1)
  const [expandedId, setExpandedId] = useState('')
  const [newEntryOpen, setNewEntryOpen] = useState(false)

  const pageSize = 2
  const pageCount = Math.max(1, Math.ceil(ledgerEntries.length / pageSize))
  const current = Math.min(journalPage, pageCount)
  const visibleEntries = ledgerEntries.slice((current - 1) * pageSize, current * pageSize)
  const totals = ledgerTrial.rows.reduce((acc, row) => ({ debit: acc.debit + row.debit, credit: acc.credit + row.credit, balance: acc.balance + row.balance }), { debit: 0, credit: 0, balance: 0 })

  const views: { id: typeof view; label: string; icon: LucideIcon }[] = [
    { id: 'trial', label: 'Trial Balance', icon: Scale },
    { id: 'journal', label: 'Journal Entries', icon: BookOpen },
    { id: 'assertion', label: 'Ledger Assertion', icon: ListChecks },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className={cn(pillRow, 'border-slate-200 bg-white p-1')}>
          {views.map((entry) => {
            const Icon = entry.icon
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => setView(entry.id)}
                className={cn('inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 text-[11px] font-bold', view === entry.id ? 'border-slate-900 bg-slate-900 text-white shadow-sm' : 'border-transparent text-slate-500 hover:text-slate-800')}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> {entry.label}
              </button>
            )
          })}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {view === 'trial' ? (
            <>
              <span className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">As of</span>
              <BareDate value={asOf} onChange={setAsOf} label="Trial balance as of" />
              {asOf ? <button type="button" onClick={() => setAsOf('')} className="min-h-[40px] rounded-full border border-slate-200 bg-white px-3 text-[11px] font-semibold text-slate-500">Clear</button> : null}
            </>
          ) : null}
          <button type="button" onClick={() => onNotice('General ledger refreshed.')} title="Refresh ledger" aria-label="Refresh ledger" className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500"><RefreshCw className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
        </div>
      </div>

      {view === 'trial' ? (
        <div className={cn(card, 'overflow-hidden')}>
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gray-100 px-4 py-3">
            <div>
              <h3 className="text-sm font-bold text-gray-900">Trial Balance</h3>
              <p className="mt-1 max-w-[70ch] text-[10px] leading-relaxed text-gray-500">Summary of all GL accounts — Debit and Credit columns show absolute amounts. Balance is type-aware: positive = normal for the account type, negative (red) = abnormal.</p>
            </div>
            <BalanceBadge balanced={ledgerTrial.balanced} />
          </div>
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[740px] table-fixed">
              <thead className="bg-gray-50/60"><tr>{['Code', 'Account', 'Type', 'Debit', 'Credit', 'Balance'].map((heading, index) => <th key={heading} className={cn('px-3 py-2.5 text-left text-[9px] font-semibold tracking-wider uppercase whitespace-nowrap', index === 3 ? 'text-rose-500' : index === 4 ? 'text-emerald-600' : index === 5 ? 'text-blue-600' : 'text-gray-400')}>{heading}</th>)}</tr></thead>
              <tbody>
                {ledgerTrial.rows.length ? ledgerTrial.rows.map((row) => {
                  const abnormal = (row.type === 'ASSET' || row.type === 'EXPENSE') && row.balance < 0
                  return (
                    <tr key={row.code} className="border-t border-gray-100">
                      <td className="px-3 py-3 font-mono text-[10px] text-gray-500">{row.code}</td>
                      <td className="px-3 py-3 text-[11px] font-semibold text-gray-800">{row.name}</td>
                      <td className="px-3 py-3"><span className={cn('rounded-full px-2 py-0.5 text-[10px] font-semibold', LEDGER_TYPE_PILL[row.type])}>{row.type}</span></td>
                      <td className="px-3 py-3 text-right text-[11px] text-rose-600 tabular-nums">{row.debit ? formatMoney(row.debit) : '—'}</td>
                      <td className="px-3 py-3 text-right text-[11px] text-emerald-600 tabular-nums">{row.credit ? formatMoney(row.credit) : '—'}</td>
                      <td className="px-3 py-3 text-right text-[11px] font-bold text-blue-700 tabular-nums">{row.balance < 0 ? '-' : '+'}{formatMoney(Math.abs(row.balance))} {abnormal ? <span className="ml-1 rounded bg-rose-50 px-1 text-[9px] font-semibold text-rose-600">Abnormal</span> : null}</td>
                    </tr>
                  )
                }) : <tr><td colSpan={6} className="px-3 py-12 text-center text-xs text-gray-400">No entries yet — journal entries appear here once money movements post.</td></tr>}
                {ledgerTrial.rows.length ? <tr className="bg-slate-900"><td colSpan={3} className="px-3 py-3 text-[11px] font-bold text-white">Totals</td><td className="px-3 py-3 text-right text-[11px] font-bold text-white tabular-nums">{formatMoney(totals.debit)}</td><td className="px-3 py-3 text-right text-[11px] font-bold text-white tabular-nums">{formatMoney(totals.credit)}</td><td className="px-3 py-3 text-right text-[11px] font-bold text-white tabular-nums">{formatMoney(totals.balance)}</td></tr> : null}
              </tbody>
            </table>
          </div>
          <div className="space-y-2 p-3 md:hidden">
            {ledgerTrial.rows.map((row) => (
              <div key={row.code} className="rounded-xl border border-gray-100 p-3">
                <div className="flex items-start justify-between gap-2"><div><p className="text-[11px] font-bold text-gray-900">{row.code} · {row.name}</p><span className={cn('inline-flex rounded-full px-2 py-0.5 text-[9px] font-semibold', LEDGER_TYPE_PILL[row.type])}>{row.type}</span></div><span className="text-[11px] font-bold text-blue-700">{row.balance < 0 ? '-' : '+'}{formatMoney(Math.abs(row.balance))}</span></div>
                <div className="mt-2 grid grid-cols-2 gap-2"><p className="text-[10px] text-rose-600">Debit {row.debit ? formatMoney(row.debit) : '—'}</p><p className="text-[10px] text-emerald-600">Credit {row.credit ? formatMoney(row.credit) : '—'}</p></div>
                {(row.type === 'ASSET' || row.type === 'EXPENSE') && row.balance < 0 ? <span className="mt-1 inline-block rounded bg-rose-50 px-1 text-[9px] font-semibold text-rose-600">Abnormal</span> : null}
              </div>
            ))}
            <div className="rounded-xl bg-slate-900 p-3"><p className="text-[10px] font-bold text-white">Totals</p><div className="mt-1 grid grid-cols-3 gap-2 text-[10px] text-white"><span>Total Debit {formatMoney(totals.debit)}</span><span>Total Credit {formatMoney(totals.credit)}</span><span>Net Balance {formatMoney(totals.balance)}</span></div></div>
          </div>
        </div>
      ) : null}

      {view === 'journal' ? (
        <div className={cn(card, 'p-4')}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><h3 className="text-sm font-bold text-gray-900">Journal Entries</h3><p className="mt-0.5 text-[10px] text-gray-400">{ledgerEntries.length} total</p></div>
            <button type="button" onClick={() => setNewEntryOpen(true)} className="min-h-[44px] rounded-xl bg-[#243062] px-3 text-[11px] font-bold text-white">New Entry</button>
          </div>
          <div className="mt-4 space-y-2">
            {visibleEntries.length ? visibleEntries.map((entry) => <JournalCard key={entry.id} entry={entry} expanded={expandedId === entry.id} onToggle={() => setExpandedId(expandedId === entry.id ? '' : entry.id)} />) : <p className="py-12 text-center text-xs text-gray-400">No journal entries yet.</p>}
          </div>
          <div className="mt-4 flex items-center justify-between gap-2 border-t border-gray-100 pt-3">
            <span className="text-[10px] text-gray-400">Page {current} of {pageCount}</span>
            <div className="flex gap-2">
              <button type="button" disabled={current === 1} onClick={() => setJournalPage((page) => Math.max(1, page - 1))} className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-gray-200 text-gray-500 disabled:opacity-40" aria-label="Previous journal page"><ChevronLeft className="h-4 w-4" aria-hidden="true" /></button>
              <button type="button" disabled={current === pageCount} onClick={() => setJournalPage((page) => Math.min(pageCount, page + 1))} className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-gray-200 text-gray-500 disabled:opacity-40" aria-label="Next journal page"><ChevronRight className="h-4 w-4" aria-hidden="true" /></button>
            </div>
          </div>
        </div>
      ) : null}

      {view === 'assertion' ? (
        <div className={cn(card, 'p-4')}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><h3 className="text-sm font-bold text-gray-900">Ledger Assertion — ledger vs bills</h3><p className="mt-0.5 text-[10px] text-gray-400">Glance check across the ledger and the billing register.</p></div>
            <BalanceBadge balanced={ledgerAssertion.balanced} />
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-gray-100 p-3"><p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">GL Balance Check</p><div className="mt-2 space-y-1 text-[11px]"><p className="flex justify-between"><span className="text-gray-500">Total Debits <span className="text-gray-400">· {ledgerAssertion.entryCount} entries</span></span><span className="font-bold text-gray-900">{formatMoney(ledgerAssertion.totalDebits)}</span></p><p className="flex justify-between"><span className="text-gray-500">Total Credits <span className="text-gray-400">· must equal debits</span></span><span className="font-bold text-gray-900">{formatMoney(ledgerAssertion.totalCredits)}</span></p></div></div>
            <div className="rounded-xl border border-gray-100 p-3"><p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Revenue &amp; Cash</p><div className="mt-2 space-y-1 text-[11px]"><p className="flex justify-between"><span className="text-gray-500">Revenue in Ledger <span className="text-gray-400">· Patient + Insurance Revenue</span></span><span className="font-bold text-gray-900">{formatMoney(ledgerAssertion.revenueInLedger)}</span></p><p className="flex justify-between"><span className="text-gray-500">Cash Collected (Bills) <span className="text-gray-400">· PAID billing items total</span></span><span className="font-bold text-gray-900">{formatMoney(ledgerAssertion.cashCollected)}</span></p><p className="flex justify-between"><span className="text-gray-500">Waivers (Contra-Revenue) <span className="text-gray-400">· DR 4300 — reduces revenue</span></span><span className="font-bold text-rose-600">-{formatMoney(ledgerAssertion.waivers)}</span></p></div></div>
            <div className="rounded-xl border border-gray-100 p-3"><p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Liabilities</p><div className="mt-2 space-y-1 text-[11px]"><p className="flex justify-between"><span className="text-gray-500">Trade Payables (AP 2000) <span className="text-gray-400">· Supplier invoices, procurement</span></span><span className="font-bold text-gray-900">{formatMoney(ledgerAssertion.tradePayables)}</span></p><p className="flex justify-between"><span className="text-gray-500">Payroll Liabilities (2100) <span className="text-gray-400">· Salary obligations</span></span><span className="font-bold text-gray-900">{formatMoney(ledgerAssertion.payrollLiabilities)}</span></p></div></div>
            <div className="rounded-xl border border-gray-100 p-3"><p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Revenue ↔ Bills drift</p><p className="mt-2 text-[11px] leading-relaxed text-gray-600">{ledgerAssertion.revenueInLedger === ledgerAssertion.patientInsuranceRevenue ? 'Ledger revenue matches billed revenue — no drift.' : 'Drift is expected for pre-GL legacy records, HMO settlements, and timing differences. It is an audit indicator, not an error.'}</p></div>
          </div>
          {ledgerAssertion.tradePayables > 0 && ledgerAssertion.payrollLiabilities > 0 ? (
            <div className="mt-3 rounded-xl border border-indigo-100 bg-indigo-50/60 p-3">
              <p className="text-[10px] font-bold tracking-wider text-indigo-600 uppercase">Payables Breakdown</p>
              <p className="mt-1 text-[11px] leading-relaxed text-indigo-900">Trade AP ({formatMoney(ledgerAssertion.tradePayables)}) covers supplier invoices and procurement. Payroll Liabilities ({formatMoney(ledgerAssertion.payrollLiabilities)}) covers employee salary obligations. Total: {formatMoney(ledgerAssertion.tradePayables + ledgerAssertion.payrollLiabilities)}.</p>
            </div>
          ) : null}
        </div>
      ) : null}

      <NewJournalModal open={newEntryOpen} onClose={() => setNewEntryOpen(false)} onNotice={onNotice} />
    </div>
  )
}
