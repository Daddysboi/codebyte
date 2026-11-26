'use client'

import { useMemo, useState } from 'react'
import { Eye, FileText, Filter, Plus, Search, Settings2, X, XCircle } from 'lucide-react'
import type { DemoNav } from '@/components/demo/screens/clinical'
import { TablePagination } from '@/components/emr/data-table'
import { prod } from '@/components/demo/ui'
import { cn } from '@/lib/utils'
import {
  PROCUREMENT_FILTERS,
  PROCUREMENT_PAGE_SIZE,
  formatAmount,
  formatProcurementDate,
  procurements,
  type Procurement,
  type ProcurementFilter,
  type ProcurementStatus,
} from '@/lib/data/demo-procurement'

function statusTone(status: ProcurementStatus) {
  if (status === 'COMPLETED') return 'bg-green-100 text-green-700'
  if (status === 'APPROVED') return 'bg-blue-100 text-blue-700'
  if (status === 'CANCELLED' || status === 'REJECTED') return 'bg-red-100 text-red-700'
  return 'bg-amber-100 text-amber-700'
}

function StatusBadge({ status }: { status: ProcurementStatus }) {
  return (
    <span className={cn('rounded-lg px-2.5 py-1 text-[10px] font-black uppercase', statusTone(status))}>
      {status}
    </span>
  )
}

function HeldBackNotice({ action, onDismiss }: { action: string; onDismiss: () => void }) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-600">
      <span>
        {action} is outside this preview. Voiding a procurement changes the facility record, so the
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

function FromRequisition({ procurement }: { procurement: Procurement }) {
  if (!procurement.requisitionIdentifier) {
    return <span className="text-sm text-gray-400 italic">No requisition</span>
  }
  return (
    <div className="min-w-0">
      <div className="text-sm font-medium text-gray-900">{procurement.requisitionIdentifier}</div>
      <div className="truncate text-[10px] text-gray-400">{procurement.department || 'N/A'}</div>
    </div>
  )
}

export function ProcurementsScreen({ nav }: { nav: DemoNav }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<ProcurementFilter>('PENDING')
  const [page, setPage] = useState(1)
  const [showFilters, setShowFilters] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)

  const rows = useMemo(() => {
    const term = query.trim().toLowerCase()
    return procurements.filter((procurement) => {
      if (status !== 'ALL' && procurement.procurementStatus !== status) return false
      if (!term) return true
      return [procurement.identifier, procurement.requisitionIdentifier, procurement.department]
        .join(' ')
        .toLowerCase()
        .includes(term)
    })
  }, [query, status])

  const pages = Math.max(1, Math.ceil(rows.length / PROCUREMENT_PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = rows.slice(
    (current - 1) * PROCUREMENT_PAGE_SIZE,
    current * PROCUREMENT_PAGE_SIZE,
  )
  const from = rows.length === 0 ? 0 : (current - 1) * PROCUREMENT_PAGE_SIZE + 1
  const to = Math.min(current * PROCUREMENT_PAGE_SIZE, rows.length)
  const canVoid = (entry: Procurement) =>
    entry.procurementStatus === 'PENDING' || entry.procurementStatus === 'APPROVED'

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
              placeholder="Search by Procurement #, Requisition #, or Department..."
              aria-label="Search procurements"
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
            {PROCUREMENT_FILTERS.map((filter) => {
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
            onClick={() => nav('procurement-create')}
            className="flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#243062] px-4 text-[10px] font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#1b2450] md:w-auto"
          >
            <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            New Procurement
          </button>
        </div>
      </div>

      {notice ? <HeldBackNotice action={notice} onDismiss={() => setNotice(null)} /> : null}

      <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
        <div className="overflow-x-auto no-scrollbar">
          <table className="min-w-full divide-y divide-gray-50">
            <thead className="bg-gray-50">
              <tr>
                {['Procurement #', 'LPO #', 'From Requisition', 'Items', 'Total Amount', 'Status', 'Date'].map(
                  (heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className="px-3 py-3 text-left text-[10px] font-black tracking-widest text-gray-400 uppercase"
                    >
                      {heading}
                    </th>
                  ),
                )}
                <th scope="col" className="relative px-3 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 bg-white">
              {visible.length > 0 ? (
                visible.map((procurement) => (
                  <tr
                    key={procurement.id}
                    className="group transition-colors hover:bg-gray-50/50"
                  >
                    <td className="px-3 py-4 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => nav('procurement-detail', procurement.id)}
                        className="text-sm font-black text-gray-900 transition-colors hover:text-indigo-600"
                      >
                        {procurement.identifier}
                      </button>
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap">
                      {procurement.lpoNumber ? (
                        <span className="rounded-md border border-violet-200 bg-violet-100 px-2 py-1 text-[10px] font-black text-violet-700 uppercase">
                          {procurement.lpoNumber}
                        </span>
                      ) : (
                        <span className="text-sm text-gray-400 italic">—</span>
                      )}
                    </td>
                    <td className="px-3 py-4">
                      <FromRequisition procurement={procurement} />
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-500">
                      {procurement.procurementItems.length} items
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {formatAmount(procurement.totalAmount, procurement.currency)}
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap">
                      <StatusBadge status={procurement.procurementStatus} />
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatProcurementDate(procurement.procurementDate)}
                    </td>
                    <td className="px-3 py-4 text-right text-sm font-medium whitespace-nowrap">
                      <div className="flex items-center justify-end space-x-3 opacity-0 transition-opacity group-hover:opacity-100">
                        <button
                          type="button"
                          onClick={() => nav('procurement-detail', procurement.id)}
                          title="View Details"
                          aria-label={`View ${procurement.identifier}`}
                          className="inline-flex items-center text-gray-400 transition-all hover:text-indigo-600"
                        >
                          <Eye className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                        </button>
                        {canVoid(procurement) ? (
                          <button
                            type="button"
                            onClick={() => setNotice(`Voiding ${procurement.identifier}`)}
                            title="Void Procurement"
                            aria-label={`Void ${procurement.identifier}`}
                            className="inline-flex items-center text-gray-400 transition-all hover:text-red-600"
                          >
                            <XCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                          </button>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="py-20 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-50">
                      <Search className="h-8 w-8 text-gray-200" strokeWidth={2} aria-hidden="true" />
                    </div>
                    <p className="mt-4 text-sm font-bold text-gray-900 uppercase">No procurements found</p>
                    {query ? (
                      <p className="mt-1 text-xs text-gray-400">Try adjusting your search criteria</p>
                    ) : null}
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
          visible.map((procurement) => (
            <div
              key={procurement.id}
              className="space-y-2.5 rounded-xl border border-gray-100 bg-white p-3 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <button
                    type="button"
                    onClick={() => nav('procurement-detail', procurement.id)}
                    className="text-sm font-black text-gray-900"
                  >
                    {procurement.identifier}
                  </button>
                  <p className="truncate text-xs text-gray-400">
                    {procurement.requisitionIdentifier
                      ? `${procurement.requisitionIdentifier} · ${procurement.department ?? 'N/A'}`
                      : 'No requisition'}
                  </p>
                </div>
                <StatusBadge status={procurement.procurementStatus} />
              </div>
              <div className="flex items-center justify-between gap-2">
                {procurement.lpoNumber ? (
                  <span className="rounded-md border border-violet-200 bg-violet-100 px-2 py-1 text-[10px] font-black text-violet-700 uppercase">
                    {procurement.lpoNumber}
                  </span>
                ) : (
                  <span className="text-xs text-gray-400 italic">No LPO</span>
                )}
                <span className="text-sm font-medium text-gray-900">
                  {procurement.procurementItems.length} items
                </span>
              </div>
              <p className="text-sm text-gray-600">
                {formatAmount(procurement.totalAmount, procurement.currency)}
              </p>
              <div className="flex items-center justify-between gap-2 border-t border-gray-100 pt-1">
                <span className="text-xs text-gray-400">
                  {formatProcurementDate(procurement.procurementDate)}
                </span>
                <div className="flex items-center gap-2">
                  {canVoid(procurement) ? (
                    <button
                      type="button"
                      onClick={() => setNotice(`Voiding ${procurement.identifier}`)}
                      className="inline-flex h-11 min-w-[44px] items-center gap-1.5 rounded-lg bg-red-50 px-3 text-xs font-semibold text-red-600 hover:bg-red-100"
                    >
                      <XCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      Void
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => nav('procurement-detail', procurement.id)}
                    className="inline-flex h-11 min-w-[44px] items-center gap-1.5 rounded-lg bg-indigo-50 px-3 text-xs font-semibold text-indigo-600 hover:bg-indigo-100"
                  >
                    <Eye className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    View
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-xl border border-dashed border-gray-200 bg-white p-10 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gray-50">
              <FileText className="h-6 w-6 text-gray-300" strokeWidth={2} aria-hidden="true" />
            </div>
            <p className="mt-3 text-sm font-bold text-gray-900 uppercase">No procurements found</p>
            {query ? (
              <p className="mt-1 text-xs text-gray-400">Try adjusting your search criteria</p>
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
    </div>
  )
}
