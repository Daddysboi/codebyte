'use client'

import {
  Bed,
  Briefcase,
  Settings,
  Warehouse,
  Baby,
  BarChart3,
  BedDouble,
  Camera,
  Eye,
  FileBadge,
  FlaskConical,
  LayoutGrid,
  ScanLine,
  ShieldCheck,
  Skull,
  Stethoscope,
  Table,
  UserCheck,
  Video,
  Activity,
  Building2,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  CreditCard,
  FileText,
  LayoutDashboard,
  LogOut,
  Package,
  Pill,
  PlusCircle,
  Shield,
  Sparkles,
  TestTube,
  Truck,
  User,
  UserPlus,
  Users,
  Wallet,
  X,
} from 'lucide-react'
import { useState, type ComponentType } from 'react'
import { FaNairaSign } from 'react-icons/fa6'
import {
  previewFacility,
  previewNav,
  previewUser,
  type PreviewNavChild,
  type PreviewNavItem,
} from '@/lib/data/encounter-preview'

const icons: Record<string, NavIcon> = {
  FaNairaSign,
  Bed,
  Briefcase,


  Settings,
  Warehouse,
  Baby,
  BarChart3,
  BedDouble,
  Camera,
  Eye,
  FileBadge,
  FlaskConical,
  LayoutGrid,
  ScanLine,
  ShieldCheck,
  Skull,
  Stethoscope,
  Table,
  UserCheck,
  Video,
  Activity,
  Building2,
  Calendar,
  CreditCard,
  FileText,
  LayoutDashboard,
  Package,
  Pill,
  PlusCircle,
  Shield,
  Sparkles,
  TestTube,
  Truck,
  User,
  UserPlus,
  Users,
  Wallet,
}

type NavIcon = ComponentType<{
  className?: string
  'aria-hidden'?: boolean | 'true' | 'false'
}>

const railItem =
  'flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-[11px] font-medium transition-colors'
const railGroup = `${railItem} justify-between text-slate-600`
const railChild = 'flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-[11px] font-medium transition-colors'

type Props = {
  /** Screen id of the active leaf. Omit for the static hero mock. */
  activeScreen?: string
  /** Group labels currently expanded. Omit for the static hero mock. */
  openLabels?: string[]
  onNavigate?: (screen: string) => void
  onToggle?: (label: string) => void
  /** Renders a close affordance in the facility header, for the mobile drawer. */
  onClose?: () => void
  className?: string
  /** Rail starts icon-only and widens on hover. Off when a className is given. */
  collapsible?: boolean
  /** Pins the rail icon-only with no hover or click expansion, for static mocks. */
  staticCollapsed?: boolean
  /**
   * Width at which the persistent rail takes over from the mobile nav. The
   * shipped EMR hands over at `md`, so /demo does too and the bottom dock's
   * `md:hidden` lines up with it; the hero mock keeps the later `lg` so its
   * picture of the app is unchanged.
   */
  persistentFrom?: 'md' | 'lg'
}

/**
 * The EMR facility rail. Both the hero mock and /demo render this so the
 * navigation cannot drift between the picture of the product and the product.
 *
 * Without `onNavigate` it renders as non-interactive decoration, which is what
 * the hero needs: it is a picture of the app, not the app, so its items must
 * not promise navigation they cannot perform.
 */
export function AppSidebar({
  activeScreen,
  openLabels,
  onNavigate,
  onToggle,
  onClose,
  className,
  collapsible,
  staticCollapsed = false,
  persistentFrom = 'lg',
}: Props) {
  const interactive = Boolean(onNavigate)
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  const rail = staticCollapsed ? false : (collapsible ?? !className)
  const expanded = staticCollapsed ? false : (!rail || pinned || hovered)
  /* Written out in full rather than interpolated, so both variants are literal
     candidates for Tailwind to generate. */
  const persistence = persistentFrom === 'md' ? 'hidden md:flex' : 'hidden lg:flex'
  const isOpen = (item: PreviewNavItem) =>
    openLabels ? openLabels.includes(item.label) : Boolean(item.open)

  const renderChild = (child: PreviewNavChild) => {
    const active = interactive
      ? activeScreen === child.screen || (child.screen === 'billing' && activeScreen === 'bill-detail')
      : Boolean(child.active)
    const Icon = icons[child.icon] ?? Circle

    const inner = (
      <>
        <Icon
          className={
            active
              ? 'h-4 w-4 shrink-0 text-blue-600'
              : 'h-4 w-4 shrink-0 text-slate-500'
          }
          aria-hidden="true"
        />
        <span className="truncate">{child.label}</span>
      </>
    )
    const tone = active
      ? 'bg-blue-50 text-blue-700'
      : 'text-slate-600 hover:bg-slate-100/70'

    return interactive ? (
      <button
        key={child.label}
        type="button"
        onClick={() => onNavigate?.(child.screen ?? '')}
        className={`${railChild} ${tone}`}
      >
        {inner}
      </button>
    ) : (
      <div key={child.label} className={`${railChild} ${tone}`}>
        {inner}
      </div>
    )
  }

  return (
    <aside
      className={
        className ??
        `sticky top-0 h-screen shrink-0 flex-col overflow-hidden border-r border-slate-200 bg-white transition-[width] duration-200 ease-out ${persistence} ${
          expanded ? 'w-[240px]' : 'w-[68px]'
        }`
      }
      onMouseEnter={rail ? () => setHovered(true) : undefined}
      onMouseLeave={rail ? () => { setHovered(false); setPinned(false) } : undefined}
      data-expanded={rail ? expanded : undefined}
    >
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 p-4">
        <div className="flex min-w-0 items-center gap-2">
          <Stethoscope className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
          <div className="min-w-0">
            <div className="truncate text-[12px] leading-tight font-semibold tracking-tight text-slate-900">
              {previewFacility.name}
            </div>
            <div className="truncate text-[9px] leading-tight text-slate-400">
              {previewFacility.sub}
            </div>
          </div>
        </div>
        {rail ? (
          <button
            type="button"
            aria-label={expanded ? 'Collapse navigation' : 'Expand navigation'}
            aria-expanded={expanded}
            onClick={() => setPinned((value) => !value)}
            className="grid h-6 w-6 shrink-0 place-items-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            {expanded ? (
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        ) : null}
        {onClose ? (
          <button
            type="button"
            aria-label="Close navigation"
            onClick={onClose}
            className="-mr-1 rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <div className="flex-1 space-y-1 overflow-hidden py-3 pr-3 pl-4">
        {previewNav.map((item) => {
          const Icon = icons[item.icon] ?? Circle
          const open = isOpen(item)
          const hasChildren = Boolean(item.children?.length)

          return (
            <div key={item.label} className="space-y-1">
              {interactive ? (
                <button
                  type="button"
                  onClick={() => {
                    if (hasChildren) onToggle?.(item.label)
                    else onNavigate?.(item.screen ?? '')
                  }}
                  aria-expanded={hasChildren ? open : undefined}
                  className={railGroup}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Icon className="h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {expanded && hasChildren ? (
                    <ChevronDown
                      className={`h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  ) : null}
                </button>
              ) : (
                <div className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-slate-600">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Icon className="h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
                    <span className="truncate text-[11px] font-medium">{item.label}</span>
                  </div>
                  {expanded && hasChildren ? (
                    <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  ) : null}
                </div>
              )}

              {expanded && open && item.children?.length ? (
                <div className="space-y-1 pl-6">{item.children.map(renderChild)}</div>
              ) : null}
            </div>
          )
        })}
      </div>

      <div className="shrink-0 border-t border-slate-100 p-3">
        <div className="mb-2 flex w-full items-center gap-2.5 rounded-lg bg-slate-50/50 p-2">
          <span className="relative grid h-7 w-7 shrink-0 place-items-center overflow-hidden rounded-full border border-slate-200 bg-slate-200 text-[9px] font-semibold text-slate-500">
            {previewUser.initials}
            <span className="absolute right-0 bottom-0 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[11px] font-semibold text-slate-900">
              {previewUser.name}
            </p>
            <p className="truncate text-[9px] text-slate-500">{previewUser.role}</p>
          </div>
        </div>
        <div className="flex w-full items-center gap-2.5 rounded-lg p-2 text-slate-700">
          <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="text-[11px] font-medium">Log out</span>
        </div>
      </div>
    </aside>
  )
}