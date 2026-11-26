'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Check,
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet,
  FileText,
  LayoutGrid,
  Pencil,
  Search,
  Settings2,
  X,
} from 'lucide-react'
import { TablePagination } from '@/components/emr/data-table'
import { prod } from '@/components/demo/ui'
import { AdvancedSettingsDrawer } from '@/components/demo/screens/service-fees-settings'
import { cn } from '@/lib/utils'
import {
  SERVICE_CATEGORIES,
  billingLabel,
  categoryLabel,
  serviceFeeItems,
  serviceMoney,
  type BillingType,
  type ServiceCategory,
  type ServiceFeeItem,
} from '@/lib/data/demo-service-fees'

const HELD = 'This is outside this preview — nothing was saved and no service fee changed.'
const PAGE_SIZE = 20
const SECTION = 'text-[10px] font-bold tracking-wider text-slate-400 uppercase'
const CELL = 'border-b border-[#f1f5f9] px-3 py-2.5 text-[11px]'
const FIELD = 'h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-xs outline-none focus:border-blue-500'

const BILLING_TONES: Record<BillingType, string> = {
  FLAT_FEE: 'bg-gray-100 text-gray-600',
  PER_HOUR: 'bg-blue-50 text-blue-700',
  PER_DAY: 'bg-green-50 text-green-700',
  PER_UNIT: 'bg-purple-50 text-purple-700',
  PER_KM: 'bg-orange-50 text-orange-700',
}

type PriceDraft = { standard: string; lab: string; nhis: string }

function standardLabel(amount: number | null | undefined) {
  return amount == null ? '₦0.00' : serviceMoney(amount)
}

function nhisTone(amount: number | null) {
  if (amount == null) return 'text-gray-400'
  return amount === 0 ? 'text-emerald-600' : 'text-purple-600'
}

function priceDraft(item: ServiceFeeItem): PriceDraft {
  return {
    standard: String(item.standardAmount),
    lab: item.labAmount == null ? '' : String(item.labAmount),
    nhis: item.nhisPrice == null ? '' : String(item.nhisPrice),
  }
}

function PriceInput({
  value,
  onChange,
  label,
}: {
  value: string
  onChange: (value: string) => void
  label: string
}) {
  return (
    <label className="flex h-10 min-w-0 items-center gap-1 rounded-lg border border-gray-200 bg-white px-2 focus-within:border-blue-500">
      <span className="shrink-0 text-[10px] font-bold text-gray-400">₦</span>
      <input
        type="number"
        min="0"
        step="0.01"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={label}
        className="min-w-0 flex-1 bg-transparent text-[11px] font-semibold text-gray-800 outline-none"
      />
    </label>
  )
}

function ServiceFeesNotice({ text, onDismiss }: { text: string; onDismiss: () => void }) {
  return (
    <div
      role="status"
      className={cn(
        'fixed top-20 right-4 z-[120] w-[min(440px,calc(100vw-2rem))] rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 shadow-lg',
        prod.font,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="text-[11px] leading-relaxed text-slate-600">{text} {HELD}</span>
        <button
          type="button"
          onClick={onDismiss}
          className="shrink-0 text-[11px] font-bold text-[#243062]"
        >
          Dismiss
        </button>
      </div>
    </div>
  )
}

export function ServiceFeesScreen() {
  const [term, setTerm] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<ServiceCategory | ''>('')
  const [railCollapsed, setRailCollapsed] = useState(false)
  const [page, setPage] = useState(1)
  const [editingId, setEditingId] = useState('')
  const [drafts, setDrafts] = useState<Record<string, PriceDraft>>({})
  const [settingsService, setSettingsService] = useState<ServiceFeeItem | null>(null)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    const timer = window.setTimeout(() => setSearch(term), 300)
    return () => window.clearTimeout(timer)
  }, [term])

  useEffect(() => setPage(1), [category, search])

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase()
    return serviceFeeItems.filter((item) => {
      if (category && item.category !== category) return false
      if (!query) return true
      return `${item.name} ${item.code} ${categoryLabel(item.category)}`.toLowerCase().includes(query)
    })
  }, [category, search])

  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
  const current = Math.min(page, pageCount)
  const visible = rows.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)
  const hasFilters = Boolean(term.trim() || category)

  const notify = (text: string) => setNotice(text)

  const clearFilters = () => {
    setTerm('')
    setSearch('')
    setCategory('')
    setPage(1)
  }

  const startEdit = (item: ServiceFeeItem) => {
    setEditingId(item.id)
    setDrafts((prev) => ({ ...prev, [item.id]: priceDraft(item) }))
  }

  const updateDraft = (id: string, patch: Partial<PriceDraft>) => {
    setDrafts((prev) => ({
      ...prev,
      [id]: { ...(prev[id] ?? { standard: '', lab: '', nhis: '' }), ...patch },
    }))
  }

  const savePrices = () => {
    notify('Saving service prices')
    setEditingId('')
  }

  const actionButton =
    'inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white px-2.5 text-[10px] font-bold text-slate-600 hover:bg-gray-50'

  return (
    <div className={cn('flex h-full min-h-0 flex-col gap-4 p-4 pb-24 md:p-6 md:pb-8', prod.font)}>
      <div className="flex min-h-0 flex-1 flex-col gap-4 md:flex-row">
        <aside
          className={cn(
            'flex w-full shrink-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-[width] duration-200',
            railCollapsed ? 'md:w-12' : 'md:w-44',
          )}
        >
          <div className="flex min-h-[52px] items-center justify-between gap-1 border-b border-gray-100 px-2">
            {!railCollapsed ? <span className={cn(SECTION, 'min-w-0 truncate')}>Category</span> : null}
            <button
              type="button"
              onClick={() => setRailCollapsed((collapsed) => !collapsed)}
              aria-label={railCollapsed ? 'Expand categories' : 'Collapse categories'}
              aria-expanded={!railCollapsed}
              title={railCollapsed ? 'Expand categories' : 'Collapse categories'}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100"
            >
              {railCollapsed
                ? <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                : <ChevronLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />}
            </button>
          </div>
          <div className="flex gap-1.5 overflow-x-auto p-2 md:flex-col md:overflow-y-auto">
            <button
              type="button"
              onClick={() => setCategory('')}
              aria-current={!category ? 'true' : undefined}
              className={cn(
                'inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl px-2.5 text-[10px] font-bold whitespace-nowrap',
                !category ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-gray-100',
                railCollapsed && 'md:justify-center md:px-0',
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>All</span>
            </button>
            {SERVICE_CATEGORIES.map((entry) => {
              const active = category === entry
              return (
                <button
                  key={entry}
                  type="button"
                  onClick={() => setCategory(entry)}
                  aria-current={active ? 'true' : undefined}
                  title={categoryLabel(entry)}
                  className={cn(
                    'inline-flex min-h-[44px] shrink-0 items-center rounded-xl px-2.5 text-[10px] font-bold whitespace-nowrap',
                    active ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-gray-100',
                    railCollapsed && 'md:justify-center md:px-0',
                  )}
                >
                  <span className={cn(railCollapsed ? 'block' : 'hidden')}>{entry.slice(0, 3)}</span>
                  <span className={cn(railCollapsed ? 'hidden' : 'block')}>{categoryLabel(entry)}</span>
                </button>
              )
            })}
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:w-80">
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" strokeWidth={2} aria-hidden="true" />
              <input
                type="text"
                value={term}
                onChange={(event) => setTerm(event.target.value)}
                placeholder="Search services..."
                aria-label="Search services"
                className={cn(FIELD, 'pl-9')}
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {hasFilters ? (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-gray-200 bg-white px-3 text-[11px] font-bold text-slate-500"
                >
                  Clear filters
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => notify('Exporting service fees as Excel')}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 text-[11px] font-bold text-emerald-700"
                aria-label="Export as Excel"
              >
                <FileSpreadsheet className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                <span className="hidden sm:inline">Excel</span>
              </button>
              <button
                type="button"
                onClick={() => notify('Exporting service fees as PDF')}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 text-[11px] font-bold text-red-600"
                aria-label="Export as PDF"
              >
                <FileText className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                <span className="hidden sm:inline">PDF</span>
              </button>
            </div>
          </div>

          <div className="hidden min-w-0 overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm md:block">
            <table className="w-full min-w-[1020px] table-fixed border-collapse">
              <colgroup>
                <col className="w-10" />
                <col className="w-[210px]" />
                <col className="w-[120px]" />
                <col className="w-[110px]" />
                <col className="w-[130px]" />
                <col className="w-[130px]" />
                <col className="w-[120px]" />
                <col className="w-[190px]" />
              </colgroup>
              <thead className="bg-gray-50/70">
                <tr>
                  {[
                    { label: '#', align: 'text-center' },
                    { label: 'Service', align: 'text-left' },
                    { label: 'Category', align: 'text-left' },
                    { label: 'Billing', align: 'text-left' },
                    { label: 'Standard Price', align: 'text-right' },
                    { label: 'Lab-to-Lab', align: 'text-right' },
                    { label: 'NHIS Price', align: 'text-right' },
                    { label: 'Action', align: 'text-right' },
                  ].map((heading) => (
                    <th
                      key={heading.label}
                      scope="col"
                      className={cn(CELL, 'bg-gray-50/70 text-[9px] font-semibold tracking-wider text-gray-400 uppercase whitespace-nowrap', heading.align)}
                    >
                      {heading.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.length ? visible.map((item, index) => {
                  const editing = editingId === item.id
                  const draft = drafts[item.id]
                  const labRate = item.category === 'LABORATORY' || item.category === 'RADIOLOGY'
                  return (
                    <tr key={item.id} className="hover:bg-gray-50/50">
                      <td className={cn(CELL, 'text-center text-gray-400 tabular-nums')}>
                        {(current - 1) * PAGE_SIZE + index + 1}
                      </td>
                      <td className={cn(CELL, 'max-w-0')}>
                        <p className="truncate font-bold text-gray-900" title={item.name}>{item.name}</p>
                        <p className="mt-0.5 font-mono text-[9px] text-gray-400">{item.code}</p>
                      </td>
                      <td className={CELL}>
                        <span className={cn('inline-flex rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-semibold uppercase whitespace-nowrap text-gray-600')}>
                          {categoryLabel(item.category)}
                        </span>
                      </td>
                      <td className={CELL}>
                        <span className={cn('inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase whitespace-nowrap', BILLING_TONES[item.billingType])}>
                          {billingLabel(item.billingType)}
                        </span>
                      </td>
                      <td className={cn(CELL, 'text-right font-semibold tabular-nums text-green-600')}>
                        {editing && draft ? (
                          <div className="ml-auto w-[110px]">
                            <PriceInput value={draft.standard} onChange={(value) => updateDraft(item.id, { standard: value })} label={`Standard price for ${item.name}`} />
                          </div>
                        ) : standardLabel(item.standardAmount)}
                      </td>
                      <td className={cn(CELL, 'text-right font-semibold tabular-nums')}>
                        {editing && draft ? (
                          <div className="ml-auto w-[110px]">
                            <PriceInput value={draft.lab} onChange={(value) => updateDraft(item.id, { lab: value })} label={`Lab-to-lab price for ${item.name}`} />
                          </div>
                        ) : labRate ? (
                          <span className="font-bold text-orange-600">{serviceMoney(item.labAmount)}</span>
                        ) : (
                          <span className="text-[10px] font-semibold uppercase text-gray-400">N/A</span>
                        )}
                      </td>
                      <td className={cn(CELL, 'text-right font-semibold tabular-nums')}>
                        {editing && draft ? (
                          <div className="ml-auto w-[110px]">
                            <PriceInput value={draft.nhis} onChange={(value) => updateDraft(item.id, { nhis: value })} label={`NHIS price for ${item.name}`} />
                          </div>
                        ) : (
                          <span className={cn(nhisTone(item.nhisPrice))}>{serviceMoney(item.nhisPrice)}</span>
                        )}
                      </td>
                      <td className={cn(CELL, 'text-right')}>
                        <div className="flex items-center justify-end gap-1">
                          {editing ? (
                            <>
                              <button
                                type="button"
                                onClick={savePrices}
                                className="inline-flex min-h-[44px] items-center gap-1 rounded-xl px-2 text-[10px] font-bold text-green-600 hover:bg-green-50"
                                aria-label={`Save prices for ${item.name}`}
                              >
                                <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Save
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingId('')}
                                className="inline-flex min-h-[44px] items-center gap-1 rounded-xl px-2 text-[10px] font-bold text-gray-500 hover:bg-gray-100"
                                aria-label={`Cancel editing ${item.name}`}
                              >
                                <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Cancel
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => setSettingsService(item)}
                                className={actionButton}
                                aria-label={`Advanced settings for ${item.name}`}
                              >
                                <Settings2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Advanced Settings
                              </button>
                              <button
                                type="button"
                                onClick={() => startEdit(item)}
                                className={actionButton}
                                aria-label={`Edit prices for ${item.name}`}
                              >
                                <Pencil className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Edit Prices
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                }) : (
                  <tr>
                    <td colSpan={8} className="px-4 py-16 text-center text-[12px] text-gray-400">No service items found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="min-w-0 space-y-3 md:hidden">
            {visible.length ? visible.map((item, index) => {
              const editing = editingId === item.id
              const draft = drafts[item.id]
              const labRate = item.category === 'LABORATORY' || item.category === 'RADIOLOGY'
              const priceCells = [
                { key: 'standard', label: 'Standard', value: standardLabel(item.standardAmount), tone: 'text-green-600' },
                {
                  key: 'lab',
                  label: 'Lab-to-Lab',
                  value: labRate ? serviceMoney(item.labAmount) : 'N/A',
                  tone: labRate ? 'text-orange-600' : 'text-gray-400 uppercase',
                },
                { key: 'nhis', label: 'NHIS', value: serviceMoney(item.nhisPrice), tone: nhisTone(item.nhisPrice) },
              ] as const
              return (
                <div key={item.id} className="rounded-2xl border border-gray-200 bg-white p-3.5 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-bold text-gray-900">{item.name}</p>
                      <p className="mt-0.5 font-mono text-[10px] text-gray-400">{item.code}</p>
                    </div>
                    <span className="shrink-0 text-[10px] font-semibold text-gray-400 tabular-nums">
                      #{(current - 1) * PAGE_SIZE + index + 1}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span className={cn('rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-gray-600')}>
                      {categoryLabel(item.category)}
                    </span>
                    <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase', BILLING_TONES[item.billingType])}>
                      {billingLabel(item.billingType)}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-gray-50 p-2.5">
                    {priceCells.map((cell) => (
                      <div key={cell.key} className="min-w-0">
                        <p className="truncate text-[9px] font-bold tracking-wide text-gray-400 uppercase">{cell.label}</p>
                        {editing && draft ? (
                          <div className="mt-1">
                            <PriceInput
                              value={draft[cell.key]}
                              onChange={(value) => updateDraft(item.id, { [cell.key]: value } as Partial<PriceDraft>)}
                              label={`${cell.label} price for ${item.name}`}
                            />
                          </div>
                        ) : (
                          <p className={cn('mt-1 truncate text-[11px] font-bold tabular-nums', cell.tone)}>{cell.value}</p>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
                    {editing ? (
                      <>
                        <button
                          type="button"
                          onClick={savePrices}
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-xl bg-green-50 px-3 text-[10px] font-bold text-green-700"
                          aria-label={`Save prices for ${item.name}`}
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId('')}
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-xl bg-gray-100 px-3 text-[10px] font-bold text-gray-600"
                          aria-label={`Cancel editing ${item.name}`}
                        >
                          <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => setSettingsService(item)}
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-xl border border-gray-200 px-3 text-[10px] font-bold text-slate-600"
                          aria-label={`Advanced settings for ${item.name}`}
                        >
                          <Settings2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Advanced Settings
                        </button>
                        <button
                          type="button"
                          onClick={() => startEdit(item)}
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-xl border border-gray-200 px-3 text-[10px] font-bold text-slate-600"
                          aria-label={`Edit prices for ${item.name}`}
                        >
                          <Pencil className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Edit Prices
                        </button>
                      </>
                    )}
                  </div>
                </div>
              )
            }) : (
              <div className="rounded-2xl border border-gray-200 bg-white px-4 py-16 text-center text-[12px] text-gray-400">
                No service items found.
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
            <TablePagination
              page={current}
              pageCount={pageCount}
              from={rows.length === 0 ? 0 : (current - 1) * PAGE_SIZE + 1}
              to={Math.min(current * PAGE_SIZE, rows.length)}
              total={rows.length}
              onPageChange={setPage}
            />
          </div>
        </div>
      </div>

      {settingsService ? (
        <AdvancedSettingsDrawer
          open
          service={settingsService}
          onClose={() => setSettingsService(null)}
          onNotice={notify}
        />
      ) : null}
      {notice ? <ServiceFeesNotice text={notice} onDismiss={() => setNotice('')} /> : null}
    </div>
  )
}
