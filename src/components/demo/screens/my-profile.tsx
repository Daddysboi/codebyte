'use client'

import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from 'react'
import {
  Calendar,
  Camera,
  Check,
  CheckCircle,
  ChevronDown,
  Clock,
  Landmark,
  Leaf,
  Loader2,
  Mail,
  MessageSquare,
  Pencil,
  Plus,
  Upload,
  User,
  X,
  XCircle,
  type LucideIcon,
} from 'lucide-react'
import { InitialsAvatar } from '@/components/emr/data-table'
import { MaskedValue } from '@/components/demo/screens/employees'
import { ApplyLeaveModal, DocumentsModal } from '@/components/demo/screens/profile-modals'
import { Pill, prod } from '@/components/demo/ui'
import { cn } from '@/lib/utils'
import {
  PROFILE_HELD_NOTICE,
  calculateDays,
  formatLeaveRange,
  formatProfileDate,
  leaveStatusLabel,
  myProfile,
  profileDocuments,
  profileLeaveBalances,
  profileLeaveRequests,
  profileLeaveTypes,
  profileQueries,
  profileRecognitions,
  queryStatusLabel,
  recognitionAwardLabel,
  type ProfileDocument,
  type ProfileQuery,
} from '@/lib/data/demo-my-profile'

const cardClass = cn('rounded-2xl border bg-white shadow-sm', prod.line, prod.font)
const labelClass = cn('mb-1 block text-[10px] font-bold tracking-wider uppercase', prod.faint)
const inputClass =
  'min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 outline-none transition-colors focus:border-[#243062]'

function HeldNotice({ text, onDismiss }: { text: string; onDismiss: () => void }) {
  return (
    <div
      role="status"
      className={cn('flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-[11px] leading-relaxed text-slate-600 shadow-lg', prod.font)}
    >
      <span className="min-w-0 flex-1">{text}</span>
      <button
        type="button"
        onClick={onDismiss}
        className="shrink-0 font-bold text-[#243062] hover:underline"
      >
        Dismiss
      </button>
    </div>
  )
}

function CardHeading({
  icon: Icon,
  title,
  action,
}: {
  icon: LucideIcon
  title: string
  action?: ReactNode
}) {
  return (
    <div className={cn('flex items-center justify-between gap-2 border-b px-4 py-3', prod.line)}>
      <div className="flex min-w-0 items-center gap-2">
        <span className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-lg', prod.pill.navy)}>
          <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </span>
        <h2 className={cn('truncate text-[13px] font-bold', prod.ink)}>{title}</h2>
      </div>
      {action}
    </div>
  )
}

function EditToggle({
  editing,
  editLabel,
  saveLabel,
  onEdit,
  onSave,
}: {
  editing: boolean
  editLabel: string
  saveLabel: string
  onEdit: () => void
  onSave: () => void
}) {
  return editing ? (
    <button
      type="button"
      onClick={onSave}
      aria-label={saveLabel}
      title={saveLabel}
      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-emerald-600 hover:bg-emerald-50"
    >
      <Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
    </button>
  ) : (
    <button
      type="button"
      onClick={onEdit}
      aria-label={editLabel}
      title={editLabel}
      className={cn('inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg hover:bg-slate-100', prod.faint)}
    >
      <Pencil className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
    </button>
  )
}

function ProfileField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <p className={labelClass}>{label}</p>
      <div className={cn('truncate text-xs font-semibold', prod.ink)}>{children}</div>
    </div>
  )
}

function LeaveStatusBadge({ status }: { status: string }) {
  const tone = status === 'Approved' ? 'green' : status === 'Rejected' ? 'red' : 'amber'
  const Icon = status === 'Approved' ? CheckCircle : status === 'Rejected' ? XCircle : Clock
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold whitespace-nowrap', prod.pill[tone])}>
      <Icon className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
      {leaveStatusLabel(status)}
    </span>
  )
}

function QueryStatusBadge({ status }: { status: string }) {
  const tone = status === 'CLOSED' ? 'green' : status === 'ESCALATED' ? 'red' : 'amber'
  return <Pill tone={tone}>{queryStatusLabel(status)}</Pill>
}

function Accordion({
  icon: Icon,
  title,
  subtitle,
  count,
  open,
  onToggle,
  children,
}: {
  icon: LucideIcon
  title: string
  subtitle: string
  count: number
  open: boolean
  onToggle: () => void
  children: ReactNode
}) {
  return (
    <section className={cardClass}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center gap-2 px-3 py-1.5 text-left"
      >
        <span className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-lg', prod.pill.amber)}>
          <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className={cn('block truncate text-[13px] font-bold', prod.ink)}>{title}</span>
          <span className={cn('block truncate text-[10px]', prod.faint)}>{subtitle}</span>
        </span>
        <Pill tone="amber">{count}</Pill>
        <ChevronDown
          className={cn('h-4 w-4 shrink-0 transition-transform', open && 'rotate-180', prod.faint)}
          strokeWidth={2}
          aria-hidden="true"
        />
      </button>
      {open ? <div className={cn('border-t px-4 py-4', prod.hair)}>{children}</div> : null}
    </section>
  )
}

export function MyProfileScreen() {
  const [notice, setNotice] = useState('')
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null)
  const [signaturePreview, setSignaturePreview] = useState<string | null>(null)
  const [documents, setDocuments] = useState<ProfileDocument[]>([...profileDocuments])
  const [leaveModalOpen, setLeaveModalOpen] = useState(false)
  const [documentsModalOpen, setDocumentsModalOpen] = useState(false)
  const [personalEditing, setPersonalEditing] = useState(false)
  const [personalDraft, setPersonalDraft] = useState({
    firstName: myProfile.firstName,
    lastName: myProfile.lastName,
  })
  const [dateOfBirth, setDateOfBirth] = useState(myProfile.dateOfBirth ?? '')
  const [financialEditing, setFinancialEditing] = useState(false)
  const [bankDraft, setBankDraft] = useState({
    bankName: myProfile.bankName ?? '',
    bankAccountNumber: myProfile.bankAccountNumber ?? '',
  })
  const [queriesOpen, setQueriesOpen] = useState(true)
  const [recognitionsOpen, setRecognitionsOpen] = useState(true)
  const [queriesLoading, setQueriesLoading] = useState(true)
  const [replies, setReplies] = useState<Record<string, string>>({})
  const avatarInputRef = useRef<HTMLInputElement>(null)
  const signatureInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    return () => {
      if (avatarPreview) URL.revokeObjectURL(avatarPreview)
    }
  }, [avatarPreview])

  useEffect(() => {
    const timer = window.setTimeout(() => setQueriesLoading(false), 400)
    return () => window.clearTimeout(timer)
  }, [])

  const notify = (message: string) => setNotice(`${message} ${PROFILE_HELD_NOTICE}`)

  const onAvatarFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) {
      notify('Please upload an image file for your profile picture.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      notify('Profile picture must be less than 5MB.')
      return
    }
    setAvatarPreview(URL.createObjectURL(file))
    notify('Profile picture updated!')
  }

  const onSignatureFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) {
      notify('Please upload an image file for your signature.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      notify('Signature file must be less than 5MB.')
      return
    }
    setSignaturePreview(URL.createObjectURL(file))
    notify('Signature updated successfully!')
  }

  const openLeaveModal = () => {
    if (profileLeaveRequests.some((request) => request.status === 'Pending')) {
      notify('You have a pending leave request. Please wait for approval or rejection before applying again.')
      return
    }
    setLeaveModalOpen(true)
  }

  const uploadDocument = (file: File) => {
    setDocuments((current) => [
      { id: `local-${Date.now()}`, name: file.name, uploadedAt: new Date().toISOString().slice(0, 10) },
      ...current,
    ])
    notify(`Document "${file.name}" uploaded successfully.`)
  }

  const deleteDocument = (id: string) => {
    setDocuments((current) => current.filter((document) => document.id !== id))
    notify('Document removed.')
  }

  const canReply = (status: ProfileQuery['status']) => status === 'OPEN' || status === 'PENDING_EMPLOYEE'

  const sendReply = (query: ProfileQuery) => {
    const message = (replies[query.id] ?? '').trim()
    if (!message || !canReply(query.status)) return
    setReplies((current) => ({ ...current, [query.id]: '' }))
    notify('Response submitted')
  }

  const hasBalances = profileLeaveBalances.length > 0
  const hasRequests = profileLeaveRequests.length > 0

  return (
    <div className={cn('mx-auto max-w-7xl p-4 pb-28 md:pb-6', prod.font)}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
        <aside className="sticky top-6 hidden w-56 shrink-0 lg:block xl:w-64">
          <div className="space-y-4">
            <section className={cn(cardClass, 'p-4 text-center')}>
              <div className="relative mx-auto w-fit">
                <InitialsAvatar
                  name={myProfile.displayName}
                  imageUrl={avatarPreview ?? '/avatars/face-1.svg'}
                  size={80}
                />
                <button
                  type="button"
                  onClick={() => avatarInputRef.current?.click()}
                  aria-label="Change profile picture"
                  className="absolute -right-2 -bottom-2 inline-flex h-8 w-8 items-center justify-center rounded-lg border-2 border-white bg-[#243062] text-white shadow-sm"
                >
                  <Camera className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </button>
                <input
                  ref={avatarInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={onAvatarFile}
                />
              </div>
              <p className={cn('mt-3 truncate text-sm font-bold', prod.ink)}>{myProfile.displayName}</p>
              <p className={cn('mt-1 flex items-center justify-center gap-1 truncate text-[10px]', prod.faint)}>
                <Mail className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span className="truncate" title={myProfile.email}>{myProfile.email}</span>
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                <span className={cn('truncate rounded-full px-2 py-0.5 text-[10px] font-bold', prod.pill.blue)}>
                  {myProfile.department || 'Unassigned'}
                </span>
                <span className={cn('truncate rounded-full border px-2 py-0.5 text-[10px] font-semibold', prod.line, prod.body)}>
                  {myProfile.role || 'Staff'}
                </span>
              </div>
            </section>

            <section className={cardClass}>
              <div className={cn('flex items-center justify-between gap-2 border-b px-4 py-3', prod.line)}>
                <h2 className={cn('text-[13px] font-bold', prod.ink)}>Signature</h2>
                <button
                  type="button"
                  onClick={() => signatureInputRef.current?.click()}
                  aria-label="Upload signature"
                  className={cn('inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg hover:bg-slate-100', prod.body)}
                >
                  <Upload className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
              <div className="p-4">
                <input
                  ref={signatureInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={onSignatureFile}
                />
                {signaturePreview ? (
                  <div className={cn('relative overflow-hidden rounded-xl border border-dashed', prod.line, prod.panel)}>
                    <img src={signaturePreview} alt="Signature preview" className="h-20 w-full object-contain" />
                    <button
                      type="button"
                      onClick={() => {
                        if (signaturePreview) URL.revokeObjectURL(signaturePreview)
                        setSignaturePreview(null)
                      }}
                      aria-label="Clear signature preview"
                      className="absolute top-1 right-1 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg bg-white/90 text-slate-500 hover:bg-white"
                    >
                      <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <div className="flex h-20 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50">
                    <p className={cn('text-[10px] font-semibold', prod.faint)}>No signature</p>
                    <button
                      type="button"
                      onClick={() => signatureInputRef.current?.click()}
                      className={cn('rounded-lg border bg-white px-2.5 py-1 text-[11px] font-bold', prod.line, prod.navy)}
                    >
                      Upload
                    </button>
                  </div>
                )}
              </div>
            </section>

            <section className={cardClass}>
              <div className={cn('border-b px-4 py-3', prod.line)}>
                <h2 className={cn('text-[13px] font-bold', prod.ink)}>Documents</h2>
              </div>
              <div className="space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className={cn('text-[11px] font-semibold', prod.body)}>Total Files</span>
                  <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-bold', prod.pill.slate)}>
                    {documents.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDocumentsModalOpen(true)}
                  className="w-full rounded-lg bg-black px-3 py-1.5 text-[11px] font-bold text-white hover:bg-slate-900"
                >
                  Manage Documents
                </button>
              </div>
            </section>
          </div>
        </aside>

        <div className="min-w-0 flex-1 space-y-4">
          <section className={cardClass}>
            <CardHeading
              icon={User}
              title="Personal Information"
              action={
                <EditToggle
                  editing={personalEditing}
                  editLabel="Edit personal information"
                  saveLabel="Save personal information"
                  onEdit={() => setPersonalEditing(true)}
                  onSave={() => {
                    setPersonalEditing(false)
                    notify('Profile updated successfully!')
                  }}
                />
              }
            />
            <div className="grid grid-cols-2 gap-4 px-4 py-4 md:grid-cols-4 sm:px-5">
              <ProfileField label="First Name">
                {personalEditing ? (
                  <input
                    type="text"
                    name="firstName"
                    aria-label="First Name"
                    value={personalDraft.firstName}
                    onChange={(event) => setPersonalDraft((current) => ({ ...current, firstName: event.target.value }))}
                    className={inputClass}
                  />
                ) : (
                  personalDraft.firstName
                )}
              </ProfileField>
              <ProfileField label="Last Name">
                {personalEditing ? (
                  <input
                    type="text"
                    name="lastName"
                    aria-label="Last Name"
                    value={personalDraft.lastName}
                    onChange={(event) => setPersonalDraft((current) => ({ ...current, lastName: event.target.value }))}
                    className={inputClass}
                  />
                ) : (
                  personalDraft.lastName
                )}
              </ProfileField>
              <ProfileField label="Email">
                <span title={myProfile.email}>{myProfile.email}</span>
              </ProfileField>
              <ProfileField label="Department">{myProfile.department || 'N/A'}</ProfileField>
              <ProfileField label="Date of Birth">
                {personalEditing ? (
                  <input
                    type="date"
                    name="dateOfBirth"
                    aria-label="Date of Birth"
                    value={dateOfBirth}
                    onChange={(event) => setDateOfBirth(event.target.value)}
                    className={inputClass}
                  />
                ) : dateOfBirth ? formatProfileDate(dateOfBirth) : 'Not Set'}
              </ProfileField>
            </div>
          </section>

          <section className={cardClass}>
            <CardHeading
              icon={Landmark}
              title="Financial Details"
              action={
                <EditToggle
                  editing={financialEditing}
                  editLabel="Edit financial details"
                  saveLabel="Save financial details"
                  onEdit={() => setFinancialEditing(true)}
                  onSave={() => {
                    setFinancialEditing(false)
                    notify('Profile updated successfully!')
                  }}
                />
              }
            />
            <div className="grid grid-cols-2 gap-4 px-4 py-4 md:grid-cols-4 sm:px-5">
              <div className="min-w-0">
                <p className={labelClass}>Bank Name</p>
                {financialEditing ? (
                  <input
                    type="text"
                    name="bankName"
                    aria-label="Bank Name"
                    value={bankDraft.bankName}
                    onChange={(event) => setBankDraft((current) => ({ ...current, bankName: event.target.value }))}
                    className={inputClass}
                  />
                ) : (
                  <div className={cn('truncate text-xs font-semibold', prod.ink)}>{bankDraft.bankName || 'Not Set'}</div>
                )}
              </div>
              <div className="min-w-0">
                <p className={labelClass}>Account Number</p>
                {financialEditing ? (
                  <input
                    type="text"
                    name="bankAccountNumber"
                    aria-label="Account Number"
                    value={bankDraft.bankAccountNumber}
                    onChange={(event) => setBankDraft((current) => ({ ...current, bankAccountNumber: event.target.value }))}
                    className={inputClass}
                  />
                ) : (
                  <div className={cn('truncate text-xs font-semibold', prod.ink)}>
                    <MaskedValue value={bankDraft.bankAccountNumber || null} kind="text" />
                  </div>
                )}
              </div>
              <ProfileField label="Salary">
                <MaskedValue value={myProfile.salary} kind="salary" />
              </ProfileField>
              <ProfileField label="Payment">
                {myProfile.paymentFrequency ? myProfile.paymentFrequency.toLowerCase() : 'Monthly'}
              </ProfileField>
            </div>
          </section>

          <section className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <h2 className={cn('flex items-center gap-2 text-sm font-bold', prod.ink)}>
                <Calendar className="h-4 w-4 text-[#243062]" strokeWidth={2} aria-hidden="true" />
                Leave (2026)
              </h2>
              <button
                type="button"
                onClick={openLeaveModal}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#243062] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#1b254c]"
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                Apply
              </button>
            </div>

            {hasBalances ? (
              <>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                  {profileLeaveBalances.map((balance) => (
                    <div
                      key={balance.leaveTypeName}
                      className={cn(
                        'rounded-2xl border p-3',
                        balance.remainingDays > 0 ? 'border-emerald-200 bg-emerald-50' : 'border-slate-200 bg-slate-50',
                      )}
                    >
                      <p className="truncate text-[11px] font-bold text-slate-700">{balance.leaveTypeName}</p>
                      <p className="mt-1 text-sm font-bold text-slate-900">
                        {balance.remainingDays} / {balance.allocatedDays}
                      </p>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                        <div
                          className="h-1.5 rounded-full bg-[#243062]"
                          style={{ width: `${balance.allocatedDays ? Math.min(100, (balance.usedDays / balance.allocatedDays) * 100) : 0}%` }}
                        />
                      </div>
                      <p className="mt-1 text-[10px] text-slate-500">{balance.usedDays} used</p>
                    </div>
                  ))}
                </div>

                <div className={cardClass}>
                  <p className={cn('border-b px-4 py-3 text-xs font-bold', prod.line, prod.ink)}>Recent Requests</p>
                  <div className={cn('divide-y', prod.divide)}>
                    {profileLeaveRequests.map((request) => {
                      const dotClass = request.status === 'Approved'
                        ? 'bg-emerald-500'
                        : request.status === 'Rejected'
                          ? 'bg-red-500'
                          : 'bg-amber-500'
                      return (
                        <div key={request.id} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex min-w-0 items-start gap-2.5">
                            <span className={cn('mt-1 h-2 w-2 shrink-0 rounded-full', dotClass)} aria-hidden="true" />
                            <div className="min-w-0">
                              <p className={cn('text-xs font-bold', prod.ink)}>{request.leaveTypeName || request.type}</p>
                              <p className={cn('mt-0.5 text-[10px]', prod.faint)}>
                                {formatLeaveRange(request.startDate, request.endDate)} · {calculateDays(request.startDate, request.endDate)}d
                              </p>
                              <p title={request.reason} className={cn('mt-1 truncate text-[11px] italic', prod.body)}>
                                &quot;{request.reason}&quot;
                              </p>
                              {request.status === 'Rejected' && request.rejectionComment ? (
                                <p className="mt-1 text-[10px] font-semibold text-red-600">Rejection: {request.rejectionComment}</p>
                              ) : null}
                            </div>
                          </div>
                          <LeaveStatusBadge status={request.status} />
                        </div>
                      )
                    })}
                  </div>
                </div>
              </>
            ) : !hasRequests ? (
              <div className={cn('flex flex-col items-center justify-center rounded-2xl border px-4 py-10 text-center', prod.line)}>
                <Leaf className="h-6 w-6 text-slate-300" strokeWidth={2} aria-hidden="true" />
                <p className={cn('mt-2 text-xs font-bold', prod.ink)}>No leave records</p>
                <p className={cn('mt-1 text-[11px]', prod.faint)}>Click &quot;Apply&quot; to submit your first request.</p>
              </div>
            ) : null}
          </section>

          {profileQueries.length ? (
            <Accordion
              icon={MessageSquare}
              title="My Queries"
              subtitle="View and respond to queries issued to you"
              count={profileQueries.length}
              open={queriesOpen}
              onToggle={() => setQueriesOpen((open) => !open)}
            >
              {queriesLoading ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="h-5 w-5 animate-spin text-slate-400" aria-hidden="true" />
                </div>
              ) : (
                <div className="space-y-3">
                  {profileQueries.map((query) => (
                    <div key={query.id} className={cn('rounded-xl border p-3', prod.line, prod.panel)}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className={cn('min-w-0 text-xs font-bold', prod.ink)}>{query.title}</p>
                        <div className="flex items-center gap-2">
                          <QueryStatusBadge status={query.status} />
                          <span className={cn('text-[10px] whitespace-nowrap', prod.faint)}>{formatProfileDate(query.createdAt)}</span>
                        </div>
                      </div>
                      <div className="mt-3 space-y-3">
                        <div>
                          <p className={labelClass}>Description</p>
                          <p className={cn('text-[11px] leading-relaxed', prod.body)}>{query.description}</p>
                        </div>
                        {query.resolutionNote ? (
                          <div className="rounded-xl border border-emerald-100 bg-emerald-50 px-3 py-2">
                            <p className="text-[10px] font-bold text-emerald-800">Resolution</p>
                            <p className="mt-0.5 text-[11px] leading-relaxed text-emerald-700">{query.resolutionNote}</p>
                          </div>
                        ) : null}
                        <div>
                          <p className={labelClass}>Conversation</p>
                          <div className="space-y-2">
                            {query.conversation.map((message) => (
                              <p key={message.id} className={cn('text-[11px] leading-relaxed', prod.body)}>
                                {message.message} · <span className="font-semibold">{message.author}</span> · {formatProfileDate(message.at)}
                              </p>
                            ))}
                          </div>
                        </div>
                        {canReply(query.status) ? (
                          <div className="flex flex-col gap-2 sm:flex-row">
                            <input
                              type="text"
                              value={replies[query.id] ?? ''}
                              onChange={(event) => setReplies((current) => ({ ...current, [query.id]: event.target.value }))}
                              placeholder="Type your response..."
                              aria-label={`Reply to ${query.title}`}
                              className={inputClass}
                            />
                            <button
                              type="button"
                              onClick={() => sendReply(query)}
                              disabled={!(replies[query.id] ?? '').trim()}
                              className="shrink-0 rounded-lg bg-amber-500 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              Send
                            </button>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Accordion>
          ) : null}

          <Accordion
            icon={CheckCircle}
            title="My Recognitions"
            subtitle="Recognitions you have earned"
            count={profileRecognitions.length}
            open={recognitionsOpen}
            onToggle={() => setRecognitionsOpen((open) => !open)}
          >
            {profileRecognitions.length ? (
              <div className="space-y-3">
                {profileRecognitions.map((recognition) => (
                  <div key={recognition.id} className={cn('rounded-xl border p-3', prod.line, prod.panel)}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Pill tone={recognition.active ? 'green' : 'slate'}>
                        {recognitionAwardLabel(recognition.award)}
                      </Pill>
                      <Pill tone={recognition.active ? 'green' : 'slate'}>
                        {recognition.active ? 'Active' : 'Inactive'}
                      </Pill>
                    </div>
                    <p className={cn('mt-2 text-xs font-bold', prod.ink)}>{recognition.title}</p>
                    <p className={cn('mt-0.5 text-[11px]', prod.faint)}>{recognition.caption}</p>
                    <p className={cn('mt-2 text-[11px] italic leading-relaxed', prod.body)}>&quot;{recognition.reason}&quot;</p>
                    {recognition.perks.length ? (
                      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                        {recognition.perks.map((perk) => (
                          <span key={perk} className={cn('inline-flex items-center gap-1 text-[10px] font-semibold', prod.body)}>
                            <Check className="h-3 w-3 text-emerald-600" strokeWidth={2} aria-hidden="true" />
                            {perk}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    <p className={cn('mt-2 text-[10px]', prod.faint)}>
                      {recognition.endDate
                        ? `${formatProfileDate(recognition.startDate)} → ${formatProfileDate(recognition.endDate)}`
                        : formatProfileDate(recognition.startDate)}
                      {' · '}{recognition.identifier}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className={cn('text-center text-xs font-semibold', prod.faint)}>No recognitions yet</p>
            )}
          </Accordion>
        </div>
      </div>

      {notice ? (
        <div className="pointer-events-auto fixed inset-x-4 bottom-24 z-[120] lg:right-6 lg:bottom-20 lg:left-auto lg:w-[420px]">
          <HeldNotice text={notice} onDismiss={() => setNotice('')} />
        </div>
      ) : null}

      <ApplyLeaveModal
        open={leaveModalOpen}
        pending={profileLeaveRequests.some((request) => request.status === 'Pending')}
        leaveTypes={profileLeaveTypes}
        balances={profileLeaveBalances}
        onClose={() => setLeaveModalOpen(false)}
        onNotice={notify}
      />
      <DocumentsModal
        open={documentsModalOpen}
        documents={documents}
        onClose={() => setDocumentsModalOpen(false)}
        onUpload={uploadDocument}
        onDelete={deleteDocument}
        onNotice={notify}
      />
    </div>
  )
}
