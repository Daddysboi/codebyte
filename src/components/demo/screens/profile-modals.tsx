'use client'

import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from 'react'
import {
  Download,
  Eye,
  File,
  FileText,
  Image as ImageIcon,
  Trash2,
  Upload,
  X,
  type LucideIcon,
} from 'lucide-react'
import { prod } from '@/components/demo/ui'
import { cn } from '@/lib/utils'
import {
  calculateDays,
  formatProfileDate,
  type ProfileDocument,
  type ProfileLeaveBalance,
  type ProfileLeaveType,
} from '@/lib/data/demo-my-profile'

const inputClass =
  'min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 outline-none transition-colors placeholder:font-normal placeholder:text-slate-400 focus:border-[#243062]'
const labelClass = cn('mb-1 block text-[10px] font-bold tracking-wider uppercase', prod.faint)

function useEscape(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])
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
      <button
        type="button"
        onClick={onClose}
        aria-label="Close dialog"
        className="absolute inset-0 cursor-default"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(
          'relative z-[100] flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl md:rounded-2xl',
          className ?? 'max-w-lg',
          prod.font,
        )}
      >
        <div className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-gray-300 md:hidden" />
        <div className={cn('flex shrink-0 items-center justify-between gap-3 border-b px-5 py-4', prod.line)}>
          <h2 className={cn('text-base font-bold', prod.ink)}>{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function ApplyLeaveModal({
  open,
  pending,
  leaveTypes,
  balances,
  onClose,
  onNotice,
}: {
  open: boolean
  pending: boolean
  leaveTypes: ProfileLeaveType[]
  balances: ProfileLeaveBalance[]
  onClose: () => void
  onNotice: (message: string) => void
}) {
  useEscape(open, onClose)
  const [leaveTypeId, setLeaveTypeId] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [reason, setReason] = useState('')
  const [errors, setErrors] = useState<{
    leaveType?: string
    startDate?: string
    endDate?: string
    reason?: string
  }>({})
  const [submitting, setSubmitting] = useState(false)

  if (!open) return null

  const selected = leaveTypes.find((entry) => entry.id === leaveTypeId)
  const balance = balances.find((entry) => entry.leaveTypeName === selected?.name)
  const days = startDate && endDate ? calculateDays(startDate, endDate) : 0
  const exceeds = Boolean(selected && !selected.unpaid && balance && days > balance.remainingDays)

  const submit = () => {
    if (pending || submitting) return
    const nextErrors = {
      leaveType: leaveTypeId ? undefined : 'Please select a leave type',
      startDate: startDate ? undefined : 'Please select a start date',
      endDate: endDate ? undefined : 'Please select an end date',
      reason: reason.trim() ? undefined : 'Please provide a reason for your leave',
    }
    if (Object.values(nextErrors).some(Boolean) || exceeds) {
      setErrors(nextErrors)
      onNotice('Please fix the errors before submitting')
      return
    }
    setErrors({})
    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      onNotice('Leave application sent for approval.')
      onClose()
    }, 700)
  }

  return (
    <ModalShell title="Apply for Leave" onClose={onClose} className="max-w-xl">
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-4">
        {pending ? (
          <div className={cn('rounded-xl border border-amber-100 bg-amber-50 px-3 py-2.5', prod.pill.amber)}>
            <p className="text-[11px] font-semibold leading-relaxed">
              You already have a pending request. Submitting another is not allowed until it is resolved.
            </p>
          </div>
        ) : null}

        <div>
          <label htmlFor="profile-leave-type" className={labelClass}>Leave Type</label>
          <select
            id="profile-leave-type"
            value={leaveTypeId}
            onChange={(event) => setLeaveTypeId(event.target.value)}
            className={inputClass}
          >
            <option value="">Select Leave Type</option>
            {leaveTypes.map((type) => {
              const remaining = balances.find((entry) => entry.leaveTypeName === type.name)?.remainingDays ?? 0
              const label = type.unpaid
                ? `${type.name} (Unpaid)`
                : `${type.name} (${remaining} of ${type.defaultDays} days left)`
              return (
                <option key={type.id} value={type.id} disabled={!type.unpaid && remaining <= 0}>
                  {label}
                </option>
              )
            })}
          </select>
          {errors.leaveType ? <p className="mt-1 text-[11px] font-semibold text-red-600">{errors.leaveType}</p> : null}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="profile-leave-start" className={labelClass}>Start Date</label>
            <input
              id="profile-leave-start"
              type="date"
              aria-label="Leave start date"
              value={startDate}
              disabled={pending}
              onChange={(event) => setStartDate(event.target.value)}
              className={cn(inputClass, 'disabled:bg-slate-50 disabled:text-slate-400')}
            />
            {errors.startDate ? <p className="mt-1 text-[11px] font-semibold text-red-600">{errors.startDate}</p> : null}
          </div>
          <div>
            <label htmlFor="profile-leave-end" className={labelClass}>End Date</label>
            <input
              id="profile-leave-end"
              type="date"
              aria-label="Leave end date"
              value={endDate}
              disabled={pending}
              onChange={(event) => setEndDate(event.target.value)}
              className={cn(inputClass, 'disabled:bg-slate-50 disabled:text-slate-400')}
            />
            {errors.endDate ? <p className="mt-1 text-[11px] font-semibold text-red-600">{errors.endDate}</p> : null}
          </div>
        </div>

        {selected && days > 0 ? (
          exceeds ? (
            <p className="text-[11px] font-semibold text-red-600">
              Requesting {days} day(s) but only {balance?.remainingDays ?? 0} remaining
            </p>
          ) : balance && !selected.unpaid ? (
            <p className="text-[11px] font-semibold text-emerald-600">
              {balance.remainingDays - days} day(s) will remain after this leave
            </p>
          ) : null
        ) : null}

        <p className={cn('text-xs font-bold', prod.ink)}>Total: {days} day(s)</p>

        <div>
          <label htmlFor="profile-leave-reason" className={labelClass}>Reason</label>
          <textarea
            id="profile-leave-reason"
            rows={5}
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            placeholder="Briefly describe the reason for your leave..."
            className={cn(inputClass, 'h-auto resize-y py-2.5')}
          />
          {errors.reason ? <p className="mt-1 text-[11px] font-semibold text-red-600">{errors.reason}</p> : null}
        </div>
      </div>
      <div className={cn('flex shrink-0 flex-col-reverse gap-2 border-t px-5 py-4 sm:flex-row sm:justify-end', prod.line)}>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-bold text-slate-600 hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={submit}
          disabled={pending || exceeds || submitting}
          className="rounded-lg bg-[#243062] px-3 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-[#1b254c] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? 'Submitting...' : 'Submit Application'}
        </button>
      </div>
    </ModalShell>
  )
}

function documentIcon(name: string): { icon: LucideIcon; tone: string } {
  const extension = name.split('.').pop()?.toLowerCase() ?? ''
  if (extension === 'pdf') return { icon: FileText, tone: 'bg-red-50 text-red-500' }
  if (extension === 'doc' || extension === 'docx') return { icon: FileText, tone: 'bg-blue-50 text-blue-500' }
  if (['jpg', 'jpeg', 'png', 'gif'].includes(extension)) return { icon: ImageIcon, tone: 'bg-emerald-50 text-emerald-500' }
  return { icon: File, tone: 'bg-slate-100 text-slate-500' }
}

export function DocumentsModal({
  open,
  documents,
  onClose,
  onUpload,
  onDelete,
  onNotice,
}: {
  open: boolean
  documents: ProfileDocument[]
  onClose: () => void
  onUpload: (file: File) => void
  onDelete: (id: string) => void
  onNotice: (message: string) => void
}) {
  useEscape(open, onClose)
  const uploadRef = useRef<HTMLInputElement>(null)

  if (!open) return null

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (file) onUpload(file)
  }

  return (
    <ModalShell title="Documents" onClose={onClose} className="max-w-2xl">
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-5 py-4">
        <input
          ref={uploadRef}
          type="file"
          accept=".pdf,.doc,.docx,.jpg,.png"
          className="hidden"
          onChange={handleUpload}
        />
        <div className="flex items-center justify-between gap-3">
          <p className={cn('text-xs font-semibold', prod.body)}>{documents.length} file(s)</p>
          <button
            type="button"
            onClick={() => uploadRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#243062] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#1b254c]"
          >
            <Upload className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            Upload New
          </button>
        </div>

        {documents.length ? (
          <div className="space-y-2">
            {documents.map((document) => {
              const { icon: Icon, tone } = documentIcon(document.name)
              return (
                <div
                  key={document.id}
                  className={cn('flex items-center gap-3 rounded-xl border px-3 py-2.5', prod.line, prod.panel)}
                >
                  <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-lg', tone)}>
                    <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className={cn('truncate text-xs font-bold', prod.ink)}>{document.name}</p>
                    <p className={cn('text-[10px]', prod.faint)}>{formatProfileDate(document.uploadedAt)}</p>
                  </div>
                  <button
                    type="button"
                    title={`View ${document.name}`}
                    onClick={() => onNotice(`Viewing "${document.name}"`)}
                    className={cn(
                      'inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg hover:bg-white',
                      prod.navy,
                    )}
                  >
                    <Eye className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    title={`Download ${document.name}`}
                    onClick={() => onNotice(`Downloading "${document.name}"`)}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-500 hover:bg-white"
                  >
                    <Download className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    title={`Delete ${document.name}`}
                    onClick={() => onDelete(document.id)}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-red-500 hover:bg-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
              )
            })}
          </div>
        ) : (
          <div className={cn('flex flex-col items-center justify-center rounded-xl border border-dashed px-4 py-10 text-center', prod.line)}>
            <FileText className="h-6 w-6 text-slate-300" strokeWidth={2} aria-hidden="true" />
            <p className={cn('mt-2 text-xs font-semibold', prod.faint)}>No documents uploaded yet</p>
          </div>
        )}
      </div>
      <div className={cn('flex shrink-0 justify-end border-t px-5 py-4', prod.line)}>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg bg-[#243062] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#1b254c]"
        >
          Done
        </button>
      </div>
    </ModalShell>
  )
}
