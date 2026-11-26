'use client'

import { useMemo, useState } from 'react'
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  Eye,
  LayoutGrid,
  ListTree,
  User,
  UserCheck,
  XCircle,
} from 'lucide-react'
import { TablePagination } from '@/components/emr/data-table'
import { prod } from '@/components/demo/ui'
import { cn } from '@/lib/utils'
import {
  APPROVAL_HELD,
  abbreviation,
  approvalEntityTypes,
  approvalRelativeTime,
  approvalRequests,
  entityLabel,
  statusLabel,
  type ApprovalEntityType,
  type ApprovalRequest,
  type ApprovalStatus,
} from '@/lib/data/demo-approvals'
import { ApprovalDetailsModal, RejectionModal } from '@/components/demo/screens/approval-details'
import { WorkflowDrawer } from '@/components/demo/screens/workflow-drawer'

const HELD = APPROVAL_HELD
const PAGE_SIZE = 10
const card = 'rounded-2xl border border-slate-200 bg-white shadow-sm'
const sectionLabel = 'text-[10px] font-bold tracking-wider text-slate-400 uppercase'

type EntityFilter = ApprovalEntityType | 'ALL'
type StatusFilter = ApprovalStatus | 'ALL'

function HeldNotice({ text, onDismiss }: { text: string; onDismiss: () => void }) {
  return (
    <div className="relative z-[130] flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-600 shadow-sm">
      <span>{text}</span>
      <button type="button" onClick={onDismiss} className="shrink-0 font-semibold text-[#243062]">Dismiss</button>
    </div>
  )
}

function initials(name: string): string {
  const words = name.split(/\s+/).filter((word) => !word.includes('.'))
  if (words.length >= 2) return `${words[0].charAt(0)}${words[words.length - 1].charAt(0)}`.toUpperCase()
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase()
  return name.slice(0, 2).toUpperCase()
}

function StatusBadge({ status }: { status: ApprovalStatus }) {
  const tone =
    status === 'APPROVED'
      ? 'bg-emerald-50 text-emerald-700'
      : status === 'REJECTED'
        ? 'bg-rose-50 text-rose-700'
        : 'bg-amber-50 text-amber-700'
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold tracking-wide whitespace-nowrap uppercase', tone)}>
      {status === 'PENDING' ? <Clock className="h-3 w-3" strokeWidth={2} aria-hidden="true" /> : null}
      {statusLabel(status)}
    </span>
  )
}

function Originator({ request }: { request: ApprovalRequest }) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[10px] font-bold text-blue-600">
        {initials(request.originatorName)}
      </span>
      <span className="min-w-0">
        <span className={cn('block truncate text-[11px] font-semibold', prod.ink)}>{request.originatorName}</span>
        <span className={cn('block text-[10px]', prod.faint)}>{approvalRelativeTime(request.requestedAt)}</span>
      </span>
    </div>
  )
}

function EmptyQueue() {
  return (
    <div className="px-4 py-16 text-center">
      <CheckCircle2 className="mx-auto h-8 w-8 text-slate-300" strokeWidth={2} aria-hidden="true" />
      <p className={cn('mt-3 text-sm font-bold', prod.ink)}>Queue Empty</p>
      <p className={cn('mt-1 text-xs', prod.faint)}>
        There are no pending requests matching your filters at this time.
      </p>
    </div>
  )
}

function ActionButtons({
  request,
  onAudit,
  onApprove,
  onDecline,
}: {
  request: ApprovalRequest
  onAudit: () => void
  onApprove: () => void
  onDecline: () => void
}) {
  const actionable = request.status === 'PENDING' && request.awaitingMyAction
  return (
    <div className="flex flex-wrap items-center justify-end gap-1">
      <button
        type="button"
        onClick={onAudit}
        title="Audit Record"
        aria-label="Audit Record"
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800"
      >
        <Eye className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
      </button>
      {request.status === 'PENDING' ? (
        actionable ? (
          <>
            <button
              type="button"
              onClick={onDecline}
              className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 text-[10px] font-bold text-rose-600"
            >
              <XCircle className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Decline
            </button>
            <button
              type="button"
              onClick={onApprove}
              className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-lg bg-emerald-600 px-2.5 text-[10px] font-bold text-white"
            >
              <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Quick Approve
            </button>
          </>
        ) : (
          <span className="px-2 text-[9px] font-bold tracking-wide text-slate-400 uppercase">Not yours</span>
        )
      ) : null}
    </div>
  )
}

function MobileCard({
  request,
  onAudit,
  onApprove,
  onDecline,
}: {
  request: ApprovalRequest
  onAudit: () => void
  onApprove: () => void
  onDecline: () => void
}) {
  const actionable = request.status === 'PENDING' && request.awaitingMyAction
  return (
    <div className={cn(card, 'p-3')}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className={cn('truncate text-[12px] font-bold', prod.ink)}>{entityLabel(request.entityType)}</p>
          <p className={cn('mt-0.5 font-mono text-[10px]', prod.faint)}>Ref: {request.identifier}</p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <StatusBadge status={request.status} />
          <button
            type="button"
            onClick={onAudit}
            title="Audit Record"
            aria-label="Audit Record"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
          >
            <Eye className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="mt-3">
        <Originator request={request} />
        <p className={cn('mt-1 pl-10 text-[10px]', prod.body)}>
          {request.originatorRole ? entityLabel(request.originatorRole) : 'Authorized'} <span className={prod.faint}>•</span> {approvalRelativeTime(request.requestedAt)}
        </p>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-end gap-2 border-t border-slate-100 pt-2">
        {actionable ? (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onDecline}
              className="min-h-[44px] rounded-lg border border-rose-200 bg-white px-3 text-[10px] font-bold text-rose-600"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={onApprove}
              className="min-h-[44px] rounded-lg bg-emerald-600 px-3 text-[10px] font-bold text-white"
            >
              Approve
            </button>
          </div>
        ) : (
          <span className="text-[9px] font-bold tracking-wide text-slate-400 uppercase">Not yours</span>
        )}
      </div>
    </div>
  )
}

export function ApprovalsScreen() {
  const [collapsed, setCollapsed] = useState(false)
  const [entity, setEntity] = useState<EntityFilter>('ALL')
  const [awaiting, setAwaiting] = useState(true)
  const [status, setStatus] = useState<StatusFilter>('ALL')
  const [page, setPage] = useState(1)
  const [notice, setNotice] = useState('')
  const [selectedId, setSelectedId] = useState('')
  const [rejectId, setRejectId] = useState('')
  const [workflowsOpen, setWorkflowsOpen] = useState(false)

  const rows = useMemo(() => approvalRequests.filter((request) => {
    if (entity !== 'ALL' && request.entityType !== entity) return false
    if (awaiting) return request.status === 'PENDING' && request.awaitingMyAction
    if (status !== 'ALL' && request.status !== status) return false
    return true
  }), [entity, awaiting, status])

  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
  const current = Math.min(page, pageCount)
  const visible = rows.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)
  const selected = approvalRequests.find((request) => request.id === selectedId) ?? null
  const rejectTarget = approvalRequests.find((request) => request.id === rejectId) ?? null

  const chooseEntity = (next: EntityFilter) => { setEntity(next); setPage(1) }
  const chooseStatus = (next: StatusFilter) => { setAwaiting(false); setStatus(next); setPage(1) }
  const chooseAwaiting = () => { setAwaiting(true); setStatus('ALL'); setPage(1) }
  const quickApprove = () => setNotice(`Request approved successfully! ${HELD}`)
  const confirmRejection = () => {
    setRejectId('')
    setNotice(`Request rejected successfully! ${HELD}`)
  }

  const actionProps = (request: ApprovalRequest) => ({
    onAudit: () => setSelectedId(request.id),
    onApprove: quickApprove,
    onDecline: () => setRejectId(request.id),
  })

  const pagination = pageCount > 1 ? (
    <div className={cn(card, 'overflow-hidden')}>
      <TablePagination
        page={current}
        pageCount={pageCount}
        from={(current - 1) * PAGE_SIZE + 1}
        to={Math.min(current * PAGE_SIZE, rows.length)}
        total={rows.length}
        onPageChange={setPage}
      />
    </div>
  ) : null

  return (
    <div className={cn('animate-in fade-in duration-500 space-y-4 p-4 pb-24 md:p-6', prod.font)}>
      {notice ? <HeldNotice text={notice} onDismiss={() => setNotice('')} /> : null}

      <div className="flex flex-col gap-4 md:flex-row">
        <aside className={cn(card, 'shrink-0 transition-all', collapsed ? 'w-12' : 'w-44')}>
          <div className="flex min-h-[44px] items-center justify-between gap-1 border-b border-slate-100 px-2">
            {!collapsed ? <span className={sectionLabel}>Entity Type</span> : null}
            <button
              type="button"
              onClick={() => setCollapsed((open) => !open)}
              title="Toggle entity type filter"
              aria-label="Toggle entity type filter"
              aria-expanded={!collapsed}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-500 hover:bg-slate-50"
            >
              <ChevronRight className={cn('h-4 w-4 transition-transform', !collapsed && 'rotate-90')} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
          <nav className="space-y-0.5 p-1.5" aria-label="Entity types">
            <button
              type="button"
              onClick={() => chooseEntity('ALL')}
              title="All"
              className={cn(
                'flex min-h-[44px] w-full items-center gap-2 rounded-lg px-2 text-[11px] font-semibold',
                entity === 'ALL' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50',
              )}
            >
              {!collapsed ? <LayoutGrid className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" /> : null}
              {collapsed ? 'AL' : 'All'}
            </button>
            {approvalEntityTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => chooseEntity(type)}
                title={entityLabel(type)}
                className={cn(
                  'flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-2 text-[11px] font-semibold',
                  !collapsed && 'justify-start',
                  entity === type ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50',
                  collapsed && 'font-mono text-[10px]',
                )}
              >
                {collapsed ? abbreviation(type) : entityLabel(type)}
              </button>
            ))}
          </nav>
        </aside>

        <div className="min-w-0 flex-1 space-y-4">
          <div className={cn(card, 'flex flex-wrap items-center justify-between gap-2 p-2')}>
            <div className="-mx-1 flex flex-wrap items-center gap-1 overflow-x-auto px-1">
              <button
                type="button"
                onClick={chooseAwaiting}
                className={cn(
                  'inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full px-3 text-[10px] font-bold whitespace-nowrap',
                  awaiting ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-50',
                )}
              >
                <UserCheck className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Awaiting your action
              </button>
              <span className="mx-1 hidden h-5 w-px bg-slate-200 sm:block" aria-hidden="true" />
              {(['ALL', 'PENDING', 'APPROVED', 'REJECTED'] as StatusFilter[]).map((entry) => (
                <button
                  key={entry}
                  type="button"
                  onClick={() => chooseStatus(entry)}
                  className={cn(
                    'inline-flex min-h-[44px] shrink-0 items-center rounded-full px-3 text-[10px] font-bold capitalize whitespace-nowrap',
                    !awaiting && status === entry ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-50',
                  )}
                >
                  {entry === 'ALL' ? 'All' : entry.charAt(0) + entry.slice(1).toLowerCase()}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-slate-100 px-2 py-1 text-[9px] font-semibold text-slate-500">Configure approval chains</span>
              <button
                type="button"
                onClick={() => setWorkflowsOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-[10px] font-bold text-[#243062]"
              >
                <ListTree className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Workflows
              </button>
            </div>
          </div>

          <div className={cn(card, 'hidden overflow-x-auto md:block')}>
            <table className="w-full min-w-[760px] border-collapse">
              <thead className="bg-slate-50/70">
                <tr>
                  {(['Request Details', 'Originator', 'Role', 'Status', 'Action'] as const).map((heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className={cn(sectionLabel, 'border-b border-slate-100 px-4 py-3 text-left whitespace-nowrap')}
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.length ? visible.map((request) => (
                  <tr key={request.id} className={prod.rowBg}>
                    <td className="border-b border-slate-100 px-4 py-3">
                      <span className={cn('block text-[11px] font-bold', prod.ink)}>{entityLabel(request.entityType)}</span>
                      <span className={cn('mt-0.5 block font-mono text-[10px]', prod.faint)}>Ref: {request.identifier}</span>
                    </td>
                    <td className="border-b border-slate-100 px-4 py-3"><Originator request={request} /></td>
                    <td className="border-b border-slate-100 px-4 py-3">
                      <span className={cn('flex items-center gap-1.5 text-[11px]', prod.body)}>
                        <User className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                        {request.originatorRole ? entityLabel(request.originatorRole) : 'Authorized'}
                      </span>
                    </td>
                    <td className="border-b border-slate-100 px-4 py-3"><StatusBadge status={request.status} /></td>
                    <td className="border-b border-slate-100 px-3 py-2 text-right">
                      <ActionButtons request={request} {...actionProps(request)} />
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={5}><EmptyQueue /></td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 md:hidden">
            {visible.length ? visible.map((request) => (
              <MobileCard key={request.id} request={request} {...actionProps(request)} />
            )) : (
              <div className={card}><EmptyQueue /></div>
            )}
          </div>

          {pagination}
        </div>
      </div>

      {selected ? (
        <ApprovalDetailsModal request={selected} onClose={() => setSelectedId('')} onNotice={setNotice} />
      ) : null}
      {rejectTarget ? (
        <RejectionModal onClose={() => setRejectId('')} onConfirm={confirmRejection} />
      ) : null}
      <WorkflowDrawer open={workflowsOpen} onClose={() => setWorkflowsOpen(false)} onNotice={setNotice} />
    </div>
  )
}
