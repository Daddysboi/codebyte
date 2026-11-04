'use client'

import { Fragment, useMemo, useState } from 'react'
import {
  Bed,
  Plus,
  Siren,
  Skull,
  Stethoscope,
  UserCheck,
  UserX,
  Users,
  type LucideIcon,
} from 'lucide-react'
import {
  encounters,
  invoices,
  naira,
  patientById,
  type ClaimStatus,
  type InvoiceStatus,
} from '@/lib/data/demo'
import {
  PAGE_SIZE,
  REGISTRATION_TOTALS,
  avatarForRow,
  registrationRoster,
  type CoverKind,
  type RegistrationRecord,
  type RegistrationStatus,
} from '@/lib/data/demo-registration'
import { auditTrail } from '@/lib/data/demo'
import {
  DataTable,
  InitialsAvatar,
  TableAction,
  TablePagination,
  type DataTableColumn,
} from '@/components/emr/data-table'
import {
  Card,
  Pill,
  prod,
  ScreenTitle,
  TableWrap,
  Td,
  Th,
} from '@/components/demo/ui'
import type { DemoNav } from '@/components/demo/screens/clinical'

const INVOICE_STATUS: Record<InvoiceStatus, { label: string; tone: 'green' | 'amber' | 'red' }> = {
  PAID: { label: 'Paid', tone: 'green' },
  PARTIAL: { label: 'Part paid', tone: 'amber' },
  UNPAID: { label: 'Unpaid', tone: 'red' },
}

const CLAIM_STATUS: Record<ClaimStatus, { label: string; tone: 'slate' | 'green' | 'blue' | 'red' }> = {
  NONE: { label: 'No claim', tone: 'slate' },
  SUBMITTED: { label: 'Submitted', tone: 'slate' },
  APPROVED: { label: 'Approved', tone: 'green' },
  QUERY: { label: 'Query', tone: 'blue' },
  REJECTED: { label: 'Rejected', tone: 'red' },
}

export function BillingScreen({ nav }: { nav: DemoNav }) {
  const [openId, setOpenId] = useState<string | null>('INV-2026-3390')
  const billed = invoices.reduce(
    (sum, invoice) => sum + invoice.items.reduce((s, item) => s + item.amount, 0),
    0,
  )
  const collected = invoices
    .filter((invoice) => invoice.status === 'PAID')
    .reduce((sum, invoice) => sum + invoice.items.reduce((s, item) => s + item.amount, 0), 0)

  return (
    <div className="space-y-5">
      <ScreenTitle
        title="Billing"
        lede="What each visit cost, who is paying, and where the claim has stalled."
      />

      <div className="grid grid-cols-3 gap-4 max-[900px]:grid-cols-1">
        <Card className="px-4 py-4">
          <p className={`text-[10px] font-semibold tracking-[0.1em] uppercase ${prod.faint}`}>
            Billed today
          </p>
          <p className={`mt-2 text-[30px] leading-none font-semibold ${prod.ink}`}>
            {naira(billed)}
          </p>
        </Card>
        <Card className="px-4 py-4">
          <p className={`text-[10px] font-semibold tracking-[0.1em] uppercase ${prod.faint}`}>
            Collected
          </p>
          <p className={`mt-2 text-[30px] leading-none font-semibold ${prod.ink}`}>
            {naira(collected)}
          </p>
        </Card>
        <Card className="px-4 py-4">
          <p className={`text-[10px] font-semibold tracking-[0.1em] uppercase ${prod.faint}`}>
            Outstanding
          </p>
          <p className="mt-2 text-[30px] leading-none font-semibold text-[#b45309]">
            {naira(billed - collected)}
          </p>
        </Card>
      </div>

      <Card>
        <TableWrap>
          <thead>
            <tr>
              <Th>Invoice</Th>
              <Th>Patient</Th>
              <Th>Payer</Th>
              <Th>Claim</Th>
              <Th>Payment</Th>
              <Th className="text-right">Total</Th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => {
              const patient = patientById[invoice.patientId]
              const total = invoice.items.reduce((sum, item) => sum + item.amount, 0)
              const open = openId === invoice.id
              const pay = INVOICE_STATUS[invoice.status]
              const claim = CLAIM_STATUS[invoice.claimStatus]
              return (
                <Fragment key={invoice.id}>
                  <tr
                    onClick={() => setOpenId(open ? null : invoice.id)}
                    className="cursor-pointer border-b border-[#f1f5f9] transition-colors hover:bg-[#f8fafc]"
                  >
                    <Td>
                      <span className={`font-mono text-[11px] ${prod.ink}`}>{invoice.id}</span>
                    </Td>
                    <Td>
                      <span className={`block font-semibold ${prod.ink}`}>{patient.name}</span>
                    </Td>
                    <Td className="whitespace-nowrap">{invoice.payer}</Td>
                    <Td>
                      <Pill tone={claim.tone}>{claim.label}</Pill>
                    </Td>
                    <Td>
                      <Pill tone={pay.tone}>{pay.label}</Pill>
                    </Td>
                    <Td className="text-right">
                      <span className={`font-mono ${prod.ink}`}>{naira(total)}</span>
                    </Td>
                  </tr>
                  {open ? (
                    <tr key={`${invoice.id}-detail`}>
                      <td colSpan={6} className="border-b border-[#f1f5f9] bg-[#f8fafc] px-4 py-3">
                        <ul className="space-y-1.5">
                          {invoice.items.map((item) => (
                            <li
                              key={item.label}
                              className="flex items-center justify-between text-[12px]"
                            >
                              <span className={prod.body}>{item.label}</span>
                              <span className={`font-mono ${prod.ink}`}>{naira(item.amount)}</span>
                            </li>
                          ))}
                          <li className="mt-2 flex items-center justify-between border-t border-[#e2e8f0] pt-2">
                            <span className={`text-[11px] font-semibold ${prod.body}`}>
                              Billed against {invoice.encounterId.replace('e-', 'ENC-')}
                            </span>
                            <span className={`font-mono text-[12px] font-semibold ${prod.ink}`}>
                              {naira(total)}
                            </span>
                          </li>
                        </ul>
                        <button
                          type="button"
                          onClick={() => nav('encounter', invoice.encounterId)}
                          className={`mt-3 text-[11px] font-semibold hover:text-[#243062] ${prod.navy}`}
                        >
                          Open the encounter this was raised on →
                        </button>
                      </td>
                    </tr>
                  ) : null}
                </Fragment>
              )
            })}
          </tbody>
        </TableWrap>
      </Card>
    </div>
  )
}

/* The register desk. This page is the patient table and nothing else, so it is
   built from the same fixed-grid component every other dense list in the preview
   uses instead of a layout of its own. Rows come from the synthetic roster in
   src/lib/data/demo-registration.ts. */

const COVER_BADGE: Record<CoverKind, { letter: string; className: string; title: string }> = {
  HMO: { letter: 'H', className: 'bg-[#3b82f6]', title: 'HMO cover' },
  NHIS: { letter: 'N', className: 'bg-[#10b981]', title: 'NHIS' },
  STAFF_DISCOUNT: { letter: 'S', className: 'bg-[#f59e0b]', title: 'Staff discount' },
  SELF: { letter: '', className: '', title: 'Self-paying' },
}

const REGISTRATION_PILL: Record<
  RegistrationStatus,
  { label: string; pill: string; dot: string }
> = {
  REGISTERED: { label: 'Registered', pill: 'bg-[#ecfdf5] text-[#047857]', dot: 'bg-[#10b981]' },
  PENDING: { label: 'Pending', pill: 'bg-[#fffbeb] text-[#b45309]', dot: 'bg-[#f59e0b]' },
}

function RegistrationPill({ status }: { status: RegistrationStatus }) {
  const tone = REGISTRATION_PILL[status]
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-[10px] px-2 py-[2px] text-[11px] leading-[1.4] font-medium whitespace-nowrap ${tone.pill}`}
    >
      <span className={`h-[5px] w-[5px] shrink-0 rounded-full ${tone.dot}`} aria-hidden="true" />
      {tone.label}
    </span>
  )
}

function RegistrationTile({
  icon: Icon,
  count,
  label,
  tint,
  title,
  active,
  onClick,
}: {
  icon: LucideIcon
  count: number
  label: string
  tint: { icon: string; label: string; active: string }
  title: string
  active?: boolean
  onClick?: () => void
}) {
  const body = (
    <>
      <span className="flex items-center gap-1.5">
        <Icon size={11} className={tint.icon} strokeWidth={2.2} aria-hidden="true" />
        <span className="text-xs font-bold tabular-nums text-gray-800">{count}</span>
      </span>
      <span
        className={`text-[9px] font-medium tracking-wider uppercase ${
          active ? `${tint.label} font-semibold` : 'text-gray-400'
        }`}
      >
        {label}
      </span>
    </>
  )

  const shell = `group flex min-h-[44px] shrink-0 flex-col items-center justify-center rounded-lg px-1.5 py-0.5 transition-colors sm:min-h-0 ${
    active ? `${tint.active} font-semibold` : 'hover:bg-gray-100/60'
  }`

  if (!onClick) {
    return (
      <div className={shell} title={title}>
        {body}
      </div>
    )
  }
  return (
    <button type="button" onClick={onClick} title={title} className={shell}>
      {body}
    </button>
  )
}

export function RegistrationScreen() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<'ALL' | 'REGISTERED' | 'PENDING'>('ALL')
  const [showDeceased, setShowDeceased] = useState(false)
  const [page, setPage] = useState(1)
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
  /* The unfiltered list reports the whole register, deceased included, the way
     the product does; a search or a filter reports what it actually matched. */
  const unfiltered = filter === 'ALL' && !showDeceased && !query.trim()
  const totalShown = unfiltered ? REGISTRATION_TOTALS.total : rows.length

  const select = (next: 'ALL' | 'REGISTERED' | 'PENDING') => {
    setFilter(filter === next ? 'ALL' : next)
    setPage(1)
    setShowDeceased(false)
  }

  const columns: DataTableColumn<RegistrationRecord>[] = [
    {
      key: 'avatar',
      header: null,
      width: 50,
      align: 'center',
      className: 'px-1 py-1',
      render: (record) => {
        const badge = COVER_BADGE[record.cover]
        return (
          <InitialsAvatar
            name={`${record.firstName} ${record.lastName}`}
            imageUrl={avatarForRow(record.row)}
            badge={
              badge.letter
                ? {
                    letter: badge.letter,
                    className: badge.className,
                    title: `${record.coverLabel} · ${badge.title}`,
                  }
                : undefined
            }
          />
        )
      },
    },
    {
      key: 'serial',
      header: 'S/N',
      width: 40,
      align: 'center',
      className: 'px-1 py-2 text-[#9ca3af]',
      render: (record, index) =>
        showDeceased ? record.row : (current - 1) * PAGE_SIZE + index + 1,
    },
    {
      key: 'first-name',
      header: 'First Name',
      width: 130,
      className: 'font-semibold whitespace-nowrap text-[#0f172a]',
      render: (record) => record.firstName,
    },
    {
      key: 'last-name',
      header: 'Last Name',
      width: 130,
      className: 'font-semibold whitespace-nowrap text-[#0f172a]',
      render: (record) => record.lastName,
    },
    {
      key: 'dob',
      header: 'DOB',
      width: 100,
      className: 'font-mono whitespace-nowrap tabular-nums',
      render: (record) => record.dob,
    },
    {
      key: 'gender',
      header: 'Gender',
      width: 70,
      className: 'whitespace-nowrap tracking-[0.04em] uppercase',
      render: (record) => record.sex,
    },
    {
      key: 'mrn',
      header: 'Hospital No.',
      width: 120,
      className: 'font-mono whitespace-nowrap tabular-nums',
      render: (record) => record.mrn,
    },
    {
      key: 'marital-status',
      header: 'Marital Status',
      width: 110,
      className: 'whitespace-nowrap',
      render: (record) => record.maritalStatus,
    },
    {
      key: 'phone',
      header: 'Phone',
      width: 120,
      className: 'font-mono whitespace-nowrap tabular-nums',
      render: (record) => record.phone,
    },
    {
      key: 'state',
      header: 'State',
      width: 70,
      className: 'whitespace-nowrap',
      render: (record) => record.state,
    },
    {
      key: 'street',
      header: 'Street',
      width: 150,
      className: 'truncate',
      render: (record) => <span title={record.street}>{record.street}</span>,
    },
    {
      key: 'emergency-contact',
      header: 'Emergency Contact',
      width: 130,
      className: 'font-mono whitespace-nowrap tabular-nums',
      render: (record) => record.emergencyContact,
    },
    {
      key: 'nin',
      header: 'NIN',
      width: 120,
      className: 'font-mono whitespace-nowrap tabular-nums',
      render: (record) => record.nin,
    },
    {
      key: 'status',
      header: 'Status',
      width: 90,
      render: (record) => <RegistrationPill status={record.status} />,
    },
  ]

  return (
    <div className="space-y-4">

      <div className="flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
        <div className="w-full sm:w-64">
          <input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(1)
            }}
            placeholder="Search by name or MRN..."
            aria-label="Search patients by name or MRN"
            className="w-full min-h-[44px] rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-[12px] outline-none placeholder-gray-400 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 sm:min-h-0 sm:py-1.5"
          />
        </div>

        <div className="flex items-center justify-between gap-3 overflow-x-auto text-[10px] text-gray-500 sm:justify-end sm:gap-4">
          <RegistrationTile
            icon={Users}
            count={REGISTRATION_TOTALS.total}
            label="Patients"
            tint={{ icon: 'text-blue-500', label: 'text-blue-600', active: 'bg-blue-50/80' }}
            active={filter === 'ALL' && !showDeceased}
            onClick={() => select('ALL')}
            title="All patients"
          />
          <RegistrationTile
            icon={UserCheck}
            count={REGISTRATION_TOTALS.registered}
            label="Registered"
            tint={{ icon: 'text-emerald-500', label: 'text-emerald-600', active: 'bg-emerald-50/80' }}
            active={filter === 'REGISTERED'}
            onClick={() => select('REGISTERED')}
            title="Registered patients"
          />
          <RegistrationTile
            icon={UserX}
            count={REGISTRATION_TOTALS.walkIn}
            label="Walk-in"
            tint={{ icon: 'text-amber-500', label: 'text-amber-600', active: 'bg-amber-50/80' }}
            active={filter === 'PENDING'}
            onClick={() => select('PENDING')}
            title="Not yet registered / walk-ins"
          />
          <RegistrationTile
            icon={Siren}
            count={REGISTRATION_TOTALS.er}
            label="ER"
            tint={{ icon: 'text-red-500', label: 'text-gray-400', active: '' }}
            title="Emergency"
          />
          <RegistrationTile
            icon={Bed}
            count={REGISTRATION_TOTALS.ipd}
            label="IPD"
            tint={{ icon: 'text-amber-500', label: 'text-gray-400', active: '' }}
            title="In-patient"
          />
          <RegistrationTile
            icon={Skull}
            count={REGISTRATION_TOTALS.deceased}
            label="Deceased"
            tint={{
              icon: showDeceased ? 'text-gray-700' : 'text-gray-400 group-hover:text-gray-600',
              label: showDeceased ? 'text-gray-600' : 'text-gray-400',
              active: 'active:bg-gray-200/60',
            }}
            active={showDeceased}
            onClick={() => {
              setShowDeceased((prev) => !prev)
              setPage(1)
            }}
            title="Toggle deceased patients"
          />
        </div>
      </div>

      {notice ? (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-[11px] text-[#475569]">
          <span>
            {notice} is outside this preview. Writing a patient record needs the
            facility database, so the action is held back rather than faked.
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
        rowKey={(record) => record.id}
        emptyMessage="No patients match this view."
        footer={{
          leading: (
            <>
              <TableAction onClick={() => setNotice('New Patient')}>
                <Plus className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                New Patient
              </TableAction>
              <TableAction variant="secondary" onClick={() => setNotice('Register Family')}>
                <Users className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                Register Family
              </TableAction>
              <TableAction variant="secondary" onClick={() => setNotice('Register Staff')}>
                <Stethoscope className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                Register Staff
              </TableAction>
            </>
          ),
          trailing: showDeceased ? undefined : (
            <TablePagination
              page={current}
              pageCount={pages}
              from={firstOnPage}
              to={lastOnPage}
              total={totalShown}
              onPageChange={setPage}
            />
          ),
        }}
      />
    </div>
  )
}

export function AuditScreen() {
  return (
    <div className="space-y-5">
      <ScreenTitle
        title="Audit trail"
        lede="Who touched which record, and from where. Append-only."
      />
      <Card>
        <TableWrap>
          <thead>
            <tr>
              <Th>When</Th>
              <Th>User</Th>
              <Th>Action</Th>
              <Th>Record</Th>
              <Th>Source</Th>
            </tr>
          </thead>
          <tbody>
            {auditTrail.map((entry) => (
              <tr key={`${entry.at}-${entry.action}-${entry.subject}`} className="border-b border-[#f1f5f9] last:border-b-0">
                <Td className="whitespace-nowrap font-mono text-[11px]">{entry.at}</Td>
                <Td>
                  <span className={`block font-semibold ${prod.ink}`}>{entry.user}</span>
                </Td>
                <Td>
                  <span className={`font-mono text-[11px] ${prod.navy}`}>{entry.action}</span>
                </Td>
                <Td>
                  <span className={`font-mono text-[11px] ${prod.ink}`}>{entry.subject}</span>
                </Td>
                <Td className="whitespace-nowrap font-mono text-[11px]">{entry.ip}</Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </Card>
    </div>
  )
}

const OUTSIDE_COPY: Record<
  string,
  { title: string; body: string; listed: string[] }
> = {
  Procedures: {
    title: 'Procedures',
    body: 'Procedure scheduling and the operative record are separate from the encounter record shown here.',
    listed: ['Procedure catalogue per department', 'Consent capture before the case', 'Operative notes and follow-up booking'],
  },
  Optometry: {
    title: 'Optometry',
    body: 'Optometry carries its own chart format — acuity, refraction, retinal findings — rather than reusing the general encounter layout.',
    listed: ['Snellen and acuity charting', 'Refraction and dispensing orders', 'Retinal imaging attached to the encounter'],
  },
  Accounting: {
    title: 'Accounting',
    body: 'Accounting sits above billing: it reconciles what billing raised against what actually landed.',
    listed: ['Ledger by payer and by date', 'Daily shift reconciliation', 'Variance reporting against expected tariffs'],
  },
  'HMO Management': {
    title: 'HMO Management',
    body: 'Care plans and insurer contracts drive the claim status you see on the billing screen.',
    listed: ['Payer contracts and tariffs', 'Pre-authorisation limits', 'Claimable and non-claimable item rules'],
  },
  'Care Plans': {
    title: 'Care Plans',
    body: 'A care plan is what decides whether a patient is NHIS, HMO, staff discount or self-paying.',
    listed: ['Plan enrolment and validity dates', 'Benefit entitlements per plan', 'Handover when a patient changes payer'],
  },
  Settings: {
    title: 'Settings',
    body: 'Facility configuration — departments, tariffs, user roles, integrations — is per-deployment.',
    listed: ['Departments, tariffs and service codes', 'Role-based permissions', 'Facility branding and letterheads'],
  },
  Approvals: {
    title: 'Approvals',
    body: 'Approvals is the waiting room for actions that a second person must sign off.',
    listed: ['Prescription and result sign-off', 'Claim submission approval', 'Discount and write-off approval'],
  },
  Messaging: {
    title: 'Messaging',
    body: 'In-chat needs a websocket, a signed-in clinician and a real counterpart to talk to. None of that is in a static preview, so the floating control on every screen says so rather than staging a conversation — nothing here is sent, and nobody is waiting on the other end.',
    listed: ['Department and direct rooms', 'Unread counts per room', 'File attachments against the encounter'],
  },
}

export function OutsidePreviewScreen({ label, nav }: { label: string; nav: DemoNav }) {
  const copy = OUTSIDE_COPY[label] ?? {
    title: label,
    body: 'This module is part of the product but is not included in the interactive preview.',
    listed: [],
  }

  return (
    <div className="space-y-5">
      <ScreenTitle title={copy.title} lede="Not included in the interactive preview" />
      <Card className="p-6">
        <p className={`max-w-[62ch] text-[14px] leading-[1.7] ${prod.body}`}>{copy.body}</p>
        {copy.listed.length > 0 ? (
          <ul className="mt-5 space-y-2.5">
            {copy.listed.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${prod.navyBg}`} />
                <span className={`text-[13px] ${prod.ink}`}>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}
        <button
          type="button"
          onClick={() => nav('dashboard')}
          className={`mt-6 rounded-xl px-3.5 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#1b2450] ${prod.navyBg}`}
        >
          Back to the dashboard
        </button>
      </Card>
    </div>
  )
}
