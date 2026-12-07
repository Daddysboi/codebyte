/* Fixture for the preview's My Profile screen. Field names, statuses and enum
   values follow the shipped Southward profile pages. Every VALUE is synthetic —
   no person, account or document here belongs to a real facility record
   (AGENTS.md rule 8, NDPA 2023). */

export const PROFILE_HELD_NOTICE = 'This is outside this preview. Nothing was saved and no profile record changed.'

export type MyProfile = {
  firstName: string
  lastName: string
  displayName: string
  email: string
  phone: string
  department: string | null
  role: string | null
  dateOfBirth: string | null
  bankName: string | null
  bankAccountNumber: string | null
  salary: number | null
  paymentFrequency: string | null
}

export type ProfileLeaveType = {
  id: string
  name: string
  code: string
  defaultDays: number
  unpaid?: boolean
}

export type ProfileLeaveBalance = {
  leaveTypeName: string
  allocatedDays: number
  usedDays: number
  remainingDays: number
}

export type ProfileLeaveStatus = 'Approved' | 'Pending' | 'Rejected'

export type ProfileLeaveRequest = {
  id: string
  type: string
  leaveTypeName?: string
  startDate: string
  endDate: string
  reason: string
  status: ProfileLeaveStatus
  rejectionComment?: string
}

export type ProfileQueryStatus =
  | 'OPEN'
  | 'PENDING_EMPLOYEE'
  | 'PENDING_HR'
  | 'CLOSED'
  | 'WARNING'
  | 'ESCALATED'

export type ProfileQueryMessage = {
  id: string
  author: string
  at: string
  message: string
}

export type ProfileQuery = {
  id: string
  title: string
  category: string
  status: ProfileQueryStatus
  description: string
  resolutionNote?: string
  createdAt: string
  conversation: ProfileQueryMessage[]
}

export type ProfileRecognition = {
  id: string
  award: string
  title: string
  caption: string
  reason: string
  perks: string[]
  active: boolean
  startDate: string
  endDate?: string
  identifier: string
}

export type ProfileDocument = {
  id: string
  name: string
  uploadedAt: string
}

const DATE_FORMAT = new Intl.DateTimeFormat('en-NG', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

function dateParts(value: string) {
  const date = new Date(`${value}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) return null
  const parts = DATE_FORMAT.formatToParts(date)
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((entry) => entry.type === type)?.value ?? ''
  return { day: part('day'), month: part('month'), year: part('year') }
}

export function formatProfileDate(value: string | null | undefined): string {
  if (!value) return 'Not Set'
  const parts = dateParts(value)
  if (!parts) return 'Not Set'
  return `${parts.day} ${parts.month} ${parts.year}`
}

export function calculateDays(startDate: string, endDate: string): number {
  const from = Date.parse(`${startDate}T00:00:00Z`)
  const to = Date.parse(`${endDate}T00:00:00Z`)
  if (!Number.isFinite(from) || !Number.isFinite(to) || to < from) return 0
  return Math.round((to - from) / 86400000) + 1
}

export function formatLeaveRange(startDate: string, endDate: string): string {
  const from = dateParts(startDate)
  const to = dateParts(endDate)
  if (!from || !to) return `${formatProfileDate(startDate)} – ${formatProfileDate(endDate)}`
  if (from.month === to.month && from.year === to.year) {
    return `${from.day} – ${to.day} ${to.month} ${to.year}`
  }
  return `${from.day} ${from.month} ${from.year} – ${to.day} ${to.month} ${to.year}`
}

export const LEAVE_STATUS_LABEL: Record<ProfileLeaveStatus, string> = {
  Approved: 'Approved',
  Pending: 'Pending',
  Rejected: 'Rejected',
}

export function leaveStatusLabel(status: string): string {
  return LEAVE_STATUS_LABEL[status as ProfileLeaveStatus] ?? 'Pending'
}

export const QUERY_STATUS_LABEL: Record<ProfileQueryStatus, string> = {
  OPEN: 'OPEN',
  PENDING_EMPLOYEE: 'PENDING EMPLOYEE',
  PENDING_HR: 'PENDING HR',
  CLOSED: 'CLOSED',
  WARNING: 'WARNING',
  ESCALATED: 'ESCALATED',
}

export function queryStatusLabel(status: string): string {
  return QUERY_STATUS_LABEL[status as ProfileQueryStatus] ?? status.replace(/_/g, ' ')
}

export const AWARD_LABEL: Record<string, string> = {
  EMPLOYEE_OF_THE_WEEK: 'Employee of the Week',
  STAR_PERFORMER: 'Star Performer',
  SPECIAL_RECOGNITION: 'Special Recognition',
  BIRTHDAY: 'Birthday',
  PROMOTION: 'Promotion',
}

export function recognitionAwardLabel(award: string): string {
  return AWARD_LABEL[award] ?? 'Recognition'
}

export const myProfile: MyProfile = {
  firstName: 'Temitope',
  lastName: 'Adeyemi',
  displayName: 'Dr. T. Adeyemi',
  email: 't.adeyemi@demo.example',
  phone: '+234 802 000 4186',
  department: 'Internal Medicine',
  role: 'Consultant Physician',
  dateOfBirth: '1984-06-14',
  bankName: 'Zenith Bank',
  bankAccountNumber: '0123456789',
  salary: 785000,
  paymentFrequency: 'Monthly',
}

export const profileLeaveTypes: ProfileLeaveType[] = [
  { id: 'leave-1', name: 'Annual Leave', code: 'ANNUAL', defaultDays: 20 },
  { id: 'leave-2', name: 'Sick Leave', code: 'SICK', defaultDays: 10 },
  { id: 'leave-3', name: 'Compassionate Leave', code: 'COMPASSIONATE', defaultDays: 5 },
  { id: 'leave-4', name: 'Maternity Leave', code: 'MATERNITY', defaultDays: 12 },
  { id: 'leave-5', name: 'Leave Without Pay', code: 'UNPAID', defaultDays: 0, unpaid: true },
]

export const profileLeaveBalances: ProfileLeaveBalance[] = [
  { leaveTypeName: 'Annual Leave', allocatedDays: 20, usedDays: 5, remainingDays: 15 },
  { leaveTypeName: 'Sick Leave', allocatedDays: 10, usedDays: 2, remainingDays: 8 },
  { leaveTypeName: 'Compassionate Leave', allocatedDays: 5, usedDays: 5, remainingDays: 0 },
  { leaveTypeName: 'Maternity Leave', allocatedDays: 12, usedDays: 3, remainingDays: 9 },
]

export const profileLeaveRequests: ProfileLeaveRequest[] = [
  {
    id: 'plr-1',
    type: 'Annual Leave',
    leaveTypeName: 'Annual Leave',
    startDate: '2026-12-14',
    endDate: '2026-12-18',
    reason: 'Family commitment in Ibadan',
    status: 'Pending',
  },
  {
    id: 'plr-2',
    type: 'Annual Leave',
    leaveTypeName: 'Annual Leave',
    startDate: '2026-08-01',
    endDate: '2026-08-05',
    reason: 'Annual rest and family time',
    status: 'Approved',
  },
  {
    id: 'plr-3',
    type: 'Sick Leave',
    leaveTypeName: 'Sick Leave',
    startDate: '2026-08-28',
    endDate: '2026-09-02',
    reason: 'Recovery after a minor procedure',
    status: 'Approved',
  },
  {
    id: 'plr-4',
    type: 'Compassionate Leave',
    leaveTypeName: 'Compassionate Leave',
    startDate: '2026-05-04',
    endDate: '2026-05-06',
    reason: 'Bereavement and family obligations',
    status: 'Rejected',
    rejectionComment: 'Supporting document was not attached.',
  },
]

export const profileQueries: ProfileQuery[] = [
  {
    id: 'pq-1',
    title: 'Shift roster clarification',
    category: 'GENERAL',
    status: 'OPEN',
    description: 'Please confirm which weekend rota applies to the internal medicine cover this month.',
    createdAt: '2026-11-18',
    conversation: [
      { id: 'pqm-1', author: 'Temitope Adeyemi', at: '2026-11-16', message: 'The two rotas show different weekend cover.' },
      { id: 'pqm-2', author: 'HR', at: '2026-11-18', message: 'We are checking the published rota and will confirm shortly.' },
    ],
  },
  {
    id: 'pq-2',
    title: 'Payroll bank detail review',
    category: 'FINANCE',
    status: 'PENDING_EMPLOYEE',
    description: 'Kindly verify the last four digits of the account number on the October payslip.',
    createdAt: '2026-11-10',
    conversation: [
      { id: 'pqm-3', author: 'HR', at: '2026-11-08', message: 'Can you confirm the account ending 6789 is still active?' },
    ],
  },
  {
    id: 'pq-3',
    title: 'Conference attendance approval',
    category: 'GENERAL',
    status: 'CLOSED',
    description: 'Request for approval to attend the annual clinical updates conference.',
    resolutionNote: 'Approved and closed, registration was processed by the training office.',
    createdAt: '2026-09-22',
    conversation: [
      { id: 'pqm-4', author: 'Temitope Adeyemi', at: '2026-09-18', message: 'The conference agenda is attached for review.' },
      { id: 'pqm-5', author: 'HR', at: '2026-09-22', message: 'Approval has been recorded. Thank you.' },
    ],
  },
  {
    id: 'pq-4',
    title: 'Late timesheet submission',
    category: 'ATTENDANCE',
    status: 'WARNING',
    description: 'The timesheet for the first week of September was submitted after the deadline.',
    resolutionNote: 'Formal reminder issued; no further action required.',
    createdAt: '2026-09-12',
    conversation: [
      { id: 'pqm-6', author: 'HR', at: '2026-09-12', message: 'Please submit timesheets by the Friday close of business.' },
    ],
  },
  {
    id: 'pq-5',
    title: 'Escalated leave overlap',
    category: 'LEAVE',
    status: 'ESCALATED',
    description: 'Two leave applications overlapped with the departmental cover plan.',
    createdAt: '2026-07-29',
    conversation: [
      { id: 'pqm-7', author: 'HR', at: '2026-07-24', message: 'The cover plan shows both requests in the same week.' },
      { id: 'pqm-8', author: 'Temitope Adeyemi', at: '2026-07-29', message: 'I have withdrawn the second request.' },
    ],
  },
]

export const profileRecognitions: ProfileRecognition[] = [
  {
    id: 'pr-1',
    award: 'EMPLOYEE_OF_THE_WEEK',
    title: 'Consultant of the week',
    caption: 'Steady hands where it matters most.',
    reason: 'Covered a busy consultant rota and kept every ward round on schedule.',
    perks: ['Certificate', 'Priority parking'],
    active: true,
    startDate: '2026-03-02',
    endDate: '2026-03-08',
    identifier: 'REC-0007',
  },
  {
    id: 'pr-2',
    award: 'STAR_PERFORMER',
    title: 'Outstanding clinical documentation',
    caption: 'A clear record is better care.',
    reason: 'Maintained complete consultation notes across a high-volume outpatient week.',
    perks: ['Gift voucher'],
    active: false,
    startDate: '2026-06-15',
    identifier: 'REC-0018',
  },
  {
    id: 'pr-3',
    award: 'SPECIAL_RECOGNITION',
    title: 'Departmental teaching contribution',
    caption: 'Knowledge shared is knowledge kept.',
    reason: 'Prepared and delivered two case discussions for the junior clinical team.',
    perks: ['Certificate'],
    active: true,
    startDate: '2026-10-05',
    endDate: '2026-10-05',
    identifier: 'REC-0031',
  },
]

export const profileDocuments: ProfileDocument[] = [
  { id: 'pdoc-1', name: 'Professional licence.pdf', uploadedAt: '2026-01-14' },
  { id: 'pdoc-2', name: 'Employment contract.doc', uploadedAt: '2026-01-16' },
  { id: 'pdoc-3', name: 'Passport photograph.png', uploadedAt: '2026-02-03' },
]
