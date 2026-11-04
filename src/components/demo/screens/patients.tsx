'use client'

import { Fragment, useMemo, useState, type ReactNode } from 'react'
import {
  Bed,
  Search,
  Siren,
  Skull,
  Stethoscope,
  UserCheck,
  UserPlus,
  UserX,
  Users,
  type LucideIcon,
} from 'lucide-react'
import {
  PAGE_SIZE,
  REGISTRATION_TOTALS,
  registrationRoster,
  type CoverKind,
  type RegistrationRecord,
} from '@/lib/data/demo-registration'
import { Pill, prod } from '@/components/demo/ui'

type StatusFilter = 'ALL' | 'REGISTERED' | 'PENDING'

const BADGE: Record<CoverKind, { letter: string; ring: string; chip: string; title: string }> = {
  HMO: { letter: 'H', ring: 'border-[#3b82f6]', chip: 'bg-[#3b82f6]', title: 'HMO cover' },
  NHIS: { letter: 'N', ring: 'border-[#10b981]', chip: 'bg-[#10b981]', title: 'NHIS' },
  STAFF_DISCOUNT: {
    letter: 'S',
    ring: 'border-[#f59e0b]',
    chip: 'bg-[#f59e0b]',
    title: 'Staff discount',
  },
  SELF: { letter: '', ring: '', chip: '', title: 'Self-paying' },
}

const COLUMNS = [
  { label: 'First Name', width: 130 },
  { label: 'Last Name', width: 130 },
  { label: 'DOB', width: 100 },
  { label: 'Gender', width: 70 },
  { label: 'Hospital No.', width: 120 },
  { label: 'Marital Status', width: 110 },
  { label: 'Phone', width: 120 },
  { label: 'State', width: 70 },
  { label: 'Street', width: 150 },
  { label: 'Emergency Contact', width: 130 },
  { label: 'NIN', width: 120 },
  { label: 'Status', width: 90 },
] as const

function Tile({
  icon: Icon,
  count,
  label,
  tint,
  active,
  onClick,
  title,
}: {
  icon: LucideIcon
  count: number
  label: string
  tint: string
  active?: boolean
  onClick?: () => void
  title: string
}) {
  const body = (
    <>
      <span className="flex items-center gap-1.5">
        <Icon className={`h-[11px] w-[11px] ${tint}`} strokeWidth={2.2} />
        <span className="font-mono text-[12px] font-bold text-[#1f2937] tabular-nums">
          {count}
        </span>
      </span>
      <span
        className={`text-[9px] font-semibold tracking-[0.08em] uppercase ${
          active ? tint : 'text-[#94a3b8]'
        }`}
      >
        {label}
      </span>
    </>
  )

  const className = `flex min-w-[58px] flex-col items-center justify-center rounded-lg px-1.5 py-1 transition-colors ${
    active ? 'bg-[#eef2ff]' : onClick ? 'hover:bg-[#f1f5f9]' : ''
  }`

  if (!onClick) {
    return (
      <div className={className} title={title}>
        {body}
      </div>
    )
  }
  return (
    <button type="button" onClick={onClick} className={className} title={title}>
      {body}
    </button>
  )
}

function Avatar({ record }: { record: RegistrationRecord }) {
  const badge = BADGE[record.cover]
  return (
    <span className="relative inline-flex h-6 w-6 shrink-0">
      <span
        className={`grid h-6 w-6 place-items-center rounded-full bg-[#eef0f8] text-[9px] font-bold text-[#243062] ${
          badge.ring ? `border-2 border-dashed ${badge.ring}` : ''
        }`}
        title={`${record.firstName} ${record.lastName}`}
      >
        {record.firstName.charAt(0)}
        {record.lastName.charAt(0)}
      </span>
      {badge.letter ? (
        <span
          className={`absolute -right-1 -bottom-1 grid h-3.5 w-3.5 place-items-center rounded-full border-2 border-white text-[8px] leading-none font-bold text-white ${badge.chip}`}
          title={`${record.coverLabel} · ${badge.title}`}
        >
          {badge.letter}
        </span>
      ) : null}
    </span>
  )
}

function Cell({
  children,
  className,
  title,
}: {
  children: ReactNode
  className?: string
  title?: string
}) {
  return (
    <td className={`px-2.5 py-2 text-[11px] ${prod.body} ${className ?? ''}`} title={title}>
      {children}
    </td>
  )
}

export function PatientsScreen() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<StatusFilter>('ALL')
  const [showDeceased, setShowDeceased] = useState(false)
  const [page, setPage] = useState(1)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const rows = useMemo(() => {
    const term = query.trim().toLowerCase()
    return registrationRoster.filter((record) => {
      if (showDeceased) return record.deceased
      if (record.deceased) return false
      if (filter === 'REGISTERED' && record.status !== 'REGISTERED') return false
      if (filter === 'PENDING' && record.status !== 'PENDING') return false
      if (!term) return true
      return `${record.firstName} ${record.lastName} ${record.mrn} ${record.phone}`
        .toLowerCase()
        .includes(term)
    })
  }, [query, filter, showDeceased])

  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = showDeceased
    ? rows
    : rows.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)
  const firstOnPage = rows.length === 0 ? 0 : (current - 1) * PAGE_SIZE + 1
  const lastOnPage = Math.min(current * PAGE_SIZE, rows.length)
  /* The unfiltered list reports the full register, deceased included, the way
     the product does; a filter or a search reports what it actually matched. */
  const unfiltered = filter === 'ALL' && !showDeceased && !query.trim()
  const totalShown = unfiltered ? REGISTRATION_TOTALS.total : rows.length

  const select = (next: StatusFilter) => {
    setFilter(filter === next ? 'ALL' : next)
    setPage(1)
    setShowDeceased(false)
  }

  return (
    <div className={`space-y-4 ${prod.font}`}>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex min-w-[240px] flex-1 items-center gap-2 rounded-xl border border-[#e2e8f0] bg-white px-3 py-2 focus-within:border-[#243062]">
          <Search className={`h-3.5 w-3.5 shrink-0 ${prod.faint}`} strokeWidth={2} />
          <input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(1)
            }}
            placeholder="Search by name or MRN..."
            aria-label="Search patients by name or MRN"
            className={`w-full bg-transparent text-[12px] outline-none ${prod.ink} placeholder-[#94a3b8]`}
          />
        </div>

        {[
          { label: 'New Patient', icon: UserPlus },
          { label: 'Register Family', icon: Users },
          { label: 'Register Staff', icon: Stethoscope },
        ].map(({ label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            onClick={() => setNotice(`${label} is outside this preview.`)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#243062] px-3 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#1b2450]"
          >
            <Icon className="h-3.5 w-3.5" strokeWidth={2} />
            {label}
          </button>
        ))}
      </div>

      {notice ? (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-[11px] text-[#475569]">
          <span>{notice} The preview writes nothing anywhere.</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="text-[11px] font-semibold text-[#243062]"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[#e2e8f0] bg-white px-1.5 py-1">
        <Tile
          icon={Users}
          count={REGISTRATION_TOTALS.total}
          label="Patients"
          tint="text-[#2563eb]"
          active={filter === 'ALL' && !showDeceased}
          onClick={() => select('ALL')}
          title="All patients"
        />
        <Tile
          icon={UserCheck}
          count={REGISTRATION_TOTALS.registered}
          label="Registered"
          tint="text-[#059669]"
          active={filter === 'REGISTERED'}
          onClick={() => select('REGISTERED')}
          title="Registered patients"
        />
        <Tile
          icon={UserX}
          count={REGISTRATION_TOTALS.walkIn}
          label="Walk-in"
          tint="text-[#d97706]"
          active={filter === 'PENDING'}
          onClick={() => select('PENDING')}
          title="Not yet registered / walk-ins"
        />
        <Tile
          icon={Siren}
          count={REGISTRATION_TOTALS.er}
          label="ER"
          tint="text-[#dc2626]"
          title="Emergency"
        />
        <Tile
          icon={Bed}
          count={REGISTRATION_TOTALS.ipd}
          label="IPD"
          tint="text-[#d97706]"
          title="In-patient"
        />
        <Tile
          icon={Skull}
          count={REGISTRATION_TOTALS.deceased}
          label="Deceased"
          tint={showDeceased ? 'text-[#4b5563]' : 'text-[#9ca3af]'}
          active={showDeceased}
          onClick={() => {
            setShowDeceased((prev) => !prev)
            setPage(1)
          }}
          title="Toggle deceased patients"
        />
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <colgroup>
              <col style={{ width: 34 }} />
              <col style={{ width: 40 }} />
              {COLUMNS.map((column) => (
                <col key={column.label} style={{ width: column.width }} />
              ))}
            </colgroup>
            <thead>
              <tr className="border-b border-[#e2e8f0]">
                <th className={`px-2.5 py-2 text-left text-[10px] font-semibold tracking-[0.08em] uppercase ${prod.faint}`}>
                  #
                </th>
                <th className="px-2 py-2" />
                {COLUMNS.map((column) => (
                  <th
                    key={column.label}
                    className={`px-2.5 py-2 text-left text-[10px] font-semibold tracking-[0.08em] whitespace-nowrap uppercase ${prod.faint}`}
                  >
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.length === 0 ? (
                <tr>
                  <td
                    colSpan={COLUMNS.length + 2}
                    className={`px-4 py-10 text-center text-[12px] ${prod.faint}`}
                  >
                    No patients match this view.
                  </td>
                </tr>
              ) : (
                visible.map((record, index) => {
                  const open = expanded === record.id
                  return (
                    <Fragment key={record.id}>
                      <tr
                        onClick={() => setExpanded(open ? null : record.id)}
                        tabIndex={0}
                        role="button"
                        aria-expanded={open}
                        aria-label={`Open ${record.firstName} ${record.lastName}`}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault()
                            setExpanded(open ? null : record.id)
                          }
                        }}
                        className={`cursor-pointer border-b border-[#f1f5f9] transition-colors hover:bg-[#f8fafc] focus:bg-[#f8fafc] focus:outline-none ${
                          record.deceased ? 'bg-[#fafafa] opacity-70' : ''
                        }`}
                      >
                        <td className={`px-2.5 py-2 text-right font-mono text-[11px] ${prod.faint}`}>
                          {showDeceased ? record.row : (current - 1) * PAGE_SIZE + index + 1}
                        </td>
                        <td className="px-2 py-2">
                          <Avatar record={record} />
                        </td>
                        <Cell className="whitespace-nowrap">
                          <span className={`font-semibold ${prod.ink}`}>{record.firstName}</span>
                        </Cell>
                        <Cell className="whitespace-nowrap">
                          <span className={`font-semibold ${prod.ink}`}>{record.lastName}</span>
                        </Cell>
                        <Cell className="font-mono whitespace-nowrap tabular-nums">
                          {record.dob}
                        </Cell>
                        <Cell className="tracking-[0.04em] whitespace-nowrap uppercase">
                          {record.sex}
                        </Cell>
                        <Cell className="font-mono whitespace-nowrap tabular-nums">
                          {record.mrn}
                        </Cell>
                        <Cell className="whitespace-nowrap">{record.maritalStatus}</Cell>
                        <Cell className="font-mono whitespace-nowrap tabular-nums">
                          {record.phone}
                        </Cell>
                        <Cell className="whitespace-nowrap">{record.state}</Cell>
                        <Cell className="max-w-[150px] truncate" title={record.street}>
                          {record.street}
                        </Cell>
                        <Cell className="font-mono whitespace-nowrap tabular-nums">
                          {record.emergencyContact}
                        </Cell>
                        <Cell className="font-mono whitespace-nowrap tabular-nums">
                          {record.nin}
                        </Cell>
                        <Cell>
                          <Pill tone={record.status === 'REGISTERED' ? 'green' : 'amber'}>
                            {record.status === 'REGISTERED' ? 'Registered' : 'Pending'}
                          </Pill>
                        </Cell>
                      </tr>
                      {open ? (
                        <tr className="border-b border-[#f1f5f9]">
                          <td colSpan={COLUMNS.length + 2} className="bg-[#f8fafc] px-4 py-3">
                            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[11px]">
                              <span>
                                <span className={`block text-[9px] font-semibold tracking-[0.1em] uppercase ${prod.faint}`}>
                                  Cover
                                </span>
                                <span className={`mt-0.5 block font-medium ${prod.ink}`}>
                                  {record.coverLabel}
                                </span>
                              </span>
                              <span>
                                <span className={`block text-[9px] font-semibold tracking-[0.1em] uppercase ${prod.faint}`}>
                                  Blood / genotype
                                </span>
                                <span className={`mt-0.5 block font-medium ${prod.ink}`}>
                                  {record.bloodGroup}
                                </span>
                              </span>
                              <span>
                                <span className={`block text-[9px] font-semibold tracking-[0.1em] uppercase ${prod.faint}`}>
                                  Known allergy
                                </span>
                                <span
                                  className={`mt-0.5 block font-medium ${
                                    record.allergies[0] === 'None' ? prod.ink : 'text-[#b91c1c]'
                                  }`}
                                >
                                  {record.allergies[0]}
                                </span>
                              </span>
                              <span>
                                <span className={`block text-[9px] font-semibold tracking-[0.1em] uppercase ${prod.faint}`}>
                                  Last seen
                                </span>
                                <span className={`mt-0.5 block font-medium ${prod.ink}`}>
                                  {record.lastSeen}
                                </span>
                              </span>
                              <span>
                                <span className={`block text-[9px] font-semibold tracking-[0.1em] uppercase ${prod.faint}`}>
                                  Record
                                </span>
                                <span className={`mt-0.5 block font-medium ${prod.ink}`}>
                                  {record.conditions[0]}
                                </span>
                              </span>
                            </div>
                          </td>
                        </tr>
                      ) : null}
                    </Fragment>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {!showDeceased && pages > 1 ? (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e2e8f0] px-3 py-2.5">
            <span className={`text-[11px] ${prod.body}`}>
              {firstOnPage}-{lastOnPage} of {totalShown}
            </span>
            <div className="flex items-center gap-1">
              {Array.from({ length: pages }, (_, i) => i + 1).map((number) => (
                <button
                  key={number}
                  type="button"
                  onClick={() => setPage(number)}
                  className={`grid h-7 min-w-[28px] place-items-center rounded-lg px-2 text-[11px] font-semibold transition-colors ${
                    number === current
                      ? 'bg-[#243062] text-white'
                      : 'text-[#475569] hover:bg-[#f1f5f9]'
                  }`}
                >
                  {number}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
