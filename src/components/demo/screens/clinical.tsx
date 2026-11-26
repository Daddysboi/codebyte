'use client'

import { useMemo, useState, useSyncExternalStore } from 'react'
import {
  clinicalActivity,
  encounters,
  invoices,
  naira,
  notifications,
  patientById,
  patients,
  type Encounter,
  type Patient,
} from '@/lib/data/demo'
import {
  Button,
  CarePlanPill,
  Card,
  CardHead,
  Field,
  OrderStatusPill,
  Pill,
  prod,
  RowButton,
  ScreenTitle,
  TableWrap,
  Td,
  Th,
  VisitStatusPill,
} from '@/components/demo/ui'
import {
  ENCOUNTER_PAGE_SIZE,
  ENCOUNTER_TABS,
  ENCOUNTER_WARDS,
  IDLE_OPTIONS,
  STAGE_ORDER,
  encounterRows,
  matchesQuery,
  payerLabel,
  stageLabel,
  staleDays,
  type DemoEncounter,
  type EncounterTabId,
  type EncounterVisitPriority,
  type EncounterVisitStatus,
  type EncounterVisitType,
} from '@/lib/data/demo-encounters'
import { avatarForRow } from '@/lib/data/demo-registration'
import {
  DataTable,
  InitialsAvatar,
  TablePagination,
  type DataTableColumn,
} from '@/components/emr/data-table'
import {
  Panel,
  PanelHeader,
  PanelPill,
  StatCard,
} from '@/components/emr/panels'
import {
  Activity,
  Activity as ActivityIcon,
  AlertCircle,
  Bed,
  Building2,
  Calendar,
  CheckCircle,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  FileText,
  LayoutGrid,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  RefreshCcw,
  Search,
  Stethoscope,
  Users,
} from 'lucide-react'
import {
  ClinicalActivities,
  EdgeActions,
  EncounterIdentity,
  TabStrip,
} from '@/components/encounter-frame'
import { cn } from '@/lib/utils'

export type DemoNav = (screen: string, id?: string, label?: string) => void

/* ------------------------------------------------------------------ dashboard */

export function DashboardScreen({ nav }: { nav: DemoNav }) {
  const open = encounters.filter((encounter) => encounter.visitStatus !== 'CLOSED')
  const labsPending = encounters.flatMap((encounter) =>
    encounter.labOrders.filter((order) => order.status !== 'COMPLETED'),
  )
  const claimsOpen = invoices.filter(
    (invoice) => invoice.claimStatus === 'QUERY' || invoice.claimStatus === 'SUBMITTED',
  )

  const headline = [
    {
      title: 'Total Patients',
      value: patients.length,
      icon: Users,
      trend: <>{open.length} encounters in the last 30 days</>,
      iconBgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      title: 'Available Beds',
      value: 24,
      icon: Bed,
      trend: <>0% occupied (0 / 24 beds)</>,
      iconBgColor: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
    },
    {
      title: 'Today\u2019s Appointments',
      value: 0,
      icon: Calendar,
      trend: <>Today’s schedule</>,
      iconBgColor: 'bg-amber-50',
      iconColor: 'text-amber-600',
    },
    {
      title: 'Emergency (open)',
      value: open.filter((encounter) => encounter.priority === 'EMERGENCY').length,
      icon: AlertCircle,
      trend: (
        <>
          {open.filter((encounter) => encounter.priority === 'EMERGENCY').length} high priority
          {' \u00b7 '}
          {open.filter((encounter) => encounter.priority !== 'EMERGENCY').length} other
        </>
      ),
      iconBgColor: 'bg-red-50',
      iconColor: 'text-red-600',
    },
  ]

  const quick = [
    {
      label: 'Open encounters',
      value: open.length,
      hint: 'Hospital-wide',
      icon: Activity,
      tone: 'text-blue-600',
    },
    {
      label: 'Pending labs',
      value: labsPending.length,
      hint: 'Ordered or in progress',
      icon: FileText,
      tone: 'text-emerald-600',
    },
    {
      label: 'ICU census',
      value: 0,
      hint: 'Open in ICU wards',
      icon: Building2,
      tone: 'text-amber-600',
    },
    {
      label: 'Emergency',
      value: 0,
      hint: 'Triage pipeline',
      icon: AlertCircle,
      tone: 'text-red-600',
    },
  ]

  const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const SERIES = [
    { key: 'inpatient', label: 'In-patient', color: 'rgba(59, 130, 246, 0.75)' },
    { key: 'outpatient', label: 'Out-patient', color: 'rgba(16, 185, 129, 0.75)' },
    { key: 'emergency', label: 'Emergency', color: 'rgba(168, 85, 247, 0.75)' },
  ]
  const VOLUME_COUNTS: Record<string, number[]> = {
    inpatient: [18, 22, 26, 24, 27, 14, 9],
    outpatient: [34, 38, 41, 44, 47, 26, 18],
    emergency: [9, 11, 13, 12, 15, 16, 14],
  }
  const volume = DAYS.map((day, dayIndex) => ({
    day,
    values: SERIES.map((series) => ({
      ...series,
      count: VOLUME_COUNTS[series.key][dayIndex],
    })),
  }))
  const volumePeak = Math.max(
    ...volume.flatMap((bar) => bar.values.map((v) => v.count)),
    1,
  )
  const PLOT_H = 120

  const departments = [
    {
      label: 'Medicine',
      load: 'High',
      tone: 'bg-amber-50 text-amber-700 ring-amber-600/20',
      count: open.length,
    },
    {
      label: 'Surgery',
      load: 'Moderate',
      tone: 'bg-sky-50 text-sky-700 ring-sky-600/20',
      count: 2,
    },
    {
      label: 'Nursing',
      load: 'Normal',
      tone: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
      count: 1,
    },
  ]
  const deptPeak = Math.max(...departments.map((dept) => dept.count), 1)

  return (
    <div className="space-y-5">

      <div className="grid grid-cols-4 gap-4 max-[900px]:grid-cols-2">
        {headline.map((tile) => (
          <StatCard
            key={tile.title}
            title={tile.title}
            value={tile.value}
            icon={tile.icon}
            trend={tile.trend}
            iconBgColor={tile.iconBgColor}
            iconColor={tile.iconColor}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-3">
        <Panel className="lg:col-span-2">
        <PanelHeader
          title="My active encounters"
          subtitle="Assigned to you and still open"
          right={
            <Button variant="ghost" onClick={() => nav('encounters')}>
              View all
            </Button>
          }
        />
                  <div className="px-3 pb-4 md:px-5 md:pb-5">
            <div className="space-y-2">
              {open.slice(0, 3).map((encounter) => {
                const patient = patientById[encounter.patientId]
                return (
                  <button
                    key={encounter.id}
                    type="button"
                    onClick={() => nav('encounter', encounter.id)}
                    aria-label={`Open encounter ${encounter.identifier}`}
                    className="group flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200/70 bg-white px-3.5 py-3 text-left transition-all hover:border-slate-300/80 hover:bg-slate-50/70 hover:shadow-sm"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="relative flex h-2 w-2 shrink-0">
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-500" />
                        </span>
                        <span className="truncate text-sm font-semibold text-slate-900">
                          {patient.name}
                        </span>
                      </span>
                      <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-slate-500">
                        <span className="font-mono text-slate-400">{patient.mrn}</span>
                        <span className="text-slate-300">&middot;</span>
                        <span className="truncate">{encounter.identifier}</span>
                        <span className="text-slate-300">&middot;</span>
                        <span className="text-slate-400">{encounter.openedAt}</span>
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-2">
                      <PanelPill label={encounter.visitStatus} tone="OPEN" />
                      <ExternalLink className="h-4 w-4 text-slate-300 transition-colors group-hover:text-blue-600" />
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        <div className="flex items-center justify-between gap-3 border-t border-slate-200/70 px-4 py-3 md:px-5">
          <span className="text-[11px] text-slate-500">
            1-{Math.min(3, open.length)} of {open.length}
          </span>
          <span className="flex items-center gap-1">
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => nav('encounters')}
                className={`grid h-7 w-7 place-items-center rounded-lg text-[11px] font-semibold ${
                  page === 1 ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-100'
                }`}
              >
                {page}
              </button>
            ))}
          </span>
        </div>
      </Panel>

        <Panel>
          <PanelHeader title="Quick stats" subtitle="Live hospital-wide metrics" />
          <div className="grid grid-cols-2 gap-3 px-4 pb-5 md:px-5">
            {quick.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-200/70 bg-slate-50/50 p-3.5"
                >
                  <div className="flex items-center gap-2">
                    <div className="rounded-lg bg-white p-1.5 ring-1 ring-slate-200/70">
                      <Icon className={`h-4 w-4 ${item.tone}`} aria-hidden="true" />
                    </div>
                    <p className="truncate text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                      {item.label}
                    </p>
                  </div>
                  <p className={`mt-2.5 text-2xl font-bold tabular-nums ${
                    item.tone === 'text-red-600' ? 'text-red-600' : 'text-slate-900'
                  }`}>
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-400">{item.hint}</p>
                </div>
              )
            })}
          </div>
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-3">
        <Panel className="lg:col-span-2">
          <PanelHeader
            title="Encounter volume"
            subtitle="Last 30 days by visit type"
            right={
              <Button variant="ghost" onClick={() => nav('encounters')}>
                View encounters &rarr;
              </Button>
            }
          />
          <div className="px-4 pb-4 md:px-5">
            <div className="flex items-end gap-2">
              {volume.map((bar) => (
                <div
                  key={bar.day}
                  className="flex min-w-0 flex-1 flex-col items-center gap-1.5"
                >
                  <div
                    className="flex w-full items-end justify-center gap-0.5"
                    style={{ height: PLOT_H }}
                  >
                    {bar.values.map((value) => (
                      <div
                        key={value.key}
                        className="w-full max-w-[10px] rounded-[4px]"
                        style={{
                          height: Math.max(
                            4,
                            Math.round((value.count / volumePeak) * PLOT_H),
                          ),
                          backgroundColor: value.color,
                        }}
                        title={`${value.label}: ${value.count}`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] font-semibold text-slate-400">{bar.day}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 px-4 pb-4 md:px-5">
            {SERIES.map((series) => (
              <span key={series.key} className="flex items-center gap-1.5">
                <span
                  className="h-2 w-2 shrink-0 rounded-[2px]"
                  style={{ backgroundColor: series.color }}
                />
                <span className="text-[10px] font-semibold text-slate-500">
                  {series.label}
                </span>
              </span>
            ))}
          </div>
        </Panel>

      <Panel className="lg:col-span-1 max-[1100px]:col-span-1">
          <PanelHeader title="Recent clinical activity" subtitle="Latest actions on encounters" />
          <div className="px-3 pb-5 md:px-5">
          <div className="space-y-2">
            {clinicalActivity.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => nav('encounter', item.encounterId)}
                aria-label={`Open ${item.label.toLowerCase()} for ${item.patient}`}
                className="block w-full rounded-xl border border-slate-200/70 bg-white px-3.5 py-2.5 text-left transition-all hover:border-slate-300/80 hover:bg-slate-50/70 hover:shadow-sm"
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate text-xs text-slate-800">{item.label}</span>
                  <span className="shrink-0 text-[10px] font-medium tabular-nums text-slate-400">
                    {item.at}
                  </span>
                </span>
                <span className="mt-1 block truncate text-[11px] text-slate-500">
                  {item.patient} &middot; {item.actor}
                </span>
              </button>
            ))}
          </div>
        </div>
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-2">
        <Panel>
          <PanelHeader title="Department load" subtitle="Open encounters by attending dept." />
          <div className="px-4 pb-5 md:px-5">
          <div className="space-y-3">
            {departments.map((dept) => (
              <div
                key={dept.label}
                className="rounded-xl border border-slate-200/70 bg-slate-50/40 px-3.5 py-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="truncate text-sm font-semibold text-slate-800">{dept.label}</h4>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ring-1 ring-inset ${dept.tone}`}
                  >
                    {dept.load}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2.5">
                  <div className="h-1.5 flex-1 rounded-full bg-slate-200/70">
                    <div
                      className="h-1.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 transition-all"
                      style={{ width: `${Math.round((dept.count / deptPeak) * 100)}%` }}
                    />
                  </div>
                  <span className="shrink-0 text-xs font-bold tabular-nums text-slate-600">
                    {dept.count} open
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
          <div className="border-t border-slate-200/70 px-4 py-3 md:px-5">
            <button
              type="button"
              onClick={() => nav('outside-preview', undefined, 'Department load')}
              className="text-[11px] font-semibold text-blue-600 hover:text-blue-700"
            >
              See dashboard
            </button>
          </div>
        </Panel>
      </div>
    </div>
  )
}

function cn2(a: string, b: string) {
  return `${a} ${b}`
}

/* ------------------------------------------------------------------ encounters */

/* Pill colours are the shipped page's, copied rather than re-chosen: the table
   has to read as the same screen the buyer will log into. Only EMERGENCY is
   escalated on priority, which is what the product does. */
const TYPE_PILL: Record<EncounterVisitType, string> = {
  INPATIENT: 'bg-purple-50 text-purple-700 border-purple-100',
  OUTPATIENT: 'bg-teal-50 text-teal-700 border-teal-100',
  DIRECT_SERVICE: 'bg-slate-50 text-slate-700 border-slate-200',
}

const PRIORITY_PILL: Record<EncounterVisitPriority, string> = {
  EMERGENCY: 'bg-red-100 text-red-800',
  URGENT: 'bg-gray-100 text-gray-800',
  NORMAL: 'bg-gray-100 text-gray-800',
}

const STATUS_PILL: Record<EncounterVisitStatus, string> = {
  OPEN: 'bg-green-100 text-green-800',
  CLOSED: 'bg-gray-100 text-gray-800',
  CANCELLED: 'bg-red-100 text-red-800',
  PENDING_DISCHARGE: 'bg-amber-100 text-amber-800',
  DISCHARGE_REQUESTED: 'bg-amber-100 text-amber-800',
  PENDING_ADMISSION: 'bg-gray-100 text-gray-800',
}

/* The payer line and the dashed ring round the portrait: the two signals the
   shipped page puts on a patient, with its own per-scheme colours. A
   self-paying patient is on no scheme, so it takes slate rather than borrowing a
   scheme's colour. */
const PAYER_PILL: Record<DemoEncounter['payerKind'], string> = {
  NHIS: 'border-emerald-200 bg-emerald-50 text-emerald-600',
  HMO: 'border-blue-200 bg-blue-50 text-blue-600',
  STAFF_DISCOUNT: 'border-amber-200 bg-amber-50 text-amber-600',
  SELF: 'border-slate-300 bg-slate-100 text-slate-600',
}

const PAYER_RING: Record<DemoEncounter['payerKind'], string> = {
  NHIS: 'border-emerald-500',
  HMO: 'border-blue-500',
  STAFF_DISCOUNT: 'border-amber-500',
  SELF: 'border-slate-400',
}

function Dot() {
  return <span className="h-1 w-1 shrink-0 rounded-full bg-current" />
}

/* The rail the shipped page pins to the leading edge of every row: the one cue
   a desk scans a queue on before reading a word of it. An idle out-patient visit
   is the backlog, so it leads; a pending discharge is ready to hand back; a
   closed visit is spent; anything else is live work. Resolved in that order, so
   priority is not consulted — the shipped rail keys off status and staleness
   only, and an EMERGENCY row stays blue while it is still being seen to. */
function rowAccent(row: DemoEncounter) {
  if (row.stale) return 'bg-red-500'
  if (row.visitStatus === 'CLOSED') return 'bg-slate-300'
  if (
    row.visitStatus === 'PENDING_DISCHARGE' ||
    row.visitStatus === 'DISCHARGE_REQUESTED'
  ) {
    return 'bg-emerald-500'
  }
  return 'bg-blue-500'
}

/* Portrait, payer line and MRN, stacked the way the shipped badge stacks them:
   the 36px box and the three text lines sit on one centre line, 2px apart. */
function PatientCell({ row }: { row: DemoEncounter }) {
  return (
    <span className="block min-w-0">
      <span className="flex items-center gap-3">
        <span className="relative inline-flex shrink-0">
          <InitialsAvatar
            name={row.patientName}
            imageUrl={avatarForRow(row.row)}
            size={36}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -inset-1 rounded-full border-2 border-dashed ${PAYER_RING[row.payerKind]}`}
          />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-medium text-gray-900">
            {row.patientName}
          </span>
          <span
            title={payerLabel(row)}
            className={`mt-0.5 inline-flex max-w-full w-fit items-center rounded-full border px-1.5 py-0.5 text-[8px] leading-none font-semibold ${PAYER_PILL[row.payerKind]}`}
          >
            <span className="truncate">{payerLabel(row)}</span>
          </span>
          <span className="mt-0.5 truncate text-xs text-gray-500">
            {row.patientMrn}
          </span>
        </span>
      </span>
      <span className="mt-0.5 flex min-w-0 items-center gap-1.5 text-xs font-medium text-slate-600">
        <span className="h-1 w-1 shrink-0 rounded-full bg-emerald-500" />
        <span className="truncate">{row.provider}</span>
        <span className="shrink-0 text-slate-400">&middot;</span>
        {row.stale ? (
          <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-bold text-red-600">
            <AlertCircle className="h-3 w-3" aria-hidden="true" />
            INACTIVE {staleDays(row.idleHours)}D
          </span>
        ) : null}
        <span className="truncate text-slate-400">{row.openedAt}</span>
      </span>
    </span>
  )
}

/* The five-step lifecycle tracker, the compact variant: the current stage over a
   segment per stage, with the stale marker the product pins beside the label. */
function StageCell({ row }: { row: DemoEncounter }) {
  const current = STAGE_ORDER.findIndex((stage) => stage.id === row.lifecycle)
  return (
    <span className="flex w-full flex-col gap-1.5">
      <span className="flex items-center justify-between px-0.5">
        <span className="truncate text-[10px] font-semibold tracking-wider text-emerald-700 uppercase">
          {stageLabel(row.lifecycle)}
        </span>
        {row.stale ? (
          <span className="flex shrink-0 items-center gap-1">
            <span className="text-[8px] font-bold tracking-tighter text-red-500 uppercase">
              Stale
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
          </span>
        ) : null}
      </span>
      <span className="flex gap-1.5" aria-hidden="true">
        {STAGE_ORDER.map((stage, index) => (
          <span
            key={stage.id}
            className={`h-1.5 flex-1 rounded-full ${
              row.stagesDone > index
                ? row.stale && index === current
                  ? 'bg-red-500 animate-pulse'
                  : 'bg-emerald-600'
                : 'bg-gray-100'
            }`}
          />
        ))}
      </span>
    </span>
  )
}

/* The rail's collapsed form prints an abbreviation instead of the ward name, the
   same short labels the shipped rail prints, so a collapsed rail stays readable
   without opening it. */
function wardAbbreviation(name: string) {
  const lower = name.toLowerCase()
  if (lower.includes('emergency')) return 'EM'
  if (lower.includes('private')) {
    const numbered = lower.match(/private\s*(\d+)/)
    return numbered ? `P${numbered[1]}` : 'PRV'
  }
  if (lower.includes('female')) return 'F'
  if (lower.includes('male')) return 'M'
  if (lower.includes('maternity')) return 'MAT'
  if (lower.includes('pediatric')) return 'PED'
  return name.slice(0, 3).toUpperCase()
}

/* The rail opens where there is room to read a ward name in it and starts closed
   on a phone, where it would crowd the queue instead of framing it. Read through
   useSyncExternalStore so the server render and the first client render agree: a
   plain window.innerWidth read emits the desktop width into the phone's HTML and
   then trips hydration over the difference. */
/* The rail opens where there is room to read a ward name in it and starts closed
   on a phone, where it would crowd the queue instead of framing it. Read through
   useSyncExternalStore so the server render and the first client render agree: a
   plain window.innerWidth read emits the desktop width into the phone's HTML and
   then trips hydration over the difference. */
export function EncountersScreen({ nav }: { nav: DemoNav }) {
  const railFitsWide = useSyncExternalStore(
    () => () => {},
    () => window.innerWidth >= 768,
    () => true,
  )
  const [tab, setTab] = useState<EncounterTabId>('open')
  const [ward, setWard] = useState<string>('all')
  /* null until the reader says otherwise, so the width decides the default. */
  const [railExpandedOverride, setRailExpanded] = useState<boolean | null>(null)
  const [railHidden, setRailHidden] = useState(false)
  const railExpanded = railExpandedOverride ?? railFitsWide
  const [idleDays, setIdleDays] = useState(0)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [notice, setNotice] = useState<{ action: string; reference: string } | null>(null)

  const tabStatuses = ENCOUNTER_TABS.find((entry) => entry.id === tab)?.statuses ?? []

  /* One predicate, applied in the order the desk narrows a queue: status group,
     then idle threshold, then what the box says. */
  const scoped = useMemo(() => {
    const term = query.trim().toLowerCase()
    return encounterRows.filter((row) => {
      if (!tabStatuses.includes(row.visitStatus)) return false
      if (idleDays > 0 && row.idleHours < idleDays * 24) return false
      if (!term) return true
      return matchesQuery(row, term)
    })
  }, [tabStatuses, idleDays, query])

  const rows = useMemo(
    () => (ward === 'all' ? scoped : scoped.filter((row) => row.ward === ward)),
    [scoped, ward],
  )

  /* Every ward count is read off the slice without the ward filter, so the tiles
     stay put while the reader moves between them and can never disagree with
     what the table would show for one. */
  const wardCounts = useMemo(() => {
    const counts: Record<string, number> = { all: scoped.length }
    for (const name of ENCOUNTER_WARDS) {
      counts[name] = scoped.filter((row) => row.ward === name).length
    }
    return counts
  }, [scoped])

  const tabCounts = useMemo(() => {
    const counts: Record<EncounterTabId, number> = {
      'pending-discharge': 0,
      open: 0,
      all: 0,
    }
    for (const row of encounterRows) {
      for (const entry of ENCOUNTER_TABS) {
        if (entry.statuses.includes(row.visitStatus)) counts[entry.id] += 1
      }
    }
    return counts
  }, [])

  const pages = Math.max(1, Math.ceil(rows.length / ENCOUNTER_PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = rows.slice(
    (current - 1) * ENCOUNTER_PAGE_SIZE,
    current * ENCOUNTER_PAGE_SIZE,
  )
  const firstOnPage = rows.length === 0 ? 0 : (current - 1) * ENCOUNTER_PAGE_SIZE + 1
  const lastOnPage = Math.min(current * ENCOUNTER_PAGE_SIZE, rows.length)

  const reset = () => setPage(1)

  /* The seven columns, in the shipped page's order and widths. Its desktop list
     is a 12-column grid reading 4/2/2/1/1/1/1 across Patient…Actions; these px
     widths keep that ratio and let a column grow past its share only where a
     10px "EMERGENCY" or a 9px "Closable" would otherwise be clipped. */
  const columns: DataTableColumn<DemoEncounter>[] = [
    {
      key: 'patient',
      header: 'Patient',
      width: 280,
      render: (row) => <PatientCell row={row} />,
    },
    {
      key: 'encounter',
      header: 'Encounter',
      width: 156,
      render: (row) => (
        <span className="inline-flex max-w-full justify-self-start items-center rounded-md border border-indigo-100 bg-indigo-50/70 px-2 py-0.5 font-mono text-[11px] font-bold tracking-tight text-indigo-700">
          <span className="truncate">{row.identifier}</span>
        </span>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      width: 176,
      render: (row) => (
        <span
          className={`inline-flex max-w-full items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${TYPE_PILL[row.visitType]}`}
        >
          {row.visitType === 'INPATIENT' ? (
            <Stethoscope className="h-3 w-3 shrink-0" aria-hidden="true" />
          ) : (
            <Activity className="h-3 w-3 shrink-0" aria-hidden="true" />
          )}
          <span className="truncate">{row.visitType}</span>
        </span>
      ),
    },
    {
      key: 'priority',
      header: 'Priority',
      width: 116,
      render: (row) => (
        <span
          className={`inline-flex max-w-full items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold ${PRIORITY_PILL[row.priority]}`}
        >
          <Dot />
          <span className="truncate">{row.priority}</span>
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      width: 116,
      render: (row) => (
        <span className="flex min-w-0 flex-col items-start gap-1">
          <span
            className={`inline-flex max-w-full items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold ${STATUS_PILL[row.visitStatus]}`}
          >
            <Dot />
            <span className="truncate">
              {row.visitStatus === 'PENDING_DISCHARGE' ||
              row.visitStatus === 'DISCHARGE_REQUESTED'
                ? 'Pending'
                : row.visitStatus.replace('_', ' ')}
            </span>
          </span>
          {row.isClosable ? (
            <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-emerald-200 bg-emerald-100 px-1.5 py-0.5 text-[9px] font-bold text-emerald-800">
              <CheckCircle className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
              <span className="truncate">Closable</span>
            </span>
          ) : null}
        </span>
      ),
    },
    {
      key: 'stage',
      header: 'Stage',
      width: 120,
      render: (row) => <StageCell row={row} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      width: 92,
      align: 'right',
      render: (row) => {
        const pending =
          row.visitStatus === 'PENDING_DISCHARGE' ||
          row.visitStatus === 'DISCHARGE_REQUESTED'
        const actions: {
          label: string
          icon: typeof LogOut
          className: string
        }[] = []
        if (pending || row.isClosable) {
          actions.push({
            label: 'Discharge',
            icon: LogOut,
            className: 'bg-green-50 text-green-600 hover:bg-green-100',
          })
        }
        if (row.visitStatus === 'CLOSED') {
          actions.push({
            label: 'Reopen',
            icon: RefreshCcw,
            className: 'bg-orange-50 text-orange-600 hover:bg-orange-100',
          })
        }
        if (actions.length === 0) {
          return (
            <span className="text-[11px] text-[#9ca3af]">&mdash;</span>
          )
        }
        return (
          <span className="flex items-center justify-end gap-0.5">
            {actions.map(({ label, icon: Icon, className }) => (
              <button
                key={label}
                type="button"
                title={`${label} ${row.identifier}`}
                aria-label={`${label} ${row.identifier}`}
                onClick={() => setNotice({ action: label, reference: row.identifier })}
                className={`rounded-lg p-2 transition-all ${className}`}
              >
                <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            ))}
          </span>
        )
      },
    },
  ]

  return (
    <div className="flex">
      {/* Wards: the shipped page's sub-side-nav. A narrow column to the left of
          the workspace at every width — never a strip stacked above it, because
          a rail you have to scroll back up to reach the queue is not a rail. */}
      {railHidden ? null : (
      <aside
        id="wards-rail"
        aria-label="Wards"
        data-testid="wards-rail"
        className={cn(
          'flex shrink-0 flex-col border-r border-slate-200 bg-slate-50/50',
          railExpanded ? 'w-36' : 'w-12',
        )}
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-white p-3">
          {railExpanded ? (
            <h3 className="text-[11px] font-bold tracking-widest text-slate-400 uppercase">
              Wards
            </h3>
          ) : null}
          <button
            type="button"
            onClick={() => setRailExpanded((open) => !open)}
            aria-label={railExpanded ? 'Collapse wards' : 'Expand wards'}
            title={railExpanded ? 'Collapse wards' : 'Expand wards'}
            className="flex h-10 w-10 items-center justify-center rounded transition-colors hover:bg-slate-100"
          >
            <ChevronRight
              className={cn(
                'h-4 w-4 text-slate-400 transition-transform',
                railExpanded && 'rotate-180',
              )}
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="border-b border-slate-200 bg-white p-1.5">
          <button
            type="button"
            aria-pressed={ward === 'all'}
            title="All Wards"
            onClick={() => {
              setWard('all')
              reset()
            }}
            className={cn(
              'flex w-full items-center justify-between rounded px-2 py-1.5 text-[12px] font-semibold transition-all',
              ward === 'all' ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-200',
              !railExpanded && 'justify-center',
            )}
          >
            <span className="flex items-center gap-1.5">
              <LayoutGrid className="h-4 w-4 shrink-0" aria-hidden="true" />
              {railExpanded ? <span>All</span> : null}
            </span>
            {railExpanded ? (
              <span
                className={cn(
                  'shrink-0 text-[10px] font-bold',
                  ward === 'all' ? 'text-white' : 'text-slate-600',
                )}
              >
                {wardCounts.all}
              </span>
            ) : null}
          </button>
        </div>

        <div className="flex-1 space-y-0.5 overflow-y-auto p-1.5">
          {ENCOUNTER_WARDS.map((name) => {
            const active = ward === name
            const count = wardCounts[name]
            return (
              <button
                key={name}
                type="button"
                aria-pressed={active}
                title={name}
                onClick={() => {
                  setWard(name)
                  reset()
                }}
                className={cn(
                  'flex w-full items-center justify-between rounded px-2 py-1.5 text-[12px] font-medium transition-all',
                  active
                    ? 'bg-slate-800 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-200',
                  !railExpanded && 'justify-center',
                )}
              >
                {railExpanded ? (
                  <>
                    <span className="truncate pr-1 text-[13px]">{name}</span>
                    <span
                      className={cn(
                        'shrink-0 text-[10px] font-bold',
                        active ? 'text-white' : 'text-slate-600',
                      )}
                    >
                      {count}
                    </span>
                  </>
                ) : (
                  <span className="relative flex flex-col items-center">
                    <span className="text-[10px] font-bold text-slate-700">
                      {wardAbbreviation(name)}
                    </span>
                    {count > 0 ? (
                      <span className="absolute -top-1 -right-2 flex h-3 w-3 items-center justify-center rounded-full bg-slate-500 text-[8px] font-bold text-white">
                        {count}
                      </span>
                    ) : null}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </aside>
      )}

      <div className="min-w-0 flex-1">
        <div className="space-y-4">
          <div className="flex gap-1.5 overflow-x-auto py-1 sm:gap-2">
            {ENCOUNTER_TABS.map((entry) => {
              const active = tab === entry.id
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => {
                    setTab(entry.id)
                    reset()
                  }}
                  aria-pressed={active}
                  className={`flex min-h-[32px] items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold whitespace-nowrap transition-all sm:min-h-[40px] sm:px-4 sm:py-2 sm:text-xs ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/60'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {entry.label}
                  <span
                    className={`font-semibold tabular-nums ${active ? 'text-slate-400' : 'text-slate-300'}`}
                  >
                    {tabCounts[entry.id]}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Collapse narrows the rail to its initials; this hands its width
                back to the queue outright, and stays put when the rail is
                collapsed or gone, so it is never locked inside either state. */}
            <button
              type="button"
              data-testid="wards-rail-toggle"
              onClick={() => setRailHidden((hidden) => !hidden)}
              aria-controls="wards-rail"
              aria-expanded={!railHidden}
              aria-label={railHidden ? 'Show wards rail' : 'Hide wards rail'}
              title={railHidden ? 'Show wards rail' : 'Hide wards rail'}
              className={cn(
                'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors',
                railHidden
                  ? 'border-gray-200 bg-gray-50/50 text-gray-500 hover:bg-gray-100 hover:text-gray-700'
                  : 'border-slate-800 bg-slate-800 text-white hover:bg-slate-700',
              )}
            >
              {railHidden ? (
                <PanelLeftOpen className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              ) : (
                <PanelLeftClose className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              )}
            </button>

            <div className="relative">
              <select
                value={idleDays}
                aria-label="Backlog triage by idle time"
                onChange={(event) => {
                  setIdleDays(Number(event.target.value))
                  reset()
                }}
                className="h-10 appearance-none rounded-xl border border-gray-200 bg-gray-50/50 pr-8 pl-3 text-xs font-semibold text-gray-700 transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:outline-none"
              >
                {IDLE_OPTIONS.map((option) => (
                  <option key={option.days} value={option.days}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-gray-400"
                strokeWidth={2}
                aria-hidden="true"
              />
            </div>

            <div className="relative min-w-[200px] flex-1">
              <Search
                className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400"
                strokeWidth={2}
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                aria-label="Search encounters"
                onChange={(event) => {
                  setQuery(event.target.value)
                  reset()
                }}
                placeholder="Search encounters..."
                className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50/50 pr-3 pl-9 text-sm font-medium text-gray-900 transition-all duration-200 placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:outline-none"
              />
            </div>
          </div>

          {notice ? (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-[11px] text-[#475569]">
              <span>
                {notice.action} on {notice.reference} is outside this preview.
                Discharging or reopening a visit writes to the facility record, so
                the action is held back rather than faked.
              </span>
              <button
                type="button"
                onClick={() => setNotice(null)}
                className="text-[11px] font-semibold text-[#243062]"
              >
                Dismiss
              </button>
            </div>
          ) : null}

          <DataTable
            columns={columns}
            rows={visible}
            rowKey={(row) => row.id}
            density="roomy"
            rowAccent={rowAccent}
            emptyMessage="No encounters found matching your criteria."
            onRowClick={(row) => nav('encounter', row.id)}
            footer={{
              leading: (
                <span className="text-xs text-gray-700">
                  {firstOnPage}-{lastOnPage} of {rows.length}
                </span>
              ),
              trailing: (
                <TablePagination
                  page={current}
                  pageCount={pages}
                  from={firstOnPage}
                  to={lastOnPage}
                  total={rows.length}
                  onPageChange={setPage}
                />
              ),
            }}
          />
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ encounter */

type EncounterTab = 'vitals' | 'notes' | 'diagnosis' | 'lab' | 'radiology' | 'medication'

const VISIT_TABS: { id: EncounterTab; label: string }[] = [
  { id: 'vitals', label: 'Vitals' },
  { id: 'notes', label: 'Clinical Notes' },
  { id: 'diagnosis', label: 'Diagnosis' },
  { id: 'lab', label: 'Lab Order' },
  { id: 'radiology', label: 'Radiology' },
  { id: 'medication', label: 'Medication' },
]

export function EncounterScreen({
  encounter,
  nav,
}: {
  encounter: Encounter
  nav: DemoNav
}) {
  const patient = patientById[encounter.patientId]

  return (
    <div className="relative">
      <nav
        aria-label="Breadcrumb"
        className="mb-3 flex items-center gap-2 text-[11px] text-slate-500"
      >
        <button
          type="button"
          onClick={() => nav('encounters')}
          className="font-semibold transition-colors hover:text-slate-900"
        >
          Encounters
        </button>
        <span className="text-slate-300">/</span>
        <span className="truncate font-semibold text-slate-900">
          {encounter.identifier} &middot; {patient.name}
        </span>
      </nav>

      <EncounterIdentity onBack={() => nav('encounters')} />

      <ClinicalActivities />

      <div className="mt-3">
        <TabStrip onSelect={() => {}} />
      </div>

      <EdgeActions />
    </div>
  )
}

/* ------------------------------------------------------------------ patients */

export function PatientsScreen({ nav }: { nav: DemoNav }) {
  return (
    <div className="space-y-5">
      <ScreenTitle
        title="Patients"
        lede="One identity across every visit. Select a patient for their history."
      />
      <Card>
        <TableWrap>
          <thead>
            <tr>
              <Th>Patient</Th>
              <Th>MRN</Th>
              <Th>Sex / Age</Th>
              <Th>Blood</Th>
              <Th>Cover</Th>
              <Th>Registered</Th>
              <Th className="text-right">Visits</Th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => {
              const count = encounters.filter((e) => e.patientId === patient.id).length
              return (
                <RowButton
                  key={patient.id}
                  label={`Open patient ${patient.name}`}
                  onClick={() => nav('patient', patient.id)}
                >
                  <Td>
                    <span className={cn2(prod.ink, 'block font-semibold')}>{patient.name}</span>
                    {patient.allergies.length > 0 ? (
                      <span className="text-[11px] font-semibold text-[#b91c1c]">
                        Allergy · {patient.allergies.join(', ')}
                      </span>
                    ) : (
                      <span className={cn2(prod.faint, 'text-[11px]')}>{patient.phone}</span>
                    )}
                  </Td>
                  <Td>
                    <span className={cn2('font-mono text-[11px]', prod.ink)}>{patient.mrn}</span>
                  </Td>
                  <Td className="whitespace-nowrap">
                    {patient.sex} · {patient.age}y
                  </Td>
                  <Td className="whitespace-nowrap">
                    {patient.bloodGroup} <span className={cn2(prod.faint, 'text-[11px]')}>{patient.genotype}</span>
                  </Td>
                  <Td>
                    <CarePlanPill kind={patient.carePlan.kind} label={patient.carePlan.label} />
                  </Td>
                  <Td className="whitespace-nowrap">{patient.registeredOn}</Td>
                  <Td className="text-right">
                    <span className={cn2('font-mono', prod.ink)}>{count}</span>
                  </Td>
                </RowButton>
              )
            })}
          </tbody>
        </TableWrap>
      </Card>
    </div>
  )
}

export function PatientScreen({ patient, nav }: { patient: Patient; nav: DemoNav }) {
  const history = encounters.filter((encounter) => encounter.patientId === patient.id)
  const patientInvoices = invoices.filter((invoice) => invoice.patientId === patient.id)

  return (
    <div className="space-y-5">
      <button
        type="button"
        onClick={() => nav('patients')}
        className={cn2(prod.body, 'text-[12px] font-semibold hover:text-[#243062]')}
      >
        ← All patients
      </button>

      <ScreenTitle title={patient.name} lede={`${patient.mrn} · registered ${patient.registeredOn}`} />

      <div className="grid grid-cols-3 gap-4 max-[900px]:grid-cols-1">
        <Card className="col-span-1 p-5">
          <dl className="space-y-4">
            <Field label="Sex / Age">
              {patient.sex} · {patient.age}y
            </Field>
            <Field label="Phone">{patient.phone}</Field>
            <Field label="Blood group / Genotype">
              {patient.bloodGroup} · {patient.genotype}
            </Field>
            <Field label="Cover">
              <CarePlanPill kind={patient.carePlan.kind} label={patient.carePlan.label} />
            </Field>
            <Field label="Allergies">
              {patient.allergies.length > 0 ? (
                <span className="text-[#b91c1c]">{patient.allergies.join(', ')}</span>
              ) : (
                <span className={cn2(prod.faint, 'font-normal')}>None recorded</span>
              )}
            </Field>
          </dl>
        </Card>

        <Card className="col-span-2 max-[900px]:col-span-1">
          <CardHead title="Clinical history" />
          <p className={cn2('px-4 py-4 text-[13px] leading-[1.65]', prod.body)}>{patient.history}</p>

          <div className="border-t border-[#e2e8f0]">
            <TableWrap>
              <thead>
                <tr>
                  <Th>Encounter</Th>
                  <Th>Complaint</Th>
                  <Th>Status</Th>
                  <Th className="text-right">Total</Th>
                </tr>
              </thead>
              <tbody>
                {history.map((encounter) => {
                  const invoice = patientInvoices.find((i) => i.encounterId === encounter.id)
                  const total = invoice
                    ? invoice.items.reduce((sum, item) => sum + item.amount, 0)
                    : 0
                  return (
                    <RowButton
                      key={encounter.id}
                      label={`Open encounter ${encounter.identifier}`}
                      onClick={() => nav('encounter', encounter.id)}
                    >
                      <Td>
                        <span className={cn2('font-mono text-[11px]', prod.ink)}>
                          {encounter.identifier}
                        </span>
                      </Td>
                      <Td>{encounter.complaint}</Td>
                      <Td>
                        <VisitStatusPill status={encounter.visitStatus} />
                      </Td>
                      <Td className="text-right">
                        <span className={cn2('font-mono', prod.ink)}>{naira(total)}</span>
                      </Td>
                    </RowButton>
                  )
                })}
              </tbody>
            </TableWrap>
          </div>
        </Card>
      </div>
    </div>
  )
}
