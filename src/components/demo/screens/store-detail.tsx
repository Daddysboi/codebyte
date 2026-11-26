'use client'

import { useState } from 'react'
import {
  AlertCircle,
  ArrowLeft,
  BarChart3,
  Edit2,
  History,
  Minus,
  Package,
  Plus,
  Trash2,
  TrendingUp,
} from 'lucide-react'
import { naira } from '@/lib/data/demo'
import { storeLedgerFor, type StoreItem, type StoreStatus } from '@/lib/data/demo-store'
import type { DemoNav } from '@/components/demo/screens/clinical'

/* Read-only view of a store item, built from the shipped store item detail
   route. The history comes from the synthetic ledger in lib/data/demo-store.ts;
   stock-changing buttons stay held back for the reason stated in the banner. */

function statusTone(status: StoreStatus) {
  if (status === 'ACTIVE') return 'bg-green-100 text-green-700'
  if (status === 'INACTIVE') return 'bg-yellow-100 text-yellow-700'
  return 'bg-red-100 text-red-700'
}

function stockTone(item: StoreItem) {
  if (item.quantity <= item.minStockLevel) return 'text-red-600'
  if (item.quantity >= item.maxStockLevel) return 'text-orange-600'
  return 'text-green-600'
}

function stockBarTone(item: StoreItem) {
  if (item.quantity <= item.minStockLevel) return 'bg-red-500'
  if (item.quantity >= item.maxStockLevel) return 'bg-orange-500'
  return 'bg-green-500'
}

export function StoreDetailScreen({
  item,
  nav,
}: {
  item: StoreItem
  nav: DemoNav
}) {
  const [notice, setNotice] = useState<string | null>(null)
  const entries = storeLedgerFor(item)
  const isLowStock = item.quantity <= item.minStockLevel
  const isOverStock = item.quantity >= item.maxStockLevel
  const totalValue = item.quantity * item.unitCost

  return (
    <div className="mx-auto w-full max-w-7xl space-y-4 p-3 pb-24 sm:p-6 md:pb-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={() => nav('store')}
            aria-label="Back to Store"
            title="Back to Store"
            className="inline-flex h-11 min-h-[44px] w-11 min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 transition-colors hover:bg-gray-50"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-xl font-bold text-gray-900 sm:text-3xl">
              {item.itemName}
            </h2>
            <p className="mt-1 text-sm text-gray-600">Store Item Details &amp; History</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setNotice(`Edit Item on ${item.itemName}`)}
            className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-3 text-xs font-semibold text-gray-700 transition-colors hover:bg-gray-50 sm:min-h-[44px] sm:flex-none sm:text-sm"
          >
            <Edit2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            Edit
          </button>
          <button
            type="button"
            onClick={() => setNotice(`Delete Item on ${item.itemName}`)}
            className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-3 text-xs font-semibold text-white transition-colors hover:bg-red-700 sm:min-h-[44px] sm:flex-none sm:text-sm"
          >
            <Trash2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            Delete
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

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
        <div className="space-y-4 lg:col-span-2 lg:space-y-6">
          <div className="rounded-lg bg-white p-3 shadow sm:p-6">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-6">
              <div className="flex items-center justify-center rounded-lg border border-gray-100 bg-slate-50 text-slate-300 md:col-span-1">
                <Package className="h-12 w-12" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="space-y-3 md:col-span-2 sm:space-y-4">
                <div>
                  <p className="text-xs text-gray-600 sm:text-sm">Category</p>
                  <p className="text-base font-semibold text-gray-900 sm:text-lg">
                    {item.category}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 sm:text-sm">Status</p>
                  <span
                    className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-medium sm:text-sm ${statusTone(item.status)}`}
                  >
                    {item.status}
                  </span>
                </div>
                <div>
                  <p className="text-xs text-gray-600 sm:text-sm">Description</p>
                  <p className="text-sm text-gray-900 sm:text-base">{item.description}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-white p-3 shadow sm:p-6">
            <h3 className="mb-2.5 text-base font-semibold text-gray-900 sm:mb-4 sm:text-lg">
              Item Details
            </h3>
            <div className="grid grid-cols-2 gap-3 md:gap-6">
              <div>
                <p className="text-xs text-gray-600 md:text-sm">Unit of Measure</p>
                <p className="text-sm font-semibold text-gray-900 md:text-lg">
                  {item.unitOfMeasure}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600 md:text-sm">Unit Cost</p>
                <p className="text-sm font-semibold text-gray-900 md:text-lg">
                  {naira(item.unitCost)}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600 md:text-sm">Barcode</p>
                <p className="text-sm font-semibold text-gray-900 md:text-lg">
                  {item.barcode}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600 md:text-sm">Storage Location</p>
                <p className="text-sm font-semibold text-gray-900 md:text-lg">
                  {item.location}
                </p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-gray-600 md:text-sm">Supplier</p>
                <p className="text-sm font-semibold text-gray-900 md:text-lg">
                  {item.supplier}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-white p-3 shadow sm:p-6">
            <div className="mb-2.5 flex items-center gap-2 sm:mb-4">
              <History className="h-5 w-5 text-blue-600" strokeWidth={2} aria-hidden="true" />
              <h3 className="text-base font-semibold text-gray-900 sm:text-lg">
                Transaction History
              </h3>
            </div>

            <div className="hidden overflow-x-auto md:block">
              <table className="w-full">
                <thead className="border-b border-gray-200 bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Date</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Type</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Quantity</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Previous</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">New</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Reason</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((entry) => (
                    <tr
                      key={entry.id}
                      className="border-b border-gray-200 transition-colors hover:bg-gray-50"
                    >
                      <td className="px-4 py-3 text-sm text-gray-900">{entry.at}</td>
                      <td className="px-4 py-3">
                        <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700">
                          {entry.type}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm font-semibold text-gray-900">
                        {entry.quantity}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">{entry.previousQuantity}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{entry.newQuantity}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{entry.reason}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{entry.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-2 md:hidden">
              {entries.map((entry) => (
                <div
                  key={entry.id}
                  className="space-y-1.5 rounded-xl border border-gray-100 bg-gray-50/50 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-semibold text-gray-900">{entry.at}</span>
                    <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                      {entry.type}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-gray-500">Quantity</span>
                    <span className="font-semibold text-gray-900">{entry.quantity}</span>
                  </div>
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-gray-500">Previous / New</span>
                    <span className="text-gray-900">
                      {entry.previousQuantity} &rarr; {entry.newQuantity}
                    </span>
                  </div>
                  <p className="text-[13px] text-gray-600">
                    <span className="font-medium text-gray-500">Reason: </span>
                    {entry.reason}
                  </p>
                  <p className="text-[13px] text-gray-600">
                    <span className="font-medium text-gray-500">Notes: </span>
                    {entry.notes}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:space-y-6">
          <div className="rounded-lg bg-white p-3 shadow sm:p-6">
            <h3 className="mb-2.5 text-base font-semibold text-gray-900 sm:mb-4 sm:text-lg">
              Stock Status
            </h3>
            <div className="space-y-3 sm:space-y-4">
              <div>
                <p className="text-xs text-gray-600 sm:text-sm">Current Stock</p>
                <p className={`text-2xl font-bold sm:text-3xl ${stockTone(item)}`}>
                  {item.quantity}
                </p>
                <p className="mt-0.5 text-xs text-gray-600 sm:mt-1 sm:text-sm">
                  {item.unitOfMeasure}
                </p>
              </div>
              <div className="border-t border-gray-200 pt-3 sm:pt-4">
                <div className="mb-1.5 flex items-center justify-between sm:mb-2">
                  <p className="text-xs font-medium text-gray-600 sm:text-sm">Min Level</p>
                  <p className="text-sm font-semibold text-gray-900 sm:text-base">
                    {item.minStockLevel}
                  </p>
                </div>
                <div className="mb-1.5 flex items-center justify-between sm:mb-2">
                  <p className="text-xs font-medium text-gray-600 sm:text-sm">Max Level</p>
                  <p className="text-sm font-semibold text-gray-900 sm:text-base">
                    {item.maxStockLevel}
                  </p>
                </div>
                <div className="mt-3 h-2 w-full rounded-full bg-gray-200 sm:mt-4">
                  <div
                    className={`h-2 rounded-full transition-all ${stockBarTone(item)}`}
                    style={{
                      width: `${Math.min(100, (item.quantity / (item.maxStockLevel || 1)) * 100)}%`,
                    }}
                  />
                </div>
              </div>
              {isLowStock ? (
                <div className="mt-3 rounded-lg border border-red-200 bg-red-50 p-2.5 sm:mt-4 sm:p-3">
                  <p className="text-xs text-red-700 sm:text-sm">
                    <strong>Low Stock:</strong> Below minimum level
                  </p>
                </div>
              ) : null}
              {isOverStock ? (
                <div className="mt-3 rounded-lg border border-orange-200 bg-orange-50 p-2.5 sm:mt-4 sm:p-3">
                  <p className="text-xs text-orange-700 sm:text-sm">
                    <strong>Over Stock:</strong> Above maximum level
                  </p>
                </div>
              ) : null}
            </div>
          </div>

          <div className="rounded-lg bg-white p-3 shadow sm:p-6">
            <h3 className="mb-2.5 text-base font-semibold text-gray-900 sm:mb-4 sm:text-lg">
              Value Summary
            </h3>
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs text-gray-600 sm:text-sm">Total Value</p>
                <p className="text-base font-semibold text-gray-900 sm:text-lg">
                  {naira(totalValue)}
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-gray-200 pt-2.5 sm:pt-3">
                <p className="text-xs text-gray-600 sm:text-sm">Unit Cost</p>
                <p className="text-sm font-semibold text-gray-900">{naira(item.unitCost)}</p>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 rounded-lg bg-white p-3 shadow sm:p-6 sm:space-y-3">
            <button
              type="button"
              onClick={() => setNotice(`Add Stock on ${item.itemName}`)}
              className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-green-600 text-sm font-semibold text-white transition-colors hover:bg-green-700 sm:min-h-[44px]"
            >
              <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Add Stock
            </button>
            <button
              type="button"
              onClick={() => setNotice(`Remove Stock on ${item.itemName}`)}
              className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-orange-600 text-sm font-semibold text-white transition-colors hover:bg-orange-700 sm:min-h-[44px]"
            >
              <Minus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Remove Stock
            </button>
            <p className="flex items-start gap-2 text-xs text-gray-500">
              {isLowStock ? (
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-500" strokeWidth={2} aria-hidden="true" />
              ) : isOverStock ? (
                <TrendingUp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-500" strokeWidth={2} aria-hidden="true" />
              ) : (
                <BarChart3 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green-600" strokeWidth={2} aria-hidden="true" />
              )}
              Stock changes are held back in the preview; the record shown here is fixed.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
