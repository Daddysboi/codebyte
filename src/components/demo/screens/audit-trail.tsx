'use client'

import { useEffect, useMemo, useState } from 'react'
import { Activity, ChevronRight, LayoutGrid, Search, X } from 'lucide-react'
import { TablePagination } from '@/components/emr/data-table'
import { prod } from '@/components/demo/ui'
import { cn } from '@/lib/utils'
import {
  ACTION_TONES,
  AUDIT_ACTIONS,
  AUDIT_ENTITIES,
  AUDIT_PAGE_SIZE,
  auditDescription,
  auditLogs,
  entityAbbreviation,
  entityLabel,
  formatAuditTimestamp,
  type AuditAction,
  type AuditEntity,
  type AuditLogEntry,
} from '@/lib/data/demo-audit'

type ActionFilter = AuditAction | 'ALL'

const card = 'rounded-2xl border border-slate-200 bg-white shadow-sm'
const sectionLabel = 'text-[10px] font-bold tracking-wider text-slate-400 uppercase'

function ActionBadge({ action }: { action: AuditAction }) {
  return (
    <span className={cn('inline-flex rounded-md px-2 py-0.5 text-[9px] font-bold tracking-wide whitespace-nowrap uppercase', ACTION_TONES[action])}>
      {action}
    </span>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-400">
        <Activity className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
      </span>
      <p className="mt-3 text-sm font-bold text-gray-900">No Logs Found</p>
      <p className="mt-1 text-xs text-gray-400">There are no audit log entries matching your current filters.</p>
    </div>
  )
}

export function AuditTrailScreen() {
  const [term, setTerm] = useState('')
  const [search, setSearch] = useState('')
  const [entity, setEntity] = useState<AuditEntity | ''>('')
  const [action, setAction] = useState<ActionFilter>('ALL')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [railCollapsed, setRailCollapsed] = useState(false)
  const [page, setPage] = useState(1)

  useEffect(() => {
    const timer = window.setTimeout(() => setSearch(term), 400)
    return () => window.clearTimeout(timer)
  }, [term])

  useEffect(() => setPage(1), [search, entity, action, from, to])

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase()
    return auditLogs.filter((entry) => {
      if (entity && entry.entityType !== entity) return false
      if (action !== 'ALL' && entry.action !== action) return false
      if (from && entry.at.slice(0, 10) < from) return false
      if (to && entry.at.slice(0, 10) > to) return false
      if (!query) return true
      return `${entry.user} ${entry.email}`.toLowerCase().includes(query)
    })
  }, [search, entity, action, from, to])

  const pageCount = Math.max(1, Math.ceil(rows.length / AUDIT_PAGE_SIZE))
  const current = Math.min(page, pageCount)
  const visible = rows.slice((current - 1) * AUDIT_PAGE_SIZE, current * AUDIT_PAGE_SIZE)
  const fromRow = rows.length ? (current - 1) * AUDIT_PAGE_SIZE + 1 : 0
  const toRow = Math.min(current * AUDIT_PAGE_SIZE, rows.length)
  const hasFilters = Boolean(term.trim() || entity || action !== 'ALL' || from || to)

  const clearFilters = () => {
    setTerm('')
    setSearch('')
    setEntity('')
    setAction('ALL')
    setFrom('')
    setTo('')
    setPage(1)
  }

  const columns: { key: keyof AuditLogEntry | 'sn'; label: string; width: string }[] = [
    { key: 'sn', label: 'SN', width: '40px' },
    { key: 'at', label: 'Timestamp', width: '180px' },
    { key: 'user', label: 'User', width: '160px' },
    { key: 'action', label: 'Action', width: '80px' },
    { key: 'entityType', label: 'Entity', width: '100px' },
    { key: 'description', label: 'Description', width: 'auto' },
    { key: 'ip', label: 'IP Address', width: '120px' },
  ]

  return (
    <div className={cn('p-4 sm:p-6 max-w-[120rem] mx-auto space-y-4 animate-in fade-in duration-700', prod.font)}>
      <div className="flex min-h-0 flex-col gap-4 lg:flex-row">
        <aside
          className={cn(
            'flex shrink-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-[width] duration-200',
            railCollapsed ? 'w-full lg:w-12' : 'w-full lg:w-44',
          )}
        >
          <div className="flex min-h-[52px] items-center justify-between gap-1 border-b border-gray-100 px-2">
            {!railCollapsed ? <span className={cn(sectionLabel, 'min-w-0 truncate')}>Entity Type</span> : null}
            <button
              type="button"
              onClick={() => setRailCollapsed((value) => !value)}
              title={railCollapsed ? 'Expand entity types' : 'Collapse entity types'}
              aria-label={railCollapsed ? 'Expand entity types' : 'Collapse entity types'}
              aria-expanded={!railCollapsed}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100"
            >
              <ChevronRight className={cn('h-4 w-4 transition-transform', !railCollapsed && 'rotate-90')} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
          <div className="flex flex-row gap-1 overflow-x-auto p-1.5 lg:flex-1 lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden">
            <button
              type="button"
              onClick={() => setEntity('')}
              title="All entities"
              className={cn(
                'flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl px-2.5 text-[11px] font-bold transition-colors',
                !entity ? 'bg-slate-900 text-white' : 'text-gray-600 hover:bg-gray-100',
                railCollapsed && 'lg:justify-center lg:px-0',
              )}
            >
              <LayoutGrid className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              {!railCollapsed ? <span>All</span> : null}
            </button>
            {AUDIT_ENTITIES.map((entry) => (
              <button
                key={entry}
                type="button"
                onClick={() => setEntity(entry)}
                title={entityLabel(entry)}
                className={cn(
                  'flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl px-2.5 text-[11px] font-semibold transition-colors',
                  entity === entry ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100',
                  railCollapsed && 'lg:justify-center lg:px-0',
                )}
              >
                <span className={cn('flex h-6 min-w-[28px] shrink-0 items-center justify-center rounded-md bg-slate-100 text-[9px] font-black text-slate-500', entity === entry && 'bg-blue-100 text-blue-700')}>
                  {entityAbbreviation(entry)}
                </span>
                {!railCollapsed ? <span className="whitespace-nowrap">{entityLabel(entry)}</span> : null}
              </button>
            ))}
          </div>
        </aside>

        <div className="min-w-0 flex-1 space-y-4">
          <div className={cn(card, 'p-3 sm:p-4')}>
            <div className="flex flex-col gap-3">
              <label className="relative flex h-10 w-full items-center sm:max-w-sm">
                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" strokeWidth={2} aria-hidden="true" />
                <input
                  value={term}
                  onChange={(event) => setTerm(event.target.value)}
                  placeholder="Search by user name or email..."
                  aria-label="Search by user name or email"
                  className="h-10 w-full rounded-xl border border-gray-200 bg-white pr-9 pl-9 text-xs font-medium outline-none focus:border-slate-400"
                />
                {term ? (
                  <button type="button" onClick={() => { setTerm(''); setSearch('') }} aria-label="Clear search" className="absolute top-1/2 right-2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-700">
                    <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  </button>
                ) : null}
              </label>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-[10px] font-bold tracking-wider text-gray-500 uppercase">Action:</span>
                {AUDIT_ACTIONS.map((entry) => (
                  <button
                    key={entry}
                    type="button"
                    onClick={() => setAction(entry)}
                    className={cn(
                      'min-h-[44px] rounded-full border px-3 text-[10px] font-bold tracking-wide uppercase',
                      action === entry ? 'border-[#243062] bg-[#243062] text-white' : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50',
                    )}
                  >
                    {entry}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setAction('ALL')}
                  className={cn(
                    'min-h-[44px] rounded-full border px-3 text-[10px] font-bold tracking-wide uppercase',
                    action === 'ALL' ? 'border-[#243062] bg-[#243062] text-white' : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50',
                  )}
                >
                  All
                </button>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <input
                  type="date"
                  value={from}
                  onChange={(event) => setFrom(event.target.value)}
                  aria-label="Start date"
                  className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-xs font-semibold text-slate-600 outline-none focus:border-slate-400 sm:w-[170px]"
                />
                <input
                  type="date"
                  value={to}
                  onChange={(event) => setTo(event.target.value)}
                  aria-label="End date"
                  className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-xs font-semibold text-slate-600 outline-none focus:border-slate-400 sm:w-[170px]"
                />
                {hasFilters ? (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3 text-[11px] font-bold text-gray-600 hover:bg-gray-50"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Clear
                  </button>
                ) : null}
              </div>
            </div>
          </div>

          <div className={cn(card, 'overflow-hidden')}>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full table-fixed border-collapse">
                <colgroup>
                  {columns.map((column) => <col key={column.key} style={{ width: column.width }} />)}
                </colgroup>
                <thead className="bg-gray-50/60">
                  <tr>
                    {columns.map((column) => (
                      <th key={column.key} scope="col" className="border-b border-gray-100 px-3 py-3 text-left text-[9px] font-bold tracking-wider text-gray-400 uppercase whitespace-nowrap">
                        {column.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {visible.length ? visible.map((entry, index) => (
                    <tr key={entry.id} className="hover:bg-gray-50/50">
                      <td className="border-b border-gray-50 px-3 py-3 text-[11px] font-bold text-gray-400 tabular-nums">{(current - 1) * AUDIT_PAGE_SIZE + index + 1}</td>
                      <td className="border-b border-gray-50 px-3 py-3 text-[11px] font-semibold whitespace-nowrap text-gray-700 tabular-nums">{formatAuditTimestamp(entry.at)}</td>
                      <td className="border-b border-gray-50 px-3 py-3">
                        <span className="block truncate text-[11px] font-bold text-gray-900">{entry.user}</span>
                        <span className="block truncate text-[10px] text-gray-400">{entry.email}</span>
                      </td>
                      <td className="border-b border-gray-50 px-3 py-3"><ActionBadge action={entry.action} /></td>
                      <td className="border-b border-gray-50 px-3 py-3 text-[11px] font-semibold text-gray-600">{entityLabel(entry.entityType)}</td>
                      <td className="border-b border-gray-50 px-3 py-3">
                        <span className="line-clamp-2 text-[11px] leading-relaxed text-gray-600">{auditDescription(entry)}</span>
                      </td>
                      <td className="border-b border-gray-50 px-3 py-3 font-mono text-[10px] text-gray-500">{entry.ip}</td>
                    </tr>
                  )) : (
                    <tr><td colSpan={columns.length}><EmptyState /></td></tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="space-y-3 p-3 md:hidden">
              {visible.length ? visible.map((entry, index) => (
                <div key={entry.id} className="rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-gray-900">
                        <span className="mr-1 text-gray-400">#{(current - 1) * AUDIT_PAGE_SIZE + index + 1}</span>
                        {entityLabel(entry.entityType)}
                      </p>
                      <p className="mt-0.5 truncate text-[10px] text-gray-400">{entry.user} · {entry.email}</p>
                    </div>
                    <ActionBadge action={entry.action} />
                  </div>
                  <p className="mt-2.5 text-[11px] leading-relaxed text-gray-600">{auditDescription(entry)}</p>
                  <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-gray-100 pt-2.5">
                    <span className="text-[10px] font-semibold text-gray-500">IP <span className="ml-1 font-mono text-gray-600">{entry.ip}</span></span>
                    <span className="text-right text-[10px] text-gray-400">{formatAuditTimestamp(entry.at)}</span>
                  </div>
                </div>
              )) : <EmptyState />}
            </div>

            {pageCount > 1 ? (
              <TablePagination
                page={current}
                pageCount={pageCount}
                from={fromRow}
                to={toRow}
                total={rows.length}
                onPageChange={setPage}
              />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
