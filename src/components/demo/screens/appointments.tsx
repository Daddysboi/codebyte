'use client'

import { useMemo, useState } from 'react'
import {
  Calendar,
  CheckCircle,
  CheckSquare,
  Clock,
  Mail,
  Phone,
  XCircle,
  type LucideIcon,
} from 'lucide-react'
import {
  APPOINTMENT_PAGE_SIZE,
  APPOINTMENT_STATUSES,
  appointmentBook,
  type Appointment,
  type AppointmentStatus,
} from '@/lib/data/demo-appointments'
import { TablePagination } from '@/components/emr/data-table'

/* The booking desk mirrors the shipped appointments page: the same filter row,
   the same six columns in the same order, the same roomy table on desktop and
   the same labelled card grid on mobile. Rows come from the synthetic book in
   src/lib/data/demo-appointments.ts.

   Every row action is a write, and a static build has nowhere to write to, so
   the buttons say so rather than confirming a change that never happened. */

type Filter = AppointmentStatus | 'ALL'
type Notice = { action: string; reference: string }

const STATUS_PILL: Record<AppointmentStatus, string> = {
  PENDING: 'bg-yellow-50 text-yellow-700 border-yellow-100',
  CONFIRMED: 'bg-green-50 text-green-700 border-green-100',
  CANCELLED: 'bg-red-50 text-red-700 border-red-100',
  COMPLETED: 'bg-blue-50 text-blue-700 border-blue-100',
  NO_SHOW: 'bg-gray-50 text-gray-700 border-gray-100',
}

type RowAction = {
  label: string
  shortLabel: string
  icon: LucideIcon
  className: string
}

const ROW_ACTIONS: Record<AppointmentStatus, RowAction[]> = {
  PENDING: [
    { label: 'Confirm', shortLabel: 'Confirm', icon: CheckCircle, className: 'bg-green-50 text-green-600 hover:bg-green-100' },
    { label: 'Cancel', shortLabel: 'Cancel', icon: XCircle, className: 'bg-red-50 text-red-600 hover:bg-red-100' },
  ],
  CONFIRMED: [
    { label: 'Mark Complete', shortLabel: 'Complete', icon: CheckSquare, className: 'bg-blue-50 text-blue-600 hover:bg-blue-100' },
    { label: 'Cancel', shortLabel: 'Cancel', icon: XCircle, className: 'bg-red-50 text-red-600 hover:bg-red-100' },
  ],
  CANCELLED: [],
  COMPLETED: [],
  NO_SHOW: [],
}

/* The shipped avatar takes the clinician's first initial, not the "Dr." prefix. */
function providerInitial(name: string) {
  return name.replace(/^Dr\.\s*/, '').charAt(0).toUpperCase() || '?'
}

function StatusPill({ status, mobile = false }: { status: AppointmentStatus; mobile?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-lg border ${STATUS_PILL[status]} ${
        mobile
          ? 'px-2.5 py-1 text-[11px] font-bold tracking-wider uppercase'
          : 'px-2.5 py-1 text-[9px] font-black tracking-widest uppercase'
      }`}
    >
      {status}
    </span>
  )
}

function RowActions({
  row,
  labelled = false,
  onAction,
}: {
  row: Appointment
  labelled?: boolean
  onAction: (notice: Notice) => void
}) {
  const actions = ROW_ACTIONS[row.status]
  if (actions.length === 0) return null

  return (
    <div className={`flex items-center justify-end gap-2 ${labelled ? 'pt-1' : ''}`}>
      {actions.map((action) => {
        const Icon = action.icon
        return (
          <button
            key={action.label}
            type="button"
            title={labelled ? undefined : `${action.label} ${row.reference}`}
            aria-label={labelled ? undefined : `${action.label} ${row.reference}`}
            onClick={() => onAction({ action: action.label, reference: row.reference })}
            className={`rounded-xl transition-all ${action.className} ${
              labelled
                ? 'flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 px-4'
                : 'p-2'
            }`}
          >
            <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            {labelled ? <span className="text-xs font-bold">{action.shortLabel}</span> : null}
          </button>
        )
      })}
    </div>
  )
}

function EmptyState() {
  return (
    <div className="py-12 text-center md:py-20">
      <div className="mx-auto max-w-xs">
        <Calendar className="mx-auto mb-4 h-12 w-12 text-gray-200" strokeWidth={2} aria-hidden="true" />
        <h4 className="mb-1 text-sm font-black text-gray-900">No Appointments</h4>
        <p className="text-[11px] font-medium text-gray-400">
          No appointments found matching your criteria.
        </p>
      </div>
    </div>
  )
}

export function AppointmentsScreen() {
  const [filter, setFilter] = useState<Filter>('ALL')
  const [page, setPage] = useState(1)
  const [notice, setNotice] = useState<Notice | null>(null)

  const rows = useMemo(
    () =>
      filter === 'ALL'
        ? appointmentBook
        : appointmentBook.filter((row) => row.status === filter),
    [filter],
  )

  const pages = Math.max(1, Math.ceil(rows.length / APPOINTMENT_PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = rows.slice(
    (current - 1) * APPOINTMENT_PAGE_SIZE,
    current * APPOINTMENT_PAGE_SIZE,
  )
  const firstOnPage = rows.length === 0 ? 0 : (current - 1) * APPOINTMENT_PAGE_SIZE + 1
  const lastOnPage = Math.min(current * APPOINTMENT_PAGE_SIZE, rows.length)

  return (
    <div className="space-y-6 pb-24 md:pb-0">
      <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4 py-0.5 sm:gap-2 sm:py-1 md:mx-0 md:px-0 no-scrollbar">
        {(['ALL', ...APPOINTMENT_STATUSES] as Filter[]).map((option) => {
          const active = filter === option
          return (
            <button
              key={option}
              type="button"
              onClick={() => {
                setFilter(option)
                setPage(1)
              }}
              aria-pressed={active}
              className={`flex min-h-[32px] items-center rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wider whitespace-nowrap uppercase transition-all sm:min-h-[44px] sm:px-4 sm:py-2 sm:text-xs ${
                active
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {option === 'ALL' ? 'All' : option}
            </button>
          )
        })}
      </div>

      {notice ? (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-[11px] text-[#475569]">
          <span>
            {notice.action} on {notice.reference} is outside this preview. Moving an
            appointment between statuses writes to the facility booking system, so the
            action is held back rather than faked.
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

      <div className="hidden overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm md:block">
        <div className="overflow-x-auto no-scrollbar">
          <table className="min-w-full divide-y divide-gray-50">
            <thead className="bg-[#F8FAFC]">
              <tr>
                <th className="px-8 py-5 text-left text-[10px] font-black tracking-widest text-gray-400 uppercase">Patient</th>
                <th className="px-8 py-5 text-left text-[10px] font-black tracking-widest text-gray-400 uppercase">Schedule</th>
                <th className="px-8 py-5 text-left text-[10px] font-black tracking-widest text-gray-400 uppercase">Provider</th>
                <th className="px-8 py-5 text-left text-[10px] font-black tracking-widest text-gray-400 uppercase">Notes</th>
                <th className="px-8 py-5 text-left text-[10px] font-black tracking-widest text-gray-400 uppercase">Status</th>
                <th className="px-8 py-5 text-right text-[10px] font-black tracking-widest text-gray-400 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 bg-white">
              {visible.length > 0 ? (
                visible.map((row) => (
                  <tr key={row.id} className="group transition-colors hover:bg-gray-50/50">
                    <td className="px-8 py-5">
                      <div className="flex flex-col">
                        <span className="mb-1 text-sm leading-none font-black text-gray-900">
                          {row.patientName}
                        </span>
                        <div className="mt-1 flex min-w-0 items-center gap-2">
                          {row.patientEmail ? (
                            <span className="flex min-w-0 items-center gap-1 text-[10px] text-gray-400">
                              <Mail className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
                              <span className="truncate" title={row.patientEmail}>
                                {row.patientEmail}
                              </span>
                            </span>
                          ) : null}
                          {row.patientPhone ? (
                            <span className="flex shrink-0 items-center gap-1 text-[10px] text-gray-400">
                              <Phone className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
                              {row.patientPhone}
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex flex-col">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-gray-700">
                          <Calendar className="h-3.5 w-3.5 shrink-0 text-blue-500" strokeWidth={2} aria-hidden="true" />
                          <span className="whitespace-nowrap">{row.date}</span>
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 text-[10px] text-gray-400">
                          <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                          <span className="whitespace-nowrap">{row.startTime} - {row.endTime}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[10px] font-black text-blue-600">
                          {providerInitial(row.provider.name)}
                        </div>
                        <div className="flex min-w-0 flex-col">
                          <span className="truncate text-xs font-bold text-gray-900">{row.provider.name}</span>
                          <span className="truncate text-[10px] font-medium text-gray-400 italic">
                            {row.provider.specialty}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className="text-xs font-medium text-gray-600">{row.notes || '-'}</span>
                    </td>
                    <td className="px-8 py-5">
                      <StatusPill status={row.status} />
                    </td>
                    <td className="px-8 py-5 text-right">
                      <RowActions row={row} onAction={setNotice} />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6}>
                    <EmptyState />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-3 md:hidden">
        {visible.length > 0 ? (
          visible.map((row) => (
            <div
              key={row.id}
              className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-transform select-none active:scale-[0.98]"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-base font-semibold text-slate-900">{row.patientName}</h3>
                  {row.patientPhone ? (
                    <div className="mt-1 flex items-center gap-2">
                      <span className="flex items-center gap-1 text-xs text-slate-500">
                        <Phone className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                        {row.patientPhone}
                      </span>
                    </div>
                  ) : null}
                </div>
                <StatusPill status={row.status} mobile />
              </div>
              <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-100 bg-slate-50/60 p-2.5 text-xs">
                <div className="space-y-0.5">
                  <span className="block text-[10px] tracking-wider text-slate-400 uppercase">Date</span>
                  <span className="block font-medium text-slate-700">{row.date}</span>
                </div>
                <div className="space-y-0.5">
                  <span className="block text-[10px] tracking-wider text-slate-400 uppercase">Time</span>
                  <span className="block font-medium text-slate-700">{row.startTime} - {row.endTime}</span>
                </div>
                <div className="space-y-0.5">
                  <span className="block text-[10px] tracking-wider text-slate-400 uppercase">Provider</span>
                  <span className="block truncate font-medium text-slate-700">{row.provider.name}</span>
                </div>
                <div className="space-y-0.5">
                  <span className="block text-[10px] tracking-wider text-slate-400 uppercase">Reason</span>
                  <span className="block truncate font-medium text-slate-700">{row.notes || '-'}</span>
                </div>
              </div>
              <RowActions row={row} labelled onAction={setNotice} />
            </div>
          ))
        ) : (
          <EmptyState />
        )}
      </div>

      <TablePagination
        page={current}
        pageCount={pages}
        from={firstOnPage}
        to={lastOnPage}
        total={rows.length}
        onPageChange={setPage}
      />
    </div>
  )
}
