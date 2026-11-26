'use client'

import { useMemo, useState } from 'react'
import {
  Award,
  Building2,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  FileText,
  KeyRound,
  MessageSquareText,
  Pencil,
  Plus,
  Search,
  Send,
  Settings2,
  Trash2,
  User,
  X,
} from 'lucide-react'
import { prod } from '@/components/demo/ui'
import type { DemoNav } from '@/components/demo/screens/clinical'
import { OrganizationDrawer, RecognitionDrawer } from '@/components/demo/screens/hr-drawers'
import { cn } from '@/lib/utils'
import {
  DEPARTMENTS,
  EMPLOYEE_PAGE_SIZE,
  LEAVE_TYPES,
  QUERY_CATEGORIES,
  QUERY_PRIORITIES,
  ROLES,
  employees as fixtureEmployees,
  employeeDocuments,
  employeeQueries,
  leaveRequests,
  permissions,
  recognitions,
  type Employee,
  type EmployeeQuery,
  type LeaveRequest,
} from '@/lib/data/demo-employees'

type StatusFilter = 'ACTIVE' | 'INACTIVE' | 'ALL'
type Section = 'leave' | 'documents' | 'permissions' | 'queries' | 'recognitions'
type Modal = 'leave' | 'query' | null

const STATUS_FILTERS: { label: string; value: StatusFilter }[] = [
  { label: 'Active', value: 'ACTIVE' },
  { label: 'Inactive', value: 'INACTIVE' },
  { label: 'All', value: 'ALL' },
]

function HeldNotice({ text, onDismiss }: { text: string; onDismiss: () => void }) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-600">
      <span>{text} is outside this preview — nothing was saved and no employee record changed.</span>
      <button type="button" onClick={onDismiss} className="shrink-0 font-semibold text-[#243062]">Dismiss</button>
    </div>
  )
}

export function MaskedValue({ value, kind }: { value: string | number | null; kind: 'salary' | 'text' }) {
  const [revealed, setRevealed] = useState(false)
  const raw = kind === 'salary'
    ? value === null || value === undefined
      ? '---'
      : Number(value) === 0 ? '0.00' : Number(value).toLocaleString()
    : value || 'Not Set'
  const masked = kind === 'salary'
    ? value === null || value === undefined ? '₦---' : '₦••••••'
    : value ? `••••••${String(value).slice(-4)}` : '••••••'

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium">
      <span className="tabular-nums">{kind === 'salary' ? `₦${revealed ? raw : masked.replace('₦', '')}` : revealed ? raw : masked}</span>
      <button
        type="button"
        onClick={() => setRevealed((value) => !value)}
        title={revealed ? 'Hide' : 'Reveal'}
        aria-label={revealed ? 'Hide value' : 'Reveal value'}
        className="text-gray-400 hover:text-gray-600"
      >
        {revealed ? <EyeOff className="h-3 w-3" strokeWidth={2} aria-hidden="true" /> : <Eye className="h-3 w-3" strokeWidth={2} aria-hidden="true" />}
      </button>
    </span>
  )
}

function StatusBadge({ status }: { status: Employee['status'] }) {
  return (
    <span className={cn('inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium', status === 'ACTIVE' ? 'border-green-200 bg-green-100 text-green-800' : 'border-gray-200 bg-gray-100 text-gray-800')}>
      {status.charAt(0) + status.slice(1).toLowerCase()}
    </span>
  )
}

function LoginBadge({ enabled }: { enabled: boolean }) {
  return (
    <span className={cn('inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium', enabled ? 'border-green-200 bg-green-100 text-green-800' : 'border-gray-200 bg-gray-100 text-gray-800')}>
      {enabled ? '✓ Enabled' : '— Disabled'}
    </span>
  )
}

function EditableCell({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
}: {
  label: string
  value: string | number
  onChange: (value: string) => void
  type?: string
  placeholder?: string
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-[10px] font-bold tracking-wider text-gray-500 uppercase md:hidden">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={label}
        className="h-11 w-full rounded-lg border border-gray-300 px-2 text-[13px] outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 md:h-8 md:px-1.5 md:text-[11px]"
      />
    </label>
  )
}

function Accordion({
  title,
  count,
  open,
  onToggle,
  action,
  children,
}: {
  title: string
  count?: number
  open: boolean
  onToggle: () => void
  action?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="flex w-full items-center justify-between px-5 py-3 hover:bg-gray-50/50">
        <button type="button" onClick={onToggle} aria-expanded={open} className="flex min-w-0 items-center gap-2">
          <span className="text-xs font-bold tracking-wider text-gray-400 uppercase">{title}</span>
          {count !== undefined ? <span className="text-xs font-bold tracking-wider text-gray-400 uppercase">({count})</span> : null}
        </button>
        <div className="flex items-center gap-2">
          {action}
          <button type="button" onClick={onToggle} aria-label={open ? `Collapse ${title}` : `Expand ${title}`} className="text-gray-400">
            {open ? <ChevronUp className="h-3 w-3" strokeWidth={2} aria-hidden="true" /> : <ChevronDown className="h-3 w-3" strokeWidth={2} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open ? <div className="space-y-2 border-t border-gray-100 px-5 pb-4">{children}</div> : null}
    </div>
  )
}

function LeaveBadge({ status }: { status: LeaveRequest['status'] }) {
  return (
    <span className={cn('rounded-full px-1.5 py-0.5 text-[10px] font-semibold', status === 'Approved' ? 'bg-green-100 text-green-700' : status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700')}>
      {status}
    </span>
  )
}

function QueryBadge({ status }: { status: EmployeeQuery['status'] }) {
  const tone = status === 'CLOSED' ? 'bg-green-100 text-green-700' : status === 'WARNING' ? 'bg-orange-100 text-orange-700' : status === 'ESCALATED' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
  return <span className={cn('rounded-full px-1.5 py-0.5 text-[9px] font-bold', tone)}>{status.replace(/_/g, ' ')}</span>
}

function EmployeePagination({ page, pages, total, onPageChange }: { page: number; pages: number; total: number; onPageChange: (page: number) => void }) {
  if (total === 0) return null
  const from = (page - 1) * EMPLOYEE_PAGE_SIZE + 1
  const to = Math.min(page * EMPLOYEE_PAGE_SIZE, total)
  return (
    <div className="flex flex-col items-center justify-between gap-2 border-t border-gray-200 bg-white px-2 py-3 sm:flex-row sm:px-6">
      <span className="text-xs text-gray-600">{from}-{to} of {total}</span>
      <div className="flex items-center gap-0.5 overflow-x-auto">
        <button type="button" onClick={() => onPageChange(Math.max(1, page - 1))} disabled={page === 1} aria-label="Previous page" className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md border border-gray-300 text-gray-500 disabled:opacity-50"><ChevronLeft className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
        {Array.from({ length: pages }, (_, index) => index + 1).map((entry) => (
          <button key={entry} type="button" onClick={() => onPageChange(entry)} aria-current={entry === page ? 'page' : undefined} className={cn('min-h-[36px] min-w-[36px] rounded-md border text-xs font-medium', entry === page ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50')}>{entry}</button>
        ))}
        <button type="button" onClick={() => onPageChange(Math.min(pages, page + 1))} disabled={page === pages} aria-label="Next page" className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md border border-gray-300 text-gray-500 disabled:opacity-50"><ChevronRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
      </div>
    </div>
  )
}

export function EmployeesScreen({ nav }: { nav: DemoNav }) {
  const [records] = useState(fixtureEmployees)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ACTIVE')
  const [departmentFilter, setDepartmentFilter] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [page, setPage] = useState(1)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState<Employee | null>(null)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [section, setSection] = useState<Section | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [organizationOpen, setOrganizationOpen] = useState(false)
  const [recognitionOpen, setRecognitionOpen] = useState(false)
  const [recognitionEmployeeId, setRecognitionEmployeeId] = useState<string | undefined>()
  const [modal, setModal] = useState<Modal>(null)
  const [deactivateId, setDeactivateId] = useState<string | null>(null)
  const [createPatientId, setCreatePatientId] = useState<string | null>(null)

  const [leaveType, setLeaveType] = useState(LEAVE_TYPES[0].id)
  const [leaveStart, setLeaveStart] = useState('')
  const [leaveEnd, setLeaveEnd] = useState('')
  const [leaveReason, setLeaveReason] = useState('')
  const [queryTitle, setQueryTitle] = useState('')
  const [queryCategory, setQueryCategory] = useState('GENERAL')
  const [queryPriority, setQueryPriority] = useState('MEDIUM')
  const [queryDescription, setQueryDescription] = useState('')
  const [rejectReason, setRejectReason] = useState<Record<string, string>>({})
  const [responseDraft, setResponseDraft] = useState<Record<string, string>>({})
  const [permissionTab, setPermissionTab] = useState<'direct' | 'effective'>('direct')
  const [permissionSearch, setPermissionSearch] = useState('')

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return records.filter((employee) => {
      if (statusFilter !== 'ALL' && employee.status !== statusFilter) return false
      if (departmentFilter && employee.departmentId !== departmentFilter) return false
      if (!term) return true
      return `${employee.firstName} ${employee.lastName} ${employee.email} ${employee.identifier}`
        .toLowerCase()
        .includes(term)
    })
  }, [records, search, statusFilter, departmentFilter])

  const pages = Math.max(1, Math.ceil(filtered.length / EMPLOYEE_PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = filtered.slice((current - 1) * EMPLOYEE_PAGE_SIZE, current * EMPLOYEE_PAGE_SIZE)
  const expanded = records.find((employee) => employee.id === expandedId) ?? null
  const modalEmployee = records.find((employee) => employee.id === expandedId) ?? null

  const roleName = (employee: Employee) =>
    ROLES.find((role) => role.id === employee.roleId)?.name.replace(/_/g, ' ') || 'N/A'
  const departmentName = (employee: Employee) =>
    DEPARTMENTS.find((department) => department.id === employee.departmentId)?.name ?? ''

  const changeFilter = (apply: () => void) => {
    apply()
    setPage(1)
  }

  const toggleExpand = (employee: Employee) => {
    if (editingId) return
    if (expandedId && expandedId !== employee.id) return
    if (expandedId === employee.id) {
      setExpandedId(null)
      setSection(null)
      return
    }
    setExpandedId(employee.id)
    setSection('leave')
  }

  const beginEdit = (employee: Employee) => {
    setEditingId(employee.id)
    setDraft({ ...employee })
  }

  const beginAdd = () => {
    setEditingId('new')
    setDraft({
      id: 'new',
      identifier: 'EMP-0000',
      firstName: '',
      lastName: '',
      email: '',
      roleId: ROLES[0].id,
      departmentId: DEPARTMENTS[0].id,
      startDate: '2026-03-12',
      status: 'ACTIVE',
      baseSalary: null,
      bankName: '',
      bankAccountNumber: '',
      loginEnabled: false,
    })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setDraft(null)
  }

  const saveDraft = (isNew: boolean) => {
    if (!draft) return
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email)) {
      setNotice('Invalid email format')
      return
    }
    setNotice(isNew ? 'Adding employee' : 'Saving employee changes')
    cancelEdit()
  }

  const renderControls = (employee: Employee, isNew = false) => (
    <>
      <button type="button" onClick={() => saveDraft(isNew)} title="Save" aria-label="Save employee" className="flex h-6 w-6 items-center justify-center rounded text-green-600 hover:bg-green-50"><Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
      <button type="button" onClick={cancelEdit} title="Cancel" aria-label="Cancel employee edit" className="flex h-6 w-6 items-center justify-center rounded text-gray-500 hover:bg-gray-100"><X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
    </>
  )

  const renderIdleControls = (employee: Employee) => (
    <>
      <button type="button" onClick={() => beginEdit(employee)} title="Edit" aria-label={`Edit ${employee.firstName} ${employee.lastName}`} className="flex h-6 w-6 items-center justify-center text-blue-500 hover:text-blue-700"><Pencil className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
      <button type="button" onClick={() => setDeleteId(employee.id)} title="Delete" aria-label={`Delete ${employee.firstName} ${employee.lastName}`} className="flex h-6 w-6 items-center justify-center text-red-500 hover:text-red-700"><Trash2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
    </>
  )

  const renderEditingCells = (index: number) => {
    if (!draft) return null
    return (
      <>
        <td className="px-3 py-1"><EditableCell label="First Name" value={draft.firstName} onChange={(value) => setDraft({ ...draft, firstName: value })} /></td>
        <td className="px-3 py-1"><EditableCell label="Last Name" value={draft.lastName} onChange={(value) => setDraft({ ...draft, lastName: value })} /></td>
        <td className="px-3 py-1"><EditableCell label="Email" type="email" value={draft.email} onChange={(value) => setDraft({ ...draft, email: value })} /></td>
        <td className="px-3 py-1">
          <select value={draft.roleId} onChange={(event) => setDraft({ ...draft, roleId: event.target.value })} aria-label="Role" className="h-8 w-full rounded-lg border border-gray-300 px-1.5 text-[11px]">
            {ROLES.map((role) => <option key={role.id} value={role.id}>{role.name.replace(/_/g, ' ')}</option>)}
          </select>
        </td>
        <td className="px-3 py-1 text-[11px] text-gray-500">{departmentName(draft)}</td>
        <td className="px-3 py-1"><EditableCell label="Start Date" type="date" value={draft.startDate} onChange={(value) => setDraft({ ...draft, startDate: value })} /></td>
        <td className="px-3 py-1">
          <select value={draft.status} onChange={(event) => setDraft({ ...draft, status: event.target.value as Employee['status'] })} aria-label="Status" className="h-8 w-full rounded-lg border border-gray-300 px-1.5 text-[11px]">
            <option value="ACTIVE">ACTIVE</option>
            <option value="INACTIVE">INACTIVE</option>
          </select>
        </td>
        <td className="px-3 py-1"><EditableCell label="Salary" type="number" value={draft.baseSalary ?? ''} onChange={(value) => setDraft({ ...draft, baseSalary: value === '' ? null : Number(value) })} /></td>
        <td className="px-3 py-1"><EditableCell label="Bank Name" value={draft.bankName} onChange={(value) => setDraft({ ...draft, bankName: value })} /></td>
        <td className="px-3 py-1"><EditableCell label="Account No." value={draft.bankAccountNumber} onChange={(value) => setDraft({ ...draft, bankAccountNumber: value })} /></td>
        <td className="px-3 py-1">
          <select value={draft.loginEnabled ? 'true' : 'false'} onChange={(event) => setDraft({ ...draft, loginEnabled: event.target.value === 'true' })} aria-label="Login Access" className="h-8 w-full rounded-lg border border-gray-300 px-1.5 text-[11px]">
            <option value="false">Disabled</option>
            <option value="true">Enabled</option>
          </select>
        </td>
      </>
    )
  }

  const expandedPanel = (employee: Employee) => {
    const leaves = leaveRequests.filter((entry) => entry.employeeId === employee.id)
    const docs = employeeDocuments.filter((entry) => entry.employeeId === employee.id)
    const queries = employeeQueries.filter((entry) => entry.employeeId === employee.id)
    const recs = recognitions.filter((entry) => entry.employeeId === employee.id)
    const rolePermissions = permissions.slice(0, 6)
    const effectivePermissions = permissions.slice(0, 9)
    const isActive = employee.status.toUpperCase() === 'ACTIVE'

    return (
      <div className="border-t border-gray-100 bg-gray-50/50 p-5">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-10">
            <Accordion
              title="Leave Requests"
              count={leaves.filter((leave) => leave.status === 'Pending').length}
              open={section === 'leave'}
              onToggle={() => setSection(section === 'leave' ? null : 'leave')}
              action={<button type="button" onClick={() => setModal('leave')} className="rounded-full border border-gray-200 bg-white px-2.5 py-1 text-[10px] font-bold text-blue-700">Help Apply</button>}
            >
              {leaves.length ? leaves.map((leave) => (
                <div key={leave.id} className="rounded-lg border border-gray-100 bg-gray-50 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-blue-600" strokeWidth={2} aria-hidden="true" />
                      <span className="text-[11px] font-bold text-gray-700">{leave.type}</span>
                      <LeaveBadge status={leave.status} />
                    </div>
                    {leave.status === 'Pending' ? (
                      <div className="flex gap-1">
                        <button type="button" onClick={() => setNotice('Approving leave request')} className="rounded-lg px-2 py-1 text-[10px] font-bold text-green-700 hover:bg-green-50">Approve</button>
                        <button type="button" onClick={() => setNotice(rejectReason[leave.id] ? 'Rejecting leave request' : 'Please provide a reason')} className="rounded-lg px-2 py-1 text-[10px] font-bold text-red-700 hover:bg-red-50">Reject</button>
                      </div>
                    ) : null}
                  </div>
                  <p className="mt-1 text-[10px] text-gray-500">{leave.startDate} — {leave.endDate}</p>
                  <p className="mt-1 text-[10px] text-gray-500 italic">“{leave.reason}”</p>
                  {leave.status === 'Pending' ? (
                    <div className="mt-2 flex gap-1">
                      <input type="text" value={rejectReason[leave.id] ?? ''} onChange={(event) => setRejectReason({ ...rejectReason, [leave.id]: event.target.value })} placeholder="Reason..." aria-label={`Rejection reason for ${leave.type}`} className="h-8 min-w-0 flex-1 rounded-lg border border-gray-200 px-2 text-[10px]" />
                      <button type="button" onClick={() => setNotice(rejectReason[leave.id] ? 'Sending leave reason' : 'Please provide a reason')} className="rounded-lg bg-gray-900 px-2 text-[10px] font-bold text-white">Send</button>
                    </div>
                  ) : null}
                </div>
              )) : <p className="py-3 text-center text-[11px] text-gray-400">No leave requests</p>}
            </Accordion>

            <Accordion
              title="Documents"
              count={docs.length}
              open={section === 'documents'}
              onToggle={() => setSection(section === 'documents' ? null : 'documents')}
              action={<button type="button" onClick={() => setNotice(`Uploading document for ${employee.firstName}`)} className="rounded-full border border-gray-200 bg-white px-2.5 py-1 text-[10px] font-bold text-blue-700">Upload</button>}
            >
              {docs.length ? docs.map((document) => (
                <div key={document.id} className="group flex items-center justify-between gap-2 rounded-lg bg-gray-50 px-3 py-2">
                  <div className="flex items-center gap-2">
                    <FileText className={cn('h-4 w-4', document.name.toLowerCase().endsWith('.pdf') ? 'text-red-400' : 'text-blue-400')} strokeWidth={2} aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-semibold text-gray-700">{document.name}</p>
                      <p className="text-[10px] text-gray-400">{document.uploadedAt}</p>
                    </div>
                  </div>
                  <button type="button" onClick={() => setNotice(`Opening ${document.name}`)} aria-label={`View ${document.name}`} className="text-gray-400 opacity-0 group-hover:opacity-100"><Eye className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
                </div>
              )) : <p className="py-3 text-center text-[11px] text-gray-400">No documents</p>}
            </Accordion>

            <Accordion
              title="Permissions"
              count={rolePermissions.length}
              open={section === 'permissions'}
              onToggle={() => setSection(section === 'permissions' ? null : 'permissions')}
              action={<KeyRound className="h-3.5 w-3.5 text-purple-500" strokeWidth={2} aria-hidden="true" />}
            >
              <div className="flex gap-1 rounded-lg bg-gray-100 p-0.5">
                <button type="button" onClick={() => setPermissionTab('direct')} className={cn('rounded-md px-2.5 py-1 text-[10px] font-bold', permissionTab === 'direct' ? 'bg-white text-purple-700 shadow-sm' : 'text-gray-500')}>Direct ({rolePermissions.length})</button>
                <button type="button" onClick={() => setPermissionTab('effective')} className={cn('rounded-md px-2.5 py-1 text-[10px] font-bold', permissionTab === 'effective' ? 'bg-white text-purple-700 shadow-sm' : 'text-gray-500')}>Effective ({effectivePermissions.length})</button>
              </div>
              {permissionTab === 'direct' ? (
                <>
                  <input type="text" value={permissionSearch} onChange={(event) => setPermissionSearch(event.target.value)} placeholder="Search..." aria-label="Search permissions" className="h-9 w-full rounded-lg border border-gray-200 px-2 text-[11px]" />
                  <div className="max-h-40 space-y-0.5 overflow-y-auto">
                    {rolePermissions.filter((permission) => permission.name.toLowerCase().includes(permissionSearch.trim().toLowerCase())).map((permission) => (
                      <label key={permission.id} className="flex items-center gap-2 rounded-lg bg-purple-50 px-2 py-1.5 text-[11px] text-purple-800">
                        <input type="checkbox" defaultChecked className="h-3.5 w-3.5 accent-purple-600" />
                        {permission.name}
                      </label>
                    ))}
                  </div>
                  <button type="button" onClick={() => setNotice('Saving permissions')} className="min-h-[36px] w-full rounded-lg bg-purple-600 text-[11px] font-bold text-white">Save Permissions</button>
                </>
              ) : (
                <div className="max-h-40 space-y-0.5 overflow-y-auto">
                  {effectivePermissions.map((permission) => (
                    <div key={permission.id} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] text-gray-700"><KeyRound className="h-3 w-3 text-purple-500" strokeWidth={2} aria-hidden="true" />{permission.name}</div>
                  ))}
                </div>
              )}
            </Accordion>

            {queries.length ? (
              <Accordion
                title="Queries"
                count={queries.length}
                open={section === 'queries'}
                onToggle={() => setSection(section === 'queries' ? null : 'queries')}
                action={<MessageSquareText className="h-3.5 w-3.5 text-amber-500" strokeWidth={2} aria-hidden="true" />}
              >
                {queries.map((query) => (
                  <div key={query.id} className="rounded-lg border border-gray-100 bg-gray-50 p-3">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[11px] font-bold text-gray-700">{query.title}</p>
                      <QueryBadge status={query.status} />
                    </div>
                    <p className="mt-1 text-[10px] text-gray-500">{query.description}</p>
                    {query.resolutionNote ? <p className="mt-1 text-[10px] text-gray-600">Resolution: {query.resolutionNote}</p> : null}
                    {query.status === 'OPEN' || query.status === 'PENDING_HR' ? (
                      <>
                        <div className="mt-2 flex gap-1">
                          <input type="text" value={responseDraft[query.id] ?? ''} onChange={(event) => setResponseDraft({ ...responseDraft, [query.id]: event.target.value })} placeholder="Respond..." aria-label={`Response to ${query.title}`} className="h-8 min-w-0 flex-1 rounded-lg border border-gray-200 px-2 text-[10px]" />
                          <button type="button" onClick={() => setNotice(responseDraft[query.id] ? 'Response submitted' : 'Please enter a response')} className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white"><Send className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
                        </div>
                        <button type="button" onClick={() => setNotice('Closing query')} className="mt-2 text-[10px] font-bold text-amber-700">Close Query</button>
                      </>
                    ) : null}
                  </div>
                ))}
              </Accordion>
            ) : null}

            {recs.length ? (
              <Accordion
                title="Recognitions"
                count={recs.length}
                open={section === 'recognitions'}
                onToggle={() => setSection(section === 'recognitions' ? null : 'recognitions')}
                action={<Award className="h-3.5 w-3.5 text-amber-500" strokeWidth={2} aria-hidden="true" />}
              >
                {recs.map((recognition) => (
                  <div key={recognition.id} className="rounded-lg border border-gray-100 bg-gray-50 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-bold text-gray-700">{recognition.title}</p>
                      <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-bold', recognition.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500')}>{recognition.active ? 'Active' : 'Inactive'}</span>
                    </div>
                    <p className="mt-1 text-[10px] text-gray-500 italic">“{recognition.reason}”</p>
                  </div>
                ))}
              </Accordion>
            ) : null}
          </div>

          <div className="flex flex-col gap-2 lg:col-span-2">
            {isActive ? (
              deactivateId === employee.id ? (
                <div className="rounded-lg border border-red-200 bg-red-50 p-2.5">
                  <p className="text-[11px] font-semibold text-red-700">Deactivate {employee.firstName}?</p>
                  <div className="mt-2 flex gap-2">
                    <button type="button" onClick={() => { setNotice(`Employee ${employee.firstName} deactivated`); setDeactivateId(null) }} className="min-h-[36px] rounded-lg bg-red-600 px-3 text-[11px] font-bold text-white">Deactivate</button>
                    <button type="button" onClick={() => setDeactivateId(null)} className="text-[11px] font-bold text-gray-600">Cancel</button>
                  </div>
                </div>
              ) : (
                <button type="button" onClick={() => setDeactivateId(employee.id)} className="min-h-[40px] rounded-lg bg-red-600 text-[11px] font-bold text-white">Deactivate</button>
              )
            ) : (
              <button type="button" onClick={() => setNotice(`Employee ${employee.firstName} activated`)} className="min-h-[40px] rounded-lg bg-green-600 text-[11px] font-bold text-white">Activate</button>
            )}
            {createPatientId === employee.id ? (
              <div className="rounded-lg border border-orange-200 bg-orange-50 p-2.5">
                <p className="text-[11px] font-semibold text-orange-700">Create patient for {employee.firstName}?</p>
                <div className="mt-2 flex gap-2">
                  <button type="button" onClick={() => { setNotice(`Patient profile created for ${employee.firstName}`); setCreatePatientId(null) }} className="min-h-[36px] rounded-lg bg-orange-600 px-3 text-[11px] font-bold text-white">Create</button>
                  <button type="button" onClick={() => setCreatePatientId(null)} className="text-[11px] font-bold text-gray-600">Cancel</button>
                </div>
              </div>
            ) : (
              <button type="button" onClick={() => setCreatePatientId(employee.id)} className="min-h-[40px] rounded-lg border border-orange-200 bg-orange-50 text-[11px] font-bold text-orange-700">Create Patient</button>
            )}
            <button type="button" onClick={() => nav('employee', employee.id)} className="min-h-[40px] rounded-lg border border-blue-200 bg-blue-50 text-[11px] font-bold text-blue-700">View Profile</button>
            <button type="button" onClick={() => setModal('query')} className="min-h-[40px] rounded-lg border border-amber-200 bg-amber-50 text-[11px] font-bold text-amber-700">Issue Query</button>
            <button type="button" onClick={() => { setRecognitionEmployeeId(employee.id); setRecognitionOpen(true) }} className="min-h-[40px] rounded-lg border border-amber-200 bg-amber-50 text-[11px] font-bold text-amber-700">Recognise</button>
          </div>
        </div>
      </div>
    )
  }

  const deleteEmployee = records.find((employee) => employee.id === deleteId) ?? null

  return (
    <div className={cn('space-y-3 sm:space-y-6 p-4 sm:p-6 min-h-[100dvh] pb-24 md:pb-6', prod.font)}>
      {notice ? <HeldNotice text={notice} onDismiss={() => setNotice(null)} /> : null}

      <div className="flex flex-col gap-3 md:gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex w-full items-center gap-2 lg:max-w-md">
          <div className="relative min-w-0 flex-1">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" strokeWidth={2} aria-hidden="true" />
            <input
              type="text"
              value={search}
              onChange={(event) => changeFilter(() => setSearch(event.target.value))}
              placeholder="Search employees..."
              aria-label="Search employees"
              className="h-10 min-h-[40px] w-full rounded-xl border border-gray-200 bg-white pr-4 pl-10 text-sm shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 lg:h-11"
            />
          </div>
          <button type="button" onClick={() => setShowFilters((open) => !open)} title="Toggle filters" aria-label="Toggle filters" aria-expanded={showFilters} className="inline-flex h-11 min-h-[44px] w-11 min-w-[44px] items-center justify-center rounded-xl border border-gray-200 bg-white shadow-sm sm:hidden">
            <Settings2 className={cn('h-4 w-4', showFilters ? 'text-blue-600' : 'text-gray-400')} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className={cn('flex flex-col gap-3 lg:flex-row lg:items-center lg:w-auto lg:shrink-0', showFilters ? 'flex' : 'hidden sm:flex')}>
          <select
            value={departmentFilter}
            onChange={(event) => changeFilter(() => setDepartmentFilter(event.target.value))}
            title="Filter by department"
            aria-label="Filter by department"
            className="min-h-[36px] rounded-xl border border-transparent bg-gray-50/50 px-3 py-1.5 text-sm shadow-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
          >
            <option value="">All Departments</option>
            {DEPARTMENTS.map((department) => <option key={department.id} value={department.id}>{department.name}</option>)}
          </select>
          <div className="flex w-full items-center gap-1.5 overflow-x-auto">
            {STATUS_FILTERS.map((entry) => (
              <button
                key={entry.value}
                type="button"
                onClick={() => changeFilter(() => setStatusFilter(entry.value))}
                aria-pressed={statusFilter === entry.value}
                className={cn('min-h-[30px] flex-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap sm:flex-none', statusFilter === entry.value ? 'border-[#243062] bg-[#243062] text-white shadow-md' : 'border-gray-200 bg-white text-gray-600 hover:border-[#243062]/40')}
              >
                {entry.label}
              </button>
            ))}
          </div>
          <div className="flex flex-col lg:flex-row gap-2 w-full lg:w-auto lg:shrink-0">
            <button type="button" onClick={() => setRecognitionOpen(true)} className="flex items-center justify-center gap-1.5 px-3 py-2 min-h-[36px] rounded-full text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 hover:bg-amber-100 hover:border-amber-300 whitespace-nowrap transition-all w-full lg:w-auto">
              <Award className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> View Recognitions
            </button>
            <button type="button" onClick={() => setOrganizationOpen(true)} className="flex items-center justify-center gap-1.5 px-3 py-2 min-h-[36px] rounded-full text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 hover:border-indigo-300 whitespace-nowrap transition-all w-full lg:w-auto">
              <Building2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Manage Organization
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-[#e2e8f0] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[1660px] table-fixed">
            <thead className="sticky top-0 bg-[#f8fafc]">
              <tr>
                <th className="w-[50px] px-3 py-2"><span className="sr-only">Avatar</span></th>
                <th className="w-10 px-3 py-2 text-center text-[11px] font-semibold tracking-[0.04em] text-[#475569] uppercase">S/N</th>
                {[
                  ['First Name', 130],
                  ['Last Name', 130],
                  ['Email', 220],
                  ['Role', 150],
                  ['Department', 150],
                  ['Start Date', 100],
                  ['Status', 80],
                  ['Salary', 130],
                  ['Bank Name', 120],
                  ['Account No.', 140],
                  ['Login Access', 120],
                ].map(([heading, width]) => (
                  <th key={heading as string} scope="col" style={{ width: width as number }} className="px-3 py-2 text-left text-[11px] font-semibold tracking-[0.04em] text-[#475569] uppercase">{heading as string}</th>
                ))}
                <th className="w-[70px] px-3 py-2"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9]">
              {current === 1 && editingId === 'new' && draft ? (
                <tr className="border-l-[2.5px] border-blue-500 bg-[#f0f7ff]">
                  <td className="px-3 py-1.5 text-center text-[11px] text-gray-400">#</td>
                  <td className="px-3 py-1.5 text-center text-[11px] text-gray-400">#</td>
                  {renderEditingCells(0)}
                  <td className="px-3 py-1.5"><div className="flex items-center gap-2">{renderControls(draft, true)}</div></td>
                </tr>
              ) : null}
              {visible.map((employee, index) => {
                const active = editingId === employee.id && draft
                const isExpanded = expandedId === employee.id
                return (
                  <FragmentRow key={employee.id}>
                    <tr
                      onClick={() => toggleExpand(employee)}
                      className={cn('group hover:bg-[#f8fafc]', active ? 'border-l-[2.5px] border-blue-500 bg-[#f0f7ff]' : '', isExpanded ? 'bg-[#f8fafc]' : '')}
                    >
                      <td className="px-3 py-1.5 text-center">
                        <span className={cn('mx-auto flex h-6 w-6 items-center justify-center rounded-full text-[9px] font-bold', prod.avatar)}>
                          {employee.firstName.charAt(0)}{employee.lastName.charAt(0)}
                        </span>
                      </td>
                      <td className="px-3 py-1.5 text-center text-[11px] text-gray-400">{(current - 1) * EMPLOYEE_PAGE_SIZE + index + 1}</td>
                      {active ? renderEditingCells(index) : (
                        <>
                          <td className="px-3 py-1.5 text-gray-900">{employee.firstName}</td>
                          <td className="px-3 py-1.5 text-gray-900">{employee.lastName}</td>
                          <td className="px-3 py-1.5 text-gray-900">{employee.email}</td>
                          <td className="px-3 py-1.5 text-gray-900">{roleName(employee)}</td>
                          <td className="px-3 py-1.5 text-gray-900">{departmentName(employee)}</td>
                          <td className="px-3 py-1.5 whitespace-nowrap text-gray-900">{employee.startDate}</td>
                          <td className="px-3 py-1.5"><StatusBadge status={employee.status} /></td>
                          <td className="px-3 py-1.5"><MaskedValue value={employee.baseSalary} kind="salary" /></td>
                          <td className="px-3 py-1.5 text-gray-900">{employee.bankName}</td>
                          <td className="px-3 py-1.5"><MaskedValue value={employee.bankAccountNumber} kind="text" /></td>
                          <td className="px-3 py-1.5"><LoginBadge enabled={employee.loginEnabled} /></td>
                        </>
                      )}
                      <td className="px-3 py-1.5">
                        <div className={cn('flex items-center gap-2', !active ? 'opacity-50 transition-opacity group-hover:opacity-100' : '')} onClick={(event) => event.stopPropagation()}>
                          {active ? renderControls(employee) : renderIdleControls(employee)}
                        </div>
                      </td>
                    </tr>
                    {isExpanded && !active ? (
                      <tr><td colSpan={14}>{expandedPanel(employee)}</td></tr>
                    ) : null}
                  </FragmentRow>
                )
              })}
              {visible.length === 0 ? <tr><td colSpan={14} className="px-3 py-8 text-center text-xs text-gray-400">No employees found. Click 'Add New Employee' to get started.</td></tr> : null}
            </tbody>
          </table>
        </div>

        <div className="space-y-2 p-2 md:hidden">
          {visible.map((employee, index) => {
            const active = editingId === employee.id && draft
            return (
              <div key={employee.id} className={cn('space-y-2 rounded-xl border border-gray-200 bg-white p-3 shadow-sm', active ? 'ring-2 ring-blue-500' : '')}>
                <div className="flex items-center gap-2">
                  <span className={cn('flex h-8 w-8 items-center justify-center rounded-full text-[10px] font-bold', prod.avatar)}>{employee.firstName.charAt(0)}{employee.lastName.charAt(0)}</span>
                  <div>
                    <p className="text-xs font-bold text-gray-800">{employee.firstName} {employee.lastName}</p>
                    <p className="text-[10px] text-gray-400">#{(current - 1) * EMPLOYEE_PAGE_SIZE + index + 1} · {employee.identifier}</p>
                  </div>
                </div>
                {active ? (
                  <div className="grid grid-cols-1 gap-2">
                    <EditableCell label="First Name" value={draft.firstName} onChange={(value) => setDraft({ ...draft, firstName: value })} />
                    <EditableCell label="Last Name" value={draft.lastName} onChange={(value) => setDraft({ ...draft, lastName: value })} />
                    <EditableCell label="Email" type="email" value={draft.email} onChange={(value) => setDraft({ ...draft, email: value })} />
                    <EditableCell label="Start Date" type="date" value={draft.startDate} onChange={(value) => setDraft({ ...draft, startDate: value })} />
                  </div>
                ) : (
                  [
                    ['Email', employee.email],
                    ['Role', roleName(employee)],
                    ['Department', departmentName(employee)],
                    ['Start Date', employee.startDate],
                    ['Bank Name', employee.bankName],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-start gap-2">
                      <span className="w-1/3 shrink-0 text-[10px] font-bold tracking-wider text-gray-400 uppercase">{label}</span>
                      <span className="min-w-0 flex-1 text-right text-sm text-gray-800 break-words">{value}</span>
                    </div>
                  ))
                )}
                {!active ? (
                  <div className="flex items-center justify-between gap-2 border-t border-gray-100 pt-2">
                    <div className="flex items-center gap-2"><StatusBadge status={employee.status} /><LoginBadge enabled={employee.loginEnabled} /></div>
                    <button type="button" onClick={() => nav('employee', employee.id)} className="text-[11px] font-bold text-blue-700">View Profile</button>
                  </div>
                ) : null}
                <div className="flex min-h-[44px] items-center gap-2 border-t border-gray-100 pt-2">
                  {active ? (
                    <>
                      <button type="button" onClick={() => saveDraft(false)} className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 text-[13px] font-bold text-white"><Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" />Save</button>
                      <button type="button" onClick={cancelEdit} className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-gray-100 text-[13px] font-bold text-gray-600"><X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />Cancel</button>
                    </>
                  ) : (
                    <>
                      <button type="button" onClick={() => beginEdit(employee)} aria-label={`Edit ${employee.firstName}`} className="rounded-full p-3 text-blue-600 hover:bg-blue-50"><Pencil className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                      <button type="button" onClick={() => setDeleteId(employee.id)} aria-label={`Delete ${employee.firstName}`} className="rounded-full p-3 text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
                    </>
                  )}
                </div>
              </div>
            )
          })}
          {visible.length === 0 ? <p className="py-12 text-center text-xs text-gray-400">No employees found. Click 'Add New Employee' to get started.</p> : null}
          <button type="button" onClick={beginAdd} className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-dashed border-gray-300 text-xs font-bold text-blue-600"><Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />Add New Employee</button>
        </div>

        <EmployeePagination page={current} pages={pages} total={filtered.length} onPageChange={setPage} />
      </div>

      <div className="hidden px-3 py-2 md:block">
        <button type="button" onClick={beginAdd} className="inline-flex min-h-[36px] items-center gap-[5px] rounded px-2 text-xs font-medium text-blue-500 hover:bg-blue-50">
          <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Add New Employee
        </button>
      </div>

      {deleteEmployee ? (
        <div className="fixed inset-0 z-[70]">
          <button type="button" aria-label="Close confirmation" onClick={() => setDeleteId(null)} className="absolute inset-0 bg-black/50" />
          <div role="dialog" aria-modal="true" aria-label="Confirm Deletion" className="absolute inset-x-0 bottom-0 rounded-t-3xl bg-white p-5 shadow-2xl md:inset-0 md:m-auto md:h-fit md:max-w-lg md:rounded-2xl">
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-300 md:hidden" />
            <h3 className="text-lg font-bold tracking-tight text-gray-900 md:text-xl">Confirm Deletion</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">Are you sure you want to delete this record? This action cannot be undone.</p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button type="button" onClick={() => setDeleteId(null)} className="min-h-[44px] rounded-lg border border-gray-200 px-4 text-sm font-bold text-gray-600">Cancel</button>
              <button type="button" onClick={() => { setNotice(`Deleting employee ${deleteEmployee.firstName}`); setDeleteId(null) }} className="min-h-[44px] rounded-lg bg-red-600 px-4 text-sm font-bold text-white hover:bg-red-700">Delete</button>
            </div>
          </div>
        </div>
      ) : null}

      {modal === 'leave' && modalEmployee ? (
        <div className="fixed inset-0 z-[70] flex min-h-screen items-center justify-center bg-black/50 p-4">
          <div role="dialog" aria-modal="true" aria-label="Apply for Leave" className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
            <div className="space-y-5 p-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Apply for Leave</h3>
                <p className="mt-0.5 text-xs text-gray-500">On behalf of {modalEmployee.firstName} {modalEmployee.lastName}</p>
              </div>
              <label className="block">
                <span className="mb-1 block text-[11px] font-bold text-gray-600">Leave Type</span>
                <select value={leaveType} onChange={(event) => setLeaveType(event.target.value)} className="h-11 w-full rounded-xl border border-gray-200 px-3 text-sm">
                  {LEAVE_TYPES.map((entry) => <option key={entry.id} value={entry.id}>{entry.name} ({entry.defaultDays} days)</option>)}
                </select>
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block"><span className="mb-1 block text-[11px] font-bold text-gray-600">Start Date</span><input type="date" value={leaveStart} onChange={(event) => setLeaveStart(event.target.value)} className="h-11 w-full rounded-xl border border-gray-200 px-3 text-sm" /></label>
                <label className="block"><span className="mb-1 block text-[11px] font-bold text-gray-600">End Date</span><input type="date" value={leaveEnd} onChange={(event) => setLeaveEnd(event.target.value)} className="h-11 w-full rounded-xl border border-gray-200 px-3 text-sm" /></label>
              </div>
              {leaveStart && leaveEnd ? <p className="text-[11px] font-semibold text-blue-700">Total: {Math.max(1, Math.ceil((new Date(leaveEnd).getTime() - new Date(leaveStart).getTime()) / 86400000) + 1)} day(s)</p> : null}
              <label className="block">
                <span className="mb-1 block text-[11px] font-bold text-gray-600">Reason for Leave</span>
                <textarea value={leaveReason} onChange={(event) => setLeaveReason(event.target.value)} placeholder="Briefly describe the reason for leave..." rows={3} className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm" />
              </label>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setModal(null)} className="min-h-[44px] rounded-xl border border-gray-200 px-4 text-sm font-bold text-gray-600">Cancel</button>
                <button type="button" onClick={() => { setNotice(`Leave application submitted for ${modalEmployee.firstName}`); setModal(null) }} className="min-h-[44px] rounded-xl bg-blue-600 px-4 text-sm font-bold text-white">Submit Application</button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {modal === 'query' && modalEmployee ? (
        <div className="fixed inset-0 z-[70] flex min-h-screen items-center justify-center bg-black/50 p-4">
          <div role="dialog" aria-modal="true" aria-label="Issue Query" className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
            <div className="space-y-5 p-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Issue Query</h3>
                <p className="mt-0.5 text-xs text-gray-500">To {modalEmployee.firstName} {modalEmployee.lastName}</p>
              </div>
              <label className="block">
                <span className="mb-1 block text-[11px] font-bold text-gray-600">Query Title</span>
                <input type="text" value={queryTitle} onChange={(event) => setQueryTitle(event.target.value)} placeholder="e.g. Attendance irregularity" className="h-11 w-full rounded-xl border border-gray-200 px-3 text-sm" />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block"><span className="mb-1 block text-[11px] font-bold text-gray-600">Category</span><select value={queryCategory} onChange={(event) => setQueryCategory(event.target.value)} className="h-11 w-full rounded-xl border border-gray-200 px-3 text-sm">{QUERY_CATEGORIES.map((entry) => <option key={entry.value} value={entry.value}>{entry.label}</option>)}</select></label>
                <label className="block"><span className="mb-1 block text-[11px] font-bold text-gray-600">Priority</span><select value={queryPriority} onChange={(event) => setQueryPriority(event.target.value)} className="h-11 w-full rounded-xl border border-gray-200 px-3 text-sm">{QUERY_PRIORITIES.map((entry) => <option key={entry.value} value={entry.value}>{entry.label}</option>)}</select></label>
              </div>
              <label className="block">
                <span className="mb-1 block text-[11px] font-bold text-gray-600">Description</span>
                <textarea value={queryDescription} onChange={(event) => setQueryDescription(event.target.value)} placeholder="Provide details about the query..." rows={3} className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm" />
              </label>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setModal(null)} className="min-h-[44px] rounded-xl border border-gray-200 px-4 text-sm font-bold text-gray-600">Cancel</button>
                <button type="button" onClick={() => { setNotice(`Query issued to ${modalEmployee.firstName} ${modalEmployee.lastName}`); setModal(null) }} className="min-h-[44px] rounded-xl bg-amber-600 px-4 text-sm font-bold text-white">Issue Query</button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <OrganizationDrawer open={organizationOpen} onClose={() => setOrganizationOpen(false)} onNotice={setNotice} />
      <RecognitionDrawer
        open={recognitionOpen}
        onClose={() => { setRecognitionOpen(false); setRecognitionEmployeeId(undefined) }}
        onNotice={setNotice}
        initialEmployeeId={recognitionEmployeeId}
      />
    </div>
  )
}

function FragmentRow({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
