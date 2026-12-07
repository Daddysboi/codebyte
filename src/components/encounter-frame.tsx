'use client'

/**
 * Static reproduction of the CodeByte EMR encounter detail screen, used as the
 * product visual in the marketing hero.
 *
 * Every region below maps to a shipped component in the EMR so the hero cannot
 * drift from the product: sidebar -> DashboardSidebar, identity/status row ->
 * EncounterHeader, stepper -> EncounterLifecycleTracker, activity list ->
 * ClinicalTimeline, tab strip -> EncounterTabContent, readings table ->
 * VitalsTabularView. The floating controls are rendered absolutely rather than
 * `fixed` so they hug this frame instead of the marketing page viewport.
 *
 * The `bg-`/`text-` palette here is the EMR's own neutral scale, deliberately
 * not the marketing @theme tokens: this is a picture of another product. It
 * inherits the site font rather than setting one — ttNormsPro is the house face
 * across CodeByte, Claims and CareByte, so the mock should already be wearing it.
 */

import {
  Activity,
  ArrowLeft,
  Baby,
  BarChart3,
  Bed,
  BedDouble,
  Building2,
  Calendar,
  Camera,
  ChevronDown,
  ChevronLeft,
  Circle,
  Clock,
  CreditCard,
  Eye,
  FileBadge,
  FileText,
  FlaskConical,
  LayoutDashboard,
  LayoutGrid,
  Lock,
  LogOut,
  Menu,
  Minus,
  MessageCircle,
  Package,
  Pill,
  PlusCircle,
  ScanLine,
  Settings,
  Shield,
  ShieldCheck,
  Skull,
  Sparkles,
  SquarePen,
  Stethoscope,
  Table,
  TestTube,
  TrendingDown,
  TrendingUp,
  Truck,
  User,
  UserCheck,
  UserPlus,
  Users,
  Video,
  Wallet,
  Warehouse,
  Bell,
  type LucideIcon,
} from 'lucide-react'
import { AppSidebar } from '@/components/emr/app-sidebar'
import { cn } from '@/lib/utils'
import {
  previewActions,
  previewActivitySummary,
  previewActivities,
  previewBadges,
  previewFacility,
  previewLifecycle,
  previewNav,
  previewPatient,
  previewTabs,
  previewUser,
  previewVitalsReadings,
  previewVitalsRows,
  previewVitalsSummary,
  previewVitalsViews,
  type ActivityStatus,
  type PreviewTone,
  type VitalsRow,
} from '@/lib/data/encounter-preview'

const icons: Record<string, LucideIcon> = {
  Activity,
  ArrowLeft,
  Baby,
  BarChart3,
  Bed,
  BedDouble,
  Bell,
  Building2,
  Calendar,
  Camera,
  ChevronDown,
  ChevronLeft,
  Circle,
  Clock,
  CreditCard,
  Eye,
  FileBadge,
  FileText,
  FlaskConical,
  LayoutDashboard,
  LayoutGrid,
  Lock,
  LogOut,
  MessageCircle,
  Minus,
  Package,
  Pill,
  PlusCircle,
  ScanLine,
  Settings,
  Shield,
  ShieldCheck,
  Skull,
  Sparkles,
  SquarePen,
  Stethoscope,
  Table,
  TestTube,
  TrendingDown,
  TrendingUp,
  Truck,
  User,
  UserCheck,
  UserPlus,
  Users,
  Video,
  Wallet,
  Warehouse,
}

const badgeTone: Record<PreviewTone, string> = {
  emerald: 'bg-emerald-50 text-emerald-700',
  amber: 'bg-amber-50 text-amber-700',
  blue: 'bg-blue-50 text-blue-700',
  violet: 'bg-violet-50 text-violet-700',
  indigo: 'bg-indigo-50 text-indigo-700',
  red: 'bg-red-50 text-red-700',
  rose: 'bg-rose-50 text-rose-600',
  slate: 'bg-slate-100 text-slate-600',
}

const buttonTone: Record<PreviewTone, string> = {
  emerald: 'bg-emerald-600 hover:bg-emerald-700',
  amber: 'bg-amber-600 hover:bg-amber-700',
  blue: 'bg-blue-600 hover:bg-blue-700',
  violet: 'bg-purple-600 hover:bg-purple-700',
  indigo: 'bg-indigo-600 hover:bg-indigo-700',
  red: 'bg-red-600 hover:bg-red-700',
  rose: 'bg-rose-600 hover:bg-rose-700',
  slate: 'bg-slate-600 hover:bg-slate-700',
}

const summaryTone: Record<PreviewTone, string> = {
  emerald: 'text-emerald-600',
  amber: 'text-amber-600',
  blue: 'text-blue-600',
  violet: 'text-violet-600',
  indigo: 'text-indigo-600',
  red: 'text-red-600',
  rose: 'text-rose-600',
  slate: 'text-slate-600',
}

const activityTone: Record<ActivityStatus, { chip: string; title: string; dot: string; label: string }> = {
  COMPLETED: {
    chip: 'bg-emerald-50 text-emerald-600',
    title: 'text-gray-500',
    dot: 'bg-emerald-500',
    label: 'Completed',
  },
  IN_PROGRESS: {
    chip: 'bg-amber-50 text-amber-600',
    title: 'text-gray-800',
    dot: 'bg-amber-400',
    label: 'In Progress',
  },
  PENDING: {
    chip: 'bg-gray-50 text-gray-500',
    title: 'text-gray-800',
    dot: 'bg-gray-300',
    label: 'Pending',
  },
}

const indicatorTone = {
  'in-progress': 'bg-amber-400',
  pending: 'bg-slate-400',
  completed: 'bg-emerald-500',
} as const

const Glyph = ({ name, className }: { name: string; className?: string }) => {
  const Icon = icons[name] ?? Circle
  return <Icon className={className} aria-hidden="true" />
}


export function TopBar() {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-gray-200 bg-white px-4">
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Plain divs, not headings. This is a product mock rendered inside the hero,
            so every heading it emitted became a real heading in the document
            outline — a second h1 alongside the page h1, and an h3 with no h2
            above it. The classes control the appearance, so nothing changes
            visually; the mock just stops competing with the page's structure. */}
        <div className="truncate text-[15px] font-black text-slate-900">Encounters</div>
        <p className="truncate text-[10px] font-bold text-gray-600">
          ENC-2026-0142 &middot; Amara Okonkwo
        </p>
      </div>
      <div className="relative ml-auto">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-50 shadow-sm">
          <Bell className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
        </span>
        <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white ring-2 ring-white">
          5
        </span>
      </div>
    </header>
  )
}

/** EncounterLifecycleTracker, `variant="header"`: dots joined by a filling rule. */
export function LifecycleStepper() {
  return (
    <div className="w-full px-2">
      <div className="flex w-full items-center justify-between">
        {previewLifecycle.map((step, index) => (
          <div key={step.label} className="relative flex flex-1 flex-col items-center">
            {index < previewLifecycle.length - 1 ? (
              <div
                className={cn(
                  'absolute top-[6px] left-1/2 h-[2px] w-full transition-colors',
                  step.state === 'done' ? 'bg-emerald-600' : 'bg-gray-100',
                )}
              />
            ) : null}
            <div className="relative z-10">
              <div
                className={cn(
                  'h-3 w-3 rounded-full border-2 transition-all',
                  step.state === 'done' && 'border-emerald-600 bg-emerald-600 shadow-sm',
                  step.state === 'active' && 'scale-110 animate-pulse border-emerald-600 bg-white shadow-md ring-4 ring-emerald-100',
                  step.state === 'todo' && 'border-gray-200 bg-white',
                )}
              />
            </div>
            <span
              className={cn(
                'mt-2 text-[8px] font-black tracking-tighter uppercase transition-colors',
                step.state === 'active' && 'text-emerald-700',
                step.state === 'done' && 'text-slate-800',
                step.state === 'todo' && 'text-slate-300',
              )}
            >
              {step.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/**
 * The badges and action buttons that sit top-right of an encounter. Extracted so
 * the hero can render a second, unmasked copy on top of the masked product
 * frame — the mask that fades the right edge of the picture would otherwise
 * fade these controls with it.
 */
export function EncounterHeaderActions() {
  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-1.5 lg:justify-end">
        {previewBadges.map((badge) => (
          <span
            key={badge.label}
            className={cn(
              'flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[9px] font-bold tracking-wider uppercase',
              badgeTone[badge.tone],
            )}
          >
            {badge.pulse ? <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" /> : null}
            {badge.label}
          </span>
        ))}
      </div>
      <div className="flex w-full flex-wrap items-center justify-center gap-2 lg:w-auto lg:justify-end">
        {previewActions.map((action) => (
          <span
            key={action.label}
            className={cn(
              'inline-flex min-h-9 items-center rounded-xl px-3 py-1.5 text-[10px] font-bold tracking-wider whitespace-nowrap text-white uppercase shadow-sm',
              buttonTone[action.tone],
            )}
          >
            <Glyph name={action.icon} className="mr-1.5 h-3.5 w-3.5" />
            {action.label}
          </span>
        ))}
      </div>
    </>
  )
}

/**
 * EncounterHeader: identity on the left, stepper centred, status and actions on
 * the right.
 *
 * The actions are spans, all three of them, because nothing behind this frame
 * has a clinician on the other end — the marketing hero and /demo both render it
 * over synthetic records. A button here would be a control that opens a dialog
 * admitting it is not connected to anything, which is worse than a static mock.
 */
export function EncounterIdentity({
  hideActions = false,
  onBack,
}: {
  hideActions?: boolean
  onBack?: () => void
}) {
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white shadow-sm">
      <div className="flex flex-col items-center justify-between gap-3 px-4 py-3.5 lg:flex-row lg:gap-6">
        <div className="flex w-full shrink-0 items-center gap-2.5 lg:w-auto">
          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              aria-label="Back to encounters"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-slate-400">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </span>
          )}
          <div className="relative shrink-0">
            <span className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-full bg-slate-100 ring-4 ring-slate-50">
              <img
                src={previewPatient.photo}
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </span>
            <span className="pointer-events-none absolute -inset-1 rounded-full border-2 border-dashed border-emerald-500" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="truncate text-[17px] leading-none font-black text-gray-900">{previewPatient.name}</span>
              <span className="text-[10px] font-extrabold tracking-wider text-emerald-600">{previewPatient.carePlan}</span>
            </div>
            <p className="mt-1 font-mono text-[11px] font-bold tracking-tight text-blue-600 uppercase">{previewPatient.mrn}</p>
          </div>
        </div>

        <div className="flex w-full flex-1 flex-col items-center justify-center lg:max-w-sm">
          <LifecycleStepper />
          <div className="mt-1 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1">
            <span className="flex items-baseline gap-1.5">
              <span className="text-[9px] font-bold tracking-widest text-slate-400 uppercase">Age</span>
              <span className="text-[11px] font-bold text-slate-900">{previewPatient.age}</span>
            </span>
            <span className="hidden h-3 w-px bg-slate-200 sm:block" />
            <span className="flex items-baseline gap-1.5">
              <span className="text-[9px] font-bold tracking-widest text-slate-400 uppercase">Gender</span>
              <span className="text-[11px] font-bold text-slate-900">{previewPatient.gender}</span>
            </span>
            <span className="hidden h-3 w-px bg-slate-200 sm:block" />
            <span className="flex items-baseline gap-1.5">
              <Clock className="h-3 w-3 self-center text-slate-400" aria-hidden="true" />
              <span className="text-[9px] font-bold tracking-widest text-slate-400 uppercase">Admission</span>
              <span className="text-[11px] font-bold text-slate-900">{previewPatient.admission}</span>
            </span>
          </div>
        </div>

        <div className={cn('flex w-full shrink-0 flex-col items-center gap-2 lg:w-auto lg:items-end', hideActions && 'lg:invisible')}>
          <EncounterHeaderActions />
        </div>
      </div>
    </div>
  )
}

/** ClinicalTimeline: the dated activity feed that sits between header and tabs. */
export function ClinicalActivities() {
  return (
    <div className="border-b border-gray-100 bg-white">
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-gray-400" aria-hidden="true" />
          <div className="text-[11px] font-black tracking-widest text-gray-500 uppercase">Clinical Activities</div>
          <ChevronDown className="h-3.5 w-3.5 rotate-180 text-gray-300" aria-hidden="true" />
        </div>
        <div className="flex items-center gap-3">
          {previewActivitySummary.map((item) => (
            <span key={item.label} className={cn('flex items-center gap-1 text-[10px] font-bold', summaryTone[item.tone])}>
              <span
                className={cn(
                  'h-1.5 w-1.5 rounded-full',
                  item.tone === 'amber' && 'animate-pulse bg-amber-400',
                  item.tone === 'slate' && 'bg-gray-300',
                  item.tone === 'emerald' && 'bg-emerald-500',
                )}
              />
              {item.label}
            </span>
          ))}
        </div>
      </div>

      <div className="max-h-[176px] overflow-hidden px-4 pb-2">
        {previewActivities.map((group) => (
          <div key={group.label}>
            <div className="flex items-center gap-2 px-2 pt-2 pb-1">
              <Calendar className="h-3 w-3 text-gray-300" aria-hidden="true" />
              <span className="text-[10px] font-semibold tracking-wider text-gray-400 uppercase">{group.label}</span>
              <div className="h-px flex-1 bg-gray-100" />
            </div>
            {group.items.map((activity, index) => {
              const tone = activityTone[activity.status]
              const isLast = index === group.items.length - 1
              return (
                <div key={activity.title} className="flex gap-2.5">
                  <div className="flex flex-col items-center">
                    <div
                      className={cn(
                        'mt-2 h-2 w-2 shrink-0 rounded-full',
                        tone.dot,
                        activity.status === 'IN_PROGRESS' && 'animate-pulse ring-2 ring-amber-100',
                        activity.status === 'COMPLETED' && 'ring-2 ring-emerald-100',
                      )}
                    />
                    {!isLast ? <div className="min-h-[18px] w-px flex-1 bg-gray-200" /> : null}
                  </div>
                  <div className="-mt-0.5 flex flex-1 items-start gap-2 rounded-lg px-2 py-1.5">
                    <div className={cn('shrink-0 rounded-lg p-1.5', tone.chip)}>
                      <Glyph name={activity.icon} className="h-3.5 w-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className={cn('truncate text-[11px] font-semibold', tone.title)}>{activity.title}</p>
                      <p className="mt-px truncate text-[10px] text-gray-400">{activity.detail}</p>
                      <div className="mt-px flex items-center gap-2">
                        <span className="text-[10px] text-gray-400">{activity.time}</span>
                        {activity.status === 'COMPLETED' ? (
                          <>
                            <span className="text-[10px] text-gray-300">&middot;</span>
                            <span className="text-[10px] text-emerald-500">Done</span>
                          </>
                        ) : null}
                        {activity.status === 'IN_PROGRESS' ? (
                          <>
                            <span className="text-[10px] text-gray-300">&middot;</span>
                            <span className="text-[10px] text-amber-500">In progress</span>
                          </>
                        ) : null}
                      </div>
                    </div>
                    <div className={cn('flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5', tone.chip)}>
                      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'currentColor' }} />
                      <span className="hidden text-[9px] font-semibold sm:inline">{tone.label}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

export function TabStrip({ onSelect }: { onSelect?: (tabLabel: string) => void }) {
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white shadow-sm">
      <div className="relative border-b border-slate-100 bg-slate-50/60">
        <div className="px-2 pt-1">
          <nav className="flex flex-nowrap gap-0.5 overflow-x-auto pb-1 lg:flex-wrap" aria-label="Encounter sections">
            {previewTabs.map((tab) => {
              const Icon = icons[tab.icon] ?? Circle
              return (
                <span
                  key={tab.label}
                  className={cn(
                    'flex min-h-[28px] items-center rounded-md px-2 py-1 text-[10px] font-bold tracking-normal whitespace-nowrap uppercase select-none',
                    tab.active
                      ? 'bg-slate-900 text-white shadow-md'
                      : 'text-slate-500 hover:border-slate-200 hover:bg-white hover:text-slate-900',
                  )}
                  onClick={() => onSelect?.(tab.label)}
                >
                  <Icon className={cn('mr-1 h-3 w-3', tab.active ? 'text-white' : 'text-slate-400')} />
                  {tab.locked ? <Lock className="ml-1 h-2.5 w-2.5 text-slate-300" aria-hidden="true" /> : null}
                  {tab.label}
                  {tab.count ? (
                    <span
                      className={cn(
                        'ml-1 rounded-full px-1 py-px text-[8px] leading-none font-bold',
                        tab.active ? 'bg-white text-slate-900' : 'bg-amber-100 text-amber-700',
                      )}
                    >
                      {tab.count}
                    </span>
                  ) : null}
                  {tab.indicator && !tab.active ? (
                    <span className={cn('ml-1 h-1.5 w-1.5 rounded-full', indicatorTone[tab.indicator])} />
                  ) : null}
                </span>
              )
            })}
          </nav>
        </div>
      </div>

      <div className="p-3">
        <div className="mb-3 flex flex-col items-start justify-between gap-3 xl:flex-row">
          <div className="flex w-full gap-1.5 overflow-hidden rounded-xl bg-slate-100 p-0.5 xl:w-fit">
            {previewVitalsViews.map((view) => (
              <span
                key={view.label}
                className={cn(
                  'flex min-h-[32px] items-center gap-1.5 rounded-md px-2.5 py-1 text-[9px] font-bold tracking-wider whitespace-nowrap uppercase',
                  view.active ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400',
                )}
              >
                <Glyph name={view.icon} className={cn('h-3 w-3', view.active ? 'text-blue-600' : 'text-slate-400')} />
                {view.label}
              </span>
            ))}
          </div>
          <div className="grid w-full grid-cols-4 gap-1.5 xl:w-auto">
            {previewVitalsSummary.map((stat) => (
              <div
                key={stat.label}
                className="flex min-w-0 flex-col items-center rounded-lg border border-slate-200 bg-white px-1.5 py-1 shadow-sm"
              >
                <p className="text-[8px] font-bold tracking-wider text-slate-500 uppercase">{stat.label}</p>
                <p className={cn('text-[11px] font-bold', summaryTone[stat.tone])}>{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        <VitalsTable />
      </div>
    </div>
  )
}

/**
 * VitalsTabularView. Colour is a trend comparison against the previous
 * reading — red when a value rose, emerald when it fell — not an
 * out-of-range flag, so the fixture stores raw numbers and lets this compute
 * the direction exactly as the EMR does.
 */
export function VitalsTable() {
  const trend = (current: number, previous: number | undefined) => {
    if (previous === undefined) return { color: 'text-slate-900', icon: null as LucideIcon | null }
    if (current > previous) return { color: 'text-red-700', icon: TrendingUp as LucideIcon | null }
    if (current < previous) return { color: 'text-emerald-700', icon: TrendingDown as LucideIcon | null }
    return { color: 'text-slate-900', icon: Minus as LucideIcon | null }
  }

  const cell = (row: VitalsRow, index: number) => {
    const current = row.numbers[index]
    const { color, icon: TrendIcon } = trend(current, row.numbers[index + 1])
    const value =
      row.kind === 'bp'
        ? `${current}/${row.diastolic?.[index] ?? '-'}`
        : current.toFixed(row.decimals ?? 0)
    return (
      <td key={index} className="px-2 py-2 text-center">
        <div className="flex items-center justify-center gap-1">
          <span className={cn('text-[12px] font-bold tabular-nums', color)}>{value}</span>
          {TrendIcon ? <TrendIcon className="h-3 w-3 shrink-0 opacity-70" aria-hidden="true" /> : null}
        </div>
      </td>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-50/50">
              <th className="sticky left-0 z-10 w-[104px] border-b border-slate-100 bg-slate-50/90 px-2.5 py-2 text-left text-[10px] font-bold tracking-tight text-slate-500 uppercase backdrop-blur-sm">
                Measurement
              </th>
              {previewVitalsReadings.map((reading) => (
                <th
                  key={reading.at}
                  className="min-w-[92px] border-b border-slate-100 px-2 py-2 text-center"
                >
                  <div className="flex flex-col items-center gap-0.5">
                    <div className="flex items-center gap-1 text-blue-600">
                      <Clock className="h-2.5 w-2.5" aria-hidden="true" />
                      <span className="text-[10px] font-bold tracking-tight whitespace-nowrap uppercase">{reading.at}</span>
                    </div>
                    <div className="flex items-center gap-1 text-slate-400">
                      <User className="h-2 w-2" aria-hidden="true" />
                      <span className="max-w-[86px] truncate text-[8px] font-bold uppercase">{reading.by}</span>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {previewVitalsRows.map((row) => (
              <tr key={row.label} className="group transition-colors hover:bg-slate-50/40">
                <td className="sticky left-0 z-10 w-[104px] border-r border-slate-100 bg-white px-2.5 py-2 text-[10px] font-bold tracking-tight whitespace-nowrap text-slate-700 uppercase group-hover:bg-slate-50/40">
                  {row.label}
                </td>
                {row.numbers.map((_, index) => cell(row, index))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/** The EMR's right-edge History/Upload stack, pinned to this frame instead of the viewport. */
export function EdgeActions() {
  return (
    <div className="absolute top-1/2 right-0 z-20 flex -translate-y-1/2 flex-col gap-2">
      {[
        { label: 'History', icon: 'Clock' },
        { label: 'Upload', icon: 'Camera' },
      ].map((item) => (
        <span
          key={item.label}
          className="flex flex-col items-center gap-1.5 rounded-l-2xl bg-gray-50 px-2.5 py-4 text-gray-950 shadow-xl"
        >
          <Glyph name={item.icon} className="h-4 w-4" />
          <span className="text-[9px] font-black tracking-[0.2em] uppercase [writing-mode:vertical-lr]">
            {item.label}
          </span>
        </span>
      ))}
    </div>
  )
}

/** ChatFAB in its collapsed dock form. */
export function MessagingDock() {
  return (
    <div className="absolute right-5 bottom-4 z-20 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white py-2 pr-2.5 pl-3 shadow-[0_-10px_30px_rgba(15,23,42,0.14)]">
      <div className="relative shrink-0">
        <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-100 text-[10px] font-bold text-slate-500">
          {previewUser.initials}
        </span>
        <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
        <span className="absolute -top-1.5 -left-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white ring-2 ring-white shadow-sm">
          3
        </span>
      </div>
      <span className="text-[12px] font-semibold whitespace-nowrap text-slate-700">messaging</span>
      <div className="ml-3 flex items-center gap-2 text-slate-400">
        <span className="leading-none tracking-tighter" aria-hidden="true">
          &hellip;
        </span>
        <SquarePen className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
        <ChevronDown className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
      </div>
    </div>
  )
}

/** The same ChatFAB as the shipped EMR floats it: `fixed z-[600]`, `right: 1.5rem`,
    and `bottom: 72px` on phones so it clears that app's bottom dock before
    handing over to `1.5rem` at the width the dock disappears.
    Mounted once by the /demo shell rather than per screen, so it is never
    absent on one screen and doubled on another. It opens the static chatbox;
    the unread count comes from the same fixture the chatbox reads. */
export function MessagingFab({ onOpen, unread = 0 }: { onOpen: () => void; unread?: number }) {
  return (
    <button
      type="button"
      data-testid="messaging-fab"
      onClick={onOpen}
      aria-label="Open messaging preview"
      title="Open messaging preview"
      className="fixed right-6 bottom-[72px] z-[600] flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white py-2 pr-2.5 pl-3 shadow-[0_-10px_30px_rgba(15,23,42,0.14)] transition-transform hover:scale-[1.02] md:bottom-6"
    >
      <span className="relative shrink-0">
        <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-100 text-[10px] font-bold text-slate-500">
          {previewUser.initials}
        </span>
        <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
        {unread > 0 ? (
          <span className="absolute -top-1.5 -left-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white ring-2 ring-white shadow-sm">
            {unread > 99 ? '99+' : unread}
          </span>
        ) : null}
      </span>
      <span className="hidden text-sm font-semibold whitespace-nowrap text-slate-700 sm:block">
        messaging
      </span>
      <span className="ml-4 hidden items-center gap-2 text-slate-400 sm:flex" aria-hidden="true">
        <span className="leading-none tracking-tighter">&hellip;</span>
        <SquarePen className="h-4 w-4 text-slate-500" />
        <ChevronDown className="h-4 w-4 text-slate-500" />
      </span>
    </button>
  )
}

export function EncounterFrame({ hideActions = false }: { hideActions?: boolean }) {
  return (
    <div className="relative flex h-full overflow-hidden bg-gray-50 text-left">
      {/* The hero is a picture of the product, not the product: pin the rail
          icon-only so hovering or clicking cannot resize the marketing mock. */}
      <AppSidebar staticCollapsed />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar />
        <main className="min-w-0 flex-1 overflow-hidden bg-white">
          <div className="container mx-auto px-4 pt-4 pb-6">
            <EncounterIdentity hideActions={hideActions} />
            <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200/70 shadow-sm">
              <ClinicalActivities />
            </div>
            <div className="mt-3">
              <TabStrip onSelect={() => {}} />
            </div>
          </div>
        </main>
      </div>
      <EdgeActions />
      <MessagingDock />
    </div>
  )
}

/** The shipped EMR's phone dock, reduced to the items a picture needs. Same
    labels and order as /demo's, but spans rather than buttons: the hero mock is
    a picture of the app, not the app, so its controls must not promise
    navigation they cannot perform. */
const mobileDock: { label: string; icon: LucideIcon; active?: boolean }[] = [
  { label: 'Home', icon: LayoutDashboard },
  { label: 'Patients', icon: UserPlus },
  { label: 'Encounters', icon: Stethoscope, active: true },
  { label: 'Menu', icon: Menu },
]

/**
 * Phone companion to `EncounterFrame`, rendered by the hero below `md`.
 *
 * The shipped EMR hands its facility rail over to the mobile dock at `md`, and
 * /demo follows. The desktop mock kept the rail until `lg` and rendered no dock
 * at all, so on a phone the hero showed a desktop-shaped app with no navigation
 * — a picture of something the product does not do. This renders the phone
 * chrome instead: a compact header and the same bottom dock, over the same
 * `EncounterIdentity` / `ClinicalActivities` / `TabStrip` markup the desktop
 * mock and /demo share, so the picture cannot drift from the product.
 *
 * The dock is absolute, not `fixed`: the hero crops this frame, so a fixed
 * element would escape the crop and pin itself to the marketing viewport.
 */
export function EncounterFrameMobile() {
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-gray-50 text-left">
      <header className="flex min-h-[56px] shrink-0 items-center justify-between gap-2 border-b border-gray-200 bg-white px-3 py-1">
        <div className="min-w-0 flex-1">
          <div className="truncate text-[15px] font-black text-[#0f172a]">Encounter</div>
          <p className="truncate text-[10px] font-bold text-gray-600">
            ENC-2026-0142 &middot; Amara Okonkwo
          </p>
        </div>
        <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-50 shadow-sm">
          <Bell className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white ring-2 ring-white">
            5
          </span>
        </span>
      </header>

      <main className="min-h-0 flex-1 overflow-hidden bg-white">
        {/* pb-16 hands the dock its own space, mirroring /demo. */}
        <div className="px-3 pt-3 pb-16">
          <EncounterIdentity />
          <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200/70 shadow-sm">
            <ClinicalActivities />
          </div>
          <div className="mt-3">
            <TabStrip />
          </div>
        </div>
      </main>

      <nav
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-10 border-t border-slate-200 bg-white px-2 pt-0.5 pb-[max(env(safe-area-inset-bottom,0px),4px)] shadow-[0_-6px_20px_-10px_rgba(15,23,42,0.2)]"
      >
        <div className="flex items-center justify-around">
          {mobileDock.map(({ label, icon: Icon, active }) => (
            <span key={label} className="flex h-11 min-w-[44px] flex-col items-center justify-center gap-0.5">
              <Icon
                className={active ? 'h-4 w-4 text-slate-900' : 'h-4 w-4 text-slate-600'}
                strokeWidth={2}
                aria-hidden="true"
              />
              <span
                className={
                  active
                    ? 'text-[9px] leading-none font-bold text-slate-900'
                    : 'text-[9px] leading-none font-medium text-slate-600'
                }
              >
                {label}
              </span>
            </span>
          ))}
        </div>
      </nav>
    </div>
  )
}
