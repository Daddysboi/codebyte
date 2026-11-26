'use client'

import { useMemo, useState } from 'react'
import {
  BarChart3,
  ChevronRight,
  Clock,
  Copy,
  Download,
  Info,
  Package,
  Pencil,
  Plus,
  Search,
  Send,
  Trash2,
  Upload,
  UserRound,
  X,
} from 'lucide-react'
import { prod } from '@/components/demo/ui'
import { cn } from '@/lib/utils'
import {
  SUPPLIER_TYPES,
  formatProcurementDate,
  suppliers as fixtureSuppliers,
  supplyBatches,
  type Supplier,
  type SupplyBatch,
} from '@/lib/data/demo-procurement'

type Tab = 'suppliers' | 'records' | 'consignments' | 'quick-upload'
type Modal = 'delete' | 'token' | null

type UploadRow = {
  key: string
  drugName: string
  strength: string
  dosageForm: string
  packSize: string
  quantity: string
  costPrice: string
  isControlled: boolean
  batchNumber: string
  expiryDate: string
  manufacturer: string
  baseUnit: string
  packageUnit: string
  conversionFactor: string
}

let uploadSequence = 0

function blankUploadRow(): UploadRow {
  uploadSequence += 1
  return {
    key: `upload-${uploadSequence}`,
    drugName: '',
    strength: '',
    dosageForm: '',
    packSize: '1',
    quantity: '1',
    costPrice: '0',
    isControlled: false,
    batchNumber: '',
    expiryDate: '',
    manufacturer: '',
    baseUnit: '',
    packageUnit: '',
    conversionFactor: '1',
  }
}

function rowTotal(row: UploadRow) {
  return Number(row.quantity || 0) * Number(row.costPrice || 0)
}

const TABS: { value: Tab; label: string }[] = [
  { value: 'suppliers', label: 'Suppliers' },
  { value: 'records', label: 'Records' },
  { value: 'consignments', label: 'Consignments' },
  { value: 'quick-upload', label: 'Quick Upload' },
]

function verificationLabel(supplier: Supplier) {
  if (!supplier.isExternal) return { label: 'INTERNAL', tone: 'bg-blue-100 text-blue-800' }
  if (supplier.isVerified) return { label: 'VERIFIED', tone: 'bg-green-100 text-green-800' }
  return { label: 'PENDING', tone: 'bg-yellow-100 text-yellow-800' }
}

function batchTone(status: SupplyBatch['status']) {
  if (status === 'APPROVED') return 'bg-green-50 text-green-700 border-green-100'
  if (status === 'PENDING_APPROVAL') return 'bg-yellow-50 text-yellow-700 border-yellow-100'
  if (status === 'REVERSED') return 'bg-purple-50 text-purple-700 border-purple-100'
  if (status === 'REJECTED') return 'bg-red-100 text-red-700 border-red-200'
  if (status === 'MIXED') return 'bg-orange-50 text-orange-700 border-orange-100'
  return 'bg-gray-50 text-gray-700 border-gray-100'
}

function HeldNotice({ text, onDismiss }: { text: string; onDismiss: () => void }) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-600">
      <span>{text} is outside this preview — nothing was saved and no facility record changed.</span>
      <button
        type="button"
        onClick={onDismiss}
        className="shrink-0 text-[11px] font-semibold text-[#243062]"
      >
        Dismiss
      </button>
    </div>
  )
}

function EditableCell({
  label,
  value,
  onChange,
  type = 'text',
  required,
  placeholder,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  type?: string
  required?: boolean
  placeholder?: string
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
        placeholder={placeholder}
        required={required}
        className="h-11 min-h-[44px] w-full rounded border border-gray-200 px-2 text-xs outline-none focus:ring-2 focus:ring-blue-500/20 md:h-8"
      />
    </label>
  )
}

export function SuppliersScreen() {
  const [tab, setTab] = useState<Tab>('suppliers')
  const [query, setQuery] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState<Supplier | null>(null)
  const [expandedBatch, setExpandedBatch] = useState<string | null>(null)
  const [modal, setModal] = useState<Modal>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [uploadRows, setUploadRows] = useState<UploadRow[]>([])
  const [stagedRows, setStagedRows] = useState<UploadRow[]>([])
  const [logisticsCost, setLogisticsCost] = useState('0')
  const [otherOverheads, setOtherOverheads] = useState('0')
  const [auditNotes, setAuditNotes] = useState('')

  const rows = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return fixtureSuppliers
    return fixtureSuppliers.filter((supplier) =>
      [supplier.firstName, supplier.lastName, supplier.companyName, supplier.email]
        .join(' ')
        .toLowerCase()
        .includes(term),
    )
  }, [query])

  const beginEdit = (supplier: Supplier) => {
    setEditingId(supplier.id)
    setDraft({ ...supplier })
  }

  const beginAdd = () => {
    setEditingId('new')
    setDraft({
      id: 'new',
      firstName: '',
      lastName: '',
      companyName: '',
      email: '',
      phoneNumber: '',
      supplierType: 'PHARMACEUTICAL',
      isExternal: true,
      isVerified: false,
      state: '',
      street: '',
      createdAt: '2026-03-13',
    })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setDraft(null)
  }

  const saveDraft = () => {
    if (!draft) return
    if (!draft.email.trim()) {
      setNotice('Email is required')
      return
    }
    if (!draft.phoneNumber.trim()) {
      setNotice('Phone is required')
      return
    }
    setNotice(editingId === 'new' ? 'Creating supplier' : 'Saving supplier changes')
    cancelEdit()
  }

  const updateUploadRow = (key: string, patch: Partial<UploadRow>) => {
    setUploadRows((current) =>
      current.map((row) => (row.key === key ? { ...row, ...patch } : row)),
    )
  }

  const stageConsignment = () => {
    if (uploadRows.length === 0) {
      setNotice('Add at least one consignment row')
      return
    }
    setStagedRows(uploadRows)
    setUploadRows([])
    setTab('consignments')
    setNotice('Staging consignment')
  }

  const quickUploadTotal = uploadRows.reduce((sum, row) => sum + rowTotal(row), 0)
  const stagedItemsTotal = stagedRows.reduce((sum, row) => sum + rowTotal(row), 0)
  const grandTotal =
    stagedItemsTotal + Number(logisticsCost || 0) + Number(otherOverheads || 0)

  return (
    <div className={cn('min-h-[100dvh] space-y-6 px-4 pt-6 pb-24 overflow-x-hidden md:pb-12', prod.font)}>
      {notice ? <HeldNotice text={notice} onDismiss={() => setNotice(null)} /> : null}

      <div className="flex flex-col gap-3 border-b border-slate-200 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4 overflow-x-auto no-scrollbar">
          {TABS.map((entry) => (
            <button
              key={entry.value}
              type="button"
              onClick={() => {
                setTab(entry.value)
                setNotice(null)
              }}
              aria-pressed={tab === entry.value}
              className={cn(
                'border-b-2 px-1 py-2 text-xs font-bold tracking-wider whitespace-nowrap uppercase transition-colors sm:text-sm',
                tab === entry.value
                  ? 'border-[#243062] text-[#243062]'
                  : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700',
              )}
            >
              {entry.label}
            </button>
          ))}
        </div>
        {(tab === 'suppliers' || tab === 'records') && (
          <div className="relative w-full md:w-72 md:shrink-0">
            <Search
              className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              strokeWidth={2}
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={tab === 'suppliers' ? 'Search suppliers...' : 'Search records...'}
              aria-label={tab === 'suppliers' ? 'Search suppliers' : 'Search records'}
              className="h-10 min-h-[40px] w-full rounded-xl border border-slate-200 bg-white pr-4 pl-9 text-[13px] font-medium outline-none transition-all placeholder:text-slate-400 focus:border-slate-300 focus:ring-2 focus:ring-slate-900/5"
            />
          </div>
        )}
      </div>

      {tab === 'suppliers' ? (
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
            <table className="hidden w-full min-w-[900px] table-fixed md:table">
              <thead className="sticky top-0 bg-[#f8fafc]">
                <tr>
                  <th className="w-12 px-2 py-2 text-left text-[10px] font-black tracking-widest text-gray-400 uppercase">S/N</th>
                  {['First Name', 'Last Name', 'Company Name', 'Email', 'Phone', 'Type', 'Verification Status', 'State', 'Street', 'Created'].map(
                    (heading) => (
                      <th
                        key={heading}
                        scope="col"
                        className="px-2 py-2 text-left text-[10px] font-black tracking-widest text-gray-400 uppercase"
                      >
                        {heading}
                      </th>
                    ),
                  )}
                  <th className="w-24 px-2 py-2"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {editingId === 'new' && draft ? (
                  <tr className="border-l-2 border-blue-500 bg-[#f0f7ff]">
                    <td className="px-2 py-2 text-[11px] text-gray-400">#</td>
                    <td className="px-2 py-1"><EditableCell label="First Name" value={draft.firstName} onChange={(value) => setDraft({ ...draft, firstName: value })} placeholder="Enter first name" /></td>
                    <td className="px-2 py-1"><EditableCell label="Last Name" value={draft.lastName} onChange={(value) => setDraft({ ...draft, lastName: value })} placeholder="Enter last name" /></td>
                    <td className="px-2 py-1"><EditableCell label="Company Name" value={draft.companyName} onChange={(value) => setDraft({ ...draft, companyName: value })} placeholder="Enter supplier company name" /></td>
                    <td className="px-2 py-1"><EditableCell label="Email" type="email" required value={draft.email} onChange={(value) => setDraft({ ...draft, email: value })} placeholder="Enter email" /></td>
                    <td className="px-2 py-1"><EditableCell label="Phone" type="tel" required value={draft.phoneNumber} onChange={(value) => setDraft({ ...draft, phoneNumber: value })} placeholder="Enter phone" /></td>
                    <td className="px-2 py-1">
                      <select value={draft.supplierType} onChange={(event) => setDraft({ ...draft, supplierType: event.target.value as Supplier['supplierType'] })} className="h-8 w-full rounded border border-gray-200 px-1 text-[11px]">
                        {SUPPLIER_TYPES.map((type) => <option key={type} value={type}>{type.replace('_', ' ')}</option>)}
                      </select>
                    </td>
                    <td className="px-2 py-1 text-[11px] text-gray-400">—</td>
                    <td className="px-2 py-1"><EditableCell label="State" value={draft.state} onChange={(value) => setDraft({ ...draft, state: value })} placeholder="Enter state" /></td>
                    <td className="px-2 py-1"><EditableCell label="Street" value={draft.street} onChange={(value) => setDraft({ ...draft, street: value })} placeholder="Enter street" /></td>
                    <td className="px-2 py-2">
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={saveDraft} className="rounded bg-green-600 px-2 py-1 text-[10px] font-bold text-white">Save</button>
                        <button type="button" onClick={cancelEdit} className="rounded bg-gray-100 px-2 py-1 text-[10px] font-bold text-gray-600">Cancel</button>
                      </div>
                    </td>
                  </tr>
                ) : null}
                {rows.map((supplier, index) => {
                  const active = editingId === supplier.id && draft
                  const badge = verificationLabel(supplier)
                  return (
                    <tr
                      key={supplier.id}
                      className={cn(
                        'group hover:bg-[#f8fafc]',
                        active ? 'border-l-2 border-blue-500 bg-[#f0f7ff]' : '',
                      )}
                    >
                      <td className="px-2 py-2 text-[11px] text-gray-400">{index + 1}</td>
                      <td className="px-2 py-1">{active ? <EditableCell label="First Name" value={draft.firstName} onChange={(value) => setDraft({ ...draft, firstName: value })} /> : <span className="text-[11px] text-gray-800">{supplier.firstName}</span>}</td>
                      <td className="px-2 py-1">{active ? <EditableCell label="Last Name" value={draft.lastName} onChange={(value) => setDraft({ ...draft, lastName: value })} /> : <span className="text-[11px] text-gray-800">{supplier.lastName}</span>}</td>
                      <td className="px-2 py-1">{active ? <EditableCell label="Company Name" value={draft.companyName} onChange={(value) => setDraft({ ...draft, companyName: value })} /> : <span className="text-[11px] font-semibold text-gray-800">{supplier.companyName}</span>}</td>
                      <td className="px-2 py-1">{active ? <EditableCell label="Email" type="email" value={draft.email} onChange={(value) => setDraft({ ...draft, email: value })} /> : <span className="truncate text-[11px] text-gray-800">{supplier.email}</span>}</td>
                      <td className="px-2 py-1">{active ? <EditableCell label="Phone" type="tel" value={draft.phoneNumber} onChange={(value) => setDraft({ ...draft, phoneNumber: value })} /> : <span className="text-[11px] text-gray-800">{supplier.phoneNumber}</span>}</td>
                      <td className="px-2 py-1">
                        {active ? (
                          <select value={draft.supplierType} onChange={(event) => setDraft({ ...draft, supplierType: event.target.value as Supplier['supplierType'] })} className="h-8 w-full rounded border border-gray-200 px-1 text-[11px]">
                            {SUPPLIER_TYPES.map((type) => <option key={type} value={type}>{type.replace('_', ' ')}</option>)}
                          </select>
                        ) : (
                          <span className="text-[11px] text-gray-800">{supplier.supplierType.replace('_', ' ')}</span>
                        )}
                      </td>
                      <td className="px-2 py-1"><span className={cn('rounded-full px-2 py-0.5 text-[10px] leading-5 font-semibold', badge.tone)}>{badge.label}</span></td>
                      <td className="px-2 py-1">{active ? <EditableCell label="State" value={draft.state} onChange={(value) => setDraft({ ...draft, state: value })} /> : <span className="text-[11px] text-gray-800">{supplier.state}</span>}</td>
                      <td className="px-2 py-1">{active ? <EditableCell label="Street" value={draft.street} onChange={(value) => setDraft({ ...draft, street: value })} /> : <span className="text-[11px] text-gray-800">{supplier.street}</span>}</td>
                      <td className="px-2 py-1 text-[11px] text-gray-500">{formatProcurementDate(supplier.createdAt)}</td>
                      <td className="px-2 py-1">
                        {active ? (
                          <div className="flex items-center gap-2">
                            <button type="button" onClick={saveDraft} className="rounded bg-green-600 px-2 py-1 text-[10px] font-bold text-white">Save</button>
                            <button type="button" onClick={cancelEdit} className="rounded bg-gray-100 px-2 py-1 text-[10px] font-bold text-gray-600">Cancel</button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 opacity-70 transition-opacity group-hover:opacity-100">
                            <button type="button" onClick={() => beginEdit(supplier)} title="Edit" aria-label={`Edit ${supplier.companyName}`} className="text-blue-500 hover:text-blue-700"><Pencil className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
                            <button type="button" onClick={() => setModal('delete')} title="Delete" aria-label={`Delete ${supplier.companyName}`} className="text-red-500 hover:text-red-700"><Trash2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
                            {supplier.isExternal && supplier.isVerified ? (
                              <button type="button" onClick={() => setModal('token')} title="Send Access Token" aria-label={`Send access token to ${supplier.companyName}`} className="text-green-600 hover:text-green-800"><Send className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
                            ) : null}
                          </div>
                        )}
                      </td>
                    </tr>
                  )
                })}
                {rows.length === 0 ? (
                  <tr><td colSpan={12} className="py-12 text-center text-sm text-gray-400">No suppliers found.</td></tr>
                ) : null}
              </tbody>
            </table>

            <div className="space-y-2 p-2 md:hidden">
              {editingId === 'new' && draft ? (
                <div className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm ring-2 ring-blue-500">
                  <div className="grid grid-cols-1 gap-2">
                    <EditableCell label="First Name" value={draft.firstName} onChange={(value) => setDraft({ ...draft, firstName: value })} placeholder="Enter first name" />
                    <EditableCell label="Last Name" value={draft.lastName} onChange={(value) => setDraft({ ...draft, lastName: value })} placeholder="Enter last name" />
                    <EditableCell label="Company Name" value={draft.companyName} onChange={(value) => setDraft({ ...draft, companyName: value })} placeholder="Enter supplier company name" />
                    <EditableCell label="Email" type="email" required value={draft.email} onChange={(value) => setDraft({ ...draft, email: value })} placeholder="Enter email" />
                    <EditableCell label="Phone" type="tel" required value={draft.phoneNumber} onChange={(value) => setDraft({ ...draft, phoneNumber: value })} placeholder="Enter phone" />
                    <EditableCell label="State" value={draft.state} onChange={(value) => setDraft({ ...draft, state: value })} placeholder="Enter state" />
                    <EditableCell label="Street" value={draft.street} onChange={(value) => setDraft({ ...draft, street: value })} placeholder="Enter street" />
                    <label className="block">
                      <span className="mb-1 block text-[10px] font-bold tracking-wider text-gray-500 uppercase">Type</span>
                      <select value={draft.supplierType} onChange={(event) => setDraft({ ...draft, supplierType: event.target.value as Supplier['supplierType'] })} className="h-11 w-full rounded border border-gray-200 px-2 text-xs">
                        {SUPPLIER_TYPES.map((type) => <option key={type} value={type}>{type.replace('_', ' ')}</option>)}
                      </select>
                    </label>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button type="button" onClick={saveDraft} className="h-11 flex-1 rounded-lg bg-green-600 text-xs font-bold text-white">Save</button>
                    <button type="button" onClick={cancelEdit} className="h-11 flex-1 rounded-lg bg-gray-100 text-xs font-bold text-gray-600">Cancel</button>
                  </div>
                </div>
              ) : null}
              {rows.map((supplier, index) => {
                const active = editingId === supplier.id && draft
                const badge = verificationLabel(supplier)
                return (
                  <div key={supplier.id} className={cn('space-y-2 rounded-xl border border-gray-200 bg-white p-3 shadow-sm', active ? 'ring-2 ring-blue-500' : '')}>
                    <p className="text-[10px] font-black tracking-widest text-gray-400 uppercase">#{index + 1}</p>
                    {active ? (
                      <div className="grid grid-cols-1 gap-2">
                        <EditableCell label="First Name" value={draft.firstName} onChange={(value) => setDraft({ ...draft, firstName: value })} />
                        <EditableCell label="Last Name" value={draft.lastName} onChange={(value) => setDraft({ ...draft, lastName: value })} />
                        <EditableCell label="Company Name" value={draft.companyName} onChange={(value) => setDraft({ ...draft, companyName: value })} />
                        <EditableCell label="Email" type="email" value={draft.email} onChange={(value) => setDraft({ ...draft, email: value })} />
                        <EditableCell label="Phone" type="tel" value={draft.phoneNumber} onChange={(value) => setDraft({ ...draft, phoneNumber: value })} />
                        <EditableCell label="State" value={draft.state} onChange={(value) => setDraft({ ...draft, state: value })} />
                        <EditableCell label="Street" value={draft.street} onChange={(value) => setDraft({ ...draft, street: value })} />
                      </div>
                    ) : (
                      <>
                        {[
                          ['First Name', supplier.firstName],
                          ['Last Name', supplier.lastName],
                          ['Company Name', supplier.companyName],
                          ['Email', supplier.email],
                          ['Phone', supplier.phoneNumber],
                          ['Type', supplier.supplierType.replace('_', ' ')],
                          ['State', supplier.state],
                          ['Street', supplier.street],
                          ['Created', formatProcurementDate(supplier.createdAt)],
                        ].map(([label, value]) => (
                          <div key={label} className="flex items-start gap-2">
                            <span className="w-1/3 shrink-0 text-[10px] font-bold tracking-wider text-gray-400 uppercase">{label}</span>
                            <span className="min-w-0 flex-1 text-right text-sm text-gray-800 break-words">{value}</span>
                          </div>
                        ))}
                        <div className="flex justify-end"><span className={cn('rounded-full px-2 py-0.5 text-[10px] font-semibold', badge.tone)}>{badge.label}</span></div>
                      </>
                    )}
                    <div className="flex min-h-[44px] items-center gap-2 border-t border-gray-100 pt-2">
                      {active ? (
                        <>
                          <button type="button" onClick={saveDraft} className="h-11 flex-1 rounded-lg bg-green-600 text-xs font-bold text-white">Save</button>
                          <button type="button" onClick={cancelEdit} className="h-11 flex-1 rounded-lg bg-gray-100 text-xs font-bold text-gray-600">Cancel</button>
                        </>
                      ) : (
                        <>
                          <button type="button" onClick={() => beginEdit(supplier)} aria-label={`Edit ${supplier.companyName}`} className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-blue-600"><Pencil className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                          <button type="button" onClick={() => setModal('delete')} aria-label={`Delete ${supplier.companyName}`} className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600"><Trash2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                          {supplier.isExternal && supplier.isVerified ? (
                            <button type="button" onClick={() => setModal('token')} className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-blue-50 p-3 text-[12px] font-bold text-blue-600"><Send className="h-4 w-4" strokeWidth={2} aria-hidden="true" />Send Access Token</button>
                          ) : null}
                        </>
                      )}
                    </div>
                  </div>
                )
              })}
              {rows.length === 0 ? <p className="py-12 text-center text-sm text-gray-400">No suppliers found.</p> : null}
            </div>

            <div className="bg-white px-3 py-2">
              <button
                type="button"
                onClick={beginAdd}
                className="inline-flex min-h-[44px] items-center gap-[5px] rounded px-2 text-xs font-semibold text-blue-500 hover:bg-blue-50"
              >
                <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                New Supplier
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {tab === 'records' ? (
        <div className="space-y-4">
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
            <table className="hidden w-full divide-y divide-gray-100 md:table">
              <thead className="bg-gray-50">
                <tr>
                  {['#', 'Supplier', 'Upload Date', 'Items', 'Total Value', 'Approved By', 'Status', 'Actions'].map((heading) => (
                    <th key={heading} scope="col" className="px-3 py-3 text-left text-[10px] font-black tracking-widest text-gray-400 uppercase">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {supplyBatches.map((batch, index) => (
                  <tr key={batch.id} className="hover:bg-gray-50/50">
                    <td className="px-3 py-3">
                      <button type="button" onClick={() => setExpandedBatch(expandedBatch === batch.id ? null : batch.id)} aria-label={`Toggle ${batch.reference}`} className="inline-flex items-center gap-2 text-sm text-gray-600">
                        <ChevronRight className={cn('h-4 w-4 transition-transform', expandedBatch === batch.id ? 'rotate-90' : '')} strokeWidth={2} aria-hidden="true" />
                        {index + 1}
                      </button>
                    </td>
                    <td className="px-3 py-3 text-sm font-bold text-gray-900">{batch.supplier}</td>
                    <td className="px-3 py-3 text-sm text-gray-500">{formatProcurementDate(batch.uploadDate)}</td>
                    <td className="px-3 py-3 text-right text-sm text-gray-600">{batch.itemCount}</td>
                    <td className="px-3 py-3 text-right text-sm font-medium text-gray-900">₦{batch.totalValue.toFixed(2)}</td>
                    <td className="px-3 py-3 text-sm text-gray-600">{batch.approvedBy}</td>
                    <td className="px-3 py-3 text-center">
                      <span className={cn('inline-block rounded border px-2.5 py-1 text-[9px] font-black tracking-widest uppercase', batchTone(batch.status))}>{batch.status.replace('_', ' ')}</span>
                    </td>
                    <td className="px-3 py-3 text-center">
                      {batch.status === 'APPROVED' && batch.reversible ? (
                        <button type="button" onClick={() => setNotice(`Reversing ${batch.reference}`)} className="rounded bg-red-600 px-2 py-1 text-[10px] font-black tracking-wider text-white uppercase">Reverse</button>
                      ) : (
                        <span className="text-xs text-gray-300">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="space-y-3 p-3 md:hidden">
              {supplyBatches.map((batch) => (
                <div key={batch.id} className="rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
                  <button type="button" onClick={() => setExpandedBatch(expandedBatch === batch.id ? null : batch.id)} className="flex w-full items-start justify-between gap-2 text-left">
                    <span>
                      <span className="block text-sm font-bold text-gray-900">{batch.supplier}</span>
                      <span className="block text-xs text-gray-400">{formatProcurementDate(batch.uploadDate)} · {batch.itemCount} items</span>
                    </span>
                    <ChevronRight className={cn('h-4 w-4 text-gray-400 transition-transform', expandedBatch === batch.id ? 'rotate-90' : '')} strokeWidth={2} aria-hidden="true" />
                  </button>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-gray-900">₦{batch.totalValue.toFixed(2)}</span>
                    <span className={cn('rounded border px-2 py-1 text-[9px] font-black tracking-widest uppercase', batchTone(batch.status))}>{batch.status.replace('_', ' ')}</span>
                  </div>
                  <p className="mt-2 text-xs text-gray-500">Approved by {batch.approvedBy}</p>
                  {batch.status === 'APPROVED' && batch.reversible ? (
                    <button type="button" onClick={() => setNotice(`Reversing ${batch.reference}`)} className="mt-3 h-11 w-full rounded-lg bg-red-600 text-xs font-black tracking-wider text-white uppercase">Reverse</button>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {tab === 'consignments' ? (
        <div className="space-y-6">
          <div className="flex items-start gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" strokeWidth={2} aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-amber-900">Important Unit Guidelines</p>
              <p className="mt-1 text-xs text-amber-800">
                Syrups, suspensions and infusions record volume in ml with a bottle package. Tablets,
                vials and injections use units per pack.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              { label: 'Inventory Items', value: '30', icon: Package, tone: 'bg-blue-50 text-blue-600' },
              { label: 'Awaiting Audit', value: '1', icon: Clock, tone: 'bg-yellow-50 text-yellow-600' },
              { label: 'Total Shipments', value: '6', icon: BarChart3, tone: 'bg-green-50 text-green-600' },
              { label: 'Authorized As', value: 'Staff Supplier', icon: UserRound, tone: 'bg-gray-50 text-gray-600' },
            ].map((card) => (
              <div key={card.label} className="rounded-3xl border border-gray-100 bg-white p-4">
                <div className={cn('flex h-10 w-10 items-center justify-center rounded-xl', card.tone)}>
                  <card.icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </div>
                <p className="mt-4 text-[10px] font-black tracking-widest text-gray-400 uppercase">{card.label}</p>
                <p className="mt-1 truncate text-lg font-black text-gray-900">{card.value}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => setNotice('Downloading template')} className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 text-xs font-bold text-gray-600"><Download className="h-4 w-4" strokeWidth={2} aria-hidden="true" />Download Template</button>
            <button type="button" onClick={() => setNotice('Uploading filled file')} className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 bg-white px-4 text-xs font-bold text-gray-600"><Upload className="h-4 w-4" strokeWidth={2} aria-hidden="true" />Upload Filled File</button>
          </div>

          {stagedRows.length > 0 ? (
            <div className="rounded-[2.5rem] border border-gray-100 bg-white p-5 shadow-xl">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-base font-bold text-gray-900">Review Consignment</h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Ref: STAGE-20260313-001 · {stagedRows.length} items
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setStagedRows([])
                      setNotice('Discarding shipment')
                    }}
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-gray-200 px-4 text-xs font-bold text-gray-600"
                  >
                    Discard
                  </button>
                  <button
                    type="button"
                    onClick={() => setNotice('Submitting consignment to audit')}
                    className="inline-flex min-h-[44px] items-center rounded-lg bg-blue-600 px-4 text-xs font-bold text-white"
                  >
                    Submit to Audit
                  </button>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <label className="rounded-xl border border-gray-100 p-3">
                  <span className="block text-[10px] font-black tracking-widest text-gray-400 uppercase">Logistics Cost (₦)</span>
                  <input type="number" min={0} value={logisticsCost} onChange={(event) => setLogisticsCost(event.target.value)} className="mt-1 w-full text-sm font-bold outline-none" />
                </label>
                <label className="rounded-xl border border-gray-100 p-3">
                  <span className="block text-[10px] font-black tracking-widest text-gray-400 uppercase">Other Overheads (₦)</span>
                  <input type="number" min={0} value={otherOverheads} onChange={(event) => setOtherOverheads(event.target.value)} className="mt-1 w-full text-sm font-bold outline-none" />
                </label>
                <div className="rounded-xl bg-blue-50 p-3">
                  <p className="text-[10px] font-black tracking-widest text-blue-500 uppercase">Grand Total Audit Value</p>
                  <p className="mt-1 text-lg font-black text-blue-700">₦{grandTotal.toFixed(2)}</p>
                </div>
              </div>

              <label className="mt-4 block">
                <span className="mb-1 block text-[10px] font-black tracking-widest text-gray-400 uppercase">Audit Notes / Delivery Remarks</span>
                <textarea value={auditNotes} onChange={(event) => setAuditNotes(event.target.value)} rows={3} placeholder="Optional notes for the audit team..." className="w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/20" />
              </label>

              <div className="mt-5 overflow-x-auto rounded-xl border border-gray-100">
                <table className="hidden w-full min-w-[720px] divide-y divide-gray-100 md:table">
                  <thead className="bg-gray-50 text-[10px] font-black tracking-widest text-gray-400 uppercase">
                    <tr>
                      <th className="px-3 py-2 text-left">#</th>
                      <th className="px-3 py-2 text-left">Drug Detail</th>
                      <th className="px-3 py-2 text-left">Category</th>
                      <th className="px-3 py-2 text-left">Batch / Expiry</th>
                      <th className="px-3 py-2 text-right">Qty</th>
                      <th className="px-3 py-2 text-right">Price</th>
                      <th className="px-3 py-2 text-left">Status</th>
                      <th className="px-3 py-2 text-left">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {stagedRows.map((row, index) => (
                      <tr key={row.key}>
                        <td className="px-3 py-2 text-xs text-gray-400">{index + 1}</td>
                        <td className="px-3 py-2 text-sm font-medium text-gray-900">{row.drugName || 'Untitled drug'}{row.strength ? ` ${row.strength}` : ''}</td>
                        <td className="px-3 py-2 text-xs text-gray-600">{row.dosageForm || '—'}</td>
                        <td className="px-3 py-2 text-xs text-gray-600">{row.batchNumber || '—'} / {row.expiryDate || '—'}</td>
                        <td className="px-3 py-2 text-right text-xs text-gray-600">{row.quantity}</td>
                        <td className="px-3 py-2 text-right text-xs text-gray-600">₦{Number(row.costPrice || 0).toFixed(2)}</td>
                        <td className="px-3 py-2"><span className="rounded bg-yellow-50 px-2 py-1 text-[9px] font-black tracking-widest text-yellow-700 uppercase">Pending</span></td>
                        <td className="px-3 py-2 text-xs text-blue-600">Edit</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="space-y-2 p-3 md:hidden">
                  {stagedRows.map((row, index) => (
                    <div key={row.key} className="rounded-lg bg-gray-50 p-3">
                      <p className="text-sm font-bold text-gray-900">{index + 1}. {row.drugName || 'Untitled drug'}</p>
                      <p className="mt-1 text-xs text-gray-500">{row.quantity} × ₦{Number(row.costPrice || 0).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          <div className="rounded-2xl border border-gray-100 bg-white p-5">
            <h3 className="text-sm font-bold text-gray-900">Recent Audit Trail</h3>
            <div className="mt-4 divide-y divide-gray-100">
              {supplyBatches.slice(0, 4).map((batch) => (
                <div key={batch.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-gray-800">Ref: {batch.reference}</p>
                    <p className="text-xs text-gray-400">{batch.itemCount} Items · {formatProcurementDate(batch.uploadDate)}</p>
                  </div>
                  <span className={cn('shrink-0 rounded border px-2 py-1 text-[9px] font-black tracking-widest uppercase', batchTone(batch.status))}>{batch.status.replace('_', ' ')}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {tab === 'quick-upload' ? (
        <div className="space-y-4">
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" strokeWidth={2} aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-amber-900">Important Unit Guidelines</p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-amber-800">
                  <li>Liquids use ml as the base unit and Bottle as the package.</li>
                  <li>For liquids, pack size is the ml volume when greater than 1.</li>
                  <li>Injections, vials and tablets use units per pack; pack size 1 is valid.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
            <div className="overflow-x-auto no-scrollbar">
              <table className="hidden w-full min-w-[1400px] divide-y divide-gray-100 md:table">
                <thead className="bg-gray-50 text-[10px] font-black tracking-widest text-gray-400 uppercase">
                  <tr>
                    {['SN', 'Drug Name', 'Strength', 'Dosage Form', 'Pack Size', 'Qty', 'Cost/Pack (₦)', 'Controlled', 'Batch No.', 'Expiry Date', 'Manufacturer', 'Base Unit', 'Pkg Unit', 'Total (₦)', 'Actions'].map((heading) => (
                      <th key={heading} scope="col" className="px-2 py-2 text-left whitespace-nowrap">{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {uploadRows.map((row, index) => (
                    <tr key={row.key}>
                      <td className="px-2 py-2 text-xs text-gray-400">{index + 1}</td>
                      {([
                        ['drugName', 'Drug Name'],
                        ['strength', 'Strength'],
                        ['dosageForm', 'Dosage Form'],
                        ['packSize', 'Pack Size'],
                        ['quantity', 'Qty'],
                        ['costPrice', 'Cost/Pack'],
                      ] as [keyof UploadRow, string][]).map(([field, label]) => (
                        <td key={field} className="px-2 py-1">
                          <input
                            type={field === 'quantity' || field === 'costPrice' || field === 'packSize' ? 'number' : 'text'}
                            value={String(row[field])}
                            onChange={(event) => updateUploadRow(row.key, { [field]: event.target.value })}
                            aria-label={`${label} row ${index + 1}`}
                            className="h-9 w-28 rounded border border-gray-200 px-2 text-xs outline-none focus:ring-2 focus:ring-blue-500/20"
                          />
                        </td>
                      ))}
                      <td className="px-2 py-1">
                        <input type="checkbox" checked={row.isControlled} onChange={(event) => updateUploadRow(row.key, { isControlled: event.target.checked })} aria-label={`Controlled row ${index + 1}`} className="h-4 w-4 accent-blue-600" />
                      </td>
                      {([
                        ['batchNumber', 'Batch No.'],
                        ['expiryDate', 'Expiry Date'],
                        ['manufacturer', 'Manufacturer'],
                        ['baseUnit', 'Base Unit'],
                        ['packageUnit', 'Pkg Unit'],
                        ['conversionFactor', 'Conversion'],
                      ] as [keyof UploadRow, string][]).map(([field, label]) => (
                        <td key={field} className="px-2 py-1">
                          <input
                            type={field === 'expiryDate' ? 'date' : field === 'conversionFactor' ? 'number' : 'text'}
                            value={String(row[field])}
                            onChange={(event) => updateUploadRow(row.key, { [field]: event.target.value })}
                            aria-label={`${label} row ${index + 1}`}
                            className="h-9 w-28 rounded border border-gray-200 px-2 text-xs outline-none focus:ring-2 focus:ring-blue-500/20"
                          />
                        </td>
                      ))}
                      <td className="px-2 py-2 text-right text-xs font-bold text-gray-800">₦{rowTotal(row).toFixed(2)}</td>
                      <td className="px-2 py-2">
                        <div className="flex items-center gap-1">
                          <button type="button" onClick={() => setUploadRows((current) => [...current, { ...row, key: `upload-${++uploadSequence}` }])} aria-label={`Duplicate row ${index + 1}`} className="text-blue-500 hover:text-blue-700"><Copy className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                          <button type="button" onClick={() => setUploadRows((current) => current.filter((entry) => entry.key !== row.key))} aria-label={`Remove row ${index + 1}`} className="text-red-500 hover:text-red-700"><Trash2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="space-y-2 p-3 md:hidden">
                {uploadRows.map((row, index) => (
                  <div key={row.key} className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">{index + 1}</span>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => setUploadRows((current) => [...current, { ...row, key: `upload-${++uploadSequence}` }])} aria-label={`Duplicate row ${index + 1}`} className="text-blue-500"><Copy className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                        <button type="button" onClick={() => setUploadRows((current) => current.filter((entry) => entry.key !== row.key))} aria-label={`Remove row ${index + 1}`} className="text-red-500"><Trash2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                      </div>
                    </div>
                    <p className="mt-2 text-sm font-bold text-gray-900">Row {index + 1} · {row.drugName || 'New drug'}</p>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {([
                        ['drugName', 'Drug Name'],
                        ['strength', 'Strength'],
                        ['dosageForm', 'Dosage Form'],
                        ['packSize', 'Pack Size'],
                        ['quantity', 'Qty'],
                        ['costPrice', 'Cost/Pack'],
                      ] as [keyof UploadRow, string][]).map(([field, label]) => (
                        <label key={field} className="block">
                          <span className="mb-1 block text-[10px] font-bold tracking-wider text-gray-400 uppercase">{label}</span>
                          <input type="text" value={String(row[field])} onChange={(event) => updateUploadRow(row.key, { [field]: event.target.value })} className="h-11 w-full rounded border border-gray-200 px-2 text-xs" />
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-gray-100 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" onClick={() => setUploadRows((current) => [...current, blankUploadRow()])} className="inline-flex min-h-[44px] items-center gap-2 text-xs font-bold text-blue-600"><Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />Add Row / Item</button>
                <span className="text-xs text-gray-500">{uploadRows.length} rows · Total: ₦{quickUploadTotal.toFixed(2)}</span>
                {uploadRows.length > 0 ? (
                  <button type="button" onClick={() => setUploadRows([])} className="text-xs font-semibold text-gray-500 hover:text-red-600">Clear</button>
                ) : null}
              </div>
              <button type="button" onClick={stageConsignment} className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-bold text-white">
                Stage &amp; Review
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {modal ? (
        <div className="fixed inset-0 z-[70]">
          <button
            type="button"
            aria-label="Close confirmation"
            onClick={() => setModal(null)}
            className="absolute inset-0 bg-black/50"
          />
          <div role="dialog" aria-modal="true" aria-label={modal === 'delete' ? 'Confirm Deletion' : 'Send Access Token'} className="absolute inset-x-0 bottom-0 rounded-t-2xl bg-white p-5 shadow-2xl sm:inset-0 sm:m-auto sm:h-fit sm:max-w-lg sm:rounded-2xl">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-base font-bold text-gray-900">{modal === 'delete' ? 'Confirm Deletion' : 'Send Access Token'}</h3>
              <button type="button" onClick={() => setModal(null)} aria-label="Close confirmation" className="text-gray-400"><X className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              {modal === 'delete'
                ? 'Are you sure you want to delete this record? This action cannot be undone.'
                : 'Are you sure you want to send an access token to this supplier?'}
            </p>
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button type="button" onClick={() => setModal(null)} className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-gray-100 px-4 text-sm font-bold text-gray-600">Cancel</button>
              <button
                type="button"
                onClick={() => {
                  setNotice(modal === 'delete' ? 'Deleting supplier' : 'Sending access token')
                  setModal(null)
                }}
                className={cn('inline-flex min-h-[44px] items-center justify-center rounded-lg px-4 text-sm font-bold text-white', modal === 'delete' ? 'bg-red-600' : 'bg-green-600')}
              >
                {modal === 'delete' ? 'Delete' : 'Send Token'}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
