'use client'

import { useMemo, useState, type FormEvent } from 'react'
import { ArrowLeft, Info, PlusCircle, Trash2 } from 'lucide-react'
import { inventoryBook } from '@/lib/data/demo-inventory'
import { storeItems } from '@/lib/data/demo-store'
import {
  REQUISITION_DEPARTMENTS,
  REQUISITION_SUPPLIERS,
  REQUISITION_TYPE,
  requisitionSources,
  requisitions,
  type RequisitionType,
} from '@/lib/data/demo-requisitions'
import type { DemoNav } from '@/components/demo/screens/clinical'
import { prod } from '@/components/demo/ui'
import { cn } from '@/lib/utils'

/* The create route follows the shipped form — department, plain-language source,
   purpose and item rows — with local state only. Submitting is held back because
   this preview has no facility record to write. */

type ItemForm = {
  id: string
  itemName: string
  quantityRequested: number
  unitOfMeasure: string
  catalogId: string
}

type CatalogItem = { id: string; name: string; unit: string }

let itemSequence = 0

function nextItemId() {
  itemSequence += 1
  return `draft-item-${itemSequence}`
}

function catalogFor(type: RequisitionType | ''): CatalogItem[] {
  if (type === 'STORE_REQUISITION') {
    return storeItems.map((item, index) => ({
      id: `store-${index}`,
      name: item.itemName,
      unit: item.unitOfMeasure,
    }))
  }
  if (type === 'DRUG_REQUISITION') {
    return inventoryBook.map((item, index) => ({
      id: `drug-${index}`,
      name: item.name,
      unit: item.baseUnit,
    }))
  }
  return []
}

function catalogIdFor(type: RequisitionType | '', itemName: string) {
  return catalogFor(type).find((entry) => entry.name === itemName)?.id ?? ''
}

function buildInitial(cloneId?: string) {
  const source = cloneId
    ? requisitions.find((entry) => entry.id === cloneId)
    : undefined
  const type = (source?.requisitionType ?? '') as RequisitionType | ''

  return {
    isClone: Boolean(source),
    department: source?.department ?? '',
    type,
    purpose: source?.purpose ?? '',
    items: (source?.lines ?? []).map((line) => ({
      id: nextItemId(),
      itemName: line.itemName,
      quantityRequested: line.quantityRequested,
      unitOfMeasure: line.unitOfMeasure,
      catalogId: catalogIdFor(type, line.itemName),
    })),
  }
}

export function RequisitionCreateScreen({
  cloneId,
  nav,
}: {
  cloneId?: string
  nav: DemoNav
}) {
  const initial = useMemo(() => buildInitial(cloneId), [cloneId])
  const [department, setDepartment] = useState(initial.department)
  const [type, setType] = useState<RequisitionType | ''>(initial.type)
  const [supplier, setSupplier] = useState('')
  const [purpose, setPurpose] = useState(initial.purpose)
  const [items, setItems] = useState<ItemForm[]>(initial.items)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const isPharmacy = department === 'Pharmacy'
  const sources = requisitionSources(isPharmacy)
  const showSupplierField = type === 'DRUG_REQUISITION' && isPharmacy
  const catalog = catalogFor(type)
  const requiresCatalog =
    type === 'STORE_REQUISITION' ||
    (type === 'DRUG_REQUISITION' && !isPharmacy)

  const updateItem = (id: string, patch: Partial<ItemForm>) => {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    )
  }

  const handleTypeChange = (next: RequisitionType | '') => {
    setType(next)
    setItems((current) =>
      current.map((item) => ({ ...item, catalogId: '', unitOfMeasure: 'Units' })),
    )
  }

  const handleCatalogChange = (id: string, catalogId: string) => {
    const selected = catalog.find((entry) => entry.id === catalogId)
    updateItem(id, {
      catalogId,
      itemName: selected?.name ?? '',
      unitOfMeasure: selected?.unit ?? 'Units',
    })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setNotice(null)

    if (!department) return setError('Department is required.')
    if (!type) return setError('Choose where these items should come from.')
    if (showSupplierField && !supplier) {
      return setError('Supplier is required for Pharmacy drug requisitions.')
    }
    if (!purpose.trim()) return setError('Purpose is required.')
    if (items.length === 0) return setError('At least one item is required.')

    for (const item of items) {
      if (!item.itemName.trim()) return setError('Every item needs a name.')
      if (item.quantityRequested <= 0) {
        return setError('Every item needs a quantity above zero.')
      }
      if (requiresCatalog && !item.catalogId) {
        const label = type === 'STORE_REQUISITION' ? 'store item' : 'drug'
        return setError(`Select a valid ${label} for "${item.itemName}".`)
      }
    }

    setError(null)
    setNotice(
      initial.isClone
        ? 'Submitting this cloned requisition is outside this preview. Nothing was saved.'
        : 'Submitting this requisition is outside this preview. Nothing was saved.',
    )
  }

  return (
    <div
      className={cn(
        'mx-auto max-w-5xl px-4 py-6 pb-[max(9rem,env(safe-area-inset-bottom))] sm:pb-10',
        prod.font,
      )}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <h2 className="text-lg font-bold text-gray-900">Basic Information</h2>
            <div className="flex items-center justify-between gap-3 sm:justify-end">
              {initial.isClone ? (
                <span className="rounded-lg bg-blue-50 px-3 py-1 text-sm text-blue-700">
                  Cloning Mode
                </span>
              ) : null}
              <button
                type="button"
                onClick={() => nav('requisitions')}
                className="inline-flex min-h-[44px] items-center px-1 text-sm font-semibold text-gray-500 transition-colors hover:text-indigo-600"
              >
                <ArrowLeft
                  className="mr-2 h-4 w-4"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                Back to List
              </button>
            </div>
          </div>

          <div className="mb-6 flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-blue-600"
              strokeWidth={2}
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-bold tracking-wider text-blue-700 uppercase">
                Requisition Type Guide
              </p>
              {sources.map((option) => (
                <p key={option.type} className="mt-2 text-xs text-blue-600">
                  <strong>{REQUISITION_TYPE[option.type].label}:</strong>{' '}
                  {option.detail}
                </p>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label
                htmlFor="requisition-department"
                className="mb-1 block text-xs font-semibold tracking-wider text-gray-600 uppercase"
              >
                Department
              </label>
              <select
                id="requisition-department"
                value={department}
                onChange={(event) => setDepartment(event.target.value)}
                className="block w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm shadow-sm outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">Select Department</option>
                {REQUISITION_DEPARTMENTS.map((entry) => (
                  <option key={entry} value={entry}>
                    {entry}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <p className="mb-2 block text-xs font-semibold tracking-wider text-gray-600 uppercase">
                Where should these items come from? <span className="text-rose-600">*</span>
              </p>
              <div className="grid gap-2 md:grid-cols-3">
                {sources.map((option) => {
                  const active = type === option.type
                  return (
                    <button
                      key={option.type}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleTypeChange(option.type)}
                      className={cn(
                        'rounded-lg border p-3 text-left transition-all',
                        active
                          ? 'border-indigo-500 bg-indigo-50 ring-1 ring-indigo-500'
                          : 'border-gray-200 bg-white hover:border-indigo-300',
                      )}
                    >
                      <span className="block text-sm font-bold text-gray-800">
                        {option.title}
                      </span>
                      <span className="mt-1 block text-xs leading-snug text-gray-600">
                        {option.detail}
                      </span>
                    </button>
                  )
                })}
              </div>
              {type ? (
                <p className="mt-2 text-xs font-medium text-emerald-700">
                  {sources.find((option) => option.type === type)?.impact}
                </p>
              ) : (
                <p className="mt-2 text-xs font-medium text-rose-600">
                  Choose one option to continue.
                </p>
              )}
            </div>

            {showSupplierField ? (
              <div>
                <label
                  htmlFor="requisition-supplier"
                  className="mb-1 block text-xs font-semibold tracking-wider text-gray-600 uppercase"
                >
                  Target Supplier
                </label>
                <select
                  id="requisition-supplier"
                  value={supplier}
                  onChange={(event) => setSupplier(event.target.value)}
                  className="block w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm shadow-sm outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Select Supplier</option>
                  {REQUISITION_SUPPLIERS.map((entry) => (
                    <option key={entry} value={entry}>
                      {entry}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}
          </div>

          <div className="mt-4">
            <label
              htmlFor="requisition-purpose"
              className="mb-1 block text-xs font-semibold tracking-wider text-gray-600 uppercase"
            >
              Purpose
            </label>
            <textarea
              id="requisition-purpose"
              value={purpose}
              onChange={(event) => setPurpose(event.target.value)}
              placeholder="e.g. Monthly Restock"
              rows={3}
              className="block w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm shadow-sm outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-gray-100 bg-gray-50/50 px-4 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6">
            <h2 className="text-lg font-bold text-gray-900">Requisition Items</h2>
            <button
              type="button"
              onClick={() =>
                setItems((current) => [
                  ...current,
                  {
                    id: nextItemId(),
                    itemName: '',
                    quantityRequested: 1,
                    unitOfMeasure: 'Units',
                    catalogId: '',
                  },
                ])
              }
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 active:scale-95 sm:w-auto"
            >
              <PlusCircle
                className="mr-2 h-4 w-4"
                strokeWidth={2}
                aria-hidden="true"
              />
              Add Item
            </button>
          </div>

          <div className="min-h-[200px]">
            {items.length === 0 ? (
              <div className="border-2 border-dashed border-gray-200 bg-gray-50/30 py-16 text-center">
                <p className="text-sm font-medium text-gray-400">
                  Click &quot;Add Item&quot; to start your requisition.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <div className="hidden grid-cols-12 gap-2 border-b border-gray-200 bg-gray-50 px-6 py-3 text-xs font-semibold tracking-wider text-gray-700 uppercase md:grid">
                  <div className="col-span-6">Item Name</div>
                  <div className="col-span-2">Quantity</div>
                  <div className="col-span-3">Unit</div>
                  <div className="col-span-1" />
                </div>
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-12 gap-2 border-b border-gray-100 px-4 py-4 transition-colors hover:bg-gray-50 md:px-6 md:py-3"
                  >
                    <div className="col-span-12 md:col-span-6">
                      <label className="mb-1 block text-xs font-semibold tracking-wider text-gray-600 uppercase md:hidden">
                        Item Name
                      </label>
                      {catalog.length > 0 ? (
                        type === 'DRUG_REQUISITION' ? (
                          <>
                            <input
                              type="text"
                              list={`catalog-${item.id}`}
                              value={item.itemName}
                              onChange={(event) => {
                                const value = event.target.value
                                const selected = catalog.find(
                                  (entry) => entry.name === value,
                                )
                                updateItem(item.id, {
                                  itemName: value,
                                  catalogId: selected?.id ?? '',
                                  unitOfMeasure: selected?.unit ?? item.unitOfMeasure,
                                })
                              }}
                              placeholder="Search and select drug name..."
                              aria-label="Item name"
                              className="block h-11 w-full rounded border border-gray-200 bg-white px-2 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 md:h-8"
                            />
                            <datalist id={`catalog-${item.id}`}>
                              {catalog.map((entry) => (
                                <option key={entry.id} value={entry.name} />
                              ))}
                            </datalist>
                          </>
                        ) : (
                          <select
                            value={item.catalogId}
                            onChange={(event) =>
                              handleCatalogChange(item.id, event.target.value)
                            }
                            aria-label="Item name"
                            className="block h-11 w-full rounded border border-gray-200 bg-white px-2 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 md:h-8"
                          >
                            <option value="">Select store item...</option>
                            {catalog.map((entry) => (
                              <option key={entry.id} value={entry.id}>
                                {entry.name}
                              </option>
                            ))}
                          </select>
                        )
                      ) : (
                        <input
                          type="text"
                          value={item.itemName}
                          onChange={(event) =>
                            updateItem(item.id, { itemName: event.target.value })
                          }
                          placeholder="What are you requesting?"
                          aria-label="Item name"
                          className="block h-11 w-full rounded border border-gray-200 bg-white px-2 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 md:h-8"
                        />
                      )}
                    </div>
                    <div className="col-span-6 md:col-span-2">
                      <label className="mb-1 block text-xs font-semibold tracking-wider text-gray-600 uppercase md:hidden">
                        Quantity
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={item.quantityRequested}
                        onChange={(event) =>
                          updateItem(item.id, {
                            quantityRequested: Number(event.target.value),
                          })
                        }
                        aria-label="Quantity requested"
                        className="block h-11 w-full rounded border border-gray-200 bg-white px-2 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 md:h-8"
                      />
                    </div>
                    <div className="col-span-5 md:col-span-3">
                      <label className="mb-1 block text-xs font-semibold tracking-wider text-gray-600 uppercase md:hidden">
                        Unit
                      </label>
                      <input
                        type="text"
                        value={item.unitOfMeasure}
                        onChange={(event) =>
                          updateItem(item.id, { unitOfMeasure: event.target.value })
                        }
                        placeholder="e.g. Box, Pcs"
                        aria-label="Unit of measure"
                        className="block h-11 w-full rounded border border-gray-200 bg-white px-2 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 md:h-8"
                      />
                    </div>
                    <div className="col-span-1 flex items-end justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          setItems((current) =>
                            current.filter((entry) => entry.id !== item.id),
                          )
                        }
                        title="Remove item"
                        aria-label={`Remove ${item.itemName || 'item'}`}
                        className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-lg px-3 text-gray-400 transition-colors hover:bg-rose-50 hover:text-rose-600 md:px-1.5"
                      >
                        <Trash2
                          className="h-4 w-4"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span className="text-xs font-semibold text-rose-500 md:hidden">
                          Remove
                        </span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {error || notice ? (
          <div
            role="status"
            className={cn(
              'rounded-xl border px-3 py-2 text-[11px] leading-relaxed',
              error
                ? 'border-rose-200 bg-rose-50 text-rose-700'
                : 'border-slate-200 bg-slate-50 text-slate-600',
            )}
          >
            {error ?? notice}
          </div>
        ) : null}

        <div className="flex flex-col justify-end pt-6 sm:flex-row">
          <button
            type="submit"
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-indigo-700 active:scale-[0.98] sm:w-auto"
          >
            Submit Requisition
          </button>
        </div>
      </form>
    </div>
  )
}
