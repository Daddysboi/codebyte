/* Leave-type register for the preview's HR screens. Field names and status
   values follow the shipped Southward Leave Type Management page. Every VALUE
   is synthetic — no entitlement here belongs to a real facility policy
   (AGENTS.md rule 8, NDPA 2023). */

export type LeaveTypeRecord = {
  id: string
  name: string
  code: string
  defaultDays: number
  description: string
  isActive: boolean
}

export const leaveTypeRecords: LeaveTypeRecord[] = [
  { id: 'lt-1', name: 'Annual Leave', code: 'ANNUAL', defaultDays: 20, description: 'Yearly rest entitlement for full-time staff.', isActive: true },
  { id: 'lt-2', name: 'Sick Leave', code: 'SICK', defaultDays: 10, description: 'Short absence for illness or medical care.', isActive: true },
  { id: 'lt-3', name: 'Maternity Leave', code: 'MATERNITY', defaultDays: 12, description: 'Maternity entitlement with medical certificate.', isActive: true },
  { id: 'lt-4', name: 'Paternity Leave', code: 'PATERNITY', defaultDays: 5, description: 'Short leave following the birth of a child.', isActive: true },
  { id: 'lt-5', name: 'Compassionate Leave', code: 'COMPASSIONATE', defaultDays: 5, description: 'Bereavement or urgent family matters.', isActive: true },
  { id: 'lt-6', name: 'Study Leave', code: 'STUDY', defaultDays: 10, description: 'Exam preparation and approved training.', isActive: true },
  { id: 'lt-7', name: 'Unpaid Leave', code: 'UNPAID', defaultDays: 30, description: 'Extended absence without pay.', isActive: true },
  { id: 'lt-8', name: 'Emergency Leave', code: 'EMERGENCY', defaultDays: 3, description: 'Unplanned domestic or personal emergency.', isActive: true },
  { id: 'lt-9', name: 'Bereavement Leave', code: 'BEREAVEMENT', defaultDays: 3, description: 'Short leave after the loss of a close relation.', isActive: true },
  { id: 'lt-10', name: 'Leave Without Pay', code: 'LWP', defaultDays: 15, description: 'Approved absence beyond paid entitlement.', isActive: true },
  { id: 'lt-11', name: 'Part-Time Annual Leave', code: 'ANNUAL_PT', defaultDays: 10, description: 'Pro-rated annual entitlement for part-time staff.', isActive: false },
  { id: 'lt-12', name: 'Long Service Leave', code: 'LONG_SERVICE', defaultDays: 15, description: 'Entitlement after a long service milestone.', isActive: false },
]

export const LEAVE_TYPE_PAGE_SIZE = 10
