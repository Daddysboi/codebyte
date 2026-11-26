'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  AlertCircle,
  BarChart3,
  ChevronDown,
  Edit2,
  Eye,
  Filter,
  Minus,
  Package,
  Plus,
  Search,
  Settings2,
  Trash2,
  TrendingUp,
  Warehouse,
  X,
  type LucideIcon,
} from 'lucide-react'
import { naira } from '@/lib/data/demo'
import {
  STORE_PAGE_SIZE,
  storeCategories,
  storeItems,
  storeStats,
  type StoreItem,
  type StoreStatus,
} from '@/lib/data/demo-store'
import { TablePagination } from '@/components/emr/data-table'
import type { DemoNav } from '@/components/demo/screens/clinical'

/* The store cupboard, built from the shipped store dashboard: four counters,
   status and category filters, an eight-column register and mobile item cards.
   Rows come from the synthetic book in lib/data/demo-store.ts.

   View Details is a read and opens the item record. The other menu actions
   write to the store, and a static build has nowhere to write to, so they say
   why they stop. */

type StatusFilter = 'ALL' | StoreStatus

const STATUS_TABS: { label: string; value: StatusFilter }[] = [
  { label: 'All Status', value: 'ALL' },
  { label: 'Active', value: 'ACTIVE' },
  { label: 'Inactive', value: 'INACTIVE' },
  { label: 'Discontinued', value: 'DISCONTINUED' },
]

const MENU_ACTIONS: { label: string; icon: LucideIcon; className: string }[] = [
  { label: 'View Details', icon: Eye, className: 'text-gray-700 hover:bg-blue-50 hover:text-blue-700' },
  { label: 'Edit Item', icon: Edit2, className: 'text-gray-700 hover:bg-blue-50 hover:text-blue-700' },
  { label: 'Add Stock', icon: Plus, className: 'font-medium text-green-700 hover:bg-green-50' },
  { label: 'Remove Stock', icon: Minus, className: 'font-medium text-orange-700 hover:bg-orange-50' },
  { label: 'Delete Item', icon: Trash2, className: 'font-semibold text-red-600 hover:bg-red-50' },
]

function stockTone(item: StoreItem) {
  if (item.quantity <= item.minStockLevel) return 'bg-red-100 text-red-700'
  if (item.quantity >= item.maxStockLevel) return 'bg-orange-100 text-orange-700'
  return 'bg-green-100 text-green-700'
}

function statusTone(status: StoreStatus) {
  if (status === 'ACTIVE') return 'bg-green-100 text-green-700'
  if (status === 'INACTIVE') return 'bg-yellow-100 text-yellow-700'
  return 'bg-red-100 text-red-700'
}

function RowActions({
  item,
  onAction,
}: {
  item: StoreItem
  onAction: (label: string, item: StoreItem) => void
}) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [position, setPosition] = useState({ top: 0, left: 0 })
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!open || !buttonRef.current) return
    const rect = buttonRef.current.getBoundingClientRect()
    const width = 200
    setPosition({
      top: rect.bottom + 8,
      left: Math.max(8, Math.min(rect.right - width, window.innerWidth - width - 8)),
    })
  }, [open])

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={`Actions for ${item.itemName}`}
        className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-gray-700 shadow-sm transition-all hover:bg-gray-50"
      >
        Select
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`}
          strokeWidth={2}
          aria-hidden="true"
        />
      </button>
      {mounted && open
        ? createPortal(
            <>
              <button
                type="button"
                aria-label="Close actions"
                onClick={() => setOpen(false)}
                className="fixed inset-0 z-40 cursor-default"
              />
              <div
                className="fixed z-50 w-[200px] divide-y divide-gray-100 rounded-lg border border-gray-100 bg-white py-1 shadow-xl"
                style={{ top: position.top, left: position.left }}
              >
                {MENU_ACTIONS.map((action) => {
                  const Icon = action.icon
                  return (
                    <button
                      key={action.label}
                      type="button"
                      onClick={() => {
                        setOpen(false)
                        onAction(action.label, item)
                      }}
                      className={`flex w-full items-center gap-2 px-3 py-2.5 text-left text-sm transition-colors ${action.className}`}
                    >
                      <Icon className="h-4 w-4 shrink-0 text-gray-400" strokeWidth={2} aria-hidden="true" />
                      {action.label}
                    </button>
                  )
                })}
              </div>
            </>,
            document.body,
          )
        : null}
    </>
  )
}

export function StoreScreen({ nav }: { nav: DemoNav }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<StatusFilter>('ALL')
  const [category, setCategory] = useState('ALL')
  const [showFilters, setShowFilters] = useState(false)
  const [page, setPage] = useState(1)
  const [notice, setNotice] = useState<string | null>(null)

  const rows = useMemo(() => {
    const term = query.trim().toLowerCase()
    return storeItems.filter((item) => {
      if (status !== 'ALL' && item.status !== status) return false
      if (category !== 'ALL' && item.category !== category) return false
      if (!term) return true
      return `${item.itemName} ${item.barcode} ${item.category}`.toLowerCase().includes(term)
    })
  }, [query, status, category])

  const pages = Math.max(1, Math.ceil(rows.length / STORE_PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = rows.slice((current - 1) * STORE_PAGE_SIZE, current * STORE_PAGE_SIZE)
  const firstOnPage = rows.length === 0 ? 0 : (current - 1) * STORE_PAGE_SIZE + 1
  const lastOnPage = Math.min(current * STORE_PAGE_SIZE, rows.length)

  const handleAction = (label: string, target: StoreItem) => {
    if (label === 'View Details') {
      nav('store-detail', target.id, target.itemName)
      return
    }
    setNotice(`${label} on ${target.itemName}`)
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 pb-24 sm:p-6 md:pb-6">
      <div className="-mx-3 flex gap-2.5 overflow-x-auto px-3 pb-1 md:mx-0 md:grid md:grid-cols-4 md:gap-4 md:px-0 no-scrollbar">
        {[
          { label: 'Total Items', value: String(storeStats.totalItems), icon: Warehouse, tint: 'border-blue-500 text-blue-500' },
          { label: 'Low Stock', value: String(storeStats.lowStockCount), icon: AlertCircle, tint: 'border-red-500 text-red-500' },
          { label: 'Over Stock', value: String(storeStats.overStockCount), icon: TrendingUp, tint: 'border-orange-500 text-orange-500' },
          { label: 'Total Value', value: naira(storeStats.totalValue), icon: BarChart3, tint: 'border-green-500 text-green-500' },
        ].map((card) => {
          const Icon = card.icon
          return (
            <div
              key={card.label}
              className={`flex min-w-[130px] shrink-0 items-center justify-between gap-2 rounded-lg border-l-4 bg-white p-3 shadow sm:min-w-[190px] md:min-w-0 md:shrink sm:p-6 ${card.tint}`}
            >
              <div className="min-w-0">
                <p className="text-[11px] text-gray-600 sm:text-sm">{card.label}</p>
                <p className="truncate text-xl font-bold text-gray-900 sm:text-3xl">{card.value}</p>
              </div>
              <Icon className="h-5 w-5 shrink-0 opacity-20 sm:h-8 sm:w-8" strokeWidth={2} aria-hidden="true" />
            </div>
          )
        })}
      </div>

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
              placeholder="Search by item name or category..."
              aria-label="Search store items by name or category"
              className="h-10 min-h-[40px] w-full rounded-xl border border-slate-200 bg-white pr-4 pl-9 text-[13px] font-medium outline-none transition-all placeholder:text-slate-400 focus:border-slate-300 focus:ring-2 focus:ring-slate-900/5"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowFilters((open) => !open)}
            aria-label={showFilters ? 'Hide filters' : 'Show filters'}
            aria-expanded={showFilters}
            className={`inline-flex h-10 min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl border transition-colors md:hidden ${
              showFilters
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {showFilters ? (
              <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Settings2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>

        <div
          className={`${
            showFilters ? 'flex' : 'hidden'
          } w-full flex-col items-stretch gap-3 md:flex md:w-auto md:flex-1 md:flex-row md:min-w-0 md:items-center md:justify-end`}
        >
          <div className="no-scrollbar flex shrink-0 items-center gap-2 overflow-x-auto py-1">
            <Filter className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={2} aria-hidden="true" />
            {STATUS_TABS.map((tab) => {
              const active = status === tab.value
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => {
                    setStatus(tab.value)
                    setPage(1)
                  }}
                  aria-pressed={active}
                  className={`min-h-[32px] rounded-full border px-2 py-1 text-[10px] font-semibold whitespace-nowrap transition-all sm:min-h-[44px] sm:px-4 sm:py-2 sm:text-xs ${
                    active
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
          <div className="w-full shrink-0 md:w-44">
            <select
              value={category}
              onChange={(event) => {
                setCategory(event.target.value)
                setPage(1)
              }}
              aria-label="Filter by category"
              className="h-10 min-h-[40px] w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-slate-300 focus:ring-2 focus:ring-slate-900/5"
            >
              <option value="ALL">All Categories</option>
              {storeCategories.map((entry) => (
                <option key={entry} value={entry}>
                  {entry}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            onClick={() => setNotice('New Item')}
            className="flex h-10 min-h-[40px] w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#243062] px-4 text-[10px] font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#1b2450] md:w-auto"
          >
            <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            New Item
          </button>
        </div>
      </div>

      {notice ? (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-[11px] text-[#475569]">
          <span>
            {notice} is outside this preview. Adding or changing store stock writes to the
            facility database, so the action is held back rather than faked.
          </span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="text-[11px] font-semibold text-[#243062]"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      <div className="hidden overflow-hidden rounded-lg bg-white shadow md:block">
        <div className="no-scrollbar min-h-[300px] overflow-x-auto">
          <table className="w-full min-w-max">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="w-16 px-4 py-3 text-left text-xs font-semibold text-gray-900 sm:text-sm">S/N</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-900 md:px-6 sm:text-sm">Item Name</th>
                <th className="hidden px-4 py-3 text-left text-xs font-semibold text-gray-900 md:px-6 sm:table-cell sm:text-sm">Category</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-900 md:px-6 sm:text-sm">Qty</th>
                <th className="hidden px-4 py-3 text-left text-xs font-semibold text-gray-900 md:table-cell md:px-6 sm:text-sm">Min / Max</th>
                <th className="hidden px-4 py-3 text-left text-xs font-semibold text-gray-900 lg:table-cell md:px-6 sm:text-sm">Unit Cost</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-900 md:px-6 sm:text-sm">Status</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-900 md:px-6 sm:text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.length > 0 ? (
                visible.map((item, index) => (
                  <tr key={item.id} className="border-b border-gray-200 transition hover:bg-gray-50">
                    <td className="px-4 py-4 text-xs font-medium text-gray-600 md:px-6 sm:text-sm">
                      {(current - 1) * STORE_PAGE_SIZE + index + 1}
                    </td>
                    <td className="px-4 py-4 md:px-6">
                      <div className="flex items-center gap-2 md:gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-slate-50 text-slate-300 md:h-10 md:w-10">
                          <Package className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-xs font-medium text-gray-900 sm:text-sm">{item.itemName}</span>
                          <span className="block truncate text-xs text-gray-500">{item.barcode}</span>
                        </span>
                      </div>
                    </td>
                    <td className="hidden px-4 py-4 text-xs text-gray-600 sm:table-cell md:px-6 sm:text-sm">
                      {item.category}
                    </td>
                    <td className="px-4 py-4 md:px-6">
                      <span className={`rounded-full px-2 py-1 text-xs font-medium whitespace-nowrap sm:text-sm ${stockTone(item)}`}>
                        {item.quantity} {item.unitOfMeasure}
                      </span>
                    </td>
                    <td className="hidden px-4 py-4 text-xs text-gray-600 md:table-cell md:px-6 sm:text-sm">
                      {item.minStockLevel} / {item.maxStockLevel}
                    </td>
                    <td className="hidden px-4 py-4 text-xs font-medium text-gray-900 lg:table-cell md:px-6 sm:text-sm">
                      {naira(item.unitCost)}
                    </td>
                    <td className="px-4 py-4 md:px-6">
                      <span className={`rounded px-2 py-1 text-xs font-medium whitespace-nowrap ${statusTone(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 md:px-6">
                      <RowActions
                        item={item}
                        onAction={handleAction}
                      />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center md:px-6">
                    <div className="flex flex-col items-center justify-center text-gray-400">
                      <Package className="mb-4 h-12 w-12 opacity-20" strokeWidth={2} aria-hidden="true" />
                      <p className="text-sm font-bold">No store items found.</p>
                      <p className="text-xs">Try adjusting your filters or search query.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {pages > 1 && rows.length > 0 ? (
          <TablePagination
            page={current}
            pageCount={pages}
            from={firstOnPage}
            to={lastOnPage}
            total={rows.length}
            onPageChange={setPage}
          />
        ) : null}
      </div>

      <div className="space-y-3 md:hidden">
        {visible.length > 0 ? (
          visible.map((item, index) => (
            <div key={item.id} className="space-y-2.5 rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gray-100 bg-slate-50 text-slate-300 sm:h-11 sm:w-11">
                  <Package className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-bold text-gray-900 sm:text-sm">{item.itemName}</span>
                  <span className="block truncate text-[11px] text-gray-500">{item.barcode}</span>
                  <span className="block truncate text-[11px] text-gray-500">{item.category}</span>
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ${stockTone(item)}`}>
                  {item.quantity} {item.unitOfMeasure}
                </span>
                <span className={`rounded px-2 py-0.5 text-xs font-medium whitespace-nowrap ${statusTone(item.status)}`}>
                  {item.status}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-gray-500">
                <div>
                  <span className="font-semibold tracking-wider text-gray-400 uppercase">Min / Max</span>
                  <p className="font-medium text-gray-700">{item.minStockLevel} / {item.maxStockLevel}</p>
                </div>
                <div>
                  <span className="font-semibold tracking-wider text-gray-400 uppercase">Unit Cost</span>
                  <p className="font-medium text-gray-700">{naira(item.unitCost)}</p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-gray-100 pt-1.5">
                <RowActions
                  item={item}
                  onAction={handleAction}
                />
                <span className="text-[10px] font-semibold text-gray-400">
                  #{(current - 1) * STORE_PAGE_SIZE + index + 1}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-16 text-center">
            <Package className="mb-3 h-10 w-10 text-gray-300" strokeWidth={2} aria-hidden="true" />
            <p className="text-sm font-bold text-gray-600">No store items found.</p>
            <p className="text-xs text-gray-400">Try adjusting your filters or search query.</p>
          </div>
        )}
        {pages > 1 && rows.length > 0 ? (
          <div className="pt-2">
            <TablePagination
              page={current}
              pageCount={pages}
              from={firstOnPage}
              to={lastOnPage}
              total={rows.length}
              onPageChange={setPage}
            />
          </div>
        ) : null}
      </div>
    </div>
  )
}
