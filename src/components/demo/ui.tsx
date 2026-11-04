'use client'

import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import type { ClaimsStatus, OrderStatus, VisitPriority, VisitStatus } from '@/lib/data/demo'

/* The preview wears the shipped product's skin: white surfaces, navy #243062,
   rounded-2xl geometry. A buyer should recognise the screen their nurses log
   into on Monday. Quicksand is not loaded — a second webfont would break the
   local-fonts guarantee in ARCHITECTURE.md and cost real KB on the connection
   this page has to survive. */

type PillTone = 'slate' | 'green' | 'amber' | 'red' | 'blue' | 'navy'

type ProdSkin = {
  font: string
  navy: string
  navyBg: string
  ink: string
  body: string
  faint: string
  /** Card and panel outlines. */
  line: string
  /** Row separators inside a table or list. */
  hair: string
  divide: string
  surface: string
  panel: string
  rowBg: string
  avatar: string
  /** Small filled badges, and the muted block used for lab panel titles. */
  chip: string
  pill: Record<PillTone, string>
}

const FONT = "font-[ui-rounded,'SF_Pro_Rounded','Segoe_UI_Variable',system-ui,sans-serif]"

export const prod: ProdSkin = {
  font: FONT,
  navy: 'text-[#243062]',
  navyBg: 'bg-[#243062]',
  ink: 'text-[#0f172a]',
  body: 'text-[#475569]',
  faint: 'text-[#94a3b8]',
  line: 'border-[#e2e8f0]',
  hair: 'border-[#f1f5f9]',
  divide: 'divide-[#f1f5f9]',
  surface: 'bg-white',
  panel: 'bg-[#f8fafc]',
  rowBg: 'hover:bg-[#f8fafc] focus:bg-[#f8fafc]',
  avatar: 'bg-[#eef0f8] text-[#243062]',
  chip: 'bg-[#f1f5f9]',
  pill: {
    slate: 'bg-[#f1f5f9] text-[#64748b]',
    green: 'bg-[#ecfdf5] text-[#047857]',
    amber: 'bg-[#fffbeb] text-[#b45309]',
    red: 'bg-[#fef2f2] text-[#b91c1c]',
    blue: 'bg-[#eff6ff] text-[#1d4ed8]',
    navy: 'bg-[#eef0f8] text-[#243062]',
  },
}

/**
 * The encounter record runs dark while the shell above it stays white.
 *
 * Clinicians read this screen for hours next to a lab machine under fluorescent
 * light, and a white canvas at that length of time is what produces the eye
 * strain the product is otherwise trying to remove. The reason it is scoped to
 * one screen rather than applied globally is that the chrome — top bar, patient
 * picker, module list — is shared with the rest of the product and is expected
 * to match the live app, so restyling it here would misrepresent the software.
 *
 * Carried by context rather than a prop on every primitive: the encounter
 * subtree is fifteen components deep, and threading a `tone` argument through
 * all of them to change one subtree is the kind of plumbing that rots the
 * moment a tab is added.
 */
export function Card({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn('rounded-2xl border', prod.line, prod.surface, prod.font, className)}>
      {children}
    </div>
  )
}

export function CardHead({
  title,
  hint,
  action,
}: {
  title: string
  hint?: string
  action?: ReactNode
}) {
  return (
    <div className={cn('flex items-center justify-between gap-3 border-b px-4 py-3', prod.line)}>
      <div className="min-w-0">
        <h2 className={cn('text-[13px] font-semibold tracking-[-0.01em]', prod.ink)}>{title}</h2>
        {hint ? <p className={cn('mt-0.5 text-[11px]', prod.faint)}>{hint}</p> : null}
      </div>
      {action}
    </div>
  )
}

export function Pill({ children, tone = 'slate' }: { children: ReactNode; tone?: PillTone }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-[2px] text-[10px] font-semibold whitespace-nowrap',
        prod.pill[tone],
      )}
    >
      {children}
    </span>
  )
}

const VISIT_STATUS: Record<VisitStatus, { label: string; tone: 'green' | 'blue' | 'amber' | 'slate' }> = {
  OPEN: { label: 'Open', tone: 'green' },
  PENDING_ADMISSION: { label: 'Pending admission', tone: 'amber' },
  PENDING_DISCHARGE: { label: 'Pending discharge', tone: 'blue' },
  CLOSED: { label: 'Closed', tone: 'slate' },
}

export function VisitStatusPill({ status }: { status: VisitStatus }) {
  const cfg = VISIT_STATUS[status]
  return <Pill tone={cfg.tone}>{cfg.label}</Pill>
}

const ORDER_STATUS: Record<
  OrderStatus,
  { label: string; tone: 'slate' | 'green' | 'amber' | 'red' }
> = {
  ORDERED: { label: 'Ordered', tone: 'slate' },
  IN_PROGRESS: { label: 'In progress', tone: 'amber' },
  COMPLETED: { label: 'Completed', tone: 'green' },
  CANCELLED: { label: 'Cancelled', tone: 'red' },
}

export function OrderStatusPill({ status }: { status: OrderStatus }) {
  const cfg = ORDER_STATUS[status]
  return <Pill tone={cfg.tone}>{cfg.label}</Pill>
}

const CLAIMS: Record<
  NonNullable<ClaimsStatus>,
  { label: string; tone: 'slate' | 'green' | 'amber' | 'red' | 'blue' }
> = {
  PENDING: { label: 'Insurer pending', tone: 'amber' },
  APPROVED: { label: 'Insurer approved', tone: 'green' },
  QUERY: { label: 'Insurer query', tone: 'blue' },
  DENIED: { label: 'Insurer denied', tone: 'red' },
}

export function ClaimsPill({ status }: { status: ClaimsStatus }) {
  if (!status) return null
  const cfg = CLAIMS[status]
  return <Pill tone={cfg.tone}>{cfg.label}</Pill>
}

export function PriorityPill({ priority }: { priority: VisitPriority }) {
  if (priority === 'NORMAL') return null
  return (
    <Pill tone={priority === 'EMERGENCY' ? 'red' : 'amber'}>
      {priority === 'EMERGENCY' ? 'Emergency' : 'Urgent'}
    </Pill>
  )
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className={cn('text-[10px] font-semibold tracking-[0.1em] uppercase', prod.faint)}>
        {label}
      </dt>
      <dd className={cn('mt-1 truncate text-[13px] font-medium', prod.ink)}>{children}</dd>
    </div>
  )
}

export function TableWrap({ children }: { children: ReactNode }) {
  return (
    <div className="-mx-px overflow-x-auto">
      <table className="w-full min-w-[560px] border-collapse">{children}</table>
    </div>
  )
}

export function Th({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <th
      className={cn(
        'px-4 py-2.5 text-left text-[10px] font-semibold tracking-[0.1em] whitespace-nowrap uppercase',
        prod.faint,
        className,
      )}
    >
      {children}
    </th>
  )
}

export function Td({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <td className={cn('px-4 py-3 text-[12px]', prod.body, className)}>{children}</td>
  )
}

export function RowButton({
  onClick,
  children,
  label,
}: {
  onClick: () => void
  children: ReactNode
  label: string
}) {
  return (
    <tr
      onClick={onClick}
      tabIndex={0}
      role="button"
      aria-label={label}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onClick()
        }
      }}
      className={cn(
        'cursor-pointer border-b transition-colors last:border-b-0 focus:outline-none',
        prod.hair,
        prod.rowBg,
      )}
    >
      {children}
    </tr>
  )
}

export function CarePlanPill({ kind, label }: { kind: string; label: string }) {
  const tone =
    kind === 'NHIS'
      ? 'green'
      : kind === 'HMO'
        ? 'blue'
        : kind === 'STAFF_DISCOUNT'
          ? 'navy'
          : 'slate'
  return <Pill tone={tone as 'green'}>{label}</Pill>
}

export function ScreenTitle({
  title,
  lede,
  right,
}: {
  title: string
  lede?: string
  right?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <div className={cn('text-[26px] leading-tight font-semibold tracking-[-0.03em]', prod.ink)}>
          {title}
        </div>
        {lede ? <p className={cn('mt-1.5 text-[13px]', prod.body)}>{lede}</p> : null}
      </div>
      {right}
    </div>
  )
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  className,
}: {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'ghost'
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-[12px] font-semibold transition-colors',
        variant === 'primary' ? prod.navyBg + ' text-white' : cn('border', prod.line, prod.body, prod.rowBg),
        className,
      )}
    >
      {children}
    </button>
  )
}
