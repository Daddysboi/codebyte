'use client'

import { useMemo, useState, type FormEvent } from 'react'
import { PlusCircle, Trash2 } from 'lucide-react'
import type { DemoNav } from '@/components/demo/screens/clinical'
import { prod } from '@/components/demo/ui'
import { cn } from '@/lib/utils'
import { inventoryBook } from '@/lib/data/demo-inventory'
import { suppliers } from '@/lib/data/demo-procurement'

type ItemForm = {
  id: string
  drugId: string
  itemName: string
  quantityProcured: number
  unitOfMeasure: string
  unitPrice: number
}

let itemSequence = 0

function blankItem(): ItemForm {
  itemSequence += 1
  return {
    id: `procurement-item-${itemSequence}`,
    drugId: '',
    itemName: '',
    quantityProcured: 1,
    unitOfMeasure: '',
    unitPrice: 0,
  }
}

const inputClass =
  'h-11 w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 md:h-auto'

export function ProcurementCreateScreen({ nav }: { nav: DemoNav }) {
  const [supplierId, setSupplierId] = useState('')
  const [procurementDate, setProcurementDate] = useState('2026-03-13')
  const [currency, setCurrency] = useState('NGN')
  const [items, setItems] = useState<ItemForm[]>([])
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.quantityProcured * item.unitPrice, 0),
    [items],
  )

  const updateItem = (id: string, patch: Partial<ItemForm>) => {
    setItems((current) => current.map((item) => (item.id === id ? { ...item, ...patch } : item)))
  }

  const handleDrugChange = (id: string, drugId: string) => {
    const drug = inventoryBook.find((entry) => entry.id === drugId)
    updateItem(id, {
      drugId,
      itemName: drug ? `${drug.name} ${drug.strength}` : '',
      unitOfMeasure: drug?.baseUnit ?? '',
      unitPrice: drug ? Math.round((80 + (drug.quantity % 7) * 35) * 100) / 100 : 0,
    })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setNotice(null)
    if (!supplierId) return setError('Supplier is required.')
    if (!procurementDate) return setError('Procurement date is required.')
    if (!currency.trim()) return setError('Currency is required.')
    if (items.length === 0) return setError('At least one item is required.')
    if (items.some((item) => !item.drugId && !item.itemName.trim())) {
      return setError('Every item needs a drug or an item name.')
    }
    setError(null)
    setNotice('Creating this procurement')
  }

  return (
    <div className={cn('mx-auto max-w-4xl px-4 py-8', prod.font)}>
      <form
        onSubmit={handleSubmit}
        className="space-y-8 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <label className="block">
            <span className="mb-1.5 block text-xs font-black tracking-widest text-gray-400 uppercase">
              Supplier
            </span>
            <select
              value={supplierId}
              onChange={(event) => setSupplierId(event.target.value)}
              className={inputClass}
            >
              <option value="">Select a Supplier</option>
              {suppliers.map((supplier) => (
                <option key={supplier.id} value={supplier.id}>
                  {supplier.companyName}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-black tracking-widest text-gray-400 uppercase">
              Procurement Date
            </span>
            <input
              type="date"
              value={procurementDate}
              onChange={(event) => setProcurementDate(event.target.value)}
              aria-label="Procurement date"
              className={inputClass}
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-black tracking-widest text-gray-400 uppercase">
              Currency
            </span>
            <input
              type="text"
              value={currency}
              onChange={(event) => setCurrency(event.target.value)}
              className={inputClass}
            />
          </label>
        </div>

        {error ? (
          <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
            {error}
          </p>
        ) : null}
        {notice ? (
          <div className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
            <span>{notice} is outside this preview — nothing was saved and no facility record changed.</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="shrink-0 font-semibold text-[#243062]"
            >
              Dismiss
            </button>
          </div>
        ) : null}

        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-gray-100 bg-gray-50/50 px-6 py-4">
            <h3 className="text-lg font-bold text-gray-900">Procurement Items</h3>
            <button
              type="button"
              onClick={() => setItems((current) => [...current, blankItem()])}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-indigo-600 px-3 text-xs font-semibold text-white shadow-sm transition-transform active:scale-95"
            >
              <PlusCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Add Item
            </button>
          </div>

          {items.length === 0 ? (
            <div className="border-2 border-dashed border-gray-200 bg-gray-50/30 py-16 text-center">
              <p className="text-sm text-gray-500">Click "Add Item" to add the supplies being procured.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              <div className="hidden grid-cols-12 gap-2 bg-gray-50 px-4 py-2 text-[10px] font-black tracking-widest text-gray-400 uppercase md:grid">
                <span className="col-span-3">Drug</span>
                <span className="col-span-3">Item Name</span>
                <span className="col-span-1">Qty</span>
                <span className="col-span-2">Unit</span>
                <span className="col-span-2">Unit Price</span>
                <span className="col-span-1 text-right">Total</span>
              </div>
              {items.map((item) => (
                <div key={item.id} className="relative grid grid-cols-1 gap-2 px-4 py-4 md:grid-cols-12 md:py-3">
                  <button
                    type="button"
                    onClick={() => setItems((current) => current.filter((entry) => entry.id !== item.id))}
                    title="Remove Item"
                    aria-label="Remove item"
                    className="absolute top-2 right-2 text-red-400 transition-colors hover:text-red-600 md:static md:col-span-12 md:order-last md:self-end"
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </button>
                  <label className="block md:col-span-3">
                    <span className="mb-1 block text-[10px] font-black tracking-widest text-gray-400 uppercase md:hidden">
                      Drug
                    </span>
                    <select
                      value={item.drugId}
                      onChange={(event) => handleDrugChange(item.id, event.target.value)}
                      className="h-11 w-full rounded-lg border border-gray-200 px-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 md:h-9"
                    >
                      <option value="">Select drug</option>
                      {inventoryBook.map((drug) => (
                        <option key={drug.id} value={drug.id}>
                          {drug.name} {drug.strength} ({drug.dosageForm})
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block md:col-span-3">
                    <span className="mb-1 block text-[10px] font-black tracking-widest text-gray-400 uppercase md:hidden">
                      Item Name
                    </span>
                    <input
                      type="text"
                      value={item.itemName}
                      onChange={(event) => updateItem(item.id, { itemName: event.target.value })}
                      placeholder="Item name"
                      className="h-11 w-full rounded-lg border border-gray-200 px-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 md:h-9"
                    />
                  </label>
                  <label className="block md:col-span-1">
                    <span className="mb-1 block text-[10px] font-black tracking-widest text-gray-400 uppercase md:hidden">
                      Qty
                    </span>
                    <input
                      type="number"
                      min={1}
                      value={item.quantityProcured}
                      onChange={(event) =>
                        updateItem(item.id, { quantityProcured: Number(event.target.value) })
                      }
                      className="h-11 w-full rounded-lg border border-gray-200 px-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 md:h-9"
                    />
                  </label>
                  <label className="block md:col-span-2">
                    <span className="mb-1 block text-[10px] font-black tracking-widest text-gray-400 uppercase md:hidden">
                      Unit
                    </span>
                    <input
                      type="text"
                      value={item.unitOfMeasure}
                      onChange={(event) => updateItem(item.id, { unitOfMeasure: event.target.value })}
                      placeholder="e.g. Pack"
                      className="h-11 w-full rounded-lg border border-gray-200 px-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 md:h-9"
                    />
                  </label>
                  <label className="block md:col-span-2">
                    <span className="mb-1 block text-[10px] font-black tracking-widest text-gray-400 uppercase md:hidden">
                      Unit Price
                    </span>
                    <input
                      type="number"
                      min={0}
                      step="0.01"
                      value={item.unitPrice}
                      onChange={(event) =>
                        updateItem(item.id, { unitPrice: Number(event.target.value) })
                      }
                      className="h-11 w-full rounded-lg border border-gray-200 px-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 md:h-9"
                    />
                  </label>
                  <div className="md:col-span-1 md:text-right">
                    <span className="mb-1 block text-[10px] font-black tracking-widest text-gray-400 uppercase md:hidden">
                      Total
                    </span>
                    <p className="flex h-9 items-center justify-end text-sm font-bold text-gray-800">
                      {currency} {(item.quantityProcured * item.unitPrice).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col items-stretch justify-between gap-4 border-t border-gray-100 pt-6 sm:flex-row sm:items-center">
          <p className="text-xl font-bold text-gray-900">
            Overall Total: {currency} {total.toFixed(2)}
          </p>
          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            Create Procurement
          </button>
        </div>
      </form>
      <button
        type="button"
        onClick={() => nav('procurements')}
        className="mt-4 text-xs font-semibold text-gray-500 hover:text-indigo-600"
      >
        Back to Procurements
      </button>
    </div>
  )
}
