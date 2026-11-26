'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Copy,
  Eye,
  FileText,
  Filter,
  Plus,
  Printer,
  Search,
  Settings2,
  X,
} from 'lucide-react'
import {
  REQUISITION_FILTERS,
  REQUISITION_NEXT_ACTION,
  REQUISITION_PAGE_SIZE,
  REQUISITION_TYPE,
  requisitions,
  type Requisition,
  type RequisitionFilter,
  type RequisitionStatus,
  type RequisitionType,
} from '@/lib/data/demo-requisitions'
import { TablePagination } from '@/components/emr/data-table'
import type { DemoNav } from '@/components/demo/screens/clinical'
import { Pill, prod } from '@/components/demo/ui'
import { cn } from '@/lib/utils'

/* The register follows the shipped Southward list exactly — its columns, badges,
   filters and mobile cards — because the preview has to look like the product.
   Write actions stay held back because this demo has no facility record to change. */

type Notice = { action: string; reference?: string }

function formatDate(value: string) {
  const [date] = value.split(' · ')
  const [day, month, year] = date.split(' ')
  return `${month} ${Number(day)}, ${year}`
}

const TYPE_BADGE: Record<RequisitionType, string> = {
  DRUG_REQUISITION: 'bg-purple-100 text-purple-700',
  STORE_REQUISITION: 'bg-blue-100 text-blue-700',
  GENERAL_SUPPLY_REQUISITION: 'bg-slate-100 text-slate-700',
}

function TypeBadge({ type }: { type: RequisitionType }) {
  return (
    <span
      className={cn(
        'rounded-lg px-2.5 py-1 text-[10px] font-black uppercase',
        TYPE_BADGE[type],
      )}
    >
      {REQUISITION_TYPE[type].label}
    </span>
  )
}

function StatusBadge({ status }: { status: RequisitionStatus }) {
  const tone =
    status === 'APPROVED'
      ? 'bg-green-100 text-green-700'
      : status === 'PENDING'
        ? 'bg-amber-100 text-amber-700'
        : status === 'PROCURED'
          ? 'bg-blue-100 text-blue-700'
          : 'bg-gray-100 text-gray-700'

  return (
    <span
      className={cn('rounded-lg px-2.5 py-1 text-[10px] font-black uppercase', tone)}
    >
      {status}
    </span>
  )
}

function HeldBackNotice({
  notice,
  onDismiss,
}: {
  notice: Notice
  onDismiss: () => void
}) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-600">
      <span>
        {notice.action}
        {notice.reference ? ` on ${notice.reference}` : ''} is outside this preview.
        Approving, rejecting or procuring a requisition changes the facility record, so the
        action is held back rather than faked.
      </span>
      <button
        type="button"
        onClick={onDismiss}
        className="shrink-0 text-[11px] font-semibold text-[#243062]"
      >
        Dismiss
      </button>
    </div>
  )
}

function MetaField({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] font-black tracking-widest text-gray-400 uppercase">
        {label}
      </p>
      <p className={cn('mt-1 truncate text-[13px] font-bold', prod.ink)}>{value}</p>
    </div>
  )
}

function RequisitionDetail({
  requisition,
  notice,
  onDismissNotice,
  onAction,
  onClose,
}: {
  requisition: Requisition
  notice: Notice | null
  onDismissNotice: () => void
  onAction: (action: string) => void
  onClose: () => void
}) {
  const nextAction = REQUISITION_NEXT_ACTION[requisition.status]

  return (
    <div className="fixed inset-0 z-[70]">
      <button
        type="button"
        aria-label="Close requisition details"
        onClick={onClose}
        className="absolute inset-0 bg-[#0f172a]/50"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="requisition-detail-title"
        className="absolute inset-y-0 right-0 flex w-full max-w-[560px] flex-col bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-4 py-4 sm:px-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-black text-gray-900">{requisition.identifier}</p>
              <StatusBadge status={requisition.status} />
              <TypeBadge type={requisition.requisitionType} />
              {requisition.priority === 'URGENT' ? <Pill tone="red">Urgent</Pill> : null}
            </div>
            <h2
              id="requisition-detail-title"
              className={cn('mt-2 text-[18px] leading-tight font-black', prod.ink)}
            >
              {requisition.purpose}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close requisition details"
            className="inline-flex h-11 min-h-[44px] w-11 min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-colors hover:bg-gray-50"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-4 py-4 sm:px-5">
          {notice ? <HeldBackNotice notice={notice} onDismiss={onDismissNotice} /> : null}

          <div className="grid grid-cols-2 gap-4 rounded-xl bg-gray-50 p-3 sm:grid-cols-3">
            <MetaField label="Requested by" value={requisition.requestedBy} />
            <MetaField label="Department" value={requisition.department} />
            <MetaField label="Deliver to" value={requisition.destination} />
            <MetaField label="Date" value={formatDate(requisition.requestedAt)} />
            <MetaField label="Needed by" value={requisition.neededBy} />
            <MetaField
              label="Items"
              value={`${requisition.lines.length} line items`}
            />
          </div>

          {requisition.remarks ? (
            <div className="rounded-xl border border-slate-200 px-3 py-2">
              <p className="text-[10px] font-black tracking-widest text-gray-400 uppercase">
                Remarks
              </p>
              <p className={cn('mt-1 text-[13px]', prod.body)}>{requisition.remarks}</p>
            </div>
          ) : null}

          <section>
            <div className="mb-2 flex items-center gap-2">
              <FileText className="h-4 w-4 text-gray-400" strokeWidth={2} aria-hidden="true" />
              <h3 className={cn('text-[13px] font-black', prod.ink)}>Requested items</h3>
              <span className="ml-auto text-xs text-gray-400">
                {requisition.lines.length} items
              </span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full min-w-[440px] divide-y divide-gray-50 text-[11px]">
                <thead className="bg-gray-50">
                  <tr className="text-left text-[10px] font-black tracking-widest text-gray-400 uppercase">
                    <th className="px-3 py-3">Item</th>
                    <th className="px-3 py-3 text-right">Requested</th>
                    <th className="px-3 py-3 text-right">Approved</th>
                    <th className="px-3 py-3">Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {requisition.lines.map((line) => (
                    <tr key={line.id}>
                      <td className="px-3 py-3">
                        <span className={cn('block font-bold', prod.ink)}>{line.itemName}</span>
                        <span className="block font-mono text-[10px] text-gray-400">
                          {line.identifier}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-right font-bold text-gray-900 tabular-nums">
                        {line.quantityRequested} {line.unitOfMeasure}
                      </td>
                      <td className="px-3 py-3 text-right text-gray-600 tabular-nums">
                        {line.quantityApproved === null
                          ? '—'
                          : `${line.quantityApproved} ${line.unitOfMeasure}`}
                      </td>
                      <td className="px-3 py-3 text-[10px] text-gray-400">
                        {line.remarks ?? '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h3 className={cn('mb-3 text-[13px] font-black', prod.ink)}>Workflow</h3>
            <ol className="space-y-3">
              {requisition.events.map((event) => (
                <li key={`${event.label}-${event.at}`} className="flex gap-3">
                  <span className="flex w-3 shrink-0 justify-center pt-1.5">
                    <span className="h-2 w-2 rounded-full bg-gray-300" />
                  </span>
                  <div className="min-w-0">
                    <p className={cn('text-[12px] font-bold', prod.ink)}>
                      {event.label} · <span className="font-normal text-gray-500">{event.at}</span>
                    </p>
                    <p className="text-[11px] text-gray-500">{event.by}</p>
                    <p className="text-[11px] text-gray-400">{event.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="flex gap-2 border-t border-slate-200 px-4 py-3 sm:px-5">
          {nextAction ? (
            <button
              type="button"
              onClick={() => onAction(nextAction)}
              className="flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-[#243062] px-4 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#1b2450]"
            >
              {nextAction}
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => onAction('Print')}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border border-gray-200 px-3 text-xs font-bold text-gray-600 transition-colors hover:bg-gray-50"
          >
            <Printer className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            Print
          </button>
        </div>
      </aside>
    </div>
  )
}

export function RequisitionsScreen({ nav }: { nav: DemoNav }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<RequisitionFilter>('PENDING')
  const [showFilters, setShowFilters] = useState(false)
  const [page, setPage] = useState(1)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [notice, setNotice] = useState<Notice | null>(null)

  useEffect(() => {
    if (!selectedId) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedId(null)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [selectedId])

  const rows = useMemo(() => {
    const term = query.trim().toLowerCase()
    return requisitions.filter((requisition) => {
      if (status !== 'ALL' && requisition.status !== status) return false
      if (!term) return true
      return [requisition.identifier, requisition.department, requisition.purpose]
        .join(' ')
        .toLowerCase()
        .includes(term)
    })
  }, [query, status])

  const pages = Math.max(1, Math.ceil(rows.length / REQUISITION_PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = rows.slice(
    (current - 1) * REQUISITION_PAGE_SIZE,
    current * REQUISITION_PAGE_SIZE,
  )
  const from = rows.length === 0 ? 0 : (current - 1) * REQUISITION_PAGE_SIZE + 1
  const to = Math.min(current * REQUISITION_PAGE_SIZE, rows.length)
  const selected = requisitions.find((requisition) => requisition.id === selectedId) ?? null
  const hold = (action: string, reference?: string) => setNotice({ action, reference })

  return (
    <div
      className={cn(
        'mx-auto max-w-7xl min-h-[100dvh] space-y-4 p-4 pb-24 sm:space-y-6 sm:p-6 md:pb-6',
        prod.font,
      )}
    >
      <div className="flex flex-col items-stretch justify-between gap-3 md:flex-row md:items-center">
        <div className="flex w-full items-center gap-2 md:w-96 md:shrink md:min-w-0">
          <div className="relative min-w-0 flex-1">
            <Search
              className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              strokeWidth={2}
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setPage(1)
              }}
              placeholder="Search by Requisition #, Department, or Purpose..."
              aria-label="Search requisitions"
              className="h-10 min-h-[40px] w-full rounded-xl border border-slate-200 bg-white pr-4 pl-9 text-[13px] font-medium outline-none transition-all placeholder:text-slate-400 focus:border-slate-300 focus:ring-2 focus:ring-slate-900/5"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowFilters((open) => !open)}
            title="Toggle filters"
            aria-label={showFilters ? 'Hide filters' : 'Show filters'}
            aria-expanded={showFilters}
            className={cn(
              'inline-flex h-10 min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl border transition-colors md:hidden',
              showFilters
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
            )}
          >
            {showFilters ? (
              <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Settings2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>

        <div
          className={cn(
            'w-full flex-col items-stretch gap-3 md:flex md:w-auto md:flex-1 md:flex-row md:items-center md:justify-end md:min-w-0',
            showFilters ? 'flex' : 'hidden',
            'md:flex',
          )}
        >
          <div className="flex shrink-0 items-center gap-2 overflow-x-auto py-1 no-scrollbar">
            <Filter
              className="hidden h-4 w-4 shrink-0 text-slate-400 md:block"
              strokeWidth={2}
              aria-hidden="true"
            />
            {REQUISITION_FILTERS.map((filter) => {
              const active = status === filter.value
              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => {
                    setStatus(filter.value)
                    setPage(1)
                  }}
                  aria-pressed={active}
                  className={cn(
                    'inline-flex min-h-[32px] shrink-0 items-center rounded-full border px-2 py-1 text-[10px] font-semibold whitespace-nowrap transition-all sm:min-h-[44px] sm:px-4 sm:py-2 sm:text-xs',
                    active
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300',
                  )}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
          <button
            type="button"
            onClick={() => nav('requisition-create')}
            className="flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#243062] px-4 text-[10px] font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#1b2450] md:w-auto"
          >
            <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            New Requisition
          </button>
        </div>
      </div>

      {notice && !selected ? (
        <HeldBackNotice notice={notice} onDismiss={() => setNotice(null)} />
      ) : null}

      <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
        <div className="overflow-x-auto no-scrollbar">
          <table className="min-w-full divide-y divide-gray-50">
            <thead className="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  className="px-3 py-3 text-left text-[10px] font-black tracking-widest text-gray-400 uppercase"
                >
                  Requisition
                </th>
                <th
                  scope="col"
                  className="px-3 py-3 text-left text-[10px] font-black tracking-widest text-gray-400 uppercase"
                >
                  Type
                </th>
                <th
                  scope="col"
                  className="px-3 py-3 text-left text-[10px] font-black tracking-widest text-gray-400 uppercase"
                >
                  Dept &amp; Requester
                </th>
                <th
                  scope="col"
                  className="px-3 py-3 text-left text-[10px] font-black tracking-widest text-gray-400 uppercase"
                >
                  Purpose
                </th>
                <th
                  scope="col"
                  className="px-3 py-3 text-left text-[10px] font-black tracking-widest text-gray-400 uppercase"
                >
                  Items
                </th>
                <th
                  scope="col"
                  className="px-3 py-3 text-left text-[10px] font-black tracking-widest text-gray-400 uppercase"
                >
                  Status
                </th>
                <th
                  scope="col"
                  className="px-3 py-3 text-left text-[10px] font-black tracking-widest text-gray-400 uppercase"
                >
                  Date
                </th>
                <th scope="col" className="relative px-3 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 bg-white">
              {visible.length > 0 ? (
                visible.map((requisition) => (
                  <tr
                    key={requisition.id}
                    className="group transition-colors hover:bg-gray-50/50"
                  >
                    <td className="px-3 py-4 whitespace-nowrap">
                      <div className="text-sm font-black text-gray-900 transition-colors group-hover:text-indigo-600">
                        {requisition.identifier}
                      </div>
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap">
                      <TypeBadge type={requisition.requisitionType} />
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap">
                      <div className="text-sm font-bold text-gray-900">{requisition.department}</div>
                      <div className="text-xs text-gray-400">{requisition.requestedBy}</div>
                    </td>
                    <td className="px-3 py-4">
                      <div className="max-w-xs truncate text-sm text-gray-600">
                        {requisition.purpose}
                      </div>
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {requisition.lines.length} items
                      </div>
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap">
                      <StatusBadge status={requisition.status} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(requisition.requestedAt)}
                    </td>
                    <td className="px-3 py-4 text-right text-sm font-medium whitespace-nowrap">
                      <div className="flex items-center justify-end space-x-3 opacity-0 transition-opacity group-hover:opacity-100">
                        <button
                          type="button"
                          onClick={() => nav('requisition-create', requisition.id)}
                          title="Clone Requisition"
                          aria-label={`Clone ${requisition.identifier}`}
                          className="inline-flex items-center text-gray-400 transition-all hover:scale-110 hover:text-blue-600"
                        >
                          <Copy className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedId(requisition.id)}
                          title="View Requisition"
                          aria-label={`View ${requisition.identifier}`}
                          className="inline-flex items-center text-gray-400 transition-all hover:scale-110 hover:text-indigo-600"
                        >
                          <Eye className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="px-3 py-20 text-center">
                    <div className="flex flex-col items-center">
                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-50">
                        <Search className="h-8 w-8 text-gray-200" strokeWidth={2} aria-hidden="true" />
                      </div>
                      <p className="text-xs font-black tracking-widest text-gray-500 uppercase">
                        No requisitions found
                      </p>
                      {query ? (
                        <p className="mt-1 text-sm text-gray-400">Try adjusting your search criteria</p>
                      ) : null}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <TablePagination
          page={current}
          pageCount={pages}
          from={from}
          to={to}
          total={rows.length}
          onPageChange={setPage}
        />
      </div>

      <div className="space-y-3 md:hidden">
        {visible.length > 0 ? (
          visible.map((requisition) => (
            <div
              key={requisition.id}
              className="space-y-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-black text-gray-900">{requisition.identifier}</p>
                  <p className="truncate text-xs text-gray-400">
                    {requisition.department} · {requisition.requestedBy}
                  </p>
                </div>
                <StatusBadge status={requisition.status} />
              </div>
              <div className="flex items-center justify-between gap-2">
                <TypeBadge type={requisition.requisitionType} />
                <span className="text-sm font-medium text-gray-900">
                  {requisition.lines.length} items
                </span>
              </div>
              <div className="truncate text-sm text-gray-600">{requisition.purpose}</div>
              <div className="flex items-center justify-between gap-2 border-t border-gray-100 pt-1">
                <span className="text-xs text-gray-400">
                  {formatDate(requisition.requestedAt)}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => nav('requisition-create', requisition.id)}
                    title="Clone Requisition"
                    aria-label={`Clone ${requisition.identifier}`}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 rounded-lg bg-gray-100 px-3 text-xs font-semibold text-gray-600 transition-all hover:bg-gray-200"
                  >
                    <Copy className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    Clone
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedId(requisition.id)}
                    title="View Requisition"
                    aria-label={`View ${requisition.identifier}`}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 rounded-lg bg-indigo-50 px-3 text-xs font-semibold text-indigo-600 transition-all hover:bg-indigo-100"
                  >
                    <Eye className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    View
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-16 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-50">
              <Search className="h-6 w-6 text-gray-200" strokeWidth={2} aria-hidden="true" />
            </div>
            <p className="text-xs font-black tracking-widest text-gray-500 uppercase">
              No requisitions found
            </p>
            {query ? (
              <p className="mt-1 text-sm text-gray-400">Try adjusting your search criteria</p>
            ) : null}
          </div>
        )}
        <TablePagination
          page={current}
          pageCount={pages}
          from={from}
          to={to}
          total={rows.length}
          onPageChange={setPage}
        />
      </div>

      {selected ? (
        <RequisitionDetail
          requisition={selected}
          notice={notice}
          onDismissNotice={() => setNotice(null)}
          onAction={(action) => hold(action, selected.identifier)}
          onClose={() => setSelectedId(null)}
        />
      ) : null}
    </div>
  )
}
