'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Building2,
  Check,
  ChevronDown,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react'
import { prod } from '@/components/demo/ui'
import { cn } from '@/lib/utils'
import {
  AWARD_LABEL,
  DEPARTMENTS,
  ROLES,
  employees,
  permissions,
  recognitions,
  type Recognition,
} from '@/lib/data/demo-employees'

type DrawerProps = {
  open: boolean
  onClose: () => void
  onNotice: (text: string) => void
}

function useEscape(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])
}

function DrawerShell({
  open,
  onClose,
  title,
  subtitle,
  children,
  accent,
}: DrawerProps & { title: string; subtitle: string; children: React.ReactNode; accent: string }) {
  useEscape(open, onClose)
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[65]">
      <button type="button" aria-label="Close drawer" onClick={onClose} className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <aside role="dialog" aria-modal="true" aria-label={title} className="absolute inset-y-0 right-0 flex h-full w-full flex-col bg-white shadow-2xl sm:w-[560px]">
        <div className={cn('border-b border-gray-100 px-6 pt-5 pb-4', accent)}>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-lg font-bold text-gray-900">{title}</h2>
              <p className="mt-0.5 text-[11px] text-gray-500">{subtitle}</p>
            </div>
            <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
              <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
      </aside>
    </div>
  )
}

type OrgTab = 'departments' | 'roles' | 'permissions'

export function OrganizationDrawer({ open, onClose, onNotice }: DrawerProps) {
  const [tab, setTab] = useState<OrgTab>('departments')
  const [search, setSearch] = useState('')
  const [form, setForm] = useState<{ name: string; description: string; departmentId: string } | null>(null)
  const [selectedRole, setSelectedRole] = useState(ROLES[0].id)
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>(['perm-1', 'perm-3', 'perm-5', 'perm-18', 'perm-20', 'perm-24'])
  const [permissionSearch, setPermissionSearch] = useState('')
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  const filteredDepartments = DEPARTMENTS.filter((department) =>
    department.name.toLowerCase().includes(search.trim().toLowerCase()),
  )
  const filteredRoles = ROLES.filter((role) =>
    role.name.toLowerCase().replace(/_/g, ' ').includes(search.trim().toLowerCase()),
  )
  const groups = useMemo(() => {
    const filtered = permissions.filter((permission) =>
      permission.name.toLowerCase().includes(permissionSearch.trim().toLowerCase()),
    )
    const byCategory = new Map<string, typeof permissions>()
    filtered.forEach((permission) => {
      const category = permission.name.split('_')[1] ?? 'GENERAL'
      const list = byCategory.get(category) ?? []
      list.push(permission)
      byCategory.set(category, list)
    })
    return Array.from(byCategory.entries())
  }, [permissionSearch])

  const subtitle =
    tab === 'permissions'
      ? selectedRole
        ? `Permissions: ${ROLES.find((role) => role.id === selectedRole)?.name.replace(/_/g, ' ')}`
        : 'Select a role to manage permissions'
      : form
        ? tab === 'departments' ? 'Add new department' : 'Add new role'
        : `${DEPARTMENTS.length} departments · ${ROLES.length} roles`

  const tabs: { value: OrgTab; label: string; className: string }[] = [
    { value: 'departments', label: 'Departments', className: 'text-blue-700 bg-blue-50 border-blue-200' },
    { value: 'roles', label: 'Roles', className: 'text-purple-700 bg-purple-50 border-purple-200' },
    { value: 'permissions', label: 'Permissions', className: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
  ]

  const togglePermission = (id: string) =>
    setSelectedPermissions((current) =>
      current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id],
    )

  return (
    <DrawerShell open={open} onClose={onClose} title="Organization" subtitle={subtitle} accent="bg-gradient-to-r from-indigo-50/50 via-white to-white" onNotice={onNotice}>
      <div className="flex gap-1.5 border-b border-gray-100 px-4 pt-3">
        {tabs.map((entry) => (
          <button
            key={entry.value}
            type="button"
            onClick={() => { setTab(entry.value); setForm(null); setSearch('') }}
            aria-current={tab === entry.value ? 'page' : undefined}
            className={cn(
              'flex items-center gap-1.5 rounded-t-xl border px-4 py-2.5 text-xs font-bold',
              tab === entry.value ? entry.className : 'border-transparent text-gray-500 hover:text-gray-700',
            )}
          >
            {entry.label}
          </button>
        ))}
      </div>

      {tab === 'permissions' ? (
        <div className="flex min-h-[460px]">
          <div className="w-48 shrink-0 border-r border-gray-100 p-3">
            <p className="px-1 pb-2 text-[10px] font-bold tracking-wider text-gray-400 uppercase">Select role</p>
            <div className="space-y-0.5">
              {ROLES.map((role) => (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setSelectedRole(role.id)}
                  className={cn('block w-full rounded-lg px-2 py-1.5 text-left text-[11px] font-semibold', selectedRole === role.id ? 'bg-emerald-50 text-emerald-700' : 'text-gray-600 hover:bg-gray-50')}
                >
                  {role.name.replace(/_/g, ' ')}
                </button>
              ))}
            </div>
          </div>
          <div className="min-w-0 flex-1 p-3">
            <div className="relative mb-3">
              <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" strokeWidth={2} aria-hidden="true" />
              <input
                type="text"
                value={permissionSearch}
                onChange={(event) => setPermissionSearch(event.target.value)}
                placeholder="Search permissions..."
                aria-label="Search permissions"
                className="h-10 w-full rounded-xl border border-gray-200 pr-3 pl-9 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <div className="space-y-3">
              {groups.map(([category, list]) => {
                const all = list.every((permission) => selectedPermissions.includes(permission.id))
                return (
                  <div key={category} className="rounded-xl border border-gray-100">
                    <label className="flex items-center gap-2 border-b border-gray-100 px-3 py-2">
                      <input
                        type="checkbox"
                        aria-label={`Toggle all ${category} permissions`}
                        checked={all}
                        onChange={() =>
                          setSelectedPermissions((current) =>
                            all
                              ? current.filter((id) => !list.some((permission) => permission.id === id))
                              : Array.from(new Set([...current, ...list.map((permission) => permission.id)])),
                          )
                        }
                        className="h-3.5 w-3.5 accent-emerald-600"
                      />
                      <span className="text-[10px] font-bold tracking-wider text-gray-500 uppercase">{category}</span>
                    </label>
                    <div className="max-h-44 overflow-y-auto p-2">
                      {list.map((permission) => (
                        <label key={permission.id} className={cn('flex cursor-pointer items-start gap-2 rounded-lg px-2 py-1.5', selectedPermissions.includes(permission.id) ? 'bg-emerald-50/70 text-emerald-800' : 'text-gray-700')}>
                          <input type="checkbox" checked={selectedPermissions.includes(permission.id)} onChange={() => togglePermission(permission.id)} className="mt-0.5 h-3.5 w-3.5 accent-emerald-600" />
                          <span>
                            <span className="block text-[11px] font-semibold">{permission.name}</span>
                            <span className="block text-[10px] text-gray-400">{permission.description}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                )
              })}
              {groups.length === 0 ? <p className="py-8 text-center text-xs text-gray-400">No permissions match your search.</p> : null}
            </div>
          </div>
        </div>
      ) : (
        <>
          {form ? (
            <div className={cn('space-y-3 border-b border-gray-100 px-6 py-4', tab === 'departments' ? 'bg-blue-50/30' : 'bg-purple-50/30')}>
              <label className="block">
                <span className="mb-1 block text-[11px] font-bold text-gray-600">Name *</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  placeholder={tab === 'departments' ? 'e.g. Radiology' : 'e.g. WARD_MANAGER'}
                  aria-label={tab === 'departments' ? 'Department name' : 'Role name'}
                  className="h-11 w-full rounded-xl border border-gray-200 px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
                {tab === 'roles' ? <span className="mt-1 block text-[10px] text-gray-400">Role names are stored UPPERCASE with underscores</span> : null}
              </label>
              <label className="block">
                <span className="mb-1 block text-[11px] font-bold text-gray-600">Description</span>
                <input type="text" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="Optional description" aria-label="Description" className="h-11 w-full rounded-xl border border-gray-200 px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
              </label>
              {tab === 'roles' ? (
                <label className="block">
                  <span className="mb-1 block text-[11px] font-bold text-gray-600">Department</span>
                  <select value={form.departmentId} onChange={(event) => setForm({ ...form, departmentId: event.target.value })} aria-label="Department" className="h-11 w-full rounded-xl border border-gray-200 px-3 text-sm">
                    {DEPARTMENTS.map((department) => <option key={department.id} value={department.id}>{department.name}</option>)}
                  </select>
                  <span className="mt-1 block text-[10px] text-gray-400">Employees with this role will inherit this department</span>
                </label>
              ) : null}
              <div className="flex gap-2">
                <button type="button" onClick={() => { onNotice(tab === 'departments' ? 'Creating department' : 'Creating role'); setForm(null) }} className="min-h-[44px] flex-1 rounded-xl bg-[#243062] px-4 text-xs font-bold text-white">
                  Create
                </button>
                <button type="button" onClick={() => setForm(null)} className="min-h-[44px] rounded-xl border border-gray-200 px-4 text-xs font-bold text-gray-600">Cancel</button>
              </div>
            </div>
          ) : null}

          <div className="flex items-center gap-2 px-6 py-3">
            <div className="relative flex-1">
              <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" strokeWidth={2} aria-hidden="true" />
              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={tab === 'departments' ? 'Search departments...' : 'Search roles...'}
                aria-label={tab === 'departments' ? 'Search departments' : 'Search roles'}
                className="h-10 w-full rounded-xl border border-gray-200 pr-3 pl-9 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <button type="button" onClick={() => setForm({ name: '', description: '', departmentId: DEPARTMENTS[0].id })} className="inline-flex min-h-[40px] items-center gap-1 rounded-xl bg-gray-900 px-3 text-xs font-bold text-white">
              <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Add
            </button>
          </div>

          <div className="space-y-1.5 px-4 pb-6">
            {tab === 'departments'
              ? filteredDepartments.map((department) => (
                  <div key={department.id} className="rounded-xl border border-gray-100 bg-white px-3 py-2.5 hover:border-blue-200">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-gray-800">{department.name}</p>
                        <p className="mt-0.5 text-[11px] text-gray-400">{department.description}</p>
                      </div>
                      <div className="flex gap-1">
                        <button type="button" onClick={() => onNotice('Editing department')} aria-label={`Edit ${department.name}`} className="rounded-lg p-1.5 text-blue-600 hover:bg-blue-50"><Pencil className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
                        <button type="button" onClick={() => setConfirmDelete(department.id)} aria-label={`Delete ${department.name}`} className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"><Trash2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
                      </div>
                    </div>
                    {confirmDelete === department.id ? (
                      <div className="mt-2 flex items-center gap-2 border-t border-gray-100 pt-2 text-[11px]">
                        <span className="text-gray-500">Delete this department?</span>
                        <button type="button" onClick={() => { onNotice('Deleting department'); setConfirmDelete(null) }} className="font-bold text-red-600">Yes</button>
                        <button type="button" onClick={() => setConfirmDelete(null)} className="font-bold text-gray-500">No</button>
                      </div>
                    ) : null}
                  </div>
                ))
              : filteredRoles.map((role) => (
                  <div key={role.id} className="rounded-xl border border-gray-100 bg-white px-3 py-2.5 hover:border-purple-200">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-gray-800">{role.name.replace(/_/g, ' ')}</p>
                        <p className="mt-0.5 text-[11px] text-gray-400">
                          {role.departmentId ? (
                            <span className="text-blue-600">{DEPARTMENTS.find((department) => department.id === role.departmentId)?.name}</span>
                          ) : (
                            <span className="text-amber-600">No department</span>
                          )}
                        </p>
                      </div>
                      <div className="flex gap-1">
                        <button type="button" onClick={() => onNotice('Editing role')} aria-label={`Edit ${role.name}`} className="rounded-lg p-1.5 text-purple-600 hover:bg-purple-50"><Pencil className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
                        <button type="button" onClick={() => setConfirmDelete(role.id)} aria-label={`Delete ${role.name}`} className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"><Trash2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
                      </div>
                    </div>
                    {confirmDelete === role.id ? (
                      <div className="mt-2 flex items-center gap-2 border-t border-gray-100 pt-2 text-[11px]">
                        <span className="text-gray-500">Delete this role?</span>
                        <button type="button" onClick={() => { onNotice('Deleting role'); setConfirmDelete(null) }} className="font-bold text-red-600">Yes</button>
                        <button type="button" onClick={() => setConfirmDelete(null)} className="font-bold text-gray-500">No</button>
                      </div>
                    ) : null}
                  </div>
                ))}
            {(tab === 'departments' ? filteredDepartments : filteredRoles).length === 0 ? (
              <p className="py-8 text-center text-xs text-gray-400">
                {search ? `No ${tab} match your search.` : `No ${tab} yet.`}
              </p>
            ) : null}
          </div>
        </>
      )}

      {tab === 'permissions' ? (
        <div className={cn('flex items-center justify-between gap-3 border-t border-gray-100 bg-emerald-50/50 px-4 py-3', selectedPermissions.length === 0 ? 'hidden' : '')}>
          <span className="text-[11px] font-semibold text-emerald-800">{selectedPermissions.length} permissions selected</span>
          <div className="flex gap-2">
            <button type="button" onClick={() => setSelectedPermissions([])} className="min-h-[36px] rounded-lg border border-gray-200 px-3 text-[11px] font-bold text-gray-600">Discard</button>
            <button type="button" onClick={() => onNotice('Saving permissions')} className="min-h-[36px] rounded-lg bg-emerald-600 px-3 text-[11px] font-bold text-white">Save</button>
          </div>
        </div>
      ) : null}
    </DrawerShell>
  )
}

type RecTab = 'give' | 'history'

export function RecognitionDrawer({
  open,
  onClose,
  onNotice,
  initialEmployeeId,
}: DrawerProps & { initialEmployeeId?: string }) {
  const [tab, setTab] = useState<RecTab>(initialEmployeeId ? 'give' : 'history')
  const [employeeId, setEmployeeId] = useState(initialEmployeeId ?? employees[0].id)
  const [employeeSearch, setEmployeeSearch] = useState('')
  const [award, setAward] = useState('EMPLOYEE_OF_THE_WEEK')
  const [title, setTitle] = useState('')
  const [caption, setCaption] = useState('')
  const [reason, setReason] = useState('')
  const [perks, setPerks] = useState('')
  const [active, setActive] = useState(true)
  const [confirmRemove, setConfirmRemove] = useState<string | null>(null)

  useEffect(() => {
    if (open && initialEmployeeId) {
      setTab('give')
      setEmployeeId(initialEmployeeId)
    }
  }, [open, initialEmployeeId])

  const filteredEmployees = employees.filter((employee) =>
    `${employee.firstName} ${employee.lastName} ${employee.email} ${employee.identifier}`
      .toLowerCase()
      .includes(employeeSearch.trim().toLowerCase()),
  )
  const activeRecognitions = recognitions.filter((recognition) => recognition.active)
  const awards = Object.keys(AWARD_LABEL)

  return (
    <DrawerShell
      open={open}
      onClose={onClose}
      title="Employee Recognition"
      subtitle={tab === 'give' ? 'Give recognition & perks' : 'Current & past recognitions'}
      accent="bg-gradient-to-r from-amber-50 via-white to-white"
      onNotice={onNotice}
    >
      <div className="px-6 pt-4">
        <div className="flex gap-1 rounded-xl bg-gray-100 p-1">
          <button
            type="button"
            onClick={() => setTab('give')}
            aria-current={tab === 'give' ? 'page' : undefined}
            className={cn('flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-bold transition-colors', tab === 'give' ? 'bg-white text-amber-700 shadow-sm' : 'text-gray-500 hover:text-gray-700')}
          >
            <Star className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Give
          </button>
          <button
            type="button"
            onClick={() => setTab('history')}
            aria-current={tab === 'history' ? 'page' : undefined}
            className={cn('flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-bold transition-colors', tab === 'history' ? 'bg-white text-amber-700 shadow-sm' : 'text-gray-500 hover:text-gray-700')}
          >
            <Users className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> History ({recognitions.length})
          </button>
        </div>
      </div>

      {tab === 'give' ? (
        <div className="space-y-4 p-6">
          <div>
            <p className="mb-1 text-[11px] font-bold text-gray-600">Recognise</p>
            <div className="rounded-xl border border-gray-200 p-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className={cn('flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-bold', prod.avatar)}>
                    {employees.find((employee) => employee.id === employeeId)?.firstName.charAt(0)}
                    {employees.find((employee) => employee.id === employeeId)?.lastName.charAt(0)}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-gray-800">
                      {employees.find((employee) => employee.id === employeeId)?.firstName}{' '}
                      {employees.find((employee) => employee.id === employeeId)?.lastName}
                    </p>
                    <p className="text-[10px] text-gray-400">{employees.find((employee) => employee.id === employeeId)?.identifier}</p>
                  </div>
                </div>
                <button type="button" onClick={() => setEmployeeSearch((value) => value ? '' : ' ')} className="text-[11px] font-bold text-amber-700">Change</button>
              </div>
              {employeeSearch ? (
                <div className="mt-3 border-t border-gray-100 pt-3">
                  <input
                    type="text"
                    value={employeeSearch.trim()}
                    onChange={(event) => setEmployeeSearch(event.target.value)}
                    placeholder="Search by name, email, or employee ID..."
                    aria-label="Search staff"
                    className="h-10 w-full rounded-xl border border-gray-200 px-3 text-xs outline-none focus:border-amber-500"
                  />
                  <div className="mt-2 max-h-40 overflow-y-auto">
                    {filteredEmployees.length ? filteredEmployees.map((employee) => (
                      <button
                        key={employee.id}
                        type="button"
                        onClick={() => { setEmployeeId(employee.id); setEmployeeSearch('') }}
                        className="block w-full rounded-lg px-2 py-1.5 text-left text-[11px] text-gray-700 hover:bg-amber-50"
                      >
                        {employee.firstName} {employee.lastName} · {employee.identifier}
                      </button>
                    )) : <p className="py-3 text-center text-[11px] text-gray-400">No matching staff found.</p>}
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          <div>
            <p className="mb-1 text-[11px] font-bold text-gray-600">Award Type</p>
            <div className="grid grid-cols-3 gap-2">
              {awards.map((entry) => (
                <button
                  key={entry}
                  type="button"
                  onClick={() => setAward(entry)}
                  aria-pressed={award === entry}
                  className={cn('min-h-[44px] rounded-xl border px-2 text-[10px] font-bold', award === entry ? 'border-amber-400 bg-amber-50 text-amber-800' : 'border-gray-200 text-gray-600 hover:border-amber-200')}
                >
                  {AWARD_LABEL[entry]}
                </button>
              ))}
            </div>
          </div>

          <label className="block">
            <span className="mb-1 block text-[11px] font-bold text-gray-600">Title *</span>
            <input type="text" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Employee of the Week — NICU" className="h-11 w-full rounded-xl border border-gray-200 px-3 text-xs outline-none focus:border-amber-500" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[11px] font-bold text-gray-600">Caption</span>
            <input type="text" value={caption} onChange={(event) => setCaption(event.target.value)} placeholder="Short praise line shown on the banner" className="h-11 w-full rounded-xl border border-gray-200 px-3 text-xs outline-none focus:border-amber-500" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[11px] font-bold text-gray-600">What they did</span>
            <textarea value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Describe the reason for the recognition..." rows={3} className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs outline-none focus:border-amber-500" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[11px] font-bold text-gray-600">Perks / Yardstick</span>
            <input type="text" value={perks} onChange={(event) => setPerks(event.target.value)} placeholder="e.g. Priority parking, gift voucher, extra break" className="h-11 w-full rounded-xl border border-gray-200 px-3 text-xs outline-none focus:border-amber-500" />
          </label>

          <div className="rounded-xl border border-dashed border-gray-200 p-3">
            <p className="text-[11px] font-bold text-gray-600">Recognition Photo (optional — falls back to profile pic)</p>
            <button type="button" onClick={() => onNotice('Uploading recognition photo')} className="mt-2 inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-gray-200 px-3 text-[11px] font-bold text-gray-600">
              <Upload className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Upload photo
            </button>
          </div>

          {award === 'BIRTHDAY' ? (
            <label className="block">
              <span className="mb-1 block text-[11px] font-bold text-gray-600">Birthday Date</span>
              <input type="date" className="h-11 w-full rounded-xl border border-gray-200 px-3 text-xs" />
              <span className="mt-1 block text-[10px] text-gray-400">A birthday runs for the single day you pick — no end date needed.</span>
            </label>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <label className="block"><span className="mb-1 block text-[11px] font-bold text-gray-600">Start Date</span><input type="date" className="h-11 w-full rounded-xl border border-gray-200 px-3 text-xs" /></label>
              <label className="block"><span className="mb-1 block text-[11px] font-bold text-gray-600">End Date</span><input type="date" className="h-11 w-full rounded-xl border border-gray-200 px-3 text-xs" /></label>
            </div>
          )}

          <label className="flex cursor-pointer items-start gap-2 rounded-xl border border-gray-100 bg-gray-50/60 p-3">
            <input type="checkbox" checked={active} onChange={(event) => setActive(event.target.checked)} className="mt-0.5 h-3.5 w-3.5 accent-amber-600" />
            <span className="text-[11px] text-gray-700">{active ? 'Active now (shows on staff login)' : "Draft (won't show yet)"}</span>
          </label>

          <button
            type="button"
            onClick={() => {
              if (!title.trim()) { onNotice('Give the recognition a title.'); return }
              onNotice('Publishing recognition')
            }}
            className="min-h-[44px] w-full rounded-xl bg-amber-600 text-xs font-bold text-white hover:bg-amber-700"
          >
            Publish Recognition
          </button>
        </div>
      ) : (
        <div className="space-y-4 p-5">
          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-bold tracking-wider text-amber-800 uppercase">Currently active</p>
              <button type="button" onClick={() => setTab('give')} className="rounded-full border border-amber-200 bg-white px-3 py-1 text-[10px] font-bold text-amber-700">Give</button>
            </div>
            {activeRecognitions.length ? activeRecognitions.slice(0, 2).map((recognition) => (
              <p key={recognition.id} className="mt-2 text-xs font-semibold text-gray-800">{recognition.title}</p>
            )) : <p className="mt-2 text-[11px] text-gray-500">No recognition is showing right now. Be the one to celebrate someone.</p>}
          </div>

          {recognitions.map((recognition) => (
            <div key={recognition.id} className="rounded-xl border border-gray-100 bg-white p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold tracking-wider text-amber-700 uppercase">{AWARD_LABEL[recognition.award]}</p>
                  <p className="mt-1 text-xs font-bold text-gray-800">{recognition.title}</p>
                  <p className="mt-0.5 text-[10px] text-gray-500">
                    {(() => {
                      const employee = employees.find((entry) => entry.id === recognition.employeeId)
                      const department = DEPARTMENTS.find((entry) => entry.id === employee?.departmentId)
                      return `${employee?.firstName} ${employee?.lastName} · ${department?.name ?? 'No department'}`
                    })()}
                  </p>
                </div>
                <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-bold', recognition.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500')}>
                  {recognition.active ? 'Active' : 'Inactive'}
                </span>
              </div>
              <p className="mt-2 text-[10px] text-gray-400">{recognition.period} · {recognition.identifier}</p>
              <p className="mt-2 text-[11px] text-gray-600 italic">“{recognition.reason}”</p>
              {recognition.perks.length ? <p className="mt-1 text-[10px] text-gray-500">Perks: {recognition.perks.join(', ')}</p> : null}
              <div className="mt-2 flex items-center justify-end gap-2 border-t border-gray-100 pt-2">
                <button type="button" onClick={() => onNotice('Editing recognition')} aria-label={`Edit ${recognition.title}`} className="rounded-lg p-1.5 text-blue-600 hover:bg-blue-50"><Pencil className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
                <button type="button" onClick={() => setConfirmRemove(recognition.id)} aria-label={`Remove ${recognition.title}`} className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"><Trash2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /></button>
              </div>
              {confirmRemove === recognition.id ? (
                <div className="mt-2 rounded-lg border border-red-100 bg-red-50 p-2.5">
                  <p className="text-[11px] font-semibold text-red-700">Remove this recognition?</p>
                  <div className="mt-2 flex gap-2">
                    <button type="button" onClick={() => { onNotice('Recognition removed.'); setConfirmRemove(null) }} className="min-h-[36px] rounded-lg bg-red-600 px-3 text-[11px] font-bold text-white">Yes, remove</button>
                    <button type="button" onClick={() => setConfirmRemove(null)} className="min-h-[36px] rounded-lg border border-gray-200 px-3 text-[11px] font-bold text-gray-600">Cancel</button>
                  </div>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </DrawerShell>
  )
}

export function RecognitionAccordionCard({ recognition }: { recognition: Recognition }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <button type="button" onClick={() => setOpen((value) => !value)} className="flex w-full items-center justify-between px-5 py-3 hover:bg-gray-50/50">
        <span className="text-xs font-bold tracking-wider text-gray-400 uppercase">Recognitions</span>
        {open ? <ChevronDown className="h-3 w-3 text-gray-400 rotate-180" aria-hidden="true" /> : <ChevronDown className="h-3 w-3 text-gray-400" aria-hidden="true" />}
      </button>
      {open ? (
        <div className="border-t border-gray-100 px-5 pb-4">
          <div className="mt-3 flex items-center gap-2">
            <Check className="h-3.5 w-3.5 text-amber-600" strokeWidth={2} aria-hidden="true" />
            <span className="text-[11px] font-semibold text-gray-700">{recognition.title}</span>
          </div>
          <p className="mt-1 text-[10px] text-gray-400">{AWARD_LABEL[recognition.award]} · {recognition.period}</p>
        </div>
      ) : null}
    </div>
  )
}

export function OrganizationIcon() {
  return <Building2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
}
