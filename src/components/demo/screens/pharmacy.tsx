'use client'

import { useMemo, useState } from 'react'
import {
  Calendar,
  Edit2,
  FileSpreadsheet,
  FileText,
  Funnel,
  Inbox,
  LayoutDashboard,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import {
  DOSAGE_FORMS,
  PHARMACY_PAGE_SIZE,
  QUEUE_FILTERS,
  RETURN_FILTERS,
  dispensingQueue,
  matchesQueue,
  matchesStock,
  pendingReturns,
  pharmacyStock,
  pharmacyTotals,
  type DosageForm,
  type QueueFilter,
  type QueueRow,
  type ReturnFilter,
  type ReturnRow,
  type StockRow,
} from '@/lib/data/demo-pharmacy'
import { avatarForRow } from '@/lib/data/demo-registration'
import {
  DataTable,
  InitialsAvatar,
  TablePagination,
  type DataTableColumn,
} from '@/components/emr/data-table'
import { DrugThumbnail } from '@/components/demo/drug-thumbnail'
import { cn } from '@/lib/utils'

/* Pharmacy, rebuilt from the shipped pharmacy page rather than paraphrased.
   The page is three tabs � Dispensing Queue, Stock Management, Pending Returns
   � under a shared tab strip, and this file keeps that shape: the tab strip,
   each tab's own toolbar and filter row, the column sets in the shipped order,
   the item-progress bar and its legend chips, the return status pills, and the
   foot-of-page pagination.

   What Southward gets from the server and this preview cannot have is folded
   into the fixture: the queue badge counts, the stock expiry in red, and the
   queue's ready/awaiting split are all read off the rows in
   src/lib/data/demo-pharmacy.ts, so a badge can never disagree with the table.
   Actions that write � Excel, PDF, Return, Edit, Approve, Reject �
   are held back behind a notice instead of being faked. */

/* The shipped page's own primary. The preview runs a neutral slate palette, so
   the one accent Southward prints as `primary` is the shell's navy. */
const PRIMARY_TEXT = 'text-[#243062]'
const PRIMARY_BG = 'bg-[#243062]'
const PRIMARY_BG_SOFT = 'bg-[#243062]/5 hover:bg-[#243062]/10'
const PRIMARY_BORDER = 'border-[#243062]/10'

/* ------------------------------------------------------------ tab strip */

const TABS: { id: 'dispensing' | 'stock' | 'returns'; label: string; short: string }[] = [
  { id: 'dispensing', label: 'Dispensing Queue', short: 'Queue' },
  { id: 'stock', label: 'Stock Management', short: 'Stock' },
  { id: 'returns', label: 'Pending Returns', short: 'Returns' },
]

/* The shipped tab strip's counters: the queue badge is the pending total, the
   returns badge is the pending return count. */
const TAB_BADGE: Record<string, number | null> = {
  dispensing: pharmacyTotals.pendingEntries,
  stock: null,
  returns: pharmacyTotals.pendingReturns,
}

function TabBadge({ count, tone }: { count: number; tone: 'primary' | 'red' }) {
  if (count <= 0) return null
  return (
    <span
      className={cn(
        'ml-1 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1.5 text-[9px] leading-none font-bold text-white sm:ml-2 sm:h-5 sm:min-w-5 sm:text-[10px]',
        tone === 'primary' ? PRIMARY_BG : 'bg-red-500',
      )}
    >
      {count}
    </span>
  )
}

/* ------------------------------------------------------------ shared bits */

/* The shipped pages' search box: 40px tall, pl-9 for the icon, rounded-xl,
   hairline slate border. Both pharmacy toolbars use it verbatim. */
function SearchBox({
  value,
  onChange,
  placeholder,
  label,
}: {
  value: string
  onChange: (value: string) => void
  placeholder: string
  label: string
}) {
  return (
    <div className="relative min-w-0 flex-1">
      <Search
        className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
        strokeWidth={2}
        aria-hidden="true"
      />
      <input
        type="text"
        value={value}
        aria-label={label}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 min-h-[40px] w-full rounded-xl border border-slate-200 bg-white pr-3 pl-9 text-[13px] font-medium transition-all outline-none placeholder:text-slate-400 focus:border-slate-300 focus:ring-2 focus:ring-slate-900/5"
      />
    </div>
  )
}

/* The "Filter" label the shipped filter rows carry, Funnel and all. */
function FilterLabel() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-slate-400">
      <Funnel className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
      Filter
    </span>
  )
}

/* ------------------------------------------------------------ queue tab */

/* The shipped VisitBadges: a 2-column grid of small uppercase pills, walk-in
   taking the whole cell. In-patient is indigo, out-patient slate, an emergency
   visit adds red, and anything that accrues rather than bills gets a shield. */
function VisitBadges({ row }: { row: QueueRow }) {
  if (row.isWalkIn) {
    return (
      <span className="inline-flex w-fit items-center rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-bold tracking-wide whitespace-nowrap text-slate-500 uppercase">
        Walk-in
      </span>
    )
  }
  return (
    <span className="grid grid-cols-[repeat(2,max-content)] gap-1">
      <span
        className={cn(
          'rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-wide whitespace-nowrap uppercase',
          row.visitType === 'INPATIENT'
            ? 'border-indigo-100 bg-indigo-50 text-indigo-700'
            : 'border-slate-200 bg-slate-50 text-slate-500',
        )}
      >
        {row.visitType === 'INPATIENT' ? 'Inpatient' : 'Outpatient'}
      </span>
      {row.isEmergency ? (
        <span className="rounded-full border border-red-100 bg-red-50 px-2 py-0.5 text-[10px] font-bold tracking-wide whitespace-nowrap text-red-700 uppercase">
          Emergency
        </span>
      ) : null}
      {row.paymentBypassed ? (
        <span className="flex items-center gap-1 rounded-full border border-blue-100 bg-blue-50 px-2 py-0.5 text-[10px] font-bold whitespace-nowrap text-blue-700 uppercase">
          <ShieldCheck className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
          Accrued (IP/ER)
        </span>
      ) : null}
    </span>
  )
}

/* The shipped ItemSummary: item count, the ready/dispensed line, a four-segment
   progress bar and a legend of only the segments that row actually has. */
const SEGMENTS: { key: string; label: string; bar: string; chip: string; dot: string }[] = [
  {
    key: 'ready',
    label: 'Ready',
    bar: 'bg-emerald-500',
    chip: 'border-emerald-100 bg-emerald-50 text-emerald-700',
    dot: 'bg-emerald-500',
  },
  {
    key: 'awaiting',
    label: 'Awaiting',
    bar: 'bg-amber-400',
    chip: 'border-amber-100 bg-amber-50 text-amber-700',
    dot: 'bg-amber-400',
  },
  {
    key: 'dispensed',
    label: 'Dispensed',
    bar: 'bg-slate-300',
    chip: 'border-slate-200 bg-slate-100 text-slate-500',
    dot: 'bg-slate-300',
  },
  {
    key: 'cancelled',
    label: 'Cancelled',
    bar: 'bg-rose-200',
    chip: 'border-rose-100 bg-rose-50 text-rose-600',
    dot: 'bg-rose-200',
  },
]

function ItemSummary({ row }: { row: QueueRow }) {
  const counts: Record<string, number> = {
    ready: row.readyCount,
    awaiting: row.awaitingCount,
    dispensed: row.dispensedCount,
    cancelled: row.cancelledCount,
  }
  const total = Math.max(row.itemCount, 1)
  const pct = (n: number) => `${Math.round((n / total) * 100)}%`
  const legend = SEGMENTS.filter((segment) => counts[segment.key] > 0)

  return (
    <span className="flex min-w-[160px] flex-col gap-1.5">
      <span className="flex items-baseline gap-2">
        <span className="text-[13px] font-bold text-slate-900">
          {row.itemCount} item{row.itemCount === 1 ? '' : 's'}
        </span>
        <span className="text-[11px] font-medium whitespace-nowrap text-slate-400">
          {row.readyCount} ready &middot; {row.dispensedCount} dispensed
        </span>
      </span>
      <span
        className="flex h-1 w-28 overflow-hidden rounded-full bg-slate-100"
        aria-hidden="true"
      >
        {SEGMENTS.filter((segment) => segment.key !== 'ready').map((segment) =>
          counts[segment.key] > 0 ? (
            <span
              key={segment.key}
              className={segment.bar}
              style={{ width: pct(counts[segment.key]) }}
            />
          ) : null,
        )}
        {counts.ready > 0 ? (
          <span className="bg-emerald-500" style={{ width: pct(counts.ready) }} />
        ) : null}
      </span>
      <span className="flex flex-wrap items-center gap-1">
        {legend.map((segment) => (
          <span
            key={segment.key}
            className={cn(
              'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[9px] font-bold tracking-wider uppercase',
              segment.chip,
            )}
          >
            <span className={cn('h-1.5 w-1.5 rounded-full', segment.dot)} />
            {segment.label} {counts[segment.key]}
          </span>
        ))}
      </span>
    </span>
  )
}

function queueColumns(): DataTableColumn<QueueRow>[] {
  return [
    {
      key: 'patient',
      header: 'Patient',
      width: 232,
      render: (row) => (
        <span className="block min-w-0">
          <span className="flex items-center gap-2.5">
            <InitialsAvatar
              name={row.patientName}
              imageUrl={avatarForRow(row.row)}
              size={32}
            />
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-slate-900">
                {row.patientName}
              </span>
              <span className="mt-0.5 block truncate font-mono text-[10px] text-slate-400">
                {row.isWalkIn ? row.identifier : row.patientMrn}
              </span>
            </span>
          </span>
          <span className="mt-0.5 block truncate font-mono text-[10px] text-slate-400">
            {row.identifier}
          </span>
        </span>
      ),
    },
    {
      key: 'visit',
      header: 'Visit',
      width: 148,
      render: (row) => <VisitBadges row={row} />,
    },
    {
      key: 'items',
      header: 'Items',
      width: 224,
      render: (row) => <ItemSummary row={row} />,
    },
    {
      key: 'requested-by',
      header: 'Requested By',
      width: 148,
      render: (row) => (
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-semibold whitespace-nowrap text-slate-900">
            {row.requestedBy}
          </span>
          {row.requesterCount > 1 ? (
            <span className="text-[10px] font-semibold tracking-wide text-amber-600 uppercase">
              +{row.requesterCount - 1} more requester{row.requesterCount - 1 > 1 ? 's' : ''}
            </span>
          ) : null}
        </span>
      ),
    },
    {
      key: 'last-activity',
      header: 'Last Activity',
      width: 148,
      render: (row) => (
        <span className="flex items-center text-sm whitespace-nowrap text-slate-600">
          <Calendar
            className="mr-2 h-4 w-4 shrink-0 text-slate-400"
            strokeWidth={2}
            aria-hidden="true"
          />
          {row.lastActivityAt}
        </span>
      ),
    },
  ]
}

/* ------------------------------------------------------------ stock tab */

function stockColumns(onAction: (action: string, reference: string) => void): DataTableColumn<StockRow>[] {
  return [
    {
      key: 'drug',
      header: 'Drug Name',
      width: 264,
      render: (row) => (
          <span className="flex items-center gap-3">
            <DrugThumbnail form={row.dosageForm} />
            <span className="min-w-0">
              <span className="flex items-center gap-2">
                <span className="text-sm font-semibold break-words text-slate-900">
                  {row.drug}
                </span>
                {row.controlled ? (
                  <span className="inline-flex shrink-0 items-center rounded-full border border-red-100 bg-red-50 px-1.5 py-0.5 text-[9px] font-bold text-red-700 uppercase">
                    Controlled
                  </span>
                ) : null}
              </span>
              <span className="mt-0.5 block text-[11px] text-slate-400">
                {row.dosageForm} &middot; {row.strength}
              </span>
            </span>
          </span>
      ),
    },
    {
      key: 'batch',
      header: 'Batch Info',
      width: 148,
      render: (row) => (
        <span className="block">
          <span className="block text-sm font-medium text-slate-700">{row.batchNumber}</span>
          <span
            className={cn(
              'mt-0.5 block text-[11px]',
              row.expired ? 'font-semibold text-red-500' : 'text-slate-400',
            )}
          >
            {row.expiresOn ? `Exp ${row.expiresOn}` : 'No expiry'}
          </span>
        </span>
      ),
    },
    {
      key: 'shelf-qty',
      header: 'Shelf Qty',
      width: 104,
      render: (row) => (
        <span className="text-sm font-bold whitespace-nowrap text-slate-900">
          {row.quantity.toLocaleString('en-NG')}
        </span>
      ),
    },
    {
      key: 'selling-price',
      header: 'Selling Price',
      width: 132,
      render: (row) => (
        <span className="flex flex-col whitespace-nowrap">
          <span className={cn('text-sm font-bold', PRIMARY_TEXT)}>
            &#8358;{row.sellingPrice.toLocaleString('en-NG')}
          </span>
          <span className="text-[11px] text-slate-400">
            / {row.pricingUnit === 'PACKAGE' ? row.packageUnit : row.baseUnit}
          </span>
        </span>
      ),
    },
    {
      key: 'pack-size',
      header: 'Pack Size',
      width: 140,
      render: (row) => (
        <span className="text-sm font-semibold whitespace-nowrap text-slate-700">
          {row.packSize}
        </span>
      ),
    },
    {
      key: 'dosage',
      header: 'Dosage',
      width: 232,
      render: (row) =>
        row.adultDosage || row.childDosage ? (
          <span className="flex max-w-[220px] flex-col gap-0.5">
            {row.adultDosage ? (
              <span className="text-[11px] font-medium text-slate-500">
                <span className="mr-1 text-[10px] font-semibold text-slate-400 uppercase">
                  Adult
                </span>
                {row.adultDosage}
              </span>
            ) : null}
            {row.childDosage ? (
              <span className="text-[11px] font-medium text-slate-500">
                <span className="mr-1 text-[10px] font-semibold text-slate-400 uppercase">
                  Child
                </span>
                {row.childDosage}
              </span>
            ) : null}
          </span>
        ) : (
          <span className="text-sm text-slate-300">&mdash;</span>
        ),
    },
    {
      key: 'actions',
      header: 'Actions',
      width: 96,
      align: 'right',
      render: (row) => (
        <span className="flex items-center justify-end gap-1">
          <button
            type="button"
            title="Return to Inventory"
            aria-label={`Return ${row.drug} ${row.batchNumber} to inventory`}
            onClick={() => onAction('Return to inventory', row.drug)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-all outline-none hover:bg-rose-50 hover:text-rose-600"
          >
            <RotateCcw className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
          <button
            type="button"
            title="Edit / Management"
            aria-label={`Edit ${row.drug} ${row.batchNumber}`}
            onClick={() => onAction('Edit drug', row.drug)}
            className={cn(
              'flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-all outline-none',
              PRIMARY_TEXT,
              PRIMARY_BG_SOFT,
            )}
          >
            <Edit2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </span>
      ),
    },
  ]
}

/* ------------------------------------------------------------ returns tab */

/* The shipped PendingReturnsTab status pill, colours included. */
const RETURN_PILL: Record<ReturnFilter, { label: string; className: string }> = {
  APPROVED: {
    label: 'Approved',
    className: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  },
  REJECTED: { label: 'Rejected', className: 'border-rose-200 bg-rose-50 text-rose-700' },
  PENDING: { label: 'Pending', className: 'border-amber-200 bg-amber-50 text-amber-700' },
}

function ReturnPill({ status }: { status: ReturnFilter }) {
  const tone = RETURN_PILL[status]
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold',
        tone.className,
      )}
    >
      {tone.label}
    </span>
  )
}

function returnColumns(
  onAction: (action: string, reference: string) => void,
): DataTableColumn<ReturnRow>[] {
  return [
    {
      key: 'item',
      header: 'Item Name',
      width: 236,
      render: (row) => (
        <span className="text-sm font-semibold text-slate-900">{row.itemName}</span>
      ),
    },
    {
      key: 'quantity',
      header: 'Quantity',
      width: 124,
      render: (row) => (
        <span className="inline-flex w-fit items-center rounded-md border border-blue-100 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap text-blue-700">
          {row.quantity} {row.baseUnit}
        </span>
      ),
    },
    {
      key: 'reason',
      header: 'Reason',
      width: 264,
      render: (row) => (
        <span className="block max-w-xs truncate text-sm text-slate-600" title={row.reason}>
          {row.reason}
        </span>
      ),
    },
    {
      key: 'requested-by',
      header: 'Requested By',
      width: 172,
      render: (row) => <span className="text-sm text-slate-600">{row.requestedBy}</span>,
    },
    {
      key: 'date',
      header: 'Date',
      width: 132,
      render: (row) => <span className="text-sm whitespace-nowrap text-slate-600">{row.createdAt}</span>,
    },
    {
      key: 'actions',
      header: 'Actions',
      width: 168,
      align: 'right',
      render: (row) =>
        row.returnStatus === 'PENDING' ? (
          <span className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => onAction('Approve', row.itemName)}
              className="flex h-8 items-center gap-1.5 rounded-lg bg-emerald-600 px-3 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              Approve
            </button>
            <button
              type="button"
              onClick={() => onAction('Reject', row.itemName)}
              className="flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600"
            >
              Reject
            </button>
          </span>
        ) : (
          <span className="flex items-center justify-end">
            <ReturnPill status={row.returnStatus} />
          </span>
        ),
    },
  ]
}

/* ------------------------------------------------------------ screen */

export function PharmacyScreen() {
  const [tab, setTab] = useState<'dispensing' | 'stock' | 'returns'>('dispensing')
  const [queueFilter, setQueueFilter] = useState<QueueFilter>('PENDING')
  const [returnFilter, setReturnFilter] = useState<ReturnFilter>('PENDING')
  const [dosageForm, setDosageForm] = useState<'' | DosageForm>('')
  const [queueQuery, setQueueQuery] = useState('')
  const [stockQuery, setStockQuery] = useState('')
  const [queuePage, setQueuePage] = useState(1)
  const [stockPage, setStockPage] = useState(1)
  const [returnPage, setReturnPage] = useState(1)
  const [showStockFilters, setShowStockFilters] = useState(false)
  const [notice, setNotice] = useState<{ action: string; reference: string } | null>(null)

  const queueRows = useMemo(
    () => dispensingQueue.filter((row) => matchesQueue(row, queueFilter, queueQuery.trim().toLowerCase())),
    [queueFilter, queueQuery],
  )

  const stockRows = useMemo(
    () => pharmacyStock.filter((row) => matchesStock(row, dosageForm, stockQuery.trim().toLowerCase())),
    [dosageForm, stockQuery],
  )

  const returnRows = useMemo(
    () => pendingReturns.filter((row) => row.returnStatus === returnFilter),
    [returnFilter],
  )

  const queuePages = Math.max(1, Math.ceil(queueRows.length / PHARMACY_PAGE_SIZE))
  const queueCurrent = Math.min(queuePage, queuePages)
  const queueVisible = queueRows.slice(
    (queueCurrent - 1) * PHARMACY_PAGE_SIZE,
    queueCurrent * PHARMACY_PAGE_SIZE,
  )

  const stockPages = Math.max(1, Math.ceil(stockRows.length / PHARMACY_PAGE_SIZE))
  const stockCurrent = Math.min(stockPage, stockPages)
  const stockVisible = stockRows.slice(
    (stockCurrent - 1) * PHARMACY_PAGE_SIZE,
    stockCurrent * PHARMACY_PAGE_SIZE,
  )

  const returnPages = Math.max(1, Math.ceil(returnRows.length / PHARMACY_PAGE_SIZE))
  const returnCurrent = Math.min(returnPage, returnPages)
  const returnVisible = returnRows.slice(
    (returnCurrent - 1) * PHARMACY_PAGE_SIZE,
    returnCurrent * PHARMACY_PAGE_SIZE,
  )

  const range = (rows: number, current: number) => ({
    from: rows === 0 ? 0 : (current - 1) * PHARMACY_PAGE_SIZE + 1,
    to: Math.min(current * PHARMACY_PAGE_SIZE, rows),
  })

  const hold = (action: string, reference: string) => setNotice({ action, reference })

  /* The shipped page's own page container (dashboard/pharmacy/page.tsx:250): a
     padded, centred max-w-7xl column rather than a full-bleed one. The padding
     is what lets the tab strip and the filter chip rows run their own `-mx-4`
     bleed back to the container edge instead of past it. */
  return (
    <div
      data-testid="pharmacy-container"
      className="px-4 md:p-6 max-w-7xl mx-auto space-y-6"
    >
      {/* The shipped tab strip: a bare, uppercase, 44px-tall row of triggers
          that scrolls sideways rather than wrapping. */}
      <div className="-mx-4 mb-6 px-4 sm:mb-8 md:mx-0 md:px-0">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Pharmacy sections"
            className="no-scrollbar -mx-4 flex flex-nowrap justify-start gap-3 overflow-x-auto px-4 sm:gap-8 md:mx-0 md:px-0"
          >
            {TABS.map((entry) => {
              const active = tab === entry.id
              const badge = TAB_BADGE[entry.id]
              const Icon =
                entry.id === 'dispensing' ? Inbox : entry.id === 'stock' ? LayoutDashboard : RotateCcw
              return (
                <button
                  key={entry.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`pharmacy-tab-${entry.id}`}
                  onClick={() => setTab(entry.id)}
                  className={cn(
                    'flex min-h-[44px] items-center gap-1.5 px-2 pt-2.5 pb-3 text-xs font-bold tracking-wider whitespace-nowrap uppercase transition-all duration-200 sm:gap-2 sm:text-sm',
                    active
                      ? PRIMARY_TEXT
                      : 'text-slate-500 hover:text-slate-700',
                  )}
                >
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2} aria-hidden="true" />
                  <span className="hidden sm:inline">{entry.label}</span>
                  <span className="sm:hidden">{entry.short}</span>
                  {badge ? <TabBadge count={badge} tone={entry.id === 'returns' ? 'red' : 'primary'} /> : null}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {notice ? (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-[11px] text-[#475569]">
          <span>
            {notice.action} on {notice.reference} is outside this preview. Issuing,
            editing or approving pharmacy stock writes to the facility record, so
            the action is held back rather than faked.
          </span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="shrink-0 text-[11px] font-semibold text-[#243062]"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      {tab === 'dispensing' ? (
        <div className="space-y-4">
          {/* The shipped queue toolbar: search on the left, the Filter chips on
              the right, and the mobile-only filter toggle between them. */}
          <div className="space-y-3 lg:flex lg:items-center lg:justify-between lg:gap-4 lg:space-y-0">
            <div className="flex items-center gap-2 lg:min-w-0 lg:flex-1">
              <SearchBox
                value={queueQuery}
                onChange={(value) => {
                  setQueueQuery(value)
                  setQueuePage(1)
                }}
                placeholder="Search prescriptions..."
                label="Search prescriptions"
              />
              <button
                type="button"
                onClick={() => setShowStockFilters((open) => !open)}
                aria-label="Show filters and search"
                title="Filters"
                className={cn(
                  'flex h-9 min-h-[36px] min-w-[36px] shrink-0 items-center justify-center rounded-lg border transition-colors lg:hidden',
                  showStockFilters
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
                )}
              >
                {showStockFilters ? (
                  <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                ) : (
                  <SlidersHorizontal className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                )}
              </button>
            </div>

            <div
              className={cn(
                'flex-col gap-3 lg:flex-row lg:shrink-0 lg:items-center',
                showStockFilters ? 'flex' : 'hidden',
                'lg:flex',
              )}
            >
              <div className="flex items-center gap-2 lg:justify-end">
                <FilterLabel />
                <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 sm:pb-0 lg:mx-0 lg:px-0">
                  {QUEUE_FILTERS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      data-testid={`queue-filter-${option.value.toLowerCase()}`}
                      onClick={() => {
                        setQueueFilter(option.value)
                        setQueuePage(1)
                      }}
                      className={cn(
                        'min-h-[28px] min-w-[28px] rounded-full border px-2 py-0 text-[10px] font-semibold whitespace-nowrap transition-colors active:scale-[0.98] select-none sm:min-h-[36px] sm:min-w-[36px] sm:px-4 sm:py-1 sm:text-xs',
                        queueFilter === option.value
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-800',
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <DataTable
            columns={queueColumns()}
            rows={queueVisible}
            rowKey={(row) => row.id}
            density="ledger"
            emptyMessage="Dispensing queue clear."
            footer={{
              leading: (
                <span className="text-xs text-gray-700">
                  {range(queueRows.length, queueCurrent).from}-{range(queueRows.length, queueCurrent).to}{' '}
                  of {queueRows.length}
                </span>
              ),
              trailing: (
                <TablePagination
                  page={queueCurrent}
                  pageCount={queuePages}
                  from={range(queueRows.length, queueCurrent).from}
                  to={range(queueRows.length, queueCurrent).to}
                  total={queueRows.length}
                  onPageChange={setQueuePage}
                />
              ),
            }}
          />
        </div>
      ) : null}

      {tab === 'stock' ? (
        <div className="space-y-4">
          {/* The shipped stock toolbar: search, the Excel and PDF export chips
              and the dosage-form select, collapsed behind a toggle on a phone. */}
          <div className="mb-4 flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-3">
            <div className="flex w-full items-center gap-2 lg:min-w-0 lg:flex-1">
              <SearchBox
                value={stockQuery}
                onChange={(value) => {
                  setStockQuery(value)
                  setStockPage(1)
                }}
                placeholder="Search drugs..."
                label="Search drugs"
              />
              <button
                type="button"
                onClick={() => setShowStockFilters((open) => !open)}
                aria-label="Filters and actions"
                title="Filters & actions"
                className={cn(
                  'inline-flex h-9 min-h-[36px] min-w-[36px] shrink-0 items-center justify-center rounded-lg border transition-colors lg:hidden',
                  showStockFilters
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
                )}
              >
                {showStockFilters ? (
                  <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                ) : (
                  <SlidersHorizontal className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                )}
              </button>
            </div>

            <div
              className={cn(
                'w-full lg:w-auto lg:shrink-0',
                showStockFilters ? 'flex flex-col gap-2' : 'hidden lg:flex lg:flex-row lg:items-center lg:justify-end lg:gap-2',
              )}
            >
              <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 lg:mx-0 lg:px-0">
                <button
                  type="button"
                  title="Download all stock as Excel"
                  onClick={() => hold('Excel export', 'the stock list')}
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl border border-emerald-100 bg-emerald-50 px-2 py-1.5 text-[10px] font-bold tracking-wider whitespace-nowrap text-emerald-700 transition-colors hover:bg-emerald-100 sm:min-h-[44px] sm:px-4 sm:py-2"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2} aria-hidden="true" />
                  Excel
                </button>
                <button
                  type="button"
                  title="Download all stock as PDF"
                  onClick={() => hold('PDF export', 'the stock list')}
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl border border-red-100 bg-red-50 px-2 py-1.5 text-[10px] font-bold tracking-wider whitespace-nowrap text-red-700 transition-colors hover:bg-red-100 sm:min-h-[44px] sm:px-4 sm:py-2"
                >
                  <FileText className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2} aria-hidden="true" />
                  PDF
                </button>
                <select
                  value={dosageForm}
                  aria-label="Dosage form"
                  onChange={(event) => {
                    setDosageForm(event.target.value as '' | DosageForm)
                    setStockPage(1)
                  }}
                  className="h-9 min-w-[120px] shrink-0 rounded-xl border border-slate-200 bg-white px-2 text-xs font-medium text-slate-700 transition-all outline-none focus:border-slate-300 focus:ring-2 focus:ring-slate-900/5 sm:h-11 sm:min-w-[160px] sm:px-3 sm:text-sm"
                >
                  <option value="">All Dosage Forms</option>
                  {DOSAGE_FORMS.map((form) => (
                    <option key={form} value={form}>
                      {form}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <DataTable
            columns={stockColumns(hold)}
            rows={stockVisible}
            rowKey={(row) => row.id}
            density="ledger"
            emptyMessage={
              stockQuery.trim() ? 'No stock found matching your search.' : 'No shelf stock found.'
            }
            footer={{
              leading: (
                <span className="text-xs text-gray-700">
                  {range(stockRows.length, stockCurrent).from}-{range(stockRows.length, stockCurrent).to}{' '}
                  of {stockRows.length}
                </span>
              ),
              trailing: (
                <TablePagination
                  page={stockCurrent}
                  pageCount={stockPages}
                  from={range(stockRows.length, stockCurrent).from}
                  to={range(stockRows.length, stockCurrent).to}
                  total={stockRows.length}
                  onPageChange={setStockPage}
                />
              ),
            }}
          />

          <p className="text-[11px] text-slate-400">
            {pharmacyTotals.expiredBatches} of {pharmacyTotals.stockLines} batches are past expiry
            and print in red.
          </p>
        </div>
      ) : null}

      {tab === 'returns' ? (
        <div className="space-y-6">
          {/* The shipped returns toolbar: the same Filter label, a second chip
              set, this one filled indigo when selected. */}
          <div className="no-scrollbar -mx-4 flex items-center gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <span className="mr-1 inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold text-slate-400">
              <Funnel className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              Filter
            </span>
            {RETURN_FILTERS.map((option) => (
              <button
                key={option.value}
                type="button"
                data-testid={`return-filter-${option.value.toLowerCase()}`}
                onClick={() => {
                  setReturnFilter(option.value)
                  setReturnPage(1)
                }}
                className={cn(
                  'inline-flex min-h-[32px] shrink-0 items-center rounded-full border px-2 py-1 text-[10px] font-semibold transition-all sm:min-h-[44px] sm:px-4 sm:py-2 sm:text-xs',
                  returnFilter === option.value
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50',
                )}
              >
                {option.label}
              </button>
            ))}
          </div>

          <DataTable
            columns={returnColumns(hold)}
            rows={returnVisible}
            rowKey={(row) => row.id}
            density="ledger"
            emptyMessage="No pending returns"
            footer={{
              leading: (
                <span className="text-xs text-gray-700">
                  {range(returnRows.length, returnCurrent).from}-{range(returnRows.length, returnCurrent).to}{' '}
                  of {returnRows.length}
                </span>
              ),
              trailing: (
                <TablePagination
                  page={returnCurrent}
                  pageCount={returnPages}
                  from={range(returnRows.length, returnCurrent).from}
                  to={range(returnRows.length, returnCurrent).to}
                  total={returnRows.length}
                  onPageChange={setReturnPage}
                />
              ),
            }}
          />
        </div>
      ) : null}
    </div>
  )
}