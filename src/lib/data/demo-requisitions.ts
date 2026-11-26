/* Requisition book for the preview's requisitions screen.
   Statuses, types and line-item fields follow the shipped supply-chain desk.
   Every VALUE is synthetic — no requisition, staff member or item here belongs
   to a real facility record (AGENTS.md rule 8, NDPA 2023). */

import { inventoryBook } from '@/lib/data/demo-inventory'
import { storeItems } from '@/lib/data/demo-store'

export type RequisitionStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'REJECTED'
  | 'PARTIALLY_PROCURED'
  | 'PROCURED'
  | 'CANCELLED'

export type RequisitionType =
  | 'GENERAL_SUPPLY_REQUISITION'
  | 'DRUG_REQUISITION'
  | 'STORE_REQUISITION'

export type RequisitionFilter = 'ALL' | RequisitionStatus

export type RequisitionPriority = 'ROUTINE' | 'URGENT'

type RequisitionTone = 'slate' | 'green' | 'amber' | 'red' | 'blue' | 'navy'

export type RequisitionLine = {
  id: string
  itemName: string
  identifier: string
  quantityRequested: number
  quantityApproved: number | null
  unitOfMeasure: string
  remarks?: string
}

export type RequisitionEvent = {
  at: string
  label: string
  by: string
  detail: string
}

export type Requisition = {
  id: string
  identifier: string
  requestedAt: string
  requestedBy: string
  department: string
  destination: string
  neededBy: string
  priority: RequisitionPriority
  status: RequisitionStatus
  requisitionType: RequisitionType
  purpose: string
  remarks?: string
  lines: RequisitionLine[]
  approvedBy?: string
  approvedAt?: string
  procuredBy?: string
  procuredAt?: string
  rejectedBy?: string
  rejectedAt?: string
  events: RequisitionEvent[]
}

type LineSeed = {
  source: 'store' | 'drug'
  item: number
  quantityRequested: number
  quantityApproved?: number
  remarks?: string
}

type RequisitionSeed = {
  identifier: string
  requestedAt: string
  requestedBy: string
  department: string
  destination: string
  neededBy: string
  priority: RequisitionPriority
  status: RequisitionStatus
  requisitionType: RequisitionType
  purpose: string
  remarks?: string
  lines: LineSeed[]
  approvedBy?: string
  approvedAt?: string
  procuredBy?: string
  procuredAt?: string
  rejectedBy?: string
  rejectedAt?: string
}

const SEEDS: RequisitionSeed[] = [
  {
    identifier: 'REQ-2026-0148',
    requestedAt: '12 Mar 2026 · 08:42',
    requestedBy: 'Nurse O. Bello',
    department: 'General Outpatient',
    destination: 'Procedure room',
    neededBy: '13 Mar 2026',
    priority: 'URGENT',
    status: 'PENDING',
    requisitionType: 'STORE_REQUISITION',
    purpose: 'Dressing change pack for two review cases',
    lines: [
      { source: 'store', item: 0, quantityRequested: 40 },
      { source: 'store', item: 6, quantityRequested: 20 },
      { source: 'store', item: 12, quantityRequested: 4 },
    ],
  },
  {
    identifier: 'REQ-2026-0147',
    requestedAt: '12 Mar 2026 · 07:55',
    requestedBy: 'Dr. A. Balogun',
    department: 'General Outpatient',
    destination: 'Ward A',
    neededBy: '13 Mar 2026',
    priority: 'ROUTINE',
    status: 'APPROVED',
    requisitionType: 'STORE_REQUISITION',
    purpose: 'Minor procedure consumables',
    approvedBy: 'Pharmacy Supervisor',
    approvedAt: '12 Mar 2026 · 09:10',
    lines: [
      { source: 'store', item: 0, quantityRequested: 30, quantityApproved: 30 },
      { source: 'store', item: 3, quantityRequested: 12, quantityApproved: 12 },
      { source: 'store', item: 4, quantityRequested: 10, quantityApproved: 10 },
    ],
  },
  {
    identifier: 'REQ-2026-0146',
    requestedAt: '11 Mar 2026 · 16:20',
    requestedBy: 'Nurse F. Adesina',
    department: 'Ward A',
    destination: 'Ward A',
    neededBy: '12 Mar 2026',
    priority: 'ROUTINE',
    status: 'PARTIALLY_PROCURED',
    requisitionType: 'STORE_REQUISITION',
    purpose: 'Daily ward consumable top-up',
    remarks: 'Face masks and gauze still outstanding from this issue.',
    approvedBy: 'Pharmacy Supervisor',
    approvedAt: '11 Mar 2026 · 17:05',
    procuredBy: 'Store Officer',
    procuredAt: '12 Mar 2026 · 07:40',
    lines: [
      { source: 'store', item: 2, quantityRequested: 100, quantityApproved: 100 },
      { source: 'store', item: 9, quantityRequested: 80, quantityApproved: 80 },
      { source: 'store', item: 6, quantityRequested: 50, quantityApproved: 50 },
    ],
  },
  {
    identifier: 'REQ-2026-0145',
    requestedAt: '11 Mar 2026 · 14:10',
    requestedBy: 'Dr. K. Mensah',
    department: 'Theatre',
    destination: 'Central Sterile',
    neededBy: '12 Mar 2026',
    priority: 'URGENT',
    status: 'PROCURED',
    requisitionType: 'STORE_REQUISITION',
    purpose: 'Elective theatre list',
    approvedBy: 'Pharmacy Supervisor',
    approvedAt: '11 Mar 2026 · 14:55',
    procuredBy: 'Store Officer',
    procuredAt: '11 Mar 2026 · 16:30',
    lines: [
      { source: 'store', item: 0, quantityRequested: 60, quantityApproved: 60 },
      { source: 'store', item: 12, quantityRequested: 10, quantityApproved: 10 },
      { source: 'store', item: 11, quantityRequested: 8, quantityApproved: 8 },
    ],
  },
  {
    identifier: 'REQ-2026-0144',
    requestedAt: '11 Mar 2026 · 10:05',
    requestedBy: 'Nurse O. Bello',
    department: 'General Outpatient',
    destination: 'Pharmacy',
    neededBy: '12 Mar 2026',
    priority: 'ROUTINE',
    status: 'PROCURED',
    requisitionType: 'DRUG_REQUISITION',
    purpose: 'Ward pharmacy restock',
    approvedBy: 'Pharmacy Supervisor',
    approvedAt: '11 Mar 2026 · 11:20',
    procuredBy: 'Pharmacist',
    procuredAt: '11 Mar 2026 · 12:45',
    lines: [
      { source: 'drug', item: 0, quantityRequested: 60, quantityApproved: 60 },
      { source: 'drug', item: 2, quantityRequested: 30, quantityApproved: 30 },
      { source: 'drug', item: 15, quantityRequested: 20, quantityApproved: 20 },
    ],
  },
  {
    identifier: 'REQ-2026-0143',
    requestedAt: '10 Mar 2026 · 15:30',
    requestedBy: 'Nurse R. Uche',
    department: 'Emergency',
    destination: 'Emergency',
    neededBy: '11 Mar 2026',
    priority: 'URGENT',
    status: 'PROCURED',
    requisitionType: 'STORE_REQUISITION',
    purpose: 'Resuscitation trolley top-up',
    approvedBy: 'Pharmacy Supervisor',
    approvedAt: '10 Mar 2026 · 15:52',
    procuredBy: 'Store Officer',
    procuredAt: '10 Mar 2026 · 16:40',
    lines: [
      { source: 'store', item: 3, quantityRequested: 20, quantityApproved: 20 },
      { source: 'store', item: 4, quantityRequested: 12, quantityApproved: 12 },
      { source: 'store', item: 13, quantityRequested: 30, quantityApproved: 30 },
    ],
  },
  {
    identifier: 'REQ-2026-0142',
    requestedAt: '10 Mar 2026 · 09:12',
    requestedBy: 'Store Officer',
    department: 'Store',
    destination: 'Store',
    neededBy: '12 Mar 2026',
    priority: 'ROUTINE',
    status: 'PENDING',
    requisitionType: 'GENERAL_SUPPLY_REQUISITION',
    purpose: 'Stationery cupboard restock',
    lines: [
      { source: 'store', item: 15, quantityRequested: 10 },
      { source: 'store', item: 17, quantityRequested: 6 },
      { source: 'store', item: 16, quantityRequested: 2 },
    ],
  },
  {
    identifier: 'REQ-2026-0141',
    requestedAt: '09 Mar 2026 · 13:40',
    requestedBy: 'Dr. T. Adeyemi',
    department: 'General Outpatient',
    destination: 'Procedure room',
    neededBy: '10 Mar 2026',
    priority: 'ROUTINE',
    status: 'CANCELLED',
    requisitionType: 'STORE_REQUISITION',
    purpose: 'Superseded by REQ-2026-0147',
    lines: [
      { source: 'store', item: 0, quantityRequested: 20 },
      { source: 'store', item: 6, quantityRequested: 10 },
    ],
  },
  {
    identifier: 'REQ-2026-0140',
    requestedAt: '09 Mar 2026 · 11:15',
    requestedBy: 'Nurse F. Adesina',
    department: 'Ward B',
    destination: 'Ward B',
    neededBy: '10 Mar 2026',
    priority: 'ROUTINE',
    status: 'PENDING',
    requisitionType: 'GENERAL_SUPPLY_REQUISITION',
    purpose: 'Bed linen exchange',
    lines: [
      { source: 'store', item: 18, quantityRequested: 30 },
      { source: 'store', item: 19, quantityRequested: 20 },
    ],
  },
  {
    identifier: 'REQ-2026-0139',
    requestedAt: '08 Mar 2026 · 16:45',
    requestedBy: 'Housekeeping Lead',
    department: 'Housekeeping',
    destination: 'Housekeeping',
    neededBy: '09 Mar 2026',
    priority: 'ROUTINE',
    status: 'APPROVED',
    requisitionType: 'GENERAL_SUPPLY_REQUISITION',
    purpose: 'Housekeeping consumable restock',
    approvedBy: 'Pharmacy Supervisor',
    approvedAt: '08 Mar 2026 · 17:20',
    lines: [
      { source: 'store', item: 21, quantityRequested: 8, quantityApproved: 8 },
      { source: 'store', item: 22, quantityRequested: 4, quantityApproved: 4 },
      { source: 'store', item: 23, quantityRequested: 50, quantityApproved: 50 },
    ],
  },
  {
    identifier: 'REQ-2026-0138',
    requestedAt: '08 Mar 2026 · 08:30',
    requestedBy: 'Lab Supervisor',
    department: 'Pharmacy',
    destination: 'Pharmacy',
    neededBy: '09 Mar 2026',
    priority: 'ROUTINE',
    status: 'PROCURED',
    requisitionType: 'DRUG_REQUISITION',
    purpose: 'Antibiotic restock',
    remarks: 'Supplier order raised for the unfulfilled balance.',
    approvedBy: 'Pharmacy Supervisor',
    approvedAt: '08 Mar 2026 · 09:05',
    procuredBy: 'Pharmacist',
    procuredAt: '08 Mar 2026 · 10:15',
    lines: [
      { source: 'drug', item: 1, quantityRequested: 40, quantityApproved: 40 },
      { source: 'drug', item: 4, quantityRequested: 25, quantityApproved: 25 },
      { source: 'drug', item: 11, quantityRequested: 12, quantityApproved: 12 },
    ],
  },
  {
    identifier: 'REQ-2026-0137',
    requestedAt: '07 Mar 2026 · 12:00',
    requestedBy: 'Nurse R. Uche',
    department: 'Emergency',
    destination: 'Emergency',
    neededBy: '08 Mar 2026',
    priority: 'URGENT',
    status: 'PROCURED',
    requisitionType: 'STORE_REQUISITION',
    purpose: 'Trauma pack restock',
    approvedBy: 'Pharmacy Supervisor',
    approvedAt: '07 Mar 2026 · 12:25',
    procuredBy: 'Store Officer',
    procuredAt: '07 Mar 2026 · 13:30',
    lines: [
      { source: 'store', item: 0, quantityRequested: 50, quantityApproved: 50 },
      { source: 'store', item: 6, quantityRequested: 40, quantityApproved: 40 },
      { source: 'store', item: 7, quantityRequested: 10, quantityApproved: 10 },
    ],
  },
  {
    identifier: 'REQ-2026-0136',
    requestedAt: '06 Mar 2026 · 10:00',
    requestedBy: 'Store Officer',
    department: 'Store',
    destination: 'Store',
    neededBy: '07 Mar 2026',
    priority: 'ROUTINE',
    status: 'PROCURED',
    requisitionType: 'GENERAL_SUPPLY_REQUISITION',
    purpose: 'Cleaning cupboard restock',
    approvedBy: 'Pharmacy Supervisor',
    approvedAt: '06 Mar 2026 · 10:30',
    procuredBy: 'Store Officer',
    procuredAt: '06 Mar 2026 · 11:15',
    lines: [
      { source: 'store', item: 20, quantityRequested: 6, quantityApproved: 6 },
      { source: 'store', item: 22, quantityRequested: 2, quantityApproved: 2 },
    ],
  },
  {
    identifier: 'REQ-2026-0135',
    requestedAt: '05 Mar 2026 · 14:00',
    requestedBy: 'Dr. K. Mensah',
    department: 'Theatre',
    destination: 'Pharmacy',
    neededBy: '06 Mar 2026',
    priority: 'ROUTINE',
    status: 'REJECTED',
    requisitionType: 'DRUG_REQUISITION',
    purpose: 'Duplicate antibiotic order',
    remarks: 'Already covered by REQ-2026-0138.',
    rejectedBy: 'Pharmacy Supervisor',
    rejectedAt: '05 Mar 2026 · 15:10',
    lines: [
      { source: 'drug', item: 4, quantityRequested: 20 },
      { source: 'drug', item: 11, quantityRequested: 10 },
    ],
  },
]

function buildEvents(seed: RequisitionSeed): RequisitionEvent[] {
  const events: RequisitionEvent[] = [
    {
      at: seed.requestedAt,
      label: 'Raised',
      by: seed.requestedBy,
      detail: `${seed.lines.length} line items · ${seed.priority.toLowerCase()} priority`,
    },
  ]

  if (seed.approvedAt && seed.approvedBy) {
    events.push({
      at: seed.approvedAt,
      label: 'Approved',
      by: seed.approvedBy,
      detail: 'Quantities cleared for procurement',
    })
  }
  if (seed.rejectedAt && seed.rejectedBy) {
    events.push({
      at: seed.rejectedAt,
      label: 'Rejected',
      by: seed.rejectedBy,
      detail: seed.remarks ?? 'Request not approved',
    })
  }
  if (seed.procuredAt && seed.procuredBy) {
    events.push({
      at: seed.procuredAt,
      label: 'Procured',
      by: seed.procuredBy,
      detail:
        seed.status === 'PARTIALLY_PROCURED'
          ? 'Part of the approved quantity is still outstanding'
          : 'All approved items fulfilled',
    })
  }
  if (seed.status === 'CANCELLED') {
    events.push({
      at: seed.requestedAt,
      label: 'Cancelled',
      by: seed.requestedBy,
      detail: seed.purpose,
    })
  }

  return events
}

function buildRequisition(seed: RequisitionSeed, index: number): Requisition {
  const { lines: lineSeeds, ...meta } = seed
  const lines: RequisitionLine[] = lineSeeds.map((line, lineIndex) => {
    const item =
      line.source === 'store'
        ? {
            itemName: storeItems[line.item].itemName,
            identifier: storeItems[line.item].barcode,
            unitOfMeasure: storeItems[line.item].unitOfMeasure,
          }
        : {
            itemName: inventoryBook[line.item].name,
            identifier: inventoryBook[line.item].identifier,
            unitOfMeasure: inventoryBook[line.item].baseUnit,
          }

    return {
      id: `req-${index + 1}-line-${lineIndex + 1}`,
      itemName: item.itemName,
      identifier: item.identifier,
      quantityRequested: line.quantityRequested,
      quantityApproved: line.quantityApproved ?? null,
      unitOfMeasure: item.unitOfMeasure,
      remarks: line.remarks,
    }
  })

  return {
    ...meta,
    id: `req-${index + 1}`,
    lines,
    events: buildEvents(seed),
  }
}

export const requisitions: Requisition[] = SEEDS.map(buildRequisition)

export const REQUISITION_STATUS: Record<
  RequisitionStatus,
  { label: string; tone: RequisitionTone }
> = {
  PENDING: { label: 'Pending', tone: 'amber' },
  APPROVED: { label: 'Approved', tone: 'blue' },
  REJECTED: { label: 'Rejected', tone: 'red' },
  PARTIALLY_PROCURED: { label: 'Part procured', tone: 'navy' },
  PROCURED: { label: 'Procured', tone: 'green' },
  CANCELLED: { label: 'Cancelled', tone: 'slate' },
}

export const REQUISITION_TYPE: Record<
  RequisitionType,
  { label: string; tone: RequisitionTone }
> = {
  GENERAL_SUPPLY_REQUISITION: { label: 'General supply', tone: 'slate' },
  DRUG_REQUISITION: { label: 'Drug requisition', tone: 'blue' },
  STORE_REQUISITION: { label: 'Store requisition', tone: 'navy' },
}

export const REQUISITION_NEXT_ACTION: Record<RequisitionStatus, string | null> = {
  PENDING: 'Approve',
  APPROVED: 'Send to supplier',
  REJECTED: null,
  PARTIALLY_PROCURED: 'Raise procurement',
  PROCURED: null,
  CANCELLED: null,
}

export const REQUISITION_FILTERS: { value: RequisitionFilter; label: string }[] = [
  { value: 'ALL', label: 'All' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'APPROVED', label: 'Approved' },
  { value: 'PROCURED', label: 'Procured' },
  { value: 'CANCELLED', label: 'Cancelled' },
]

export const REQUISITION_PAGE_SIZE = 10

export const REQUISITION_DEPARTMENTS: string[] = [
  ...new Set(requisitions.map((entry) => entry.department)),
].sort()

export const REQUISITION_SUPPLIERS = [
  'MediSupply Nigeria',
  'Northline Medical Stores',
] as const

export type RequisitionSourceOption = {
  type: RequisitionType
  title: string
  detail: string
  impact: string
}

export function requisitionSources(isPharmacy: boolean): RequisitionSourceOption[] {
  return [
    {
      type: 'DRUG_REQUISITION',
      title: isPharmacy ? 'Order drugs from a supplier' : 'Take from pharmacy stock',
      detail: isPharmacy
        ? 'Pharmacy orders these in. Pharmacy stock is not reduced.'
        : 'Items are removed from pharmacy stock when this request is approved.',
      impact: isPharmacy
        ? 'This request will be sent to a supplier. No stock is reduced.'
        : 'This request will reduce pharmacy stock when approved.',
    },
    {
      type: 'STORE_REQUISITION',
      title: 'Take from the store',
      detail:
        'Items are removed from store stock when this request is approved. Pharmacy stock is not changed.',
      impact: 'This request will reduce store stock when approved.',
    },
    {
      type: 'GENERAL_SUPPLY_REQUISITION',
      title: 'Buy from a supplier',
      detail: 'Creates a purchase order. No stock is reduced now.',
      impact: 'This request will create a purchase order. No stock is reduced.',
    },
  ]
}
