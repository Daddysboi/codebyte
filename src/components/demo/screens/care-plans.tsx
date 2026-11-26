'use client'

import { useMemo, useState, type ReactNode } from 'react'
import {
  Building2,
  Download,
  Edit2,
  ExternalLink,
  FileText,
  Info,
  Percent,
  PlusCircle,
  Save,
  Search,
  Shield,
  Trash2,
  Upload,
  X,
  XCircle,
} from 'lucide-react'
import type { DemoNav } from '@/components/demo/screens/clinical'
import { prod } from '@/components/demo/ui'
import { cn } from '@/lib/utils'
import {
  carePlanLgas,
  carePlanStates,
  documentsFor,
  hmoDocuments,
  hmoProviders,
  isExpired,
  nhiaConfiguration,
  staffDiscountConfiguration,
  suggestPayerCode,
  carePlanDate,
  type CarePlanTabId,
  type HmoProvider,
  type InsuranceDocument,
} from '@/lib/data/demo-care-plans'

const HELD = 'This is outside this preview — nothing was saved and no care plan changed.'

const card = 'rounded-2xl border border-slate-200 bg-white shadow-sm'
const fieldLabel = 'mb-1 block text-[10px] font-bold tracking-wider text-gray-500 uppercase'
const fieldClass =
  'h-10 w-full rounded-lg border border-gray-200 bg-white px-2 text-[11px] font-semibold text-slate-700 outline-none focus:border-slate-400 disabled:bg-gray-50 disabled:text-slate-400'
const tableHead = 'px-2.5 py-2.5 text-left text-[10px] font-bold tracking-wider text-slate-500 uppercase whitespace-nowrap'
const tableCell = 'border-t border-gray-100 px-2.5 py-2.5 align-middle'

function HeldNotice({ text, onDismiss }: { text: string; onDismiss: () => void }) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-600">
      <span>{text} {HELD}</span>
      <button type="button" onClick={onDismiss} className="shrink-0 font-semibold text-[#243062]">Dismiss</button>
    </div>
  )
}

function ModalShell({
  title,
  onClose,
  children,
  className,
}: {
  title: string
  onClose: () => void
  children: ReactNode
  className?: string
}) {
  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center bg-black/50 md:items-center md:p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(
          'flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl md:rounded-2xl',
          className ?? 'max-w-md',
        )}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-gray-100 px-5 py-4 md:px-6">
          <h3 className="text-lg leading-tight font-bold text-gray-900 md:text-xl">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

function StatusPill({ status }: { status: HmoProvider['status'] }) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide whitespace-nowrap uppercase',
        status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700',
      )}
    >
      {status}
    </span>
  )
}

function ClaimsByteSwitch({
  enabled,
  hasCode,
  onToggle,
}: {
  enabled: boolean
  hasCode: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={onToggle}
      title={
        enabled
          ? 'ClaimsByte enabled — HMO auto-submits pre-auths'
          : hasCode
            ? 'ClaimsByte disabled — click to enable'
            : 'No ClaimsByte payer code set — ClaimsByte cannot be enabled for this HMO'
      }
      className={cn(
        'relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg',
        enabled ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100 text-gray-400',
      )}
    >
      <span
        className={cn(
          'relative h-4 w-7 rounded-full transition-colors',
          enabled ? 'bg-emerald-500' : 'bg-gray-300',
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 h-3 w-3 rounded-full bg-white shadow-sm transition-transform',
            enabled ? 'translate-x-3.5' : 'translate-x-0.5',
          )}
        />
      </span>
    </button>
  )
}

function DocumentRow({
  document,
  onNotice,
}: {
  document: InsuranceDocument
  onNotice: (text: string) => void
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50/60 px-3 py-2.5">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-blue-500 shadow-sm">
        <FileText className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-semibold text-gray-800">{document.name}</p>
        <p className="text-[10px] text-gray-400">{document.size} • {document.uploadedAt}</p>
      </div>
      <button
        type="button"
        onClick={() => onNotice('Viewing document')}
        className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-2 text-[11px] font-bold text-blue-600 hover:bg-blue-50"
      >
        <Download className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> View
      </button>
      <button
        type="button"
        onClick={() => onNotice('Deleting document')}
        aria-label={`Delete ${document.name}`}
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-rose-500 hover:bg-rose-50"
      >
        <Trash2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  )
}

function blankHmo(): HmoProvider {
  return {
    id: 'new',
    name: '',
    contactPerson: '',
    contactEmail: '',
    contactPhone: '',
    servicePercentage: 100,
    drugPercentage: 90,
    state: '',
    lga: '',
    expiryDate: null,
    status: 'ACTIVE',
    claimsbyteEnabled: false,
    claimsbytePayerCode: null,
    documentCount: 0,
  }
}

function HmoInsuranceTab({
  search,
  onNotice,
}: {
  search: string
  onNotice: (text: string) => void
}) {
  const [draft, setDraft] = useState<HmoProvider | null>(null)
  const [isNew, setIsNew] = useState(false)
  const [deactivate, setDeactivate] = useState<HmoProvider | null>(null)
  const [documentsForName, setDocumentsForName] = useState<string | null>(null)
  const [validation, setValidation] = useState('')

  const visibleRows = useMemo(() => {
    const query = search.trim().toLowerCase()
    const existing = hmoProviders.filter((row) => !query || row.name.toLowerCase().includes(query))
    return [blankHmo(), ...existing]
  }, [search])

  const patchDraft = (patch: Partial<HmoProvider>) =>
    setDraft((current) => (current ? { ...current, ...patch } : current))

  const startEdit = (row: HmoProvider) => {
    setValidation('')
    setIsNew(row.id === 'new')
    setDraft({ ...row })
  }

  const saveDraft = () => {
    if (!draft) return
    if (draft.claimsbyteEnabled && !(draft.claimsbytePayerCode ?? '').trim()) {
      setValidation('Enter a ClaimsByte payer code before enabling ClaimsByte for this HMO.')
      return
    }
    onNotice('Saving HMO record')
    setValidation('')
    setDraft(null)
    setIsNew(false)
  }

  const cellFor = (row: HmoProvider, key: keyof HmoProvider) => {
    if (!draft || draft.id !== row.id) {
      if (key === 'name') {
        return <span className="block truncate text-xs font-bold text-gray-900">{row.name || '—'}</span>
      }
      if (key === 'contactEmail' || key === 'contactPhone' || key === 'contactPerson') {
        return <span className="block truncate text-[11px] text-gray-600">{row[key] || '—'}</span>
      }
      if (key === 'servicePercentage' || key === 'drugPercentage') {
        return (
          <span className={cn('text-xs font-extrabold tabular-nums', key === 'servicePercentage' ? 'text-blue-600' : 'text-emerald-600')}>
            {row[key]}%
          </span>
        )
      }
      if (key === 'state' || key === 'lga') {
        return <span className="block truncate text-[11px] text-gray-600">{row[key] || '—'}</span>
      }
      if (key === 'expiryDate') {
        return (
          <span className={cn('text-[11px] font-semibold whitespace-nowrap', isExpired(row.expiryDate) ? 'text-rose-600' : 'text-gray-600')}>
            {carePlanDate(row.expiryDate)}
          </span>
        )
      }
      if (key === 'status') return <StatusPill status={row.status} />
      if (key === 'claimsbyteEnabled') {
        return (
          <ClaimsByteSwitch
            enabled={row.claimsbyteEnabled}
            hasCode={Boolean(row.claimsbytePayerCode)}
            onToggle={() => {
              if (!row.claimsbytePayerCode && !row.claimsbyteEnabled) {
                onNotice('Enter a payer code first')
                return
              }
              onNotice(row.claimsbyteEnabled ? 'Disabling ClaimsByte' : 'Enabling ClaimsByte')
            }}
          />
        )
      }
      if (key === 'claimsbytePayerCode') {
        return row.claimsbytePayerCode ? (
          <span className="font-mono text-[10px] font-bold text-gray-700">{row.claimsbytePayerCode}</span>
        ) : (
          <span className="text-gray-300" title="No ClaimsByte payer code set — ClaimsByte cannot be enabled for this HMO">—</span>
        )
      }
      if (key === 'documentCount') {
        return (
          <button
            type="button"
            onClick={() => setDocumentsForName(row.name)}
            title={`Manage ${row.documentCount} document(s)`}
            className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-2 text-[11px] font-bold text-slate-600 hover:bg-slate-100"
          >
            <FileText className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> {row.documentCount}
          </button>
        )
      }
      return null
    }

    if (key === 'name') {
      return (
        <input
          value={draft.name}
          onChange={(event) => {
            const name = event.target.value
            const existing = hmoProviders.flatMap((row) => (row.claimsbytePayerCode ? [row.claimsbytePayerCode] : []))
            patchDraft({
              name,
              claimsbytePayerCode: draft.claimsbytePayerCode || (name ? suggestPayerCode(name, existing) : null),
            })
          }}
          placeholder="HMO Name..."
          aria-label="HMO Name"
          className={fieldClass}
        />
      )
    }
    if (key === 'contactPerson') {
      return (
        <input value={draft.contactPerson} onChange={(event) => patchDraft({ contactPerson: event.target.value })} placeholder="Contact name..." aria-label="Contact Name" className={fieldClass} />
      )
    }
    if (key === 'contactEmail') {
      return (
        <input type="email" value={draft.contactEmail} onChange={(event) => patchDraft({ contactEmail: event.target.value })} placeholder="claims@example.com" aria-label="Claims Email" className={fieldClass} />
      )
    }
    if (key === 'contactPhone') {
      return (
        <input type="tel" value={draft.contactPhone} onChange={(event) => patchDraft({ contactPhone: event.target.value })} placeholder="Phone..." aria-label="Claims Phone" className={fieldClass} />
      )
    }
    if (key === 'servicePercentage' || key === 'drugPercentage') {
      return (
        <input
          type="number"
          min={0}
          max={100}
          value={draft[key]}
          onChange={(event) => patchDraft({ [key]: Math.max(0, Math.min(100, Number(event.target.value))) })}
          aria-label={key === 'servicePercentage' ? 'Service %' : 'Drug %'}
          className={cn(fieldClass, 'w-16 px-1 text-center tabular-nums')}
        />
      )
    }
    if (key === 'state') {
      return (
        <select
          value={draft.state}
          onChange={(event) => patchDraft({ state: event.target.value, lga: '' })}
          aria-label="State"
          className={fieldClass}
        >
          <option value="">State...</option>
          {carePlanStates.map((state) => <option key={state} value={state}>{state}</option>)}
        </select>
      )
    }
    if (key === 'lga') {
      return (
        <select
          value={draft.lga}
          disabled={!draft.state}
          onChange={(event) => patchDraft({ lga: event.target.value })}
          aria-label="LGA"
          className={fieldClass}
        >
          <option value="">LGA...</option>
          {(carePlanLgas[draft.state] ?? []).map((lga) => <option key={lga} value={lga}>{lga}</option>)}
        </select>
      )
    }
    if (key === 'expiryDate') {
      return (
        <input
          type="date"
          value={draft.expiryDate ?? ''}
          onChange={(event) => patchDraft({ expiryDate: event.target.value || null })}
          aria-label="Validity (Expiry)"
          className={cn(fieldClass, 'w-[132px]')}
        />
      )
    }
    if (key === 'status') {
      return (
        <select
          value={draft.status}
          onChange={(event) => patchDraft({ status: event.target.value as HmoProvider['status'] })}
          aria-label="Status"
          className={fieldClass}
        >
          <option value="ACTIVE">ACTIVE</option>
          <option value="INACTIVE">INACTIVE</option>
        </select>
      )
    }
    if (key === 'claimsbyteEnabled') {
      return (
        <ClaimsByteSwitch
          enabled={draft.claimsbyteEnabled}
          hasCode={Boolean(draft.claimsbytePayerCode)}
          onToggle={() => {
            if (draft.claimsbyteEnabled || draft.claimsbytePayerCode?.trim()) {
              patchDraft({ claimsbyteEnabled: !draft.claimsbyteEnabled })
              return
            }
            setValidation('Enter a ClaimsByte payer code before enabling ClaimsByte for this HMO.')
          }}
        />
      )
    }
    if (key === 'claimsbytePayerCode') {
      return (
        <input
          value={draft.claimsbytePayerCode ?? ''}
          onChange={(event) => patchDraft({ claimsbytePayerCode: event.target.value.toUpperCase() || null })}
          placeholder="Payer Code (ClaimsByte)"
          aria-label="Payer Code"
          className={cn(fieldClass, 'w-32 font-mono uppercase')}
        />
      )
    }
    if (key === 'documentCount') {
      return <span className="text-[11px] font-bold text-gray-500">{draft.documentCount}</span>
    }
    return null
  }

  const renderActions = (row: HmoProvider) => {
    if (draft?.id === row.id) {
      return (
        <div className="flex items-center justify-end gap-0.5">
          <button
            type="button"
            onClick={saveDraft}
            title="Save HMO"
            aria-label="Save HMO"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-emerald-600 hover:bg-emerald-50"
          >
            <Save className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => { setDraft(null); setIsNew(false); setValidation('') }}
            title="Cancel"
            aria-label="Cancel"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100"
          >
            <XCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      )
    }
    if (row.id === 'new') {
      return (
        <button
          type="button"
          disabled={!draft?.name?.trim()}
          onClick={saveDraft}
          title="Add HMO"
          aria-label="Add HMO"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-indigo-600 hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <PlusCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </button>
      )
    }
    return (
      <div className="flex items-center justify-end gap-0.5">
        <button
          type="button"
          onClick={() => startEdit(row)}
          title="Edit HMO"
          aria-label={`Edit ${row.name}`}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-indigo-600 hover:bg-indigo-50"
        >
          <Edit2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </button>
        <button
          type="button"
          disabled={row.status === 'INACTIVE'}
          onClick={() => setDeactivate(row)}
          title={row.status === 'INACTIVE' ? 'HMO is already inactive' : `Deactivate ${row.name}`}
          aria-label={`Deactivate ${row.name}`}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <XCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    )
  }

  const columns: { key: keyof HmoProvider; label: string; width?: string }[] = [
    { key: 'name', label: 'HMO Name', width: 'w-[180px]' },
    { key: 'contactPerson', label: 'Contact Name' },
    { key: 'contactEmail', label: 'Claims Email' },
    { key: 'contactPhone', label: 'Claims Phone' },
    { key: 'servicePercentage', label: 'Service %', width: 'w-[76px]' },
    { key: 'drugPercentage', label: 'Drug %', width: 'w-[68px]' },
    { key: 'state', label: 'State' },
    { key: 'lga', label: 'LGA' },
    { key: 'expiryDate', label: 'Validity (Expiry)' },
    { key: 'status', label: 'Status' },
    { key: 'claimsbyteEnabled', label: 'ClaimsByte' },
    { key: 'claimsbytePayerCode', label: 'Payer Code' },
    { key: 'documentCount', label: 'MOU' },
  ]

  return (
    <div className="space-y-3">
      {validation ? (
        <div className="flex items-center gap-2 rounded-xl border border-amber-100 bg-amber-50 px-3 py-2">
          <Info className="h-4 w-4 shrink-0 text-amber-500" strokeWidth={2} aria-hidden="true" />
          <span className="text-xs font-semibold text-amber-800">{validation}</span>
        </div>
      ) : null}

      <div className="hidden overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm md:block">
        <table className="w-full min-w-[1720px] table-fixed border-collapse">
          <thead className="bg-gray-50/60">
            <tr>
              {columns.map((column) => (
                <th key={column.key} className={cn(tableHead, column.width)}>{column.label}</th>
              ))}
              <th className={cn(tableHead, 'w-[90px] text-right')}><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => {
              const current = draft?.id === row.id ? draft : row
              return (
                <tr key={row.id} className={cn('hover:bg-gray-50/50', row.id === 'new' && 'bg-indigo-50/30')}>
                  {columns.map((column) => (
                    <td key={column.key} className={tableCell}>{cellFor(current, column.key)}</td>
                  ))}
                  <td className={cn(tableCell, 'text-right')}>{renderActions(current)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {visibleRows.map((row) => {
          const current = draft?.id === row.id ? draft : row
          return (
            <div key={row.id} className="rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm">
              <div className="grid grid-cols-2 gap-x-3 gap-y-2.5">
                {columns.map((column) => (
                  <div key={column.key} className="min-w-0">
                    <p className="mb-1 text-[10px] font-bold tracking-wider text-gray-400 uppercase">{column.label}</p>
                    <div className="min-w-0">{cellFor(current, column.key)}</div>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex justify-end border-t border-gray-100 pt-2">{renderActions(current)}</div>
            </div>
          )
        })}
      </div>

      {!visibleRows.some((row) => row.id !== 'new') ? (
        <div className="rounded-xl border border-gray-100 bg-white py-10 text-center text-sm text-gray-400">No HMOs found.</div>
      ) : null}

      {deactivate ? (
        <ModalShell title="Deactivate HMO" onClose={() => setDeactivate(null)} className="max-w-md">
          <div className="px-5 py-5 md:px-6">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                <AlertIcon />
              </span>
              <p className="text-sm leading-relaxed text-slate-600">
                Are you sure you want to deactivate &quot;{deactivate.name}&quot;? Associated patients will be moved to self-pay.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-col gap-2 border-t border-gray-100 px-5 py-4 sm:flex-row sm:justify-end md:px-6">
            <button type="button" onClick={() => setDeactivate(null)} className="min-h-[44px] rounded-xl bg-gray-300 px-4 text-sm font-bold text-gray-800">Cancel</button>
            <button
              type="button"
              onClick={() => { onNotice('Deactivating HMO'); setDeactivate(null) }}
              className="min-h-[44px] rounded-xl bg-rose-600 px-4 text-sm font-bold text-white hover:bg-rose-700"
            >
              Deactivate
            </button>
          </div>
        </ModalShell>
      ) : null}

      {documentsForName ? (
        <DocumentsModal name={documentsForName} documents={documentsFor(documentsForName)} onNotice={onNotice} onClose={() => setDocumentsForName(null)} />
      ) : null}
    </div>
  )
}

function AlertIcon() {
  return <XCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
}

function DocumentsModal({
  name,
  documents,
  onNotice,
  onClose,
}: {
  name: string
  documents: InsuranceDocument[]
  onNotice: (text: string) => void
  onClose: () => void
}) {
  return (
    <ModalShell title={`Documents - ${name}`} onClose={onClose} className="max-w-2xl">
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-5 py-4 md:px-6">
        <div className="flex items-center justify-between gap-3">
          <h4 className="text-sm font-bold text-gray-900">Approval Documents</h4>
          <button
            type="button"
            onClick={() => onNotice('Uploading document')}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#243062] px-3 text-[11px] font-bold text-white"
          >
            <Upload className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Upload New
          </button>
        </div>
        {documents.length ? (
          <div className="space-y-2">{documents.map((document) => <DocumentRow key={document.id} document={document} onNotice={onNotice} />)}</div>
        ) : (
          <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50/60 px-4 py-10 text-center">
            <p className="text-sm font-semibold text-gray-600">No documents found for this HMO</p>
            <p className="mt-1 text-[11px] text-gray-400">Upload approval letters, certificates, etc.</p>
          </div>
        )}
      </div>
      <div className="flex shrink-0 justify-end border-t border-gray-100 px-5 py-4 md:px-6">
        <button type="button" onClick={onClose} className="min-h-[44px] rounded-xl bg-gray-300 px-4 text-sm font-bold text-gray-800">Close</button>
      </div>
    </ModalShell>
  )
}

function Callout({ tone, title, children }: { tone: 'blue' | 'indigo'; title: string; children: ReactNode }) {
  return (
    <div className={cn('flex gap-3 rounded-xl border px-4 py-3', tone === 'blue' ? 'border-blue-100 bg-blue-50' : 'border-indigo-100 bg-indigo-50')}>
      <Info className={cn('mt-0.5 h-4 w-4 shrink-0', tone === 'blue' ? 'text-blue-600' : 'text-indigo-600')} strokeWidth={2} aria-hidden="true" />
      <div className="min-w-0">
        <p className={cn('text-xs font-bold', tone === 'blue' ? 'text-blue-900' : 'text-indigo-900')}>{title}</p>
        <p className={cn('mt-0.5 text-[11px] leading-relaxed', tone === 'blue' ? 'text-blue-700' : 'text-indigo-700')}>{children}</p>
      </div>
    </div>
  )
}

function ConfigCard({
  title,
  editing,
  onEdit,
  onCancel,
  onSave,
  validation,
  children,
}: {
  title: string
  editing: boolean
  onEdit: () => void
  onCancel: () => void
  onSave: () => void
  validation: string
  children: ReactNode
}) {
  return (
    <div className={card}>
      <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-4 py-3">
        <h3 className="text-sm font-bold text-gray-900">{title}</h3>
        {!editing ? (
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 text-[11px] font-bold text-indigo-600 hover:bg-indigo-50"
          >
            <Edit2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Edit
          </button>
        ) : null}
      </div>
      <div className="space-y-4 px-4 py-4 md:px-5">
        {validation ? (
          <div className="flex items-center gap-2 rounded-xl border border-rose-100 bg-rose-50 px-3 py-2">
            <Info className="h-4 w-4 shrink-0 text-rose-500" strokeWidth={2} aria-hidden="true" />
            <span className="text-xs font-semibold text-rose-700">{validation}</span>
          </div>
        ) : null}
        {children}
        {editing ? (
          <div className="flex flex-col-reverse gap-2 border-t border-gray-100 pt-4 sm:flex-row sm:justify-end">
            <button type="button" onClick={onCancel} className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-gray-300 px-4 text-sm font-bold text-gray-800">
              <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" /> Cancel
            </button>
            <button type="button" onClick={onSave} className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 text-sm font-bold text-white hover:bg-blue-700">
              <Save className="h-4 w-4" strokeWidth={2} aria-hidden="true" /> Save Configuration
            </button>
          </div>
        ) : null}
      </div>
    </div>
  )
}

function NhisTab({ onNotice }: { onNotice: (text: string) => void }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState({ ...nhiaConfiguration })
  const [validation, setValidation] = useState('')

  const save = () => {
    if (!draft.hcpProviderCode.trim()) {
      setValidation('HCP Provider Code is required')
      return
    }
    if (draft.expiryDate && draft.effectiveDate && draft.expiryDate < draft.effectiveDate) {
      setValidation('NHIS expiry date cannot be before the effective date')
      return
    }
    setValidation('')
    setEditing(false)
    onNotice('NHIS/NHIA configuration updated')
  }

  const documents = hmoDocuments.filter((document) => document.name.startsWith('NHIA'))

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-gray-900">NHIS / NHIA Configuration</h2>
        <p className="mt-1 text-xs text-gray-500">Configure NHIA provider identity, National Health Insurance coverage, and policy dates.</p>
      </div>
      <Callout tone="blue" title="Standard NHIS Policy">
        These values apply globally to patients assigned to the NHIS care plan and identify your hospital for NHIA claim submissions.
      </Callout>
      <ConfigCard title="Configuration" editing={editing} onEdit={() => setEditing(true)} onCancel={() => { setDraft({ ...nhiaConfiguration }); setValidation(''); setEditing(false) }} onSave={save} validation={validation}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <span className={fieldLabel}>HCP Provider Code *</span>
            <input
              value={draft.hcpProviderCode}
              disabled={!editing}
              onChange={(event) => setDraft({ ...draft, hcpProviderCode: event.target.value })}
              placeholder="e.g., HCP-12345"
              className={fieldClass}
              aria-label="HCP Provider Code"
            />
            <span className="mt-1 block text-[10px] text-gray-400">Your hospital&apos;s NHIA registration code</span>
          </label>
          <label className="block">
            <span className={fieldLabel}>Hospital Name</span>
            <input
              value={draft.hospitalName}
              disabled={!editing}
              onChange={(event) => setDraft({ ...draft, hospitalName: event.target.value })}
              placeholder="Hospital name as registered with NHIA"
              className={fieldClass}
              aria-label="Hospital Name"
            />
          </label>
          <label className="block">
            <span className={fieldLabel}>Global Coverage (%)</span>
            <input
              type="number"
              min={0}
              max={100}
              value={draft.globalCoverage}
              disabled={!editing}
              onChange={(event) => setDraft({ ...draft, globalCoverage: Math.max(0, Math.min(100, Number(event.target.value))) })}
              className={fieldClass}
              aria-label="Global Coverage"
            />
          </label>
          <label className="block">
            <span className={fieldLabel}>Drug Coverage (%)</span>
            <input
              type="number"
              min={0}
              max={100}
              value={draft.drugCoverage}
              disabled={!editing}
              onChange={(event) => setDraft({ ...draft, drugCoverage: Math.max(0, Math.min(100, Number(event.target.value))) })}
              className={fieldClass}
              aria-label="Drug Coverage"
            />
          </label>
          <label className="block">
            <span className={fieldLabel}>Effective Date</span>
            <input type="date" value={draft.effectiveDate} disabled={!editing} onChange={(event) => setDraft({ ...draft, effectiveDate: event.target.value })} className={fieldClass} aria-label="Effective Date" />
          </label>
          <label className="block">
            <span className={fieldLabel}>Expiry Date</span>
            <input type="date" min={draft.effectiveDate} value={draft.expiryDate} disabled={!editing} onChange={(event) => setDraft({ ...draft, expiryDate: event.target.value })} className={fieldClass} aria-label="Expiry Date" />
          </label>
        </div>
      </ConfigCard>
      <div className={card}>
        <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-4 py-3">
          <h3 className="text-sm font-bold text-gray-900">NHIS Approval Documents</h3>
          <button
            type="button"
            onClick={() => onNotice('Uploading NHIS document')}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-blue-600 px-3 text-[11px] font-bold text-white"
          >
            <Upload className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Upload Document
          </button>
        </div>
        <div className="space-y-2 px-4 py-4 md:px-5">
          {documents.length ? documents.map((document) => <DocumentRow key={document.id} document={document} onNotice={onNotice} />) : (
            <p className="py-8 text-center text-xs text-gray-400">No documents uploaded yet</p>
          )}
        </div>
      </div>
    </div>
  )
}

function StaffDiscountTab({ onNotice }: { onNotice: (text: string) => void }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState({ ...staffDiscountConfiguration })
  const [validation, setValidation] = useState('')

  const save = () => {
    if (draft.expiryDate && draft.effectiveDate && draft.expiryDate < draft.effectiveDate) {
      setValidation('Staff discount expiry date cannot be before the effective date')
      return
    }
    setValidation('')
    setEditing(false)
    onNotice('Staff discount configuration updated')
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-gray-900">Staff Discount Programs</h2>
        <p className="mt-1 text-xs text-gray-500">Configure global discount percentages for hospital employee care plans.</p>
      </div>
      <Callout tone="indigo" title="Global Employee Benefit">
        The percentage set here applies to all staff members assigned to the &quot;Staff Discount&quot; care plan. The hospital absorbs this cost as a benefit.
      </Callout>
      <ConfigCard title="Configuration" editing={editing} onEdit={() => setEditing(true)} onCancel={() => { setDraft({ ...staffDiscountConfiguration }); setValidation(''); setEditing(false) }} onSave={save} validation={validation}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <label className="block">
            <span className={fieldLabel}>Staff Discount Percentage (%)</span>
            <input
              type="number"
              min={0}
              max={100}
              value={draft.percentage}
              disabled={!editing}
              onChange={(event) => setDraft({ ...draft, percentage: Math.max(0, Math.min(100, Number(event.target.value))) })}
              className={fieldClass}
              aria-label="Staff Discount Percentage"
            />
            <span className="mt-1 block text-[10px] leading-relaxed text-gray-400">This amount will be deducted from the patient bill and marked as hospital-absorbed.</span>
          </label>
          <label className="block">
            <span className={fieldLabel}>Effective Date</span>
            <input type="date" value={draft.effectiveDate} disabled={!editing} onChange={(event) => setDraft({ ...draft, effectiveDate: event.target.value })} className={fieldClass} aria-label="Effective Date" />
          </label>
          <label className="block">
            <span className={fieldLabel}>Expiry Date</span>
            <input type="date" min={draft.effectiveDate} value={draft.expiryDate} disabled={!editing} onChange={(event) => setDraft({ ...draft, expiryDate: event.target.value })} className={fieldClass} aria-label="Expiry Date" />
          </label>
        </div>
      </ConfigCard>
    </div>
  )
}

export function CarePlansScreen({ nav }: { nav: DemoNav }) {
  const [tab, setTab] = useState<CarePlanTabId>('hmo')
  const [search, setSearch] = useState('')
  const [notice, setNotice] = useState('')

  const tabs: { id: CarePlanTabId; label: string; icon: typeof Building2 }[] = [
    { id: 'hmo', label: 'HMO Insurance', icon: Building2 },
    { id: 'nhis', label: 'NHIS / NHIA', icon: Shield },
    { id: 'staff-discount', label: 'Staff Discount', icon: Percent },
  ]

  return (
    <div className={cn('p-4 sm:p-6 max-w-[120rem] mx-auto space-y-4 sm:space-y-6 animate-in fade-in duration-700', prod.font)}>
      {notice ? <HeldNotice text={notice} onDismiss={() => setNotice('')} /> : null}

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => nav('hmo-management')}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-indigo-600 px-4 text-[12px] font-semibold text-white hover:bg-indigo-700"
        >
          Go to Claims Hub <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Care plan sections" className="flex w-full gap-1 overflow-x-auto border-b border-gray-200 no-scrollbar lg:w-auto">
          {tabs.map((entry) => {
            const Icon = entry.icon
            return (
              <button
                key={entry.id}
                type="button"
                role="tab"
                aria-selected={tab === entry.id}
                onClick={() => setTab(entry.id)}
                className={cn(
                  'inline-flex min-h-[44px] shrink-0 items-center gap-2 border-b-2 px-3 py-2 text-xs font-bold whitespace-nowrap',
                  tab === entry.id
                    ? 'border-indigo-600 text-indigo-700'
                    : 'border-transparent text-gray-500 hover:text-gray-800',
                )}
              >
                <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" /> {entry.label}
              </button>
            )
          })}
        </div>
        {tab === 'hmo' ? (
          <label className="relative flex h-10 w-full items-center lg:w-80">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" strokeWidth={2} aria-hidden="true" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search HMOs..."
              aria-label="Search HMOs"
              className="h-10 w-full rounded-xl border border-slate-200 bg-white pr-9 pl-9 text-sm font-medium outline-none focus:border-slate-400"
            />
            {search ? (
              <button type="button" onClick={() => setSearch('')} aria-label="Clear search" className="absolute top-1/2 right-2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-700">
                <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              </button>
            ) : null}
          </label>
        ) : null}
      </div>

      <div role="tabpanel" className="animate-in fade-in duration-300">
        {tab === 'hmo' ? <HmoInsuranceTab search={search} onNotice={setNotice} /> : null}
        {tab === 'nhis' ? <NhisTab onNotice={setNotice} /> : null}
        {tab === 'staff-discount' ? <StaffDiscountTab onNotice={setNotice} /> : null}
      </div>
    </div>
  )
}
