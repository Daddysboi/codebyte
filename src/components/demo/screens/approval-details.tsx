'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Loader2,
  ShieldAlert,
  X,
  XCircle,
} from 'lucide-react'
import { prod } from '@/components/demo/ui'
import { cn } from '@/lib/utils'
import {
  APPROVAL_HELD,
  approvalActionLabel,
  approvalTitle,
  entityLabel,
  formatApprovalDate,
  statusLabel,
  type ApprovalChainStep,
  type ApprovalRequest,
} from '@/lib/data/demo-approvals'

const fieldLabel = cn('mb-1 block text-[10px] font-bold tracking-wider uppercase', prod.faint)
const fieldClass =
  'h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none focus:border-blue-500'

function AlertBadge({ tone, children }: { tone: 'blue' | 'indigo' | 'green' | 'red'; children: ReactNode }) {
  const tones: Record<'blue' | 'indigo' | 'green' | 'red', string> = {
    blue: 'bg-blue-50 text-blue-700',
    indigo: 'bg-indigo-50 text-indigo-700',
    green: 'bg-emerald-50 text-emerald-700',
    red: 'bg-rose-50 text-rose-700',
  }
  return (
    <span className={cn('inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase', tones[tone])}>
      {children}
    </span>
  )
}

function StepStatusPill({ status }: { status: ApprovalChainStep['status'] }) {
  const tone = status === 'APPROVED' ? 'green' : status === 'REJECTED' ? 'red' : 'amber'
  return <span className={cn('rounded-full px-2 py-0.5 text-[9px] font-bold uppercase', prod.pill[tone])}>{statusLabel(status)}</span>
}

function DocumentView({ request }: { request: ApprovalRequest }) {
  return (
    <section className={cn('overflow-hidden rounded-2xl border', prod.line, prod.surface)}>
      <div className={cn('flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3', prod.line)}>
        <h4 className={cn('text-[13px] font-bold', prod.ink)}>Request Document</h4>
        <span className={cn('font-mono text-[10px]', prod.faint)}>Ref: {request.identifier}</span>
      </div>
      <div className="space-y-4 px-4 py-4">
        {request.document.map((section) => (
          <div key={section.title}>
            <p className={cn('mb-2 text-[10px] font-bold tracking-wider uppercase', prod.faint)}>{section.title}</p>
            <dl className={cn('grid grid-cols-1 gap-x-4 gap-y-2.5 rounded-xl border px-3 py-3 sm:grid-cols-2', prod.line, prod.panel)}>
              {section.rows.map((row) => (
                <div key={row.label} className="min-w-0">
                  <dt className={cn('text-[10px] font-semibold', prod.faint)}>{row.label}</dt>
                  <dd className={cn('mt-0.5 truncate text-[11px] font-semibold', prod.ink)}>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  )
}

function ApprovalChainView({ request }: { request: ApprovalRequest }) {
  return (
    <section className={cn('overflow-hidden rounded-2xl border', prod.line, prod.surface)}>
      <div className={cn('flex flex-wrap items-start justify-between gap-2 border-b px-4 py-3', prod.line)}>
        <div className="min-w-0">
          <h4 className={cn('text-[13px] font-bold', prod.ink)}>Approval Chain</h4>
          <p className={cn('mt-0.5 text-[10px] leading-relaxed', prod.body)}>
            {request.workflowName} — {request.workflowDescription}
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-indigo-50 px-2 py-0.5 text-[9px] font-bold text-indigo-700">
          {request.steps.length} Step(s)
        </span>
      </div>
      <ol className={cn('divide-y px-4 py-2', prod.divide)}>
        {request.steps.map((step, index) => {
          const awaiting = step.isCurrent && step.status === 'PENDING'
          return (
            <li key={step.level} className="flex gap-3 py-3">
              <span className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold', prod.pill.slate)}>
                {step.level}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className={cn('text-[11px] font-bold', prod.ink)}>{step.levelLabel ?? `Level ${step.level}`}</span>
                  {awaiting ? (
                    <span className={cn('rounded-full px-2 py-0.5 text-[9px] font-bold uppercase', prod.pill.amber)}>Awaiting Action</span>
                  ) : null}
                  <StepStatusPill status={step.status} />
                </div>
                <p className={cn('mt-0.5 text-[10px]', prod.faint)}>
                  {step.approverType === 'ROLE'
                    ? `Any ${step.role} · ${step.department}`
                    : step.approverName}
                </p>
                {step.actionedByName ? (
                  <div className={cn('mt-2 rounded-xl border px-3 py-2', prod.line, prod.panel)}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={cn('text-[10px] font-bold', prod.ink)}>Actioned by {step.actionedByName}</span>
                      <span className={cn('font-mono text-[9px]', prod.faint)}>{formatApprovalDate(step.actionedAt ?? '')}</span>
                    </div>
                    {step.signature ? (
                      <p className="mt-1.5 whitespace-pre-line font-serif text-[11px] italic text-slate-600">{step.signature}</p>
                    ) : null}
                    {step.remarks ? (
                      <p className={cn('mt-1 text-[10px] leading-relaxed', prod.body)}>“{step.remarks}”</p>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export function RejectionModal({ onClose, onConfirm }: { onClose: () => void; onConfirm: () => void }) {
  const [reason, setReason] = useState('')

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[120] flex items-end justify-center bg-black/60 md:items-center md:p-4">
      <button type="button" aria-label="Close rejection dialog" onClick={onClose} className="absolute inset-0" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Reject Request"
        className={cn('relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl md:max-w-md md:rounded-2xl', prod.font)}
      >
        <div className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-slate-200 md:hidden" aria-hidden="true" />
        <div className={cn('flex shrink-0 items-start justify-between gap-3 border-b px-5 py-4', prod.line)}>
          <div className="min-w-0">
            <h3 className={cn('text-lg leading-tight font-bold', prod.ink)}>Reject Request</h3>
            <p className={cn('mt-0.5 text-[11px]', prod.body)}>Provide a reason for declining this request.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
          <label className="block">
            <span className={fieldLabel}>Reason for Rejection</span>
            <textarea
              autoFocus
              rows={4}
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              placeholder="Please explain why this request is being declined..."
              className={cn(fieldClass, 'h-auto min-h-[96px] py-2')}
              aria-label="Reason for Rejection"
            />
          </label>
        </div>
        <div className={cn('flex shrink-0 flex-col gap-2 border-t px-5 py-4 sm:flex-row sm:justify-end', prod.line)}>
          <button type="button" onClick={onClose} className="min-h-[44px] rounded-xl bg-slate-200 px-4 text-xs font-bold text-slate-800">
            Cancel
          </button>
          <button
            type="button"
            disabled={!reason.trim()}
            onClick={onConfirm}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-rose-600 px-4 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <XCircle className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Confirm Rejection
          </button>
        </div>
      </div>
    </div>
  )
}

export function ApprovalDetailsModal({
  request,
  onClose,
  onNotice,
}: {
  request: ApprovalRequest
  onClose: () => void
  onNotice: (text: string) => void
}) {
  const [approving, setApproving] = useState(false)
  const [rejectOpen, setRejectOpen] = useState(false)
  const timer = useRef<number | null>(null)
  const pending = request.status === 'PENDING'
  const actionable = pending && request.awaitingMyAction && !request.ownRequest
  const wide = request.entityType === 'BULK_SUPPLY' || request.entityType === 'REQUISITION' || request.entityType === 'PROCUREMENT'

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !rejectOpen) onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, rejectOpen])

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current)
  }, [])

  const approve = () => {
    if (!actionable || approving) return
    setApproving(true)
    timer.current = window.setTimeout(() => {
      onNotice(`Request approved successfully! ${APPROVAL_HELD}`)
      onClose()
    }, 650)
  }

  const confirmRejection = () => {
    setRejectOpen(false)
    onClose()
    onNotice(`Request rejected successfully! ${APPROVAL_HELD}`)
  }

  return (
    <>
      <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 md:items-center md:p-4">
        <button type="button" aria-label="Close approval details" onClick={onClose} className="absolute inset-0" />
        <div
          role="dialog"
          aria-modal="true"
          aria-label={approvalTitle(request.entityType)}
          className={cn(
            'relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl md:max-h-[88vh] md:rounded-2xl',
            wide ? 'md:max-w-5xl' : 'md:max-w-xl',
            prod.font,
          )}
        >
          <div className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-slate-200 md:hidden" aria-hidden="true" />
          <div className={cn('flex shrink-0 items-start justify-between gap-3 border-b px-5 py-4 md:px-6', prod.line)}>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className={cn('text-lg leading-tight font-bold', prod.ink)}>{approvalTitle(request.entityType)}</h3>
                {pending ? <AlertBadge tone="blue">Action Required</AlertBadge> : null}
                {pending ? <AlertBadge tone="indigo">Step {request.currentStep} of {request.steps.length}</AlertBadge> : null}
                {request.status === 'APPROVED' ? <AlertBadge tone="green">Approved</AlertBadge> : null}
                {request.status === 'REJECTED' ? <AlertBadge tone="red">Rejected</AlertBadge> : null}
              </div>
              <p className={cn('mt-1 text-[11px]', prod.body)}>From: {request.originatorName}</p>
              <p className={cn('mt-0.5 font-mono text-[10px]', prod.faint)}>
                {entityLabel(request.entityType)} · Ref: {request.identifier}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
            >
              <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <div className={cn('min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-4 md:px-6', prod.panel)}>
            {request.ownRequest && pending ? (
              <div role="alert" className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" strokeWidth={2} aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-amber-900">Self-Approval Restricted</p>
                  <p className={cn('mt-0.5 text-[10px] leading-relaxed', 'text-amber-800')}>
                    You cannot approve your own request. Please wait for another manager to review this.
                  </p>
                </div>
              </div>
            ) : null}
            <div className={cn('grid gap-4', wide && 'lg:grid-cols-2')}>
              <DocumentView request={request} />
              <ApprovalChainView request={request} />
            </div>
          </div>

          <div className={cn('flex shrink-0 flex-wrap items-center justify-between gap-2 border-t px-5 py-4 md:px-6', prod.line, prod.surface)}>
            {pending && actionable ? (
              <>
                <button
                  type="button"
                  disabled={approving}
                  onClick={() => setRejectOpen(true)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-white px-4 text-xs font-bold text-rose-600 disabled:opacity-50"
                >
                  <XCircle className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Reject
                </button>
                <button
                  type="button"
                  disabled={approving}
                  onClick={approve}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 text-xs font-bold text-white disabled:opacity-70"
                >
                  {approving ? <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={2} aria-hidden="true" /> : <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />}
                  {approving ? 'Approving...' : approvalActionLabel(request.entityType)}
                </button>
              </>
            ) : pending ? (
              <p className={cn('flex items-center gap-1.5 text-[11px] font-semibold', prod.body)}>
                <Clock className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                Awaiting the assigned approver — action not available to you
              </p>
            ) : (
              <p className={cn('flex items-center gap-1.5 text-[11px] font-semibold', prod.body)}>
                {request.status === 'APPROVED' ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" strokeWidth={2} aria-hidden="true" /> : <AlertTriangle className="h-3.5 w-3.5 text-rose-600" strokeWidth={2} aria-hidden="true" />}
                This request is {statusLabel(request.status).toLowerCase()} — the audit record is read-only.
              </p>
            )}
            <button type="button" onClick={onClose} className="min-h-[44px] rounded-xl bg-slate-200 px-4 text-xs font-bold text-slate-800">
              Close
            </button>
          </div>
        </div>
      </div>
      {rejectOpen ? <RejectionModal onClose={() => setRejectOpen(false)} onConfirm={confirmRejection} /> : null}
    </>
  )
}
