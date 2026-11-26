'use client'

import { useMemo, useState } from 'react'
import {
  BedDouble,
  Edit as EditIcon,
  Filter,
  PlusCircle,
  Save,
  Search,
  Settings2,
  Trash2,
  User,
  X,
  XCircle,
} from 'lucide-react'
import { TablePagination } from '@/components/emr/data-table'
import { prod } from '@/components/demo/ui'
import { cn } from '@/lib/utils'
import {
  BED_PAGE_SIZE,
  BED_TYPE_LABEL,
  BED_TYPES,
  beds as fixtureBeds,
  wards,
  type Bed,
  type BedType,
} from '@/lib/data/demo-facility'

function blankBed(): Bed {
  return {
    id: 'new',
    bedNumber: '',
    bedType: 'SINGLE_BED',
    wardId: wards[0]?.id ?? '',
    wardName: wards[0]?.name ?? '',
    isAvailable: true,
  }
}

export function BedsScreen() {
  const [query, setQuery] = useState('')
  const [wardId, setWardId] = useState('')
  const [bedType, setBedType] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [page, setPage] = useState(1)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState<Bed | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return fixtureBeds.filter((bed) => {
      if (wardId && bed.wardId !== wardId) return false
      if (bedType && bed.bedType !== bedType) return false
      if (!term) return true
      return [bed.bedNumber, bed.wardName, bed.currentPatientName]
        .join(' ')
        .toLowerCase()
        .includes(term)
    })
  }, [query, wardId, bedType])

  const pages = Math.max(1, Math.ceil(filtered.length / BED_PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = filtered.slice((current - 1) * BED_PAGE_SIZE, current * BED_PAGE_SIZE)
  const from = filtered.length === 0 ? 0 : (current - 1) * BED_PAGE_SIZE + 1
  const to = Math.min(current * BED_PAGE_SIZE, filtered.length)
  const availableCount = filtered.filter((bed) => bed.isAvailable).length
  const deleteBed = fixtureBeds.find((bed) => bed.id === deleteId) ?? null

  const beginEdit = (bed: Bed) => {
    setEditingId(bed.id)
    setDraft({ ...bed })
  }

  const beginAdd = () => {
    setEditingId('new')
    setDraft(blankBed())
  }

  const cancelEdit = () => {
    setEditingId(null)
    setDraft(null)
  }

  const saveDraft = (isNew: boolean) => {
    if (!draft) return
    const number = draft.bedNumber.trim()
    if (!number) {
      setNotice('Bed number is required!')
      return
    }
    if (
      isNew &&
      fixtureBeds.some((bed) => bed.bedNumber.toLowerCase() === number.toLowerCase())
    ) {
      setNotice(`Bed number "${number}" already exists!`)
      return
    }
    setNotice(isNew ? 'Creating bed' : 'Saving bed changes')
    cancelEdit()
  }

  const wardInput = (
    value: string,
    onChange: (wardId: string) => void,
    ariaLabel: string,
  ) => (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label={ariaLabel}
      className="h-11 w-full rounded-lg border border-gray-300 px-2 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 md:h-8"
    >
      <option value="">Select ward (optional)</option>
      {wards.map((ward) => (
        <option key={ward.id} value={ward.id}>{ward.name}</option>
      ))}
    </select>
  )

  const typeInput = (
    value: BedType | '',
    onChange: (type: BedType) => void,
    ariaLabel: string,
    allowBlank = false,
  ) => (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value as BedType)}
      aria-label={ariaLabel}
      className="h-11 w-full rounded-lg border border-gray-300 px-2 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 md:h-8"
    >
      {allowBlank ? <option value="" disabled>Select bed type...</option> : null}
      {BED_TYPES.map((type) => (
        <option key={type} value={type}>{BED_TYPE_LABEL[type]}</option>
      ))}
    </select>
  )

  const renderRow = (bed: Bed, index: number, isNew = false) => {
    const active = editingId === bed.id && draft
    return (
      <tr key={bed.id} className="hover:bg-gray-50/50">
        <td className="px-5 py-3.5 text-[10px] font-medium text-gray-700 whitespace-nowrap">
          {isNew ? null : <span className="text-gray-500">{(current - 1) * BED_PAGE_SIZE + index + 1}</span>}
        </td>
        <td className="px-5 py-3.5 whitespace-nowrap">
          {active ? (
            <input
              type="text"
              value={draft.bedNumber}
              onChange={(event) => setDraft({ ...draft, bedNumber: event.target.value.replace(/[^0-9]/g, '') })}
              placeholder={isNew ? 'Enter bed number...' : undefined}
              aria-label={`Bed number row ${index + 1}`}
              className="w-full rounded border border-gray-300 px-2 py-1 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          ) : (
            <div className="flex items-center">
              <BedDouble className="mr-2 h-4 w-4 text-blue-600" strokeWidth={2} aria-hidden="true" />
              <span className="text-gray-900">{bed.bedNumber}</span>
            </div>
          )}
        </td>
        <td className="px-5 py-3.5 whitespace-nowrap">
          {active ? typeInput(draft.bedType, (type) => setDraft({ ...draft, bedType: type }), `Bed type row ${index + 1}`, isNew) : <span className="text-gray-900">{BED_TYPE_LABEL[bed.bedType] ?? bed.bedType}</span>}
        </td>
        <td className="px-5 py-3.5 whitespace-nowrap">
          {active ? wardInput(draft.wardId, (ward) => {
            const next = wards.find((entry) => entry.id === ward)
            setDraft({ ...draft, wardId: ward, wardName: next?.name ?? '' })
          }, `Ward row ${index + 1}`) : <span className="text-gray-900">{bed.wardName || 'Unassigned'}</span>}
        </td>
        <td className="px-5 py-3.5 whitespace-nowrap">
          {isNew ? (
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-bold text-green-700">Active</span>
          ) : (
            <span className={cn('rounded-full px-2 py-1 text-xs font-bold uppercase', bed.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700')}>
              {bed.isAvailable ? 'Active' : 'Inactive'}
            </span>
          )}
        </td>
        <td className="px-5 py-3.5 whitespace-nowrap">
          {bed.currentPatientName ? (
            <div className="flex items-center text-sm text-gray-600">
              <User className="mr-1 h-3 w-3" strokeWidth={2} aria-hidden="true" />
              {bed.currentPatientName}
            </div>
          ) : (
            <span className="text-sm text-gray-500">-</span>
          )}
        </td>
        <td className="px-5 py-3.5 text-right whitespace-nowrap">
          {active ? (
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => saveDraft(isNew)} title={isNew ? 'Add Bed' : 'Save Changes'} aria-label={isNew ? 'Add bed' : 'Save bed'} className="text-green-600 hover:text-green-900"><Save className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
              <button type="button" onClick={cancelEdit} title="Cancel Edit" aria-label="Cancel bed edit" className="text-gray-600 hover:text-gray-900"><XCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
            </div>
          ) : isNew ? (
            <button type="button" onClick={() => saveDraft(true)} disabled={!bed.bedNumber} title="Add Bed" aria-label="Add bed" className="text-blue-600 hover:text-blue-800 disabled:opacity-50"><PlusCircle className="h-5 w-5" strokeWidth={2} aria-hidden="true" /></button>
          ) : (
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => beginEdit(bed)} title="Edit Bed" aria-label={`Edit bed ${bed.bedNumber}`} className="text-indigo-600 hover:text-indigo-900"><EditIcon className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
              <button type="button" onClick={() => setDeleteId(bed.id)} title="Delete Bed" aria-label={`Delete bed ${bed.bedNumber}`} className="text-red-600 hover:text-red-900"><Trash2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
            </div>
          )}
        </td>
      </tr>
    )
  }

  return (
    <div className={cn('mx-auto max-w-7xl min-h-[100dvh] space-y-6 px-4 pt-6 pb-24 md:p-6 md:pb-6', prod.font)}>
      {notice ? (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-600">
          <span>{notice} is outside this preview — nothing was saved and no facility record changed.</span>
          <button type="button" onClick={() => setNotice(null)} className="shrink-0 font-semibold text-[#243062]">Dismiss</button>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex w-full items-center gap-2 lg:max-w-md">
          <div className="relative min-w-0 flex-1">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" strokeWidth={2} aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setPage(1)
              }}
              placeholder="Search beds..."
              aria-label="Search beds"
              className="h-10 min-h-[40px] w-full rounded-xl border border-gray-200 bg-white pr-4 pl-10 text-sm shadow-sm outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500 sm:h-11 sm:min-h-[44px]"
            />
            {query ? (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear bed search" className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 hover:text-gray-600"><X className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
            ) : null}
          </div>
          <button
            type="button"
            onClick={() => setShowFilters((open) => !open)}
            title="Toggle filters"
            aria-label={showFilters ? 'Hide filters' : 'Show filters'}
            aria-expanded={showFilters}
            className="inline-flex h-11 min-h-[44px] w-11 min-w-[44px] shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white shadow-sm sm:hidden"
          >
            <Settings2 className={cn('h-4 w-4', showFilters ? 'text-blue-600' : 'text-gray-400')} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className={cn('flex flex-col gap-3 sm:flex-row sm:items-center sm:w-full lg:w-auto', showFilters ? 'flex' : 'hidden sm:flex')}>
          <Filter className="hidden h-4 w-4 shrink-0 text-gray-500 sm:block" strokeWidth={2} aria-hidden="true" />
          <select
            value={wardId}
            onChange={(event) => {
              setWardId(event.target.value)
              setPage(1)
            }}
            aria-label="Filter by ward"
            className="min-h-[44px] w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm shadow-sm outline-none focus:border-blue-500 focus:ring-blue-500 sm:w-auto"
          >
            <option value="">All Wards</option>
            {wards.map((ward) => <option key={ward.id} value={ward.id}>{ward.name}</option>)}
          </select>
          <select
            value={bedType}
            onChange={(event) => {
              setBedType(event.target.value)
              setPage(1)
            }}
            aria-label="Filter by bed type"
            className="min-h-[44px] w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm shadow-sm outline-none focus:border-blue-500 focus:ring-blue-500 sm:w-auto"
          >
            <option value="">All Types</option>
            {BED_TYPES.map((type) => <option key={type} value={type}>{BED_TYPE_LABEL[type]}</option>)}
          </select>
          <div className="flex items-center gap-4 lg:ml-auto">
            <span className="text-xs text-gray-600 sm:text-sm">Total Beds <span className="font-semibold">{filtered.length}</span></span>
            <span className="text-xs text-green-600 sm:text-sm">Available <span className="font-semibold">{availableCount}</span></span>
            <span className="text-xs text-red-600 sm:text-sm">Occupied <span className="font-semibold">{filtered.length - availableCount}</span></span>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-100/80 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        <div className="hidden overflow-x-auto md:block">
          <table className="min-w-full">
            <thead className="bg-gray-50/60">
              <tr>
                {['#', 'Bed Number', 'Type', 'Ward', 'Status', 'Current Occupant'].map((heading) => (
                  <th key={heading} scope="col" className="px-5 py-3.5 text-left text-[10px] font-semibold tracking-wider text-gray-400 uppercase whitespace-nowrap">{heading}</th>
                ))}
                <th scope="col" className="px-5 py-3.5 text-right text-[10px] font-semibold tracking-wider text-gray-400 uppercase whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100/60 bg-white">
              {visible.length > 0 ? visible.map((bed, index) => renderRow(bed, index)) : null}
              {current === 1 && editingId === 'new' && draft ? renderRow(draft, visible.length, true) : null}
              {visible.length === 0 && editingId !== 'new' ? (
                <tr><td colSpan={7} className="px-5 py-12 text-center text-[10px] font-medium text-gray-400">No beds found.</td></tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <div className="space-y-3 p-3 md:hidden">
          {visible.length > 0 ? visible.map((bed, index) => {
            const active = editingId === bed.id && draft
            return (
              <div key={bed.id} className="grid grid-cols-2 gap-x-4 gap-y-2.5 rounded-2xl border border-gray-100/80 bg-white p-3 shadow-[0_1px_3px_rgba(0,0,0,0.04)] sm:p-4">
                {[
                  ['#', String((current - 1) * BED_PAGE_SIZE + index + 1)],
                  ['Bed Number', bed.bedNumber],
                  ['Type', BED_TYPE_LABEL[bed.bedType] ?? bed.bedType],
                  ['Ward', bed.wardName || 'Unassigned'],
                  ['Status', bed.isAvailable ? 'ACTIVE' : 'INACTIVE'],
                  ['Current Occupant', bed.currentPatientName ?? '-'],
                ].map(([label, value]) => (
                  <div key={label} className="space-y-0.5 min-w-0">
                    <p className="truncate text-[10px] font-semibold tracking-wider text-gray-400 uppercase">{label}</p>
                    <div className="text-xs font-medium text-gray-700 break-words min-w-0">{value}</div>
                  </div>
                ))}
                <div className="col-span-2 flex justify-end gap-2 border-t border-gray-100 pt-2">
                  {active ? (
                    <>
                      <button type="button" onClick={() => saveDraft(false)} title="Save Changes" aria-label="Save bed" className="text-green-600"><Save className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                      <button type="button" onClick={cancelEdit} title="Cancel Edit" aria-label="Cancel bed edit" className="text-gray-600"><XCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                    </>
                  ) : (
                    <>
                      <button type="button" onClick={() => beginEdit(bed)} title="Edit Bed" aria-label={`Edit bed ${bed.bedNumber}`} className="text-indigo-600"><EditIcon className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                      <button type="button" onClick={() => setDeleteId(bed.id)} title="Delete Bed" aria-label={`Delete bed ${bed.bedNumber}`} className="text-red-600"><Trash2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                    </>
                  )}
                </div>
              </div>
            )
          }) : (
            <div className="rounded-2xl border border-gray-100/80 bg-white p-8 text-center">
              <p className="text-[10px] font-medium text-gray-400">No beds found.</p>
            </div>
          )}
          {current === 1 ? (
            <button
              type="button"
              onClick={beginAdd}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-dashed border-gray-300 px-3 text-xs font-bold text-blue-600"
            >
              <PlusCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Add New Bed
            </button>
          ) : null}
        </div>

        <TablePagination
          page={current}
          pageCount={pages}
          from={from}
          to={to}
          total={filtered.length}
          onPageChange={setPage}
        />
      </div>

      {deleteBed ? (
        <div className="fixed inset-0 z-[70]">
          <button type="button" aria-label="Close confirmation" onClick={() => setDeleteId(null)} className="absolute inset-0 bg-black/50" />
          <div role="dialog" aria-modal="true" aria-label="Delete Bed" className="absolute inset-x-0 bottom-0 rounded-t-3xl bg-white p-5 shadow-2xl md:inset-0 md:m-auto md:h-fit md:max-w-lg md:rounded-2xl">
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-300 md:hidden" />
            <h3 className="text-lg font-bold tracking-tight text-gray-900 md:text-xl">Delete Bed</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Are you sure you want to delete bed "{deleteBed.bedNumber}"? This action cannot be undone.
            </p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button type="button" onClick={() => setDeleteId(null)} className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-gray-200 px-4 text-sm font-bold text-gray-600">Cancel</button>
              <button
                type="button"
                onClick={() => {
                  setNotice(`Deleting bed ${deleteBed.bedNumber}`)
                  setDeleteId(null)
                }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-red-600 px-4 text-sm font-bold text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
