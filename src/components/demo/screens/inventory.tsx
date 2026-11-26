'use client'

import { useMemo, useState } from 'react'
import {
  AlertCircle,
  Hash,
  Inbox,
  Pill as PillIcon,
  Search,
  Send,
  Settings2,
  X,
} from 'lucide-react'
import {
  INVENTORY_PAGE_SIZE,
  displayQuantity,
  inventoryBook,
  inventoryDosageForms,
  type InventoryBatch,
  type InventoryItem,
} from '@/lib/data/demo-inventory'
import { TablePagination } from '@/components/emr/data-table'

/* Central stock desk, built from the shipped inventory page: search, dosage
   form and stock filters, an eight-column register on desktop and batch cards
   on mobile. Rows come from the synthetic book in lib/data/demo-inventory.ts.

   Transfers write stock to the pharmacy, so the control takes the quantity but
   does not pretend to move it; the banner says why. */

type Notice = { name: string; quantity: string; unit: string }

function unitLabel(item: InventoryItem) {
  if (item.baseUnit && !['unit', 'units'].includes(item.baseUnit.toLowerCase())) {
    return item.baseUnit
  }
  return item.dosageForm
}

function displayUnit(item: InventoryItem) {
  return item.conversionFactor && item.conversionFactor > 1
    ? item.packageUnit ?? 'packs'
    : item.baseUnit
}

function BatchSelect({
  item,
  value,
  onChange,
  full = false,
}: {
  item: InventoryItem
  value: string
  onChange: (id: string) => void
  full?: boolean
}) {
  if (item.batches.length === 0) {
    return (
      <span className="flex items-center text-xs text-red-400">
        <AlertCircle className="mr-1 h-3 w-3 shrink-0" aria-hidden="true" />
        No active batches
      </span>
    )
  }

  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label={`Select a batch for ${item.name}`}
      className={`min-h-[36px] rounded border border-gray-300 bg-white px-2 py-1 text-xs outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 ${full ? 'w-full' : 'w-full max-w-[150px]'}`}
    >
      {item.batches.map((batch) => (
        <option key={batch.id} value={batch.id}>
          {batch.batchNumber} (Qty: {batch.quantity}) · exp {batch.expiresOn}
        </option>
      ))}
    </select>
  )
}

function TransferControl({
  item,
  batch,
  value,
  onQuantityChange,
  onTransfer,
  mobile = false,
}: {
  item: InventoryItem
  batch: InventoryBatch | undefined
  value: string
  onQuantityChange: (value: string) => void
  onTransfer: () => void
  mobile?: boolean
}) {
  const disabled = !batch || Number(value) <= 0
  return (
    <div className="flex items-stretch gap-2">
      <input
        type="number"
        min="0"
        step="any"
        value={value}
        onChange={(event) => onQuantityChange(event.target.value)}
        placeholder={displayUnit(item)}
        aria-label={`Quantity of ${item.name} to transfer`}
        className={`w-20 min-h-[36px] rounded border px-2 py-1 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 ${mobile ? 'w-full min-h-[44px] px-3 py-2' : ''} ${
          Number(value) > 0 ? 'border-blue-400 bg-white' : 'border-gray-300'
        }`}
      />
      <button
        type="button"
        disabled={disabled}
        onClick={onTransfer}
        title={`Transfer ${item.name} to Pharmacy`}
        aria-label={`Transfer ${item.name} to Pharmacy`}
        className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md bg-blue-600 text-white shadow-sm transition-all active:scale-95 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400 disabled:shadow-none ${
          mobile ? 'h-11 min-h-[44px] px-3 text-xs font-bold' : 'p-1.5'
        }`}
      >
        <Send className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        {mobile ? 'Transfer' : null}
      </button>
    </div>
  )
}

export function InventoryScreen() {
  const [query, setQuery] = useState('')
  const [dosageForm, setDosageForm] = useState('')
  const [hideOutOfStock, setHideOutOfStock] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [page, setPage] = useState(1)
  const [selectedBatches, setSelectedBatches] = useState<Record<string, string>>({})
  const [quantities, setQuantities] = useState<Record<string, string>>({})
  const [notice, setNotice] = useState<Notice | null>(null)

  const rows = useMemo(() => {
    const term = query.trim().toLowerCase()
    return inventoryBook.filter((item) => {
      if (hideOutOfStock && item.quantity === 0) return false
      if (dosageForm && item.dosageForm !== dosageForm) return false
      if (!term) return true
      return `${item.name} ${item.strength} ${item.identifier} ${item.dosageForm}`
        .toLowerCase()
        .includes(term)
    })
  }, [query, dosageForm, hideOutOfStock])

  const pages = Math.max(1, Math.ceil(rows.length / INVENTORY_PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = rows.slice(
    (current - 1) * INVENTORY_PAGE_SIZE,
    current * INVENTORY_PAGE_SIZE,
  )
  const firstOnPage = rows.length === 0 ? 0 : (current - 1) * INVENTORY_PAGE_SIZE + 1
  const lastOnPage = Math.min(current * INVENTORY_PAGE_SIZE, rows.length)
  const emptyMessage = hideOutOfStock
    ? 'No in-stock items found. Uncheck "Hide out of stock" to see zero-stock items.'
    : 'No inventory items found matching your search.'

  const batchFor = (item: InventoryItem) =>
    item.batches.find((batch) => batch.id === selectedBatches[item.id]) ?? item.batches[0]

  const requestTransfer = (item: InventoryItem) => {
    setNotice({
      name: item.name,
      quantity: quantities[item.id] ?? '0',
      unit: displayUnit(item),
    })
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 pb-24 md:p-6 md:pb-6">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
        <div className="flex w-full items-center gap-2 sm:w-96">
          <div className="relative min-w-0 flex-1">
            <Search
              className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400"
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
              placeholder="Search by drug name..."
              aria-label="Search inventory by drug name"
              className="h-10 min-h-[40px] w-full rounded-xl border border-gray-200 bg-white pr-9 pl-10 text-sm outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500 sm:h-11 sm:min-h-[44px] sm:pl-11"
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setPage(1)
                }}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 flex h-8 w-8 min-h-[36px] min-w-[36px] -translate-y-1/2 items-center justify-center text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            ) : null}
          </div>
          <button
            type="button"
            onClick={() => setShowFilters((open) => !open)}
            aria-label="Toggle filters"
            aria-expanded={showFilters}
            className="inline-flex h-11 min-h-[44px] w-11 min-w-[44px] shrink-0 items-center justify-center rounded-xl border border-gray-200 transition-colors hover:border-blue-300 sm:hidden"
          >
            <Settings2
              className={`h-4 w-4 ${showFilters ? 'text-blue-600' : 'text-gray-400'}`}
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-none">
          <div className={`${showFilters ? 'flex' : 'hidden'} flex-wrap items-center gap-2 sm:flex`}>
            <select
              value={dosageForm}
              onChange={(event) => {
                setDosageForm(event.target.value)
                setPage(1)
              }}
              aria-label="Filter by dosage form"
              className="min-h-[44px] min-w-[150px] rounded-xl border border-gray-200 bg-white px-3 text-sm outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Dosage Forms</option>
              {inventoryDosageForms.map((form) => (
                <option key={form} value={form}>
                  {form}
                </option>
              ))}
            </select>
            <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-3 hover:bg-gray-50">
              <input
                type="checkbox"
                checked={hideOutOfStock}
                onChange={(event) => {
                  setHideOutOfStock(event.target.checked)
                  setPage(1)
                }}
                className="h-4 w-4 accent-blue-600"
              />
              <span className="text-sm font-medium text-gray-600 whitespace-nowrap">
                Hide out of stock
              </span>
            </label>
          </div>
        </div>
      </div>

      {notice ? (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-[11px] text-[#475569]">
          <span>
            Transfer of {notice.quantity} {notice.unit} of {notice.name} is outside this preview.
            Moving stock from inventory to the pharmacy writes to the facility system, so the
            action is held back rather than faked.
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

      <div className="no-scrollbar hidden overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm md:block">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="w-[40px] px-2 py-3 text-center text-xs font-semibold tracking-wider text-gray-500 uppercase">S/N</th>
              <th className="px-2 py-3 text-left text-xs font-semibold tracking-wider text-gray-500 uppercase">Identifier</th>
              <th className="max-w-[200px] px-2 py-3 text-left text-xs font-semibold tracking-wider text-gray-500 uppercase">Drug Info</th>
              <th className="px-2 py-3 text-left text-xs font-semibold tracking-wider text-gray-500 uppercase">Current Stock</th>
              <th className="px-2 py-3 text-left text-xs font-semibold tracking-wider text-gray-500 uppercase">Unit</th>
              <th className="px-2 py-3 text-left text-xs font-semibold tracking-wider text-gray-500 uppercase">Batch Selection</th>
              <th className="px-2 py-3 text-left text-xs font-semibold tracking-wider text-gray-500 uppercase">Transfer</th>
              <th className="px-2 py-3 text-right text-xs font-semibold tracking-wider text-gray-500 uppercase">Last Sync</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {visible.length > 0 ? (
              visible.map((item, index) => {
                const stock = displayQuantity(item)
                const unit = unitLabel(item)
                const batch = batchFor(item)
                return (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-2 py-3 text-center whitespace-nowrap">
                      <span className="text-xs font-semibold text-gray-500">
                        {(current - 1) * INVENTORY_PAGE_SIZE + index + 1}
                      </span>
                    </td>
                    <td className="px-2 py-3 whitespace-nowrap">
                      <span className="flex items-center">
                        <Hash className="mr-1 h-3 w-3 text-gray-400" strokeWidth={2} aria-hidden="true" />
                        <span className="font-mono text-[11px] text-gray-600">{item.identifier}</span>
                      </span>
                    </td>
                    <td className="max-w-[200px] px-2 py-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-slate-50 text-slate-300">
                          <PillIcon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-medium break-words text-gray-900">{item.name}</span>
                          <span className="block text-[11px] text-gray-500">
                            {item.strength} · {item.dosageForm}
                          </span>
                        </span>
                      </div>
                    </td>
                    <td className="px-2 py-3 whitespace-nowrap">
                      <span className="block text-sm font-black text-gray-900">{stock.primary}</span>
                      {stock.secondary ? (
                        <span className="mt-1 block text-[10px] font-bold tracking-tight text-gray-400 uppercase">
                          {stock.secondary}
                        </span>
                      ) : null}
                    </td>
                    <td className="px-2 py-3 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center rounded-lg border px-2 py-0.5 text-[10px] font-black tracking-wider uppercase ${
                          item.quantity < 10
                            ? 'border-red-100 bg-red-50 text-red-600'
                            : 'border-blue-100 bg-blue-50 text-blue-600'
                        }`}
                      >
                        {unit}
                      </span>
                    </td>
                    <td className="px-2 py-3 whitespace-nowrap">
                      <BatchSelect
                        item={item}
                        value={batch?.id ?? ''}
                        onChange={(id) =>
                          setSelectedBatches((prev) => ({ ...prev, [item.id]: id }))
                        }
                      />
                    </td>
                    <td className="px-2 py-3 whitespace-nowrap">
                      <TransferControl
                        item={item}
                        batch={batch}
                        value={quantities[item.id] ?? ''}
                        onQuantityChange={(value) =>
                          setQuantities((prev) => ({ ...prev, [item.id]: value }))
                        }
                        onTransfer={() => requestTransfer(item)}
                      />
                    </td>
                    <td className="px-2 py-3 text-right text-xs whitespace-nowrap text-gray-400">
                      {item.lastSync}
                    </td>
                  </tr>
                )
              })
            ) : (
              <tr>
                <td colSpan={8} className="px-2 py-20 text-center text-sm text-gray-500">
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
        {pages > 1 && rows.length > 0 ? (
          <div className="border-t border-gray-200 bg-gray-50 px-2 py-4">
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

      <div className="space-y-3 md:hidden">
        {visible.length > 0 ? (
          visible.map((item, index) => {
            const stock = displayQuantity(item)
            const unit = unitLabel(item)
            const batch = batchFor(item)
            return (
              <div
                key={item.id}
                className="space-y-2.5 rounded-xl border border-gray-100 bg-white p-3 shadow-sm sm:space-y-3 sm:p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-[10px] font-semibold text-gray-500 sm:h-7 sm:w-7">
                      {(current - 1) * INVENTORY_PAGE_SIZE + index + 1}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-lg border px-1.5 py-0.5 text-[9px] leading-none font-black tracking-wider uppercase sm:px-2 sm:text-[10px] ${
                        item.quantity < 10
                          ? 'border-red-100 bg-red-50 text-red-600'
                          : 'border-blue-100 bg-blue-50 text-blue-600'
                      }`}
                    >
                      {unit}
                    </span>
                  </div>
                  <span className="shrink-0 text-[11px] whitespace-nowrap text-gray-400">
                    Last sync: {item.lastSync}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-slate-50 text-slate-300 sm:h-11 sm:w-11">
                    <PillIcon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1">
                      <Hash className="h-3 w-3 shrink-0 text-gray-400" strokeWidth={2} aria-hidden="true" />
                      <span className="truncate font-mono text-[10px] text-gray-500">{item.identifier}</span>
                    </span>
                    <span className="mt-0.5 block text-sm leading-snug font-bold break-words text-gray-900">
                      {item.name}
                    </span>
                    <span className="block text-[11px] text-gray-500">
                      {item.strength} · {item.dosageForm}
                    </span>
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 rounded-lg bg-gray-50 px-3 py-2">
                  <span className="text-sm font-black text-gray-900">{stock.primary}</span>
                  {stock.secondary ? (
                    <span className="text-[10px] font-bold tracking-tight text-gray-400 uppercase whitespace-nowrap">
                      {stock.secondary}
                    </span>
                  ) : null}
                </div>
                <div className="space-y-2.5 pt-1">
                  <BatchSelect
                    item={item}
                    full
                    value={batch?.id ?? ''}
                    onChange={(id) =>
                      setSelectedBatches((prev) => ({ ...prev, [item.id]: id }))
                    }
                  />
                  <TransferControl
                    item={item}
                    batch={batch}
                    mobile
                    value={quantities[item.id] ?? ''}
                    onQuantityChange={(value) =>
                      setQuantities((prev) => ({ ...prev, [item.id]: value }))
                    }
                    onTransfer={() => requestTransfer(item)}
                  />
                </div>
              </div>
            )
          })
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-16 text-center">
            <Inbox className="mb-3 h-10 w-10 text-gray-300" strokeWidth={2} aria-hidden="true" />
            <p className="text-sm font-medium text-gray-500">{emptyMessage}</p>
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
