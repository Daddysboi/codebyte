'use client'

import { useMemo, useState } from 'react'
import { Pencil, Plus, Search, X } from 'lucide-react'
import { TablePagination } from '@/components/emr/data-table'
import { prod } from '@/components/demo/ui'
import { cn } from '@/lib/utils'
import {
  LEAVE_TYPE_PAGE_SIZE,
  leaveTypeRecords,
  type LeaveTypeRecord,
} from '@/lib/data/demo-leave-types'

type FormState = {
  name: string
  code: string
  defaultDays: string
  description: string
  isActive: boolean
}

function HeldNotice({ text, onDismiss }: { text: string; onDismiss: () => void }) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-600">
      <span>{text} is outside this preview — nothing was saved and no leave type changed.</span>
      <button type="button" onClick={onDismiss} className="shrink-0 font-semibold text-[#243062]">Dismiss</button>
    </div>
  )
}

function StatusBadge({ active }: { active: boolean }) {
  return (
    <span className={cn('inline-flex rounded-full px-2 py-0.5 text-xs font-medium', active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800')}>
      {active ? 'Active' : 'Inactive'}
    </span>
  )
}

export function LeaveTypesScreen() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [form, setForm] = useState<FormState | null>(null)
  const [editing, setEditing] = useState<LeaveTypeRecord | null>(null)
  const [deactivate, setDeactivate] = useState<LeaveTypeRecord | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return leaveTypeRecords
    return leaveTypeRecords.filter((record) =>
      `${record.name} ${record.code}`.toLowerCase().includes(term),
    )
  }, [search])

  const pages = Math.max(1, Math.ceil(filtered.length / LEAVE_TYPE_PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = filtered.slice((current - 1) * LEAVE_TYPE_PAGE_SIZE, current * LEAVE_TYPE_PAGE_SIZE)
  const from = filtered.length === 0 ? 0 : (current - 1) * LEAVE_TYPE_PAGE_SIZE + 1
  const to = Math.min(current * LEAVE_TYPE_PAGE_SIZE, filtered.length)

  const openCreate = () => {
    setEditing(null)
    setForm({ name: '', code: '', defaultDays: '10', description: '', isActive: true })
  }

  const openEdit = (record: LeaveTypeRecord) => {
    setEditing(record)
    setForm({
      name: record.name,
      code: record.code,
      defaultDays: String(record.defaultDays),
      description: record.description,
      isActive: record.isActive,
    })
  }

  const closeForm = () => {
    setForm(null)
    setEditing(null)
  }

  const saveForm = () => {
    if (!form) return
    if (!form.name.trim() || !form.code.trim()) {
      setNotice('Name and Code are required')
      return
    }
    setNotice(editing ? 'Leave type updated successfully' : 'Leave type created successfully')
    closeForm()
  }

  return (
    <div className={cn('p-4 sm:p-6 max-w-7xl mx-auto space-y-4 sm:space-y-6', prod.font)}>
      {notice ? <HeldNotice text={notice} onDismiss={() => setNotice(null)} /> : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" strokeWidth={2} aria-hidden="true" />
          <input
            type="text"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setPage(1)
            }}
            placeholder="Search leave types..."
            aria-label="Search leave types"
            className="h-11 min-h-[44px] w-full rounded-xl border border-gray-200 bg-white pr-4 pl-10 text-sm shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-sky-600 px-5 text-sm font-semibold text-white hover:bg-sky-700"
        >
          <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" /> Add Leave Type
        </button>
      </div>

      <div className="hidden overflow-hidden rounded-xl border border-gray-200 bg-white md:block">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              {['Name', 'Code', 'Default Days', 'Status'].map((heading) => (
                <th key={heading} scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">{heading}</th>
              ))}
              <th scope="col" className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {visible.length ? visible.map((record) => (
              <tr key={record.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm font-medium text-gray-900">{record.name}</td>
                <td className="px-4 py-3 text-xs text-gray-600">{record.code}</td>
                <td className="px-4 py-3 text-xs text-gray-600">{record.defaultDays}</td>
                <td className="px-4 py-3"><StatusBadge active={record.isActive} /></td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <button type="button" onClick={() => openEdit(record)} aria-label={`Edit ${record.name}`} className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-gray-200 px-2 text-xs font-bold text-blue-700 hover:bg-blue-50">
                      <Pencil className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Edit
                    </button>
                    <button type="button" onClick={() => setDeactivate(record)} aria-label={`Deactivate ${record.name}`} className="min-h-[36px] rounded-lg border border-gray-200 px-2 text-xs font-bold text-red-700 hover:bg-red-50">
                      Deactivate
                    </button>
                  </div>
                </td>
              </tr>
            )) : (
              <tr><td colSpan={5} className="px-4 py-12 text-center text-xs text-gray-400">No leave types found</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {visible.length ? visible.map((record) => (
          <div key={record.id} className="space-y-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm font-bold text-gray-900">{record.name}</p>
                <p className="mt-0.5 text-[10px] font-semibold tracking-wider text-gray-400 uppercase">{record.code}</p>
              </div>
              <StatusBadge active={record.isActive} />
            </div>
            <p className="text-xs text-gray-500">{record.defaultDays} days per year</p>
            <div className="flex items-center gap-2 border-t border-gray-100 pt-3">
              <button type="button" onClick={() => openEdit(record)} className="min-h-[44px] flex-1 rounded-xl border border-gray-200 text-xs font-bold text-blue-700">Edit</button>
              <button type="button" onClick={() => setDeactivate(record)} className="min-h-[44px] flex-1 rounded-xl border border-gray-200 text-xs font-bold text-red-700">Deactivate</button>
            </div>
          </div>
        )) : <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-xs text-gray-400">No leave types found</div>}
      </div>

      <TablePagination page={current} pageCount={pages} from={from} to={to} total={filtered.length} onPageChange={setPage} />

      {form ? (
        <div className="fixed inset-0 z-[70]">
          <button type="button" aria-label="Close leave type form" onClick={closeForm} className="absolute inset-0 bg-black/50" />
          <div role="dialog" aria-modal="true" aria-label={editing ? 'Edit Leave Type' : 'Create Leave Type'} className="absolute inset-x-0 bottom-0 rounded-t-3xl bg-white shadow-2xl md:inset-0 md:m-auto md:h-fit md:max-w-lg md:rounded-2xl">
            <div className="mx-auto mt-3 h-1.5 w-12 rounded-full bg-slate-300 md:hidden" />
            <div className="space-y-4 p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-gray-900">{editing ? 'Edit Leave Type' : 'Create Leave Type'}</h3>
                <button type="button" onClick={closeForm} aria-label="Close" className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100"><X className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
              </div>
              <label className="block">
                <span className="mb-1 block text-[11px] font-bold text-gray-600">Name *</span>
                <input type="text" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="e.g. Annual Leave" aria-label="Name" className="h-11 w-full rounded-xl border border-gray-200 px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
              </label>
              <label className="block">
                <span className="mb-1 block text-[11px] font-bold text-gray-600">Code *</span>
                <input type="text" value={form.code} onChange={(event) => setForm({ ...form, code: event.target.value })} placeholder="e.g. ANNUAL" aria-label="Code" className="h-11 w-full rounded-xl border border-gray-200 px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
              </label>
              <label className="block">
                <span className="mb-1 block text-[11px] font-bold text-gray-600">Default Days per Year</span>
                <input type="number" min={0} value={form.defaultDays} onChange={(event) => setForm({ ...form, defaultDays: event.target.value })} aria-label="Default Days per Year" className="h-11 w-full rounded-xl border border-gray-200 px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
              </label>
              <label className="block">
                <span className="mb-1 block text-[11px] font-bold text-gray-600">Description</span>
                <input type="text" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} aria-label="Description" className="h-11 w-full rounded-xl border border-gray-200 px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
              </label>
              <label className="flex cursor-pointer items-center gap-2">
                <input type="checkbox" checked={form.isActive} onChange={(event) => setForm({ ...form, isActive: event.target.checked })} className="h-4 w-4 accent-blue-600" />
                <span className="text-sm font-medium text-gray-700">Active</span>
              </label>
              <div className="flex justify-end gap-2 border-t border-gray-100 pt-4">
                <button type="button" onClick={closeForm} className="min-h-[44px] rounded-xl border border-gray-200 px-4 text-sm font-bold text-gray-600">Cancel</button>
                <button type="button" onClick={saveForm} className="min-h-[44px] rounded-xl bg-sky-600 px-4 text-sm font-bold text-white">{editing ? 'Update' : 'Create'}</button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {deactivate ? (
        <div className="fixed inset-0 z-[70] flex min-h-screen items-center justify-center bg-black/50 p-4">
          <div role="dialog" aria-modal="true" aria-label="Deactivate Leave Type" className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-bold text-gray-900">Deactivate Leave Type</h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">Deactivate {deactivate.name}? It will no longer be available for new leave requests.</p>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setDeactivate(null)} className="min-h-[44px] rounded-xl border border-gray-200 px-4 text-sm font-bold text-gray-600">Cancel</button>
              <button type="button" onClick={() => { setNotice('Leave type deactivated successfully'); setDeactivate(null) }} className="min-h-[44px] rounded-xl bg-red-600 px-4 text-sm font-bold text-white">Deactivate</button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
