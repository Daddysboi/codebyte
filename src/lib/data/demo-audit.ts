/* Synthetic audit log fixture for Finance/Administration → Audit Trail. Every
   user, record and address is invented; no facility record may appear here
   (AGENTS.md rule 8, NDPA 2023). */

export const AUDIT_ACTIONS = [
  'VIEW',
  'CREATE',
  'UPDATE',
  'DELETE',
  'APPROVE',
  'CANCEL',
  'DISPENSE',
  'EXPORT',
] as const

export type AuditAction = (typeof AUDIT_ACTIONS)[number]

export const AUDIT_ENTITIES = [
  'PATIENT',
  'BILLING',
  'PAYMENT',
  'ENCOUNTER',
  'PRESCRIPTION',
  'DRUG',
  'LAB_ORDER',
  'RADIOLOGY_ORDER',
  'APPOINTMENT',
  'EMPLOYEE',
  'INVENTORY',
  'SERVICE_ITEM',
  'SERVICE_FEE',
  'ACCOUNT_RECORD',
  'PAYROLL',
] as const

export type AuditEntity = (typeof AUDIT_ENTITIES)[number]

export type AuditLogEntry = {
  id: string
  at: string
  user: string
  email: string
  action: AuditAction
  entityType: AuditEntity
  entityId: string
  identifier: string
  description: string
  ip: string
}

const users = [
  { name: 'Dr. T. Adeyemi', email: 't.adeyemi@meridian.example' },
  { name: 'Grace Johnson', email: 'g.johnson@meridian.example' },
  { name: 'Nurse A. Bello', email: 'a.bello@meridian.example' },
  { name: 'Chinedu Okafor', email: 'c.okafor@meridian.example' },
  { name: 'Halima Sani', email: 'h.sani@meridian.example' },
  { name: 'Ifeoma Nwosu', email: 'i.nwosu@meridian.example' },
  { name: 'Bode Adeoye', email: 'b.adeoye@meridian.example' },
] as const

const descriptions: Record<AuditAction, string> = {
  VIEW: 'Opened the record for review',
  CREATE: 'Created a new record',
  UPDATE: 'Changed record details',
  DELETE: 'Removed the record from the active list',
  APPROVE: 'Approved the request for processing',
  CANCEL: 'Cancelled the request before completion',
  DISPENSE: 'Released the item to the patient',
  EXPORT: 'Downloaded the register as a report',
}

const identifiers: Record<AuditEntity, string> = {
  PATIENT: 'MRN-447129',
  BILLING: 'BILL-2603-018',
  PAYMENT: 'PAY-2603-044',
  ENCOUNTER: 'ENC-2603-112',
  PRESCRIPTION: 'RX-2603-086',
  DRUG: 'DRG-PAR-500',
  LAB_ORDER: 'LAB-2603-221',
  RADIOLOGY_ORDER: 'RAD-2603-074',
  APPOINTMENT: 'APT-2603-309',
  EMPLOYEE: 'EMP-0142',
  INVENTORY: 'STK-BAT-8810',
  SERVICE_ITEM: 'CON-GEN',
  SERVICE_FEE: 'SF-01',
  ACCOUNT_RECORD: 'ACC-BANK-002',
  PAYROLL: 'PAYROLL-2026-03',
}

const ips = ['192.168.14.22', '192.168.14.38', '10.24.8.117', '10.24.9.41'] as const

type Seed = {
  action: AuditAction
  entityType: AuditEntity
  userIndex: number
  day: number
  hour: number
  minute: number
}

const seeds: Seed[] = [
  { action: 'VIEW', entityType: 'PATIENT', userIndex: 0, day: 26, hour: 8, minute: 12 },
  { action: 'CREATE', entityType: 'ENCOUNTER', userIndex: 2, day: 26, hour: 8, minute: 24 },
  { action: 'UPDATE', entityType: 'LAB_ORDER', userIndex: 3, day: 26, hour: 9, minute: 3 },
  { action: 'VIEW', entityType: 'BILLING', userIndex: 4, day: 26, hour: 9, minute: 41 },
  { action: 'APPROVE', entityType: 'ACCOUNT_RECORD', userIndex: 1, day: 26, hour: 10, minute: 18 },
  { action: 'DISPENSE', entityType: 'DRUG', userIndex: 5, day: 26, hour: 10, minute: 52 },
  { action: 'EXPORT', entityType: 'PAYROLL', userIndex: 1, day: 25, hour: 7, minute: 46 },
  { action: 'UPDATE', entityType: 'SERVICE_FEE', userIndex: 6, day: 25, hour: 8, minute: 15 },
  { action: 'VIEW', entityType: 'RADIOLOGY_ORDER', userIndex: 0, day: 25, hour: 8, minute: 39 },
  { action: 'CREATE', entityType: 'PAYMENT', userIndex: 4, day: 25, hour: 9, minute: 6 },
  { action: 'CANCEL', entityType: 'APPOINTMENT', userIndex: 2, day: 25, hour: 9, minute: 58 },
  { action: 'UPDATE', entityType: 'EMPLOYEE', userIndex: 1, day: 25, hour: 11, minute: 21 },
  { action: 'VIEW', entityType: 'PRESCRIPTION', userIndex: 5, day: 24, hour: 7, minute: 33 },
  { action: 'APPROVE', entityType: 'BILLING', userIndex: 0, day: 24, hour: 8, minute: 17 },
  { action: 'DISPENSE', entityType: 'PRESCRIPTION', userIndex: 5, day: 24, hour: 9, minute: 2 },
  { action: 'UPDATE', entityType: 'INVENTORY', userIndex: 3, day: 24, hour: 9, minute: 44 },
  { action: 'CREATE', entityType: 'SERVICE_ITEM', userIndex: 6, day: 24, hour: 10, minute: 30 },
  { action: 'VIEW', entityType: 'PATIENT', userIndex: 2, day: 23, hour: 8, minute: 5 },
  { action: 'DELETE', entityType: 'DRUG', userIndex: 3, day: 23, hour: 8, minute: 48 },
  { action: 'APPROVE', entityType: 'PAYMENT', userIndex: 1, day: 23, hour: 9, minute: 36 },
  { action: 'EXPORT', entityType: 'BILLING', userIndex: 4, day: 23, hour: 10, minute: 11 },
  { action: 'UPDATE', entityType: 'ENCOUNTER', userIndex: 0, day: 22, hour: 7, minute: 52 },
  { action: 'VIEW', entityType: 'LAB_ORDER', userIndex: 3, day: 22, hour: 8, minute: 29 },
  { action: 'CREATE', entityType: 'APPOINTMENT', userIndex: 2, day: 22, hour: 9, minute: 14 },
  { action: 'CANCEL', entityType: 'PAYMENT', userIndex: 4, day: 22, hour: 10, minute: 7 },
  { action: 'UPDATE', entityType: 'SERVICE_FEE', userIndex: 6, day: 21, hour: 8, minute: 20 },
  { action: 'VIEW', entityType: 'RADIOLOGY_ORDER', userIndex: 0, day: 21, hour: 9, minute: 1 },
  { action: 'APPROVE', entityType: 'EMPLOYEE', userIndex: 1, day: 21, hour: 9, minute: 47 },
  { action: 'DISPENSE', entityType: 'DRUG', userIndex: 5, day: 20, hour: 7, minute: 38 },
  { action: 'CREATE', entityType: 'BILLING', userIndex: 4, day: 20, hour: 8, minute: 26 },
  { action: 'UPDATE', entityType: 'PATIENT', userIndex: 2, day: 20, hour: 9, minute: 12 },
  { action: 'EXPORT', entityType: 'INVENTORY', userIndex: 3, day: 20, hour: 10, minute: 4 },
  { action: 'VIEW', entityType: 'ACCOUNT_RECORD', userIndex: 1, day: 19, hour: 8, minute: 0 },
  { action: 'APPROVE', entityType: 'PRESCRIPTION', userIndex: 0, day: 19, hour: 8, minute: 55 },
  { action: 'UPDATE', entityType: 'PAYROLL', userIndex: 1, day: 19, hour: 9, minute: 42 },
  { action: 'DELETE', entityType: 'SERVICE_ITEM', userIndex: 6, day: 18, hour: 7, minute: 31 },
  { action: 'VIEW', entityType: 'PATIENT', userIndex: 5, day: 18, hour: 8, minute: 18 },
  { action: 'CREATE', entityType: 'LAB_ORDER', userIndex: 3, day: 18, hour: 9, minute: 9 },
  { action: 'DISPENSE', entityType: 'PRESCRIPTION', userIndex: 5, day: 17, hour: 8, minute: 2 },
  { action: 'UPDATE', entityType: 'BILLING', userIndex: 4, day: 17, hour: 8, minute: 49 },
  { action: 'APPROVE', entityType: 'PAYMENT', userIndex: 1, day: 17, hour: 9, minute: 27 },
  { action: 'VIEW', entityType: 'ENCOUNTER', userIndex: 0, day: 16, hour: 7, minute: 44 },
  { action: 'CANCEL', entityType: 'APPOINTMENT', userIndex: 2, day: 16, hour: 8, minute: 36 },
  { action: 'EXPORT', entityType: 'PAYROLL', userIndex: 1, day: 16, hour: 9, minute: 23 },
  { action: 'UPDATE', entityType: 'INVENTORY', userIndex: 3, day: 15, hour: 8, minute: 11 },
  { action: 'VIEW', entityType: 'SERVICE_FEE', userIndex: 6, day: 15, hour: 9, minute: 6 },
  { action: 'CREATE', entityType: 'EMPLOYEE', userIndex: 1, day: 14, hour: 7, minute: 58 },
  { action: 'APPROVE', entityType: 'ACCOUNT_RECORD', userIndex: 0, day: 14, hour: 8, minute: 51 },
  { action: 'DISPENSE', entityType: 'DRUG', userIndex: 5, day: 13, hour: 8, minute: 7 },
  { action: 'VIEW', entityType: 'BILLING', userIndex: 4, day: 13, hour: 9, minute: 2 },
  { action: 'UPDATE', entityType: 'PATIENT', userIndex: 2, day: 12, hour: 8, minute: 34 },
  { action: 'DELETE', entityType: 'RADIOLOGY_ORDER', userIndex: 0, day: 12, hour: 9, minute: 19 },
  { action: 'EXPORT', entityType: 'BILLING', userIndex: 1, day: 11, hour: 7, minute: 40 },
  { action: 'CREATE', entityType: 'PAYMENT', userIndex: 4, day: 11, hour: 8, minute: 28 },
  { action: 'VIEW', entityType: 'LAB_ORDER', userIndex: 3, day: 10, hour: 8, minute: 13 },
  { action: 'APPROVE', entityType: 'SERVICE_FEE', userIndex: 6, day: 10, hour: 9, minute: 5 },
  { action: 'UPDATE', entityType: 'ENCOUNTER', userIndex: 0, day: 9, hour: 7, minute: 52 },
  { action: 'CANCEL', entityType: 'PAYMENT', userIndex: 4, day: 9, hour: 8, minute: 47 },
  { action: 'VIEW', entityType: 'EMPLOYEE', userIndex: 1, day: 8, hour: 8, minute: 16 },
  { action: 'DISPENSE', entityType: 'PRESCRIPTION', userIndex: 5, day: 7, hour: 9, minute: 1 },
  { action: 'UPDATE', entityType: 'ACCOUNT_RECORD', userIndex: 0, day: 6, hour: 8, minute: 25 },
  { action: 'CREATE', entityType: 'INVENTORY', userIndex: 3, day: 5, hour: 7, minute: 59 },
  { action: 'VIEW', entityType: 'PATIENT', userIndex: 2, day: 4, hour: 8, minute: 38 },
  { action: 'APPROVE', entityType: 'BILLING', userIndex: 1, day: 3, hour: 9, minute: 14 },
  { action: 'EXPORT', entityType: 'SERVICE_ITEM', userIndex: 6, day: 2, hour: 8, minute: 3 },
]

export const auditLogs: AuditLogEntry[] = seeds.map((seed, index) => {
  const user = users[seed.userIndex]
  const date = `2026-03-${String(seed.day).padStart(2, '0')}`
  const time = `${String(seed.hour).padStart(2, '0')}:${String(seed.minute).padStart(2, '0')}`
  return {
    id: `log-${String(index + 1).padStart(4, '0')}`,
    at: `${date}T${time}:00`,
    user: user.name,
    email: user.email,
    action: seed.action,
    entityType: seed.entityType,
    entityId: `ent-${String(4100 + index).padStart(5, '0')}`,
    identifier: identifiers[seed.entityType],
    description: descriptions[seed.action],
    ip: ips[index % ips.length],
  }
})

export const AUDIT_PAGE_SIZE = 50

export const ACTION_TONES: Record<AuditAction, string> = {
  CREATE: 'bg-emerald-50 text-emerald-700',
  UPDATE: 'bg-blue-50 text-blue-700',
  DELETE: 'bg-rose-50 text-rose-700',
  VIEW: 'bg-slate-100 text-slate-600',
  APPROVE: 'bg-green-50 text-green-700',
  CANCEL: 'bg-orange-50 text-orange-700',
  DISPENSE: 'bg-purple-50 text-purple-700',
  EXPORT: 'bg-cyan-50 text-cyan-700',
}

export const ENTITY_ABBREVIATIONS: Record<AuditEntity, string> = {
  PATIENT: 'PT',
  BILLING: 'BL',
  PAYMENT: 'PM',
  ENCOUNTER: 'EN',
  PRESCRIPTION: 'RX',
  DRUG: 'DG',
  LAB_ORDER: 'LB',
  RADIOLOGY_ORDER: 'RD',
  APPOINTMENT: 'AP',
  EMPLOYEE: 'EM',
  INVENTORY: 'IN',
  SERVICE_ITEM: 'SI',
  SERVICE_FEE: 'SF',
  ACCOUNT_RECORD: 'AC',
  PAYROLL: 'PR',
}

export function entityLabel(entity: AuditEntity) {
  return entity.replace(/_/g, ' ')
}

export function entityAbbreviation(entity: AuditEntity) {
  return ENTITY_ABBREVIATIONS[entity] ?? entity.slice(0, 2).toUpperCase()
}

export function formatAuditTimestamp(value: string) {
  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) return '—'
  return parsed.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}

export function auditDescription(entry: AuditLogEntry) {
  return `${entry.description} · ${entry.identifier}`
}
