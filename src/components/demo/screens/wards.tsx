'use client'

import { useMemo, useState } from 'react'
import { Check, Pencil, Plus, Search, Trash2, X } from 'lucide-react'
import { prod } from '@/components/demo/ui'
import { cn } from '@/lib/utils'
import {
  WARD_BLOCKS,
  WARD_FLOORS,
  WARD_TYPES,
  wards as fixtureWards,
  type Ward,
  type WardBlock,
  type WardType,
} from '@/lib/data/demo-facility'

function blankWard(): Ward {
  return {
    id: 'new',
    name: '',
    wardType: 'GENERAL',
    floor: 'Ground',
    block: 'MAIN',
    capacity: 0,
    currentOccupancy: 0,
    availableBeds: 0,
    isFull: false,
    utilizationPercentage: 0,
  }
}

function occupancyTone(percentage: number) {
  if (percentage > 80) return 'bg-red-500'
  if (percentage > 60) return 'bg-yellow-500'
  return 'bg-green-500'
}

function EditableCell({
  label,
  value,
  onChange,
  type = 'text',
  required,
  min,
}: {
  label: string
  value: string | number
  onChange: (value: string) => void
  type?: string
  required?: boolean
  min?: number
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-[10px] font-bold tracking-wider text-gray-500 uppercase md:hidden">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        min={min}
        className="h-11 w-full rounded-lg border border-gray-300 px-2 text-[13px] outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 md:h-11 md:px-3"
      />
    </label>
  )
}

export function WardsScreen() {
  const [query, setQuery] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState<Ward | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const rows = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return fixtureWards
    return fixtureWards.filter((ward) => ward.name.toLowerCase().includes(term))
  }, [query])

  const beginEdit = (ward: Ward) => {
    setEditingId(ward.id)
    setDraft({ ...ward })
  }

  const beginAdd = () => {
    setEditingId('new')
    setDraft(blankWard())
  }

  const cancelEdit = () => {
    setEditingId(null)
    setDraft(null)
  }

  const saveDraft = () => {
    if (!draft) return
    if (!draft.name.trim()) {
      setNotice('Ward Name is required')
      return
    }
    if (Number(draft.capacity) < 0) {
      setNotice('Capacity must be at least 0')
      return
    }
    setNotice(editingId === 'new' ? 'Creating ward' : 'Saving ward changes')
    cancelEdit()
  }

  const deleteWard = fixtureWards.find((ward) => ward.id === deleteId) ?? null

  return (
    <div className={cn('mx-auto max-w-7xl min-h-[100dvh] space-y-6 px-4 pt-6 pb-24 md:p-6 md:pb-6', prod.font)}>
      {notice ? (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-600">
          <span>{notice} is outside this preview — nothing was saved and no facility record changed.</span>
          <button type="button" onClick={() => setNotice(null)} className="shrink-0 font-semibold text-[#243062]">Dismiss</button>
        </div>
      ) : null}

      <div className="flex justify-start">
        <div className="relative w-full max-w-xs">
          <Search className="absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-gray-400" strokeWidth={2} aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search wards..."
            aria-label="Search wards"
            className="min-h-[44px] w-full rounded-xl border border-gray-300 pr-11 pl-11 text-base shadow-sm outline-none focus:border-blue-500 focus:ring-blue-500"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear ward search"
              className="absolute top-1/2 right-3 h-5 w-5 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      <div className="overflow-hidden rounded-lg bg-white shadow">
        <div className="overflow-x-auto">
          <table className="hidden w-full min-w-[1000px] table-fixed md:table">
            <thead className="sticky top-0 bg-[#f8fafc]">
              <tr>
                <th className="w-12 px-2 py-2 text-left text-[10px] font-black tracking-widest text-gray-400 uppercase">S/N</th>
                {['Ward Name', 'Type', 'Floor', 'Block', 'Capacity', 'Occupancy', 'Status'].map((heading) => (
                  <th key={heading} scope="col" className="px-2 py-2 text-left text-[10px] font-black tracking-widest text-gray-400 uppercase">{heading}</th>
                ))}
                <th className="w-20 px-2 py-2"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {editingId === 'new' && draft ? (
                <tr className="border-l-[2.5px] border-blue-500 bg-[#f0f7ff]">
                  <td className="px-2 py-2 text-[11px] text-gray-400">#</td>
                  <td className="px-2 py-1"><EditableCell label="Ward Name" required value={draft.name} onChange={(value) => setDraft({ ...draft, name: value })} /></td>
                  <td className="px-2 py-1">
                    <select value={draft.wardType} onChange={(event) => setDraft({ ...draft, wardType: event.target.value as WardType })} className="h-11 w-full rounded-lg border border-gray-300 px-2 text-[13px]">
                      {WARD_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
                    </select>
                  </td>
                  <td className="px-2 py-1">
                    <select value={draft.floor} onChange={(event) => setDraft({ ...draft, floor: event.target.value })} className="h-11 w-full rounded-lg border border-gray-300 px-2 text-[13px]">
                      {WARD_FLOORS.map((floor) => <option key={floor.value} value={floor.value}>{floor.label}</option>)}
                    </select>
                  </td>
                  <td className="px-2 py-1">
                    <select value={draft.block} onChange={(event) => setDraft({ ...draft, block: event.target.value as WardBlock })} className="h-11 w-full rounded-lg border border-gray-300 px-2 text-[13px]">
                      {WARD_BLOCKS.map((block) => <option key={block.value} value={block.value}>{block.label}</option>)}
                    </select>
                  </td>
                  <td className="px-2 py-1"><EditableCell label="Capacity" type="number" required min={0} value={draft.capacity} onChange={(value) => setDraft({ ...draft, capacity: Number(value) })} /></td>
                  <td className="px-2 py-2 text-xs text-gray-400">—</td>
                  <td className="px-2 py-2 text-xs text-gray-400">—</td>
                  <td className="px-2 py-2">
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={saveDraft} title="Save" aria-label="Save ward" className="flex h-6 w-6 items-center justify-center rounded bg-green-600 text-white"><Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
                      <button type="button" onClick={cancelEdit} title="Cancel" aria-label="Cancel ward edit" className="flex h-6 w-6 items-center justify-center rounded bg-gray-100 text-gray-600"><X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
                    </div>
                  </td>
                </tr>
              ) : null}
              {rows.map((ward, index) => {
                const active = editingId === ward.id && draft
                return (
                  <tr key={ward.id} className={cn('group hover:bg-[#f8fafc]', active ? 'border-l-[2.5px] border-blue-500 bg-[#f0f7ff]' : '')}>
                    <td className="px-2 py-2 text-[11px] text-gray-400">{index + 1}</td>
                    <td className="px-2 py-1">
                      {active ? (
                        <EditableCell label="Ward Name" required value={draft.name} onChange={(value) => setDraft({ ...draft, name: value })} />
                      ) : (
                        <div className="font-medium text-gray-900">{ward.name}</div>
                      )}
                    </td>
                    <td className="px-2 py-1">
                      {active ? (
                        <select value={draft.wardType} onChange={(event) => setDraft({ ...draft, wardType: event.target.value as WardType })} className="h-11 w-full rounded-lg border border-gray-300 px-2 text-[13px]">
                          {WARD_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
                        </select>
                      ) : (
                        <span className="inline-block rounded-full bg-blue-600 px-3 py-1 text-xs font-medium text-white">{ward.wardType}</span>
                      )}
                    </td>
                    <td className="px-2 py-1">
                      {active ? (
                        <select value={draft.floor} onChange={(event) => setDraft({ ...draft, floor: event.target.value })} className="h-11 w-full rounded-lg border border-gray-300 px-2 text-[13px]">
                          {WARD_FLOORS.map((floor) => <option key={floor.value} value={floor.value}>{floor.label}</option>)}
                        </select>
                      ) : (
                        <span className="text-xs text-gray-800">{WARD_FLOORS.find((floor) => floor.value === ward.floor)?.label ?? ward.floor}</span>
                      )}
                    </td>
                    <td className="px-2 py-1">
                      {active ? (
                        <select value={draft.block} onChange={(event) => setDraft({ ...draft, block: event.target.value as WardBlock })} className="h-11 w-full rounded-lg border border-gray-300 px-2 text-[13px]">
                          {WARD_BLOCKS.map((block) => <option key={block.value} value={block.value}>{block.label}</option>)}
                        </select>
                      ) : (
                        <span className="text-xs text-gray-800">{WARD_BLOCKS.find((block) => block.value === ward.block)?.label ?? ward.block}</span>
                      )}
                    </td>
                    <td className="px-2 py-1">
                      {active ? (
                        <EditableCell label="Capacity" type="number" required min={0} value={draft.capacity} onChange={(value) => setDraft({ ...draft, capacity: Number(value) })} />
                      ) : (
                        <div className="text-center">{ward.capacity}</div>
                      )}
                    </td>
                    <td className="px-2 py-2">
                      <div className="w-full">
                        <div className="mb-1 flex justify-between text-sm font-medium text-gray-700">
                          <span>{ward.currentOccupancy}/{ward.capacity}</span>
                          <span>{ward.utilizationPercentage}%</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-gray-200">
                          <div className={cn('h-2 rounded-full transition-all', occupancyTone(ward.utilizationPercentage))} style={{ width: `${ward.utilizationPercentage}%` }} />
                        </div>
                      </div>
                    </td>
                    <td className="px-2 py-2">
                      <span className={cn('rounded-full px-2 py-1 text-xs font-medium', ward.isFull ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800')}>
                        {ward.isFull ? 'Full' : 'Available'}
                      </span>
                    </td>
                    <td className="px-2 py-2">
                      {active ? (
                        <div className="flex items-center gap-2">
                          <button type="button" onClick={saveDraft} title="Save" aria-label="Save ward" className="flex h-6 w-6 items-center justify-center rounded bg-green-600 text-white"><Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
                          <button type="button" onClick={cancelEdit} title="Cancel" aria-label="Cancel ward edit" className="flex h-6 w-6 items-center justify-center rounded bg-gray-100 text-gray-600"><X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 opacity-50 transition-opacity group-hover:opacity-100">
                          <button type="button" onClick={() => beginEdit(ward)} title="Edit" aria-label={`Edit ${ward.name}`} className="flex h-6 w-6 items-center justify-center text-blue-500 hover:text-blue-700"><Pencil className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
                          <button type="button" onClick={() => setDeleteId(ward.id)} title="Delete" aria-label={`Delete ${ward.name}`} className="flex h-6 w-6 items-center justify-center text-red-500 hover:text-red-700"><Trash2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
                        </div>
                      )}
                    </td>
                  </tr>
                )
              })}
              {rows.length === 0 ? (
                <tr><td colSpan={9} className="px-3 py-8 text-center text-xs text-gray-400">No wards found. Click 'Add New Ward' to get started.</td></tr>
              ) : null}
            </tbody>
          </table>

          <div className="space-y-2 p-2 md:hidden">
            {editingId === 'new' && draft ? (
              <div className="space-y-2 rounded-xl border border-gray-200 bg-white p-3 shadow-sm ring-2 ring-blue-500">
                <div className="grid grid-cols-1 gap-2">
                  <EditableCell label="Ward Name" required value={draft.name} onChange={(value) => setDraft({ ...draft, name: value })} />
                  <label className="block">
                    <span className="mb-1 block text-[10px] font-bold tracking-wider text-gray-500 uppercase">Type</span>
                    <select value={draft.wardType} onChange={(event) => setDraft({ ...draft, wardType: event.target.value as WardType })} className="h-11 w-full rounded-lg border border-gray-300 px-2 text-[13px]">
                      {WARD_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[10px] font-bold tracking-wider text-gray-500 uppercase">Floor</span>
                    <select value={draft.floor} onChange={(event) => setDraft({ ...draft, floor: event.target.value })} className="h-11 w-full rounded-lg border border-gray-300 px-2 text-[13px]">
                      {WARD_FLOORS.map((floor) => <option key={floor.value} value={floor.value}>{floor.label}</option>)}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[10px] font-bold tracking-wider text-gray-500 uppercase">Block</span>
                    <select value={draft.block} onChange={(event) => setDraft({ ...draft, block: event.target.value as WardBlock })} className="h-11 w-full rounded-lg border border-gray-300 px-2 text-[13px]">
                      {WARD_BLOCKS.map((block) => <option key={block.value} value={block.value}>{block.label}</option>)}
                    </select>
                  </label>
                  <EditableCell label="Capacity" type="number" required min={0} value={draft.capacity} onChange={(value) => setDraft({ ...draft, capacity: Number(value) })} />
                </div>
                <div className="flex gap-2 border-t border-gray-100 pt-2">
                  <button type="button" onClick={saveDraft} className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 text-[13px] font-bold text-white"><Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" />Save</button>
                  <button type="button" onClick={cancelEdit} className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-gray-100 text-[13px] font-bold text-gray-600"><X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />Cancel</button>
                </div>
              </div>
            ) : null}
            {rows.map((ward, index) => {
              const active = editingId === ward.id && draft
              return (
                <div key={ward.id} className={cn('space-y-2 rounded-xl border border-gray-200 bg-white p-3 shadow-sm', active ? 'ring-2 ring-blue-500' : '')}>
                  <p className="text-[10px] font-black tracking-widest text-gray-400 uppercase">#{index + 1}</p>
                  {active ? (
                    <div className="grid grid-cols-1 gap-2">
                      <EditableCell label="Ward Name" required value={draft.name} onChange={(value) => setDraft({ ...draft, name: value })} />
                      <label className="block">
                        <span className="mb-1 block text-[10px] font-bold tracking-wider text-gray-500 uppercase">Type</span>
                        <select value={draft.wardType} onChange={(event) => setDraft({ ...draft, wardType: event.target.value as WardType })} className="h-11 w-full rounded-lg border border-gray-300 px-2 text-[13px]">
                          {WARD_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
                        </select>
                      </label>
                      <EditableCell label="Capacity" type="number" required min={0} value={draft.capacity} onChange={(value) => setDraft({ ...draft, capacity: Number(value) })} />
                    </div>
                  ) : (
                    <>
                      {[
                        ['Ward Name', ward.name],
                        ['Type', ward.wardType],
                        ['Floor', WARD_FLOORS.find((floor) => floor.value === ward.floor)?.label ?? ward.floor],
                        ['Block', WARD_BLOCKS.find((block) => block.value === ward.block)?.label ?? ward.block],
                        ['Capacity', String(ward.capacity)],
                        ['Occupancy', `${ward.currentOccupancy}/${ward.capacity} · ${ward.utilizationPercentage}%`],
                      ].map(([label, value]) => (
                        <div key={label} className="flex items-start gap-2">
                          <span className="w-1/3 shrink-0 text-[10px] font-bold tracking-wider text-gray-400 uppercase">{label}</span>
                          <span className="min-w-0 flex-1 text-right text-sm text-gray-800 break-words">{value}</span>
                        </div>
                      ))}
                      <div className="h-2 w-full rounded-full bg-gray-200">
                        <div className={cn('h-2 rounded-full transition-all', occupancyTone(ward.utilizationPercentage))} style={{ width: `${ward.utilizationPercentage}%` }} />
                      </div>
                      <div className="flex justify-end">
                        <span className={cn('rounded-full px-2 py-1 text-xs font-medium', ward.isFull ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800')}>
                          {ward.isFull ? 'Full' : 'Available'}
                        </span>
                      </div>
                    </>
                  )}
                  <div className="flex min-h-[44px] items-center gap-2 border-t border-gray-100 pt-2">
                    {active ? (
                      <>
                        <button type="button" onClick={saveDraft} className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 text-[13px] font-bold text-white"><Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" />Save</button>
                        <button type="button" onClick={cancelEdit} className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-gray-100 text-[13px] font-bold text-gray-600"><X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />Cancel</button>
                      </>
                    ) : (
                      <>
                        <button type="button" onClick={() => beginEdit(ward)} aria-label={`Edit ${ward.name}`} className="rounded-full p-3 text-blue-600 hover:bg-blue-50"><Pencil className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                        <button type="button" onClick={() => setDeleteId(ward.id)} aria-label={`Delete ${ward.name}`} className="rounded-full p-3 text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                      </>
                    )}
                  </div>
                </div>
              )
            })}
            {rows.length === 0 ? <p className="py-12 text-center text-sm text-gray-400">No wards found. Click 'Add New Ward' to get started.</p> : null}
          </div>
        </div>

        <div className="bg-[#fafbfc] px-3 py-2">
          <button
            type="button"
            onClick={beginAdd}
            className="inline-flex min-h-[44px] items-center gap-[5px] rounded px-2 text-xs font-medium text-blue-500 hover:bg-blue-50"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            Add New Ward
          </button>
        </div>
      </div>

      {deleteWard ? (
        <div className="fixed inset-0 z-[70]">
          <button type="button" aria-label="Close confirmation" onClick={() => setDeleteId(null)} className="absolute inset-0 bg-black/50" />
          <div role="dialog" aria-modal="true" aria-label="Delete Ward" className="absolute inset-x-0 bottom-0 rounded-t-3xl bg-white p-5 shadow-2xl md:inset-0 md:m-auto md:h-fit md:max-w-lg md:rounded-2xl">
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-300 md:hidden" />
            <h3 className="text-lg font-bold tracking-tight text-gray-900 md:text-xl">Delete Ward</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Are you sure you want to delete "{deleteWard.name}"? This action cannot be undone.
            </p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button type="button" onClick={() => setDeleteId(null)} className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-gray-200 px-4 text-sm font-bold text-gray-600">Cancel</button>
              <button
                type="button"
                onClick={() => {
                  setNotice(`Deleting ward ${deleteWard.name}`)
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
