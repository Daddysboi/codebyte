/* Employee book for the preview's HR screens. Field names, statuses and enum
   values follow the shipped Southward pages. Every VALUE is synthetic, no
   employee, address or account here belongs to a real facility record
   (AGENTS.md rule 8, NDPA 2023). */

export type EmployeeStatus = 'ACTIVE' | 'INACTIVE'

export type Department = { id: string; name: string; description: string }
export type Role = { id: string; name: string; departmentId: string }

export type Employee = {
  id: string
  identifier: string
  firstName: string
  lastName: string
  email: string
  roleId: string
  departmentId: string
  startDate: string
  status: EmployeeStatus
  baseSalary: number | null
  bankName: string
  bankAccountNumber: string
  loginEnabled: boolean
}

export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected'
export type LeaveRequest = {
  id: string
  employeeId: string
  type: string
  startDate: string
  endDate: string
  reason: string
  status: LeaveStatus
}

export type EmployeeDocument = {
  id: string
  employeeId: string
  name: string
  uploadedAt: string
}

export type Permission = { id: string; name: string; description: string }

export type QueryStatus = 'OPEN' | 'PENDING_HR' | 'CLOSED' | 'WARNING' | 'ESCALATED'
export type EmployeeQuery = {
  id: string
  employeeId: string
  title: string
  category: string
  priority: string
  status: QueryStatus
  description: string
  resolutionNote?: string
}

export type Recognition = {
  id: string
  employeeId: string
  award: string
  title: string
  caption: string
  reason: string
  perks: string[]
  active: boolean
  period: string
  identifier: string
}

export type LeaveBalance = {
  leaveTypeName: string
  allocatedDays: number
  usedDays: number
  remainingDays: number
}

export const DEPARTMENTS: Department[] = [
  { id: 'dept-1', name: 'Radiology', description: 'Diagnostic imaging and reporting' },
  { id: 'dept-2', name: 'Nursing', description: 'Inpatient and ward nursing teams' },
  { id: 'dept-3', name: 'Pharmacy', description: 'Dispensing and medicines management' },
  { id: 'dept-4', name: 'Administration', description: 'Front office and records' },
  { id: 'dept-5', name: 'Laboratory', description: 'Diagnostic laboratory services' },
  { id: 'dept-6', name: 'Finance', description: 'Billing and accounts' },
  { id: 'dept-7', name: 'Security', description: 'Gate and facility security' },
  { id: 'dept-8', name: 'Human Resources', description: 'People operations' },
  { id: 'dept-9', name: 'Maintenance', description: 'Facility upkeep and engineering' },
]

export const ROLES: Role[] = [
  { id: 'role-1', name: 'RADIOLOGIST', departmentId: 'dept-1' },
  { id: 'role-2', name: 'ICU_NURSE', departmentId: 'dept-2' },
  { id: 'role-3', name: 'WARD_NURSE', departmentId: 'dept-2' },
  { id: 'role-4', name: 'PHARMACIST', departmentId: 'dept-3' },
  { id: 'role-5', name: 'RECEPTIONIST', departmentId: 'dept-4' },
  { id: 'role-6', name: 'LAB_TECHNICIAN', departmentId: 'dept-5' },
  { id: 'role-7', name: 'ACCOUNTANT', departmentId: 'dept-6' },
  { id: 'role-8', name: 'SECURITY_OFFICER', departmentId: 'dept-7' },
  { id: 'role-9', name: 'HR_OFFICER', departmentId: 'dept-8' },
  { id: 'role-10', name: 'MAINTENANCE_TECH', departmentId: 'dept-9' },
  { id: 'role-11', name: 'DEPARTMENT_HEAD', departmentId: 'dept-2' },
  { id: 'role-12', name: 'STORE_OFFICER', departmentId: 'dept-4' },
]

type EmployeeSeed = Pick<
  Employee,
  | 'firstName'
  | 'lastName'
  | 'roleId'
  | 'departmentId'
  | 'startDate'
  | 'status'
  | 'baseSalary'
  | 'bankName'
  | 'bankAccountNumber'
  | 'loginEnabled'
>

const EMPLOYEE_SEEDS: EmployeeSeed[] = [
  { firstName: 'Amara', lastName: 'Okafor', roleId: 'role-11', departmentId: 'dept-2', startDate: '2021-03-15', status: 'ACTIVE', baseSalary: 485000, bankName: 'Zenith Bank', bankAccountNumber: '2234567890', loginEnabled: true },
  { firstName: 'Chidi', lastName: 'Nwosu', roleId: 'role-2', departmentId: 'dept-2', startDate: '2022-07-04', status: 'ACTIVE', baseSalary: 365000, bankName: 'GTBank', bankAccountNumber: '1145678321', loginEnabled: true },
  { firstName: 'Fatima', lastName: 'Bello', roleId: 'role-3', departmentId: 'dept-2', startDate: '2023-01-09', status: 'ACTIVE', baseSalary: 298000, bankName: 'Access Bank', bankAccountNumber: '0699123478', loginEnabled: true },
  { firstName: 'Tobi', lastName: 'Adeniran', roleId: 'role-1', departmentId: 'dept-1', startDate: '2020-11-23', status: 'ACTIVE', baseSalary: 520000, bankName: 'First Bank', bankAccountNumber: '3088456127', loginEnabled: true },
  { firstName: 'Ngozi', lastName: 'Eze', roleId: 'role-4', departmentId: 'dept-3', startDate: '2021-09-13', status: 'ACTIVE', baseSalary: 410000, bankName: 'UBA', bankAccountNumber: '2210987654', loginEnabled: true },
  { firstName: 'Musa', lastName: 'Danladi', roleId: 'role-6', departmentId: 'dept-5', startDate: '2022-02-28', status: 'ACTIVE', baseSalary: 312000, bankName: 'Unity Bank', bankAccountNumber: '2115448890', loginEnabled: true },
  { firstName: 'Bisi', lastName: 'Akinwale', roleId: 'role-7', departmentId: 'dept-6', startDate: '2019-06-17', status: 'ACTIVE', baseSalary: 445000, bankName: 'Stanbic IBTC', bankAccountNumber: '9900341122', loginEnabled: true },
  { firstName: 'Kelechi', lastName: 'Obi', roleId: 'role-5', departmentId: 'dept-4', startDate: '2023-05-02', status: 'ACTIVE', baseSalary: 245000, bankName: 'Opay', bankAccountNumber: '8022335566', loginEnabled: false },
  { firstName: 'Zainab', lastName: 'Sani', roleId: 'role-9', departmentId: 'dept-8', startDate: '2021-12-06', status: 'ACTIVE', baseSalary: 392000, bankName: 'Fidelity Bank', bankAccountNumber: '6677889900', loginEnabled: true },
  { firstName: 'Folake', lastName: 'Adeyemi', roleId: 'role-8', departmentId: 'dept-7', startDate: '2022-10-19', status: 'ACTIVE', baseSalary: 268000, bankName: 'Kuda', bankAccountNumber: '5566123388', loginEnabled: true },
  { firstName: 'Yusuf', lastName: 'Bello', roleId: 'role-10', departmentId: 'dept-9', startDate: '2023-03-27', status: 'ACTIVE', baseSalary: 285000, bankName: 'Moniepoint', bankAccountNumber: '1122447788', loginEnabled: false },
  { firstName: 'Halima', lastName: 'Umar', roleId: 'role-3', departmentId: 'dept-2', startDate: '2024-01-15', status: 'ACTIVE', baseSalary: 278000, bankName: 'GTBank', bankAccountNumber: '7744551122', loginEnabled: true },
  { firstName: 'Oluwaseun', lastName: 'Adeyemi', roleId: 'role-12', departmentId: 'dept-4', startDate: '2022-08-08', status: 'ACTIVE', baseSalary: 262000, bankName: 'Access Bank', bankAccountNumber: '8899002233', loginEnabled: true },
  { firstName: 'Grace', lastName: 'Ibekwe', roleId: 'role-4', departmentId: 'dept-3', startDate: '2023-11-20', status: 'ACTIVE', baseSalary: 358000, bankName: 'Zenith Bank', bankAccountNumber: '4455667788', loginEnabled: true },
  { firstName: 'Temitope', lastName: 'Balogun', roleId: 'role-6', departmentId: 'dept-5', startDate: '2024-04-11', status: 'INACTIVE', baseSalary: 296000, bankName: 'UBA', bankAccountNumber: '3344551122', loginEnabled: false },
  { firstName: 'Sani', lastName: 'Abubakar', roleId: 'role-8', departmentId: 'dept-7', startDate: '2023-07-03', status: 'INACTIVE', baseSalary: 254000, bankName: 'First Bank', bankAccountNumber: '9900778855', loginEnabled: false },
]

export const employees: Employee[] = EMPLOYEE_SEEDS.map((seed, index) => ({
  ...seed,
  id: `emp-${index + 1}`,
  identifier: `EMP-${String(index + 1).padStart(4, '0')}`,
  email: `${seed.firstName.toLowerCase()}.${seed.lastName.toLowerCase()}@demo.example`,
}))

export const LEAVE_TYPES = [
  { id: 'leave-1', name: 'Annual Leave', code: 'ANNUAL', defaultDays: 20 },
  { id: 'leave-2', name: 'Sick Leave', code: 'SICK', defaultDays: 10 },
  { id: 'leave-3', name: 'Maternity Leave', code: 'MATERNITY', defaultDays: 12 },
  { id: 'leave-4', name: 'Compassionate Leave', code: 'COMPASSIONATE', defaultDays: 5 },
]

type LeaveSeed = [number, number, string, string, string, LeaveStatus]

const LEAVE_SEEDS: LeaveSeed[] = [
  [0, 0, 'Annual Leave', '2026-02-09', '2026-02-20', 'Approved'],
  [0, 1, 'Sick Leave', '2026-04-13', '2026-04-14', 'Pending'],
  [1, 0, 'Annual Leave', '2026-03-02', '2026-03-13', 'Approved'],
  [1, 2, 'Compassionate Leave', '2026-05-18', '2026-05-20', 'Rejected'],
  [2, 1, 'Sick Leave', '2026-01-19', '2026-01-21', 'Approved'],
  [3, 0, 'Annual Leave', '2026-06-01', '2026-06-12', 'Pending'],
  [4, 0, 'Maternity Leave', '2026-03-23', '2026-04-10', 'Approved'],
  [5, 2, 'Compassionate Leave', '2026-02-02', '2026-02-04', 'Approved'],
  [6, 0, 'Annual Leave', '2026-07-06', '2026-07-17', 'Pending'],
  [7, 1, 'Sick Leave', '2026-05-11', '2026-05-12', 'Approved'],
  [8, 0, 'Annual Leave', '2026-04-06', '2026-04-17', 'Approved'],
  [9, 2, 'Compassionate Leave', '2026-03-16', '2026-03-18', 'Pending'],
  [10, 1, 'Sick Leave', '2026-02-23', '2026-02-24', 'Rejected'],
  [11, 0, 'Annual Leave', '2026-05-04', '2026-05-15', 'Approved'],
  [12, 1, 'Sick Leave', '2026-06-22', '2026-06-23', 'Pending'],
  [13, 0, 'Annual Leave', '2026-08-03', '2026-08-14', 'Approved'],
]

export const leaveRequests: LeaveRequest[] = LEAVE_SEEDS.map(
  ([employeeIndex, typeIndex, type, startDate, endDate, status], index) => ({
    id: `leave-${index + 1}`,
    employeeId: employees[employeeIndex].id,
    type,
    startDate,
    endDate,
    reason: status === 'Rejected' ? 'Supporting document was not attached' : 'Annual rest and family time',
    status,
  }),
)

const DOCUMENT_NAMES = ['Employment contract', 'Professional licence', 'Bank details form', 'Identity document']

export const employeeDocuments: EmployeeDocument[] = employees.flatMap((employee, index) =>
  DOCUMENT_NAMES.slice(0, index % 3 === 0 ? 3 : 2).map((name, docIndex) => ({
    id: `doc-${index + 1}-${docIndex + 1}`,
    employeeId: employee.id,
    name,
    uploadedAt: `${employee.startDate.slice(0, 4)}-${String((docIndex + 3) % 12 + 1).padStart(2, '0')}-14`,
  })),
)

export const permissions: Permission[] = [
  { id: 'perm-1', name: 'VIEW_EMPLOYEE', description: 'View employee records' },
  { id: 'perm-2', name: 'MANAGE_EMPLOYEE', description: 'Create and edit employees' },
  { id: 'perm-3', name: 'VIEW_PATIENT', description: 'View patient records' },
  { id: 'perm-4', name: 'MANAGE_PATIENT', description: 'Register and edit patients' },
  { id: 'perm-5', name: 'VIEW_ENCOUNTER', description: 'View encounters' },
  { id: 'perm-6', name: 'MANAGE_ENCOUNTER', description: 'Manage encounters' },
  { id: 'perm-7', name: 'VIEW_WARD', description: 'View wards and beds' },
  { id: 'perm-8', name: 'MANAGE_WARD', description: 'Manage wards and beds' },
  { id: 'perm-9', name: 'VIEW_BED', description: 'View beds' },
  { id: 'perm-10', name: 'VIEW_BILLING', description: 'View bills and invoices' },
  { id: 'perm-11', name: 'MANAGE_BILLING', description: 'Manage billing' },
  { id: 'perm-12', name: 'VIEW_PHARMACY', description: 'View dispensing queue' },
  { id: 'perm-13', name: 'MANAGE_PHARMACY', description: 'Dispense and adjust stock' },
  { id: 'perm-14', name: 'VIEW_LABORATORY', description: 'View laboratory orders' },
  { id: 'perm-15', name: 'MANAGE_LABORATORY', description: 'Perform and verify tests' },
  { id: 'perm-16', name: 'VIEW_RADIOLOGY', description: 'View radiology orders' },
  { id: 'perm-17', name: 'MANAGE_RADIOLOGY', description: 'Perform and report scans' },
  { id: 'perm-18', name: 'VIEW_DEPARTMENT', description: 'View departments' },
  { id: 'perm-19', name: 'MANAGE_DEPARTMENT', description: 'Manage departments' },
  { id: 'perm-20', name: 'VIEW_ROLE', description: 'View roles' },
  { id: 'perm-21', name: 'MANAGE_ROLE', description: 'Manage roles and permissions' },
  { id: 'perm-22', name: 'VIEW_PAYROLL', description: 'View payroll' },
  { id: 'perm-23', name: 'MANAGE_PAYROLL', description: 'Manage payroll' },
  { id: 'perm-24', name: 'VIEW_RECOGNITION', description: 'View recognitions' },
  { id: 'perm-25', name: 'MANAGE_RECOGNITION', description: 'Create recognitions' },
]

export const employeeQueries: EmployeeQuery[] = [
  { id: 'query-1', employeeId: 'emp-2', title: 'Attendance irregularity', category: 'ATTENDANCE', priority: 'MEDIUM', status: 'OPEN', description: 'Late sign-in recorded on three shifts in the last two weeks.' },
  { id: 'query-2', employeeId: 'emp-5', title: 'Dispensing log review', category: 'PERFORMANCE', priority: 'LOW', status: 'PENDING_HR', description: 'Review of dispensing log entries for the current month.' },
  { id: 'query-3', employeeId: 'emp-10', title: 'Gate register entries', category: 'GENERAL', priority: 'HIGH', status: 'WARNING', description: 'Gate register entries missing for two evening shifts.', resolutionNote: 'Verbal warning issued and register training scheduled.' },
  { id: 'query-4', employeeId: 'emp-14', title: 'Late report submission', category: 'PERFORMANCE', priority: 'MEDIUM', status: 'CLOSED', description: 'Radiology report submitted outside the expected window.', resolutionNote: 'Explained by equipment downtime; no further action.' },
]

const RECOGNITION_SEEDS: Array<[number, string, string, string]> = [
  [0, 'EMPLOYEE_OF_THE_WEEK', 'Ward leadership during a busy admissions week', 'Coordinated the nursing rota and kept every bed handover on time.'],
  [3, 'STAR_PERFORMER', 'Clear reporting turnaround in imaging', 'Cleared the diagnostic backlog without lowering report quality.'],
  [7, 'SPECIAL', 'Front desk service recovery', 'Resolved a patient complaint calmly and followed up until it was closed.'],
  [10, 'PROMOTION', 'Facility maintenance round-out', 'Completed the preventive maintenance rounds ahead of schedule.'],
  [13, 'EMPLOYEE_OF_THE_WEEK', 'Reliable diagnostic support', 'Covered extra shifts and kept the specimen log complete.'],
]

export const recognitions: Recognition[] = RECOGNITION_SEEDS.map(
  ([employeeIndex, award, title, reason], index) => ({
    id: `rec-${index + 1}`,
    employeeId: employees[employeeIndex].id,
    award,
    title,
    caption: 'A steady hand where it matters most.',
    reason,
    perks: index % 2 === 0 ? ['Priority parking', 'Certificate'] : ['Gift voucher'],
    active: index < 2,
    period: '2026-03-01 to 2026-03-07',
    identifier: `REC-${String(index + 1).padStart(4, '0')}`,
  }),
)

const BALANCE_SEEDS: Array<[number, number, number]> = [
  [20, 6, 14],
  [10, 3, 7],
  [12, 0, 12],
  [5, 1, 4],
]

export function leaveBalancesFor(employeeId: string): LeaveBalance[] {
  const offset = employees.findIndex((employee) => employee.id === employeeId)
  return LEAVE_TYPES.map((leaveType, index) => {
    const [allocated, used, remaining] = BALANCE_SEEDS[(index + Math.max(offset, 0)) % BALANCE_SEEDS.length]
    return {
      leaveTypeName: leaveType.name,
      allocatedDays: allocated,
      usedDays: used,
      remainingDays: remaining,
    }
  })
}

export const AWARD_LABEL: Record<string, string> = {
  EMPLOYEE_OF_THE_WEEK: 'Employee of the Week',
  STAR_PERFORMER: 'Star Performer',
  SPECIAL: 'Special Recognition',
  BIRTHDAY: 'Birthday',
  PROMOTION: 'Promotion',
}

export const QUERY_CATEGORIES = [
  { value: 'GENERAL', label: 'General' },
  { value: 'PERFORMANCE', label: 'Performance' },
  { value: 'CONDUCT', label: 'Conduct' },
  { value: 'ATTENDANCE', label: 'Attendance' },
  { value: 'POLICY_VIOLATION', label: 'Policy Violation' },
]

export const QUERY_PRIORITIES = [
  { value: 'LOW', label: 'Low' },
  { value: 'MEDIUM', label: 'Medium' },
  { value: 'HIGH', label: 'High' },
]

export const EMPLOYEE_PAGE_SIZE = 20
