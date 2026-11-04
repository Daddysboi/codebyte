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
  appointmentCounts,
  type Appointment,
  type AppointmentStatus,
} from '@/lib/data/demo-appointments'
import {
  DataTable,
  InitialsAvatar,
  TablePagination,
  type DataTableColumn,
} from '@/components/emr/data-table'

/* The booking desk. Same page as the shipped appointments route — six columns
   in the same order, the same status pills, the same per-status row actions —
   built on the shared fixed-grid table so it cannot drift into a layout of its
   own. Rows come from the synthetic book in src/lib/data/demo-appointments.ts.

   Every row action is a write, and a static build has nowhere to write to, so
   the buttons say so rather than confirming a change that never happened. */

type Filter = AppointmentStatus | 'ALL'

const STATUS_PILL: Record<AppointmentStatus, string> = {
  PENDING: 'bg-yellow-50 text-yellow-700 border-yellow-100',
  CONFIRMED: 'bg-green-50 text-green-700 border-green-100',
  CANCELLED: 'bg-red-50 text-red-700 border-red-100',
  COMPLETED: 'bg-blue-50 text-blue-700 border-blue-100',
  NO_SHOW: 'bg-gray-50 text-gray-700 border-gray-100',
}

type RowAction = { label: string; icon: LucideIcon; className: string }

const ROW_ACTIONS: Record<AppointmentStatus, RowAction[]> = {
  PENDING: [
    { label: 'Confirm', icon: CheckCircle, className: 'bg-green-50 text-green-600 hover:bg-green-100' },
    { label: 'Cancel', icon: XCircle, className: 'bg-red-50 text-red-600 hover:bg-red-100' },
  ],
  CONFIRMED: [
    { label: 'Mark Complete', icon: CheckSquare, className: 'bg-blue-50 text-blue-600 hover:bg-blue-100' },
    { label: 'Cancel', icon: XCircle, className: 'bg-red-50 text-red-600 hover:bg-red-100' },
  ],
  CANCELLED: [],
  COMPLETED: [],
  NO_SHOW: [],
}

export function AppointmentsScreen() {
  const [filter, setFilter] = useState<Filter>('ALL')
  const [page, setPage] = useState(1)
  const [notice, setNotice] = useState<{ action: string; reference: string } | null>(null)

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

  const columns: DataTableColumn<Appointment>[] = [
    {
      key: 'patient',
      header: 'Patient',
      width: 280,
      render: (row) => (
        <span className="flex flex-col">
          <span className="font-semibold text-[#0f172a]">{row.patientName}</span>
          <span className="mt-1 flex min-w-0 items-center gap-2">
            <span className="flex min-w-0 items-center gap-1 text-[10px] text-gray-400">
              <Mail className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span className="truncate" title={row.patientEmail}>
                {row.patientEmail}
              </span>
            </span>
            <span className="flex shrink-0 items-center gap-1 text-[10px] text-gray-400">
              <Phone className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
              {row.patientPhone}
            </span>
          </span>
        </span>
      ),
    },
    {
      key: 'schedule',
      header: 'Schedule',
      width: 150,
      render: (row) => (
        <span className="flex flex-col">
          <span className="flex items-center gap-1.5 text-xs font-bold text-gray-700">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-blue-500" strokeWidth={2} aria-hidden="true" />
            <span className="whitespace-nowrap">{row.date}</span>
          </span>
          <span className="mt-1 flex items-center gap-1.5 text-[10px] text-gray-400">
            <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span className="whitespace-nowrap">
              {row.startTime} - {row.endTime}
            </span>
          </span>
        </span>
      ),
    },
    {
      key: 'provider',
      header: 'Provider',
      width: 200,
      render: (row) => (
        <span className="flex items-center gap-3">
          <span className="flex shrink-0">
            <InitialsAvatar name={row.provider.name} size={32} />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-xs font-bold text-gray-900">{row.provider.name}</span>
            <span className="truncate text-[10px] font-medium text-gray-400 italic">
              {row.provider.specialty}
            </span>
          </span>
        </span>
      ),
    },
    {
      key: 'notes',
      header: 'Notes',
      width: 200,
      render: (row) => (
        <span className="block truncate text-xs font-medium text-gray-600" title={row.notes}>
          {row.notes || '-'}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      width: 130,
      render: (row) => (
        <span
          className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase ${STATUS_PILL[row.status]}`}
        >
          {row.status}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      width: 96,
      align: 'right',
      render: (row) => (
        <span className="flex items-center justify-end gap-2">
          {ROW_ACTIONS[row.status].map(({ label, icon: Icon, className }) => (
            <button
              key={label}
              type="button"
              title={`${label} ${row.reference}`}
              aria-label={`${label} ${row.reference}`}
              onClick={() => setNotice({ action: label, reference: row.reference })}
              className={`rounded-xl p-2 transition-all ${className}`}
            >
              <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          ))}
        </span>
      ),
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex gap-1.5 overflow-x-auto py-1 sm:gap-2">
        {(['ALL', ...APPOINTMENT_STATUSES] as Filter[]).map((option) => {
          const active = filter === option
          const count =
            option === 'ALL' ? appointmentBook.length : appointmentCounts[option]
          return (
            <button
              key={option}
              type="button"
              onClick={() => {
                setFilter(option)
                setPage(1)
              }}
              aria-pressed={active}
              className={`flex min-h-[32px] items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-bold tracking-wider whitespace-nowrap uppercase transition-all sm:min-h-[40px] sm:px-4 sm:py-2 sm:text-xs ${
                active
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {option === 'ALL' ? 'All' : option}
              <span className={`font-semibold tabular-nums ${active ? 'text-slate-300' : 'text-slate-400'}`}>
                {count}
              </span>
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

      <DataTable
        columns={columns}
        rows={visible}
        rowKey={(row) => row.id}
        emptyMessage="No appointments found matching your criteria."
        footer={{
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
  )
}
