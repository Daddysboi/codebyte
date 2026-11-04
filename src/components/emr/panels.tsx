'use client'

import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

/**
 * Panel chrome copied from the shipped EMR dashboard
 * (southward-hospital/frontend/src/app/dashboard/page.tsx). The marketing
 * preview has to wear the product's surfaces, otherwise the picture on the home
 * page and the thing a visitor clicks through to disagree.
 */

const surface =
  'rounded-2xl border border-slate-200/70 bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]'

export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={`${surface} ${className ?? ''}`}>{children}</div>
}

export function PanelHeader({
  title,
  subtitle,
  right,
}: {
  title: string
  subtitle?: string
  right?: ReactNode
}) {
  return (
    <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-3.5 md:px-5 md:pt-5">
      <div className="min-w-0">
        <h3 className="text-sm font-bold tracking-tight text-slate-900 md:text-base">{title}</h3>
        {subtitle ? <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p> : null}
      </div>
      {right}
    </div>
  )
}

export function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  iconBgColor = 'bg-slate-50',
  iconColor = 'text-slate-600',
}: {
  title: string
  value: number | string
  icon: LucideIcon
  trend?: ReactNode
  iconBgColor?: string
  iconColor?: string
}) {
  return (
    <div
      className={`group relative min-w-[150px] shrink-0 overflow-hidden p-4 transition-all duration-200 hover:border-slate-300/80 hover:shadow-[0_8px_24px_rgba(16,24,40,0.06)] sm:min-w-0 sm:p-5 ${surface}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[10px] font-bold tracking-[0.14em] text-slate-400 uppercase sm:text-[11px]">
            {title}
          </p>
          <p className="mt-1.5 truncate text-2xl leading-none font-bold tracking-tight text-slate-900 tabular-nums sm:text-[26px]">
            {typeof value === 'number' ? new Intl.NumberFormat('en-US').format(value) : value}
          </p>
          {trend ? (
            <div className="mt-2 flex flex-wrap items-center gap-1 text-[11px] text-slate-500 sm:text-xs">
              {trend}
            </div>
          ) : null}
        </div>
        <div
          className={`flex-shrink-0 rounded-xl p-2.5 transition-transform duration-200 group-hover:scale-105 ${iconBgColor}`}
        >
          <Icon className={`h-5 w-5 ${iconColor}`} aria-hidden="true" />
        </div>
      </div>
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-blue-600/0 via-blue-600/30 to-blue-600/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </div>
  )
}

const pillTone: Record<string, string> = {
  OPEN: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  ORDERED: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  IN_PROGRESS: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  COMPLETED: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  low: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  normal: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  moderate: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  high: 'bg-red-50 text-red-700 ring-red-600/20',
}

export function PanelPill({ label, tone }: { label: string; tone?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase ring-1 ring-inset ${pillTone[tone ?? label] ?? 'bg-slate-50 text-slate-600 ring-slate-500/15'}`}
    >
      {label}
    </span>
  )
}