'use client'

import { useMemo, useState, type ReactNode } from 'react'
import {
  Activity,
  BookOpen,
  Calendar,
  Camera,
  CheckCircle,
  ClipboardList,
  CreditCard,
  Eye,
  FileText,
  HardDrive,
  Play,
  Plus,
  Search,
  Stethoscope,
  TestTube,
  User,
  XCircle,
  type LucideIcon,
} from 'lucide-react'
import {
  encounters,
  patientById,
  patients,
  type Encounter,
  type ImagingOrder,
  type LabOrder,
  type OrderStatus,
} from '@/lib/data/demo'
import { avatarForRow } from '@/lib/data/demo-registration'
import { InitialsAvatar } from '@/components/emr/data-table'
import { prod } from '@/components/demo/ui'
import type { DemoNav } from '@/components/demo/screens/clinical'
import { cn } from '@/lib/utils'

/* The laboratory and radiology desks, rebuilt from the shipped Southward order
   lists: a centred column of order cards rather than a ledger table. Each card
   carries the patient (portrait, name, hospital number, cover), the test or
   scan, when it was ordered and by whom, and a status rail with the one wide
   action the desk can take next.

   The records are the same synthetic encounter fixture the rest of the preview
   reads, so a lab order here is the same order the encounter screen shows. */

type VisualStatus = 'READY' | 'AWAITING_PAYMENT' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'

function visualStatus(order: { status: OrderStatus; paid?: boolean }): VisualStatus {
  if (order.status === 'ORDERED') return order.paid === false ? 'AWAITING_PAYMENT' : 'READY'
  if (order.status === 'IN_PROGRESS') return 'IN_PROGRESS'
  if (order.status === 'COMPLETED') return 'COMPLETED'
  return 'CANCELLED'
}

const TONE: Record<
  VisualStatus,
  { border: string; panel: string; badge: string; icon: LucideIcon }
> = {
  READY: {
    border: 'border-l-blue-500',
    panel: 'bg-blue-50/30',
    badge: 'border-blue-700 bg-blue-600 text-white shadow-sm',
    icon: CheckCircle,
  },
  AWAITING_PAYMENT: {
    border: 'border-l-amber-500',
    panel: 'bg-amber-50/30',
    badge: 'border-amber-600 bg-amber-500 text-white shadow-sm',
    icon: CreditCard,
  },
  IN_PROGRESS: {
    border: 'border-l-blue-500',
    panel: 'bg-blue-50/30',
    badge: 'border-blue-700 bg-blue-600 text-white shadow-sm',
    icon: Activity,
  },
  COMPLETED: {
    border: 'border-l-green-400',
    panel: 'bg-green-50/40',
    badge: 'border-green-200 bg-green-100 text-green-700',
    icon: CheckCircle,
  },
  CANCELLED: {
    border: 'border-l-gray-300',
    panel: 'bg-gray-50/30',
    badge: 'border-gray-300 bg-gray-200 text-gray-600',
    icon: XCircle,
  },
}

const VISIT_TONE = {
  INPATIENT: 'border-indigo-100 bg-indigo-50 text-indigo-700',
  OUTPATIENT: 'border-slate-200 bg-slate-50 text-slate-500',
  EMERGENCY: 'border-red-100 bg-red-50 text-red-700',
} as const

const CARE_PLAN_TONE = {
  HMO: 'text-blue-600',
  NHIS: 'text-emerald-600',
  STAFF_DISCOUNT: 'text-amber-600',
  SELF: 'text-slate-400',
} as const

const VISIT_LABEL = {
  INPATIENT: 'Inpatient',
  OUTPATIENT: 'Outpatient',
  EMERGENCY: 'Emergency',
} as const

/* ------------------------------------------------------------ card pieces */

function PatientLine({ encounter }: { encounter: Encounter }) {
  const patient = patientById[encounter.patientId]
  const row = Math.max(
    0,
    patients.findIndex((entry) => entry.id === patient.id),
  )
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="relative block h-10 w-10 shrink-0 leading-none">
        <InitialsAvatar name={patient.name} imageUrl={avatarForRow(row)} size={40} />
        <span
          className={cn(
            'pointer-events-none absolute -inset-1 rounded-full border-2 border-dashed',
            patient.carePlan.kind === 'NHIS'
              ? 'border-emerald-500'
              : patient.carePlan.kind === 'STAFF_DISCOUNT'
                ? 'border-amber-500'
                : patient.carePlan.kind === 'HMO'
                  ? 'border-blue-500'
                  : 'border-slate-200',
          )}
          aria-hidden="true"
        />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="truncate text-sm font-semibold text-slate-800">{patient.name}</span>
          <span
            className={cn(
              'shrink-0 text-[10px] font-medium tracking-wide',
              CARE_PLAN_TONE[patient.carePlan.kind],
            )}
          >
            {patient.carePlan.label}
          </span>
        </div>
        <p className="mt-0.5 font-mono text-[11px] font-medium text-blue-600">
          {patient.mrn}
        </p>
      </div>
    </div>
  )
}

function VisitTag({ encounter }: { encounter: Encounter }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2 py-0.5 text-[9px] font-semibold tracking-wide uppercase',
        VISIT_TONE[encounter.visitType],
      )}
    >
      {VISIT_LABEL[encounter.visitType]}
    </span>
  )
}

function Meta({
  icon: Icon,
  children,
  tone,
}: {
  icon: LucideIcon
  children: ReactNode
  tone?: string
}) {
  return (
    <span className="flex min-w-0 items-center gap-2 text-[11px] font-medium text-slate-500">
      <Icon className="h-3.5 w-3.5 shrink-0 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
      <span className={cn('truncate', tone)}>{children}</span>
    </span>
  )
}

type ActionTone = 'primary' | 'indigo' | 'green' | 'outline' | 'danger'

const ACTION_TONE: Record<ActionTone, string> = {
  primary: 'bg-blue-600 text-white shadow-sm hover:bg-blue-700',
  indigo: 'bg-indigo-600 text-white hover:bg-indigo-700',
  green: 'bg-green-600 text-white shadow-sm hover:bg-green-700',
  outline: 'border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800',
  danger: 'bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white',
}

function ActionButton({
  icon: Icon,
  children,
  onClick,
  tone = 'primary',
  disabled,
}: {
  icon: LucideIcon
  children: ReactNode
  onClick?: () => void
  tone?: ActionTone
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'inline-flex h-9 w-full items-center justify-center gap-2 rounded-xl px-3 text-xs font-semibold tracking-wide uppercase transition-all active:scale-95 lg:h-10',
        'disabled:pointer-events-none disabled:border-0 disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none',
        ACTION_TONE[tone],
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
      {children}
    </button>
  )
}

function StatusBadge({ visual, label }: { visual: VisualStatus; label: string }) {
  const tone = TONE[visual]
  const Icon = tone.icon
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap',
        tone.badge,
      )}
    >
      <Icon className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
      {label}
    </span>
  )
}

function OrderCard({
  encounter,
  subject,
  code,
  icon: Icon,
  reference,
  meta,
  visual,
  statusLabel,
  actions,
  expanded,
  onOpenEncounter,
}: {
  encounter: Encounter
  subject: string
  code: string
  icon: LucideIcon
  reference: string
  meta: ReactNode
  visual: VisualStatus
  statusLabel: string
  actions: ReactNode
  expanded?: ReactNode
  onOpenEncounter: () => void
}) {
  const tone = TONE[visual]

  return (
    <article
      className={cn(
        'group overflow-hidden rounded-2xl border border-slate-200 border-l-4 bg-white transition-all hover:shadow-lg',
        tone.border,
      )}
    >
      <div className="hidden items-stretch lg:flex">
        <div className="flex w-72 flex-col justify-center border-r border-slate-100 bg-gradient-to-br from-white to-slate-50/50 p-4 xl:w-80">
          <PatientLine encounter={encounter} />
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <VisitTag encounter={encounter} />
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-center border-r border-slate-100 p-4">
          <div className="mb-3 flex items-center gap-2">
            <span className="rounded-lg bg-slate-100 p-1.5">
              <Icon className="h-4 w-4 text-slate-600" strokeWidth={2} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold tracking-tight text-slate-800">
                {subject}
              </p>
              <p className="text-[10px] font-medium text-slate-500 uppercase">
                {code}
              </p>
            </div>
            <span className="ml-auto shrink-0 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-500">
              {reference}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">{meta}</div>
        </div>

        <div
          className={cn(
            'flex flex-col items-end justify-center gap-3 border-l border-slate-200 p-4 lg:w-72',
            tone.panel,
          )}
        >
          <div className="flex w-full items-center justify-end gap-3">
            <div className="mr-1 flex items-center gap-2 border-r border-gray-200 pr-3">
              <button
                type="button"
                title="Open the encounter record"
                aria-label="Open the encounter record"
                onClick={onOpenEncounter}
                className="cursor-pointer rounded-lg border border-blue-100 bg-blue-50 p-1.5 text-blue-600 shadow-sm transition-all hover:bg-blue-600 hover:text-white"
              >
                <FileText className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              </button>
              <button
                type="button"
                title="Open the diagnoses on this encounter"
                aria-label="Open the diagnoses on this encounter"
                onClick={onOpenEncounter}
                className="cursor-pointer rounded-lg border border-purple-100 bg-purple-50 p-1.5 text-purple-600 shadow-sm transition-all hover:bg-purple-600 hover:text-white"
              >
                <Stethoscope className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
            <StatusBadge visual={visual} label={statusLabel} />
          </div>
          <div className="flex w-full flex-col gap-2">{actions}</div>
        </div>
      </div>

      <div className="p-3 lg:hidden">
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1">
            <PatientLine encounter={encounter} />
          </div>
          <StatusBadge visual={visual} label={statusLabel} />
        </div>

        <div className="mt-2 flex items-center gap-2">
          <span className="rounded-md bg-slate-100 p-1">
            <Icon className="h-3 w-3 text-slate-600" strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1 truncate text-xs font-semibold tracking-tight text-slate-800">
            {subject}
          </span>
          <span className="shrink-0 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[9px] font-medium text-slate-500">
            {reference}
          </span>
        </div>

        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-medium text-slate-500">
          <span>{code}</span>
          <VisitTag encounter={encounter} />
        </div>

        <div className="mt-2.5 flex flex-col gap-2">{actions}</div>
      </div>

      {expanded ? <div className="border-t border-slate-200 bg-slate-50/70 px-4 py-4">{expanded}</div> : null}
    </article>
  )
}

/* ------------------------------------------------------------ shared desk */

const STATUS_ORDER: OrderStatus[] = ['ORDERED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']

function StatusFilters({
  value,
  onChange,
  labels,
}: {
  value: 'ALL' | OrderStatus
  onChange: (next: 'ALL' | OrderStatus) => void
  labels: Record<OrderStatus, string>
}) {
  const options: ('ALL' | OrderStatus)[] = ['ALL', ...STATUS_ORDER]
  return (
    <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:px-0 md:pb-0">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={cn(
            'min-h-[28px] min-w-[28px] rounded-full border px-2 py-0 text-[10px] font-semibold whitespace-nowrap transition-colors select-none active:scale-[0.98] sm:min-h-[36px] sm:min-w-[36px] sm:px-4 sm:py-1 sm:text-xs',
            value === option
              ? 'border-slate-900 bg-slate-900 text-white'
              : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-800',
          )}
        >
          {option === 'ALL' ? 'All' : labels[option]}
        </button>
      ))}
    </div>
  )
}

function SearchBox({
  value,
  onChange,
  placeholder,
}: {
  value: string
  onChange: (next: string) => void
  placeholder: string
}) {
  return (
    <div className="relative w-full md:max-w-sm">
      <Search
        className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
        strokeWidth={2}
        aria-hidden="true"
      />
      <input
        type="text"
        value={value}
        aria-label={placeholder}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 min-h-[40px] w-full rounded-xl border border-slate-200 bg-white pr-3 pl-9 text-[13px] font-medium transition-all outline-none placeholder:text-slate-400 focus:border-slate-300 focus:ring-2 focus:ring-slate-900/5"
      />
    </div>
  )
}

/* ------------------------------------------------------------ tab strip */

function DeskTabs({
  ariaLabel,
  tabs,
  value,
  onChange,
  action,
}: {
  ariaLabel: string
  tabs: { id: string; label: string; icon: LucideIcon }[]
  value: string
  onChange: (id: string) => void
  action?: ReactNode
}) {
  return (
    <div className="border-b border-slate-200">
      <div className="flex items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label={ariaLabel}
          className="no-scrollbar -mx-4 flex flex-nowrap justify-start gap-4 overflow-x-auto px-4 sm:gap-8 md:mx-0 md:px-0"
        >
          {tabs.map((entry) => {
            const Icon = entry.icon
            const active = value === entry.id
            return (
              <button
                key={entry.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChange(entry.id)}
                className={cn(
                  'flex min-h-[44px] items-center gap-1.5 px-1 pt-2 pb-3 text-xs font-bold tracking-wider whitespace-nowrap uppercase transition-all duration-200 sm:gap-2 sm:text-sm',
                  active ? 'text-[#243062]' : 'text-slate-500 hover:text-slate-700',
                )}
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                {entry.label}
              </button>
            )
          })}
        </div>
        {action}
      </div>
    </div>
  )
}

function WalkInButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl bg-[#243062] px-3 py-2 text-[10px] font-bold tracking-wider whitespace-nowrap text-white uppercase shadow-sm transition-all select-none hover:bg-[#1b2549] active:scale-[0.98] sm:px-4 sm:text-xs"
    >
      <Plus className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
      {label}
    </button>
  )
}

/* Tabs the shipped desk has and this preview cannot honestly fake: the builder
   and catalogue write configuration to the facility record. Each still opens
   and says what lives there, so the tab strip is not a row of dead controls. */
function HeldBackTab({
  icon: Icon,
  title,
  children,
  onBack,
  backLabel,
}: {
  icon: LucideIcon
  title: string
  children: ReactNode
  onBack: () => void
  backLabel: string
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-16 text-center">
      <span className="rounded-2xl bg-slate-100 p-3">
        <Icon className="h-6 w-6 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
      </span>
      <p className="mt-4 text-sm font-semibold tracking-tight text-slate-700">{title}</p>
      <p className="mt-2 max-w-md text-[12px] leading-relaxed text-slate-500">{children}</p>
      <button
        type="button"
        onClick={onBack}
        className="mt-4 text-[11px] font-semibold text-[#243062]"
      >
        {backLabel}
      </button>
    </div>
  )
}

function HeldBackNotice({
  notice,
  onDismiss,
}: {
  notice: { action: string; reference?: string; detail?: string }
  onDismiss: () => void
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-[11px] text-[#475569]">
      <span>
        {notice.action}
        {notice.reference ? ` on ${notice.reference}` : ''} is outside this preview.{' '}
        {notice.detail ??
          'Recording a clinical result writes to the facility record, so the action is held back rather than faked.'}
      </span>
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

function EmptyState({
  icon: Icon,
  children,
  onReset,
}: {
  icon: LucideIcon
  children: ReactNode
  onReset: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white py-16 text-center">
      <Icon className="h-10 w-10 text-slate-300" strokeWidth={1.5} aria-hidden="true" />
      <p className="mt-3 text-sm font-bold text-slate-500">{children}</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-3 text-[11px] font-semibold text-[#243062]"
      >
        Clear search and filters
      </button>
    </div>
  )
}

/* ------------------------------------------------------------ laboratory */

const LAB_FILTER_LABEL: Record<OrderStatus, string> = {
  ORDERED: 'Ordered',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
}

function labQueue() {
  return encounters.flatMap((encounter) =>
    encounter.labOrders.map((order) => ({ encounter, order })),
  )
}

export function LaboratoryScreen({ nav }: { nav: DemoNav }) {
  const [tab, setTab] = useState<'orders' | 'templates'>('orders')
  const [filter, setFilter] = useState<'ALL' | OrderStatus>('ALL')
  const [query, setQuery] = useState('')
  const [notice, setNotice] = useState<{
    action: string
    reference?: string
    detail?: string
  } | null>(null)

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return labQueue().filter(({ encounter, order }) => {
      if (filter !== 'ALL' && order.status !== filter) return false
      if (!needle) return true
      const patient = patientById[encounter.patientId]
      return [
        order.testName,
        order.testCode,
        order.reportId,
        order.requestedBy,
        patient.name,
        patient.mrn,
      ].some((value) => value.toLowerCase().includes(needle))
    })
  }, [filter, query])

  const hold = (action: string, reference?: string, detail?: string) =>
    setNotice({ action, reference, detail })

  const actionFor = (order: LabOrder, visual: VisualStatus) => {
    if (visual === 'COMPLETED') {
      return (
        <>
          <ActionButton
            icon={Eye}
            tone="green"
            onClick={() => nav('lab-result', order.id)}
          >
            View Results
          </ActionButton>
          <ActionButton
            icon={Activity}
            tone="outline"
            onClick={() => hold('Edit Result', order.reportId)}
          >
            Edit Result
          </ActionButton>
        </>
      )
    }
    if (visual === 'CANCELLED') return null
    return (
      <>
        <ActionButton
          icon={Activity}
          disabled={visual === 'AWAITING_PAYMENT'}
          onClick={() =>
            hold(order.status === 'IN_PROGRESS' ? 'Continue Test' : 'Run Test', order.reportId)
          }
        >
          {order.status === 'IN_PROGRESS' ? 'Continue Test' : 'Run Test'}
        </ActionButton>
        {order.status === 'ORDERED' ? (
          <ActionButton
            icon={XCircle}
            tone="danger"
            onClick={() => hold('Cancel Order', order.reportId)}
          >
            Cancel Order
          </ActionButton>
        ) : null}
      </>
    )
  }

  return (
    <div className={cn('mx-auto w-full max-w-6xl space-y-5', prod.font)}>
      <DeskTabs
        ariaLabel="Laboratory sections"
        tabs={[
          { id: 'orders', label: 'Lab Orders', icon: ClipboardList },
          { id: 'templates', label: 'Template Builder', icon: BookOpen },
        ]}
        value={tab}
        onChange={(id) => setTab(id as 'orders' | 'templates')}
        action={
          <div className="hidden md:block">
            <WalkInButton
              label="Walk In Test"
              onClick={() =>
                hold(
                  'Walk In Test',
                  undefined,
                  'Walk-in sample collection and ordering is outside this preview.',
                )
              }
            />
          </div>
        }
      />

      {notice ? <HeldBackNotice notice={notice} onDismiss={() => setNotice(null)} /> : null}

      {tab === 'templates' ? (
        <HeldBackTab
          icon={BookOpen}
          title="Template Builder"
          backLabel="Back to Lab Orders"
          onBack={() => setTab('orders')}
        >
          Diagnostic template matrices and automation rules are managed in Southward’s
          configuration area. Creating or editing templates writes to the facility
          record, so this preview shows the tab and holds the builder back.
        </HeldBackTab>
      ) : (
        <>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <SearchBox
              value={query}
              onChange={setQuery}
              placeholder="Search by patient, test or order ID..."
            />
            <StatusFilters value={filter} onChange={setFilter} labels={LAB_FILTER_LABEL} />
          </div>

          <div className="md:hidden">
            <WalkInButton
              label="Walk In Test"
              onClick={() =>
                hold(
                  'Walk In Test',
                  undefined,
                  'Walk-in sample collection and ordering is outside this preview.',
                )
              }
            />
          </div>

          <div className="space-y-3">
            {rows.length === 0 ? (
              <EmptyState
                icon={TestTube}
                onReset={() => {
                  setQuery('')
                  setFilter('ALL')
                }}
              >
                No laboratory orders match this search.
              </EmptyState>
            ) : (
              rows.map(({ encounter, order }) => {
                const visual = visualStatus(order)
                const flagged = order.panels?.reduce(
                  (sum, panel) => sum + panel.rows.filter((row) => row.flag).length,
                  0,
                )
                return (
                  <OrderCard
                    key={order.id}
                    encounter={encounter}
                    subject={order.testName}
                    code={order.testCode}
                    icon={TestTube}
                    reference={order.reportId}
                    visual={visual}
                    statusLabel={
                      visual === 'AWAITING_PAYMENT' ? 'Not Paid' : LAB_FILTER_LABEL[order.status]
                    }
                    meta={
                      <>
                        <Meta icon={Calendar}>Ordered: {order.requestedAt}</Meta>
                        <Meta icon={User}>{order.requestedBy}</Meta>
                        <Meta icon={FileText}>ID: {order.reportId}</Meta>
                        <Meta
                          icon={TestTube}
                          tone={order.collectedBy ? undefined : 'text-slate-400'}
                        >
                          {order.collectedBy ? `Collected: ${order.collectedBy}` : 'Awaiting collection'}
                        </Meta>
                        {flagged ? (
                          <Meta icon={Activity} tone="text-amber-600">
                            {flagged} value{flagged === 1 ? '' : 's'} flagged
                          </Meta>
                        ) : null}
                      </>
                    }
                    onOpenEncounter={() => nav('encounter', encounter.id)}
                    actions={actionFor(order, visual)}
                  />
                )
              })
            )}
          </div>
        </>
      )}
    </div>
  )
}

/* ------------------------------------------------------------ radiology */

const RADIOLOGY_FILTER_LABEL: Record<OrderStatus, string> = {
  ORDERED: 'Ordered',
  IN_PROGRESS: 'Scanned',
  COMPLETED: 'Finalized',
  CANCELLED: 'Cancelled',
}

const RADIOLOGY_STATUS_LABEL: Record<VisualStatus, string> = {
  READY: 'Ready',
  AWAITING_PAYMENT: 'Not Paid',
  IN_PROGRESS: 'Scanned',
  COMPLETED: 'Finalized',
  CANCELLED: 'Cancelled',
}

function imagingQueue() {
  return encounters.flatMap((encounter) =>
    encounter.imagingOrders.map((order) => ({ encounter, order })),
  )
}

export function RadiologyScreen({ nav }: { nav: DemoNav }) {
  const [tab, setTab] = useState<'orders' | 'catalogue' | 'images'>('orders')
  const [filter, setFilter] = useState<'ALL' | OrderStatus>('ALL')
  const [query, setQuery] = useState('')
  const [openResult, setOpenResult] = useState<string | null>(null)
  const [notice, setNotice] = useState<{
    action: string
    reference?: string
    detail?: string
  } | null>(null)

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return imagingQueue().filter(({ encounter, order }) => {
      if (filter !== 'ALL' && order.status !== filter) return false
      if (!needle) return true
      const patient = patientById[encounter.patientId]
      return [
        order.study,
        order.code,
        order.reference,
        order.radiologist ?? '',
        patient.name,
        patient.mrn,
      ].some((value) => value.toLowerCase().includes(needle))
    })
  }, [filter, query])

  const hold = (action: string, reference?: string, detail?: string) =>
    setNotice({ action, reference, detail })

  const actionFor = (order: ImagingOrder, visual: VisualStatus) => {
    if (visual === 'COMPLETED') {
      return (
        <>
          <ActionButton
            icon={Eye}
            tone="green"
            onClick={() => setOpenResult(openResult === order.id ? null : order.id)}
          >
            {openResult === order.id ? 'Hide Report' : 'View Results'}
          </ActionButton>
          <ActionButton
            icon={FileText}
            tone="outline"
            onClick={() => hold('Edit Report', order.reference)}
          >
            Edit Report
          </ActionButton>
        </>
      )
    }
    if (visual === 'CANCELLED') return null
    if (visual === 'IN_PROGRESS') {
      return (
        <ActionButton
          icon={FileText}
          tone="indigo"
          onClick={() => hold('Complete Report', order.reference)}
        >
          Complete Report
        </ActionButton>
      )
    }
    return (
      <>
        <ActionButton
          icon={Play}
          disabled={visual === 'AWAITING_PAYMENT'}
          onClick={() => hold('Run Scan', order.reference)}
        >
          Run Scan
        </ActionButton>
        {order.status === 'ORDERED' ? (
          <ActionButton
            icon={XCircle}
            tone="danger"
            onClick={() => hold('Cancel Order', order.reference)}
          >
            Cancel Order
          </ActionButton>
        ) : null}
      </>
    )
  }

  return (
    <div className={cn('mx-auto w-full max-w-6xl space-y-5', prod.font)}>
      <DeskTabs
        ariaLabel="Radiology sections"
        tabs={[
          { id: 'orders', label: 'Orders', icon: ClipboardList },
          { id: 'catalogue', label: 'Catalogue', icon: BookOpen },
          { id: 'images', label: 'Images', icon: HardDrive },
        ]}
        value={tab}
        onChange={(id) => setTab(id as 'orders' | 'catalogue' | 'images')}
        action={
          <div className="hidden md:block">
            <WalkInButton
              label="Walk-in Scan"
              onClick={() =>
                hold(
                  'Walk-in Scan',
                  undefined,
                  'Registering a direct-service scan and collecting payment is outside this preview.',
                )
              }
            />
          </div>
        }
      />

      {notice ? <HeldBackNotice notice={notice} onDismiss={() => setNotice(null)} /> : null}

      {tab === 'catalogue' ? (
        <HeldBackTab
          icon={BookOpen}
          title="Radiology Catalogue"
          backLabel="Back to Orders"
          onBack={() => setTab('orders')}
        >
          Scan types, their prices and report templates live in Southward’s radiology
          catalogue. Managing the catalogue writes to the facility record, so this
          preview shows the tab and holds the editor back.
        </HeldBackTab>
      ) : tab === 'images' ? (
        <HeldBackTab
          icon={HardDrive}
          title="Images"
          backLabel="Back to Orders"
          onBack={() => setTab('orders')}
        >
          Stranded and leftover PACS images are studies that arrived without a
          matching order. Linking one to a patient writes to the facility record, so
          the image worklist is outside this preview.
        </HeldBackTab>
      ) : (
        <>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <SearchBox
              value={query}
              onChange={setQuery}
              placeholder="Search by MRN, patient name, or scan code..."
            />
            <StatusFilters
              value={filter}
              onChange={setFilter}
              labels={RADIOLOGY_FILTER_LABEL}
            />
          </div>

          <div className="md:hidden">
            <WalkInButton
              label="Walk-in Scan"
              onClick={() =>
                hold(
                  'Walk-in Scan',
                  undefined,
                  'Registering a direct-service scan and collecting payment is outside this preview.',
                )
              }
            />
          </div>

          <div className="space-y-3">
            {rows.length === 0 ? (
              <EmptyState
                icon={Camera}
                onReset={() => {
                  setQuery('')
                  setFilter('ALL')
                }}
              >
                No radiology orders match this search.
              </EmptyState>
            ) : (
              rows.map(({ encounter, order }) => {
                const visual = visualStatus(order)
                return (
                  <OrderCard
                    key={order.id}
                    encounter={encounter}
                    subject={order.study}
                    code={order.code}
                    icon={Camera}
                    reference={order.reference}
                    visual={visual}
                    statusLabel={RADIOLOGY_STATUS_LABEL[visual]}
                    meta={
                      <>
                        <Meta icon={Calendar}>Ordered: {order.requestedAt}</Meta>
                        <Meta icon={User}>{encounter.clinician}</Meta>
                        <Meta icon={FileText}>ID: {order.reference}</Meta>
                        {order.radiologist ? (
                          <Meta icon={Stethoscope}>Radiologist: {order.radiologist}</Meta>
                        ) : null}
                        {order.completedAt ? (
                          <Meta icon={CheckCircle} tone="text-emerald-600">
                            Scan completed {order.completedAt}
                          </Meta>
                        ) : null}
                      </>
                    }
                    onOpenEncounter={() => nav('encounter', encounter.id)}
                    actions={actionFor(order, visual)}
                    expanded={
                      openResult === order.id ? (
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <p className="text-[10px] font-medium text-slate-500 uppercase">
                              Finalized {order.completedAt ?? '—'}
                              {order.radiologist ? ` · Reported by ${order.radiologist}` : ''}
                            </p>
                            <button
                              type="button"
                              onClick={() => setOpenResult(null)}
                              className="shrink-0 text-[11px] font-semibold text-[#243062]"
                            >
                              Hide
                            </button>
                          </div>
                          <p className="mt-2 max-w-3xl text-[12px] leading-relaxed text-slate-600">
                            {order.report ?? 'No report text is attached to this order.'}
                          </p>
                        </div>
                      ) : undefined
                    }
                  />
                )
              })
            )}
          </div>
        </>
      )}
    </div>
  )
}
