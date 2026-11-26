'use client'

import { useEffect } from 'react'
import { X } from 'lucide-react'
import { prod } from '@/components/demo/ui'
import { cn } from '@/lib/utils'
import { mdsReport } from '@/lib/data/demo-settings'

export function MdsReportModal({
  open,
  onClose,
  onConfirm,
}: {
  open: boolean
  onClose: () => void
  onConfirm: () => void
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center bg-black/50 md:items-center md:p-4">
      <button
        type="button"
        onClick={onClose}
        aria-label="Close confirmation"
        className="absolute inset-0 cursor-default"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="mds-report-title"
        className={cn('relative z-[100] w-full max-w-md rounded-t-3xl bg-white shadow-2xl md:rounded-2xl', prod.font)}
      >
        <div className={cn('flex items-center justify-between gap-3 border-b px-5 py-4', prod.line)}>
          <h2 id="mds-report-title" className={cn('text-base font-bold', prod.ink)}>{mdsReport.modalTitle}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
        <div className="px-5 py-5">
          <p className={cn('text-xs leading-relaxed', prod.body)}>{mdsReport.modalMessage}</p>
        </div>
        <div className={cn('flex flex-col-reverse gap-2 border-t px-5 py-4 sm:flex-row sm:justify-end', prod.line)}>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-[44px] rounded-xl bg-[#243062] px-4 text-xs font-bold text-white hover:bg-[#1b254c]"
          >
            {mdsReport.confirm}
          </button>
        </div>
      </div>
    </div>
  )
}
