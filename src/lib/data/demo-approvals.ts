/* Synthetic approval queue for the preview. Entity types, statuses and chain
   shapes follow the shipped Southward approval desk. Every VALUE is fictional —
   no request, approver or facility record here is real (AGENTS.md rule 8,
   NDPA 2023). */

export const APPROVAL_HELD =
  'This is outside this preview — nothing was saved and no approval record changed.'

export type ApprovalStatus = 'PENDING' | 'APPROVED' | 'REJECTED'
export type ApproverType = 'USER' | 'ROLE'

export type ApprovalEntityType =
  | 'LEAVE_REQUEST'
  | 'INVENTORY_TRANSFER'
  | 'SUPPLY_RECORD'
  | 'BULK_SUPPLY'
  | 'REQUISITION'
  | 'PROCUREMENT'
  | 'FINANCIAL_ADJUSTMENT'
  | 'BILLING_WAIVER'
  | 'WALLET_REFUND'
  | 'PROCEDURE_CONSENT'

export type ApprovalWorkflowLevel = {
  id: string
  levelLabel: string | null
  approverType: ApproverType
  approverName: string
  role: string
  department: string
}

export type ApprovalWorkflow = {
  id: string
  ref: string
  entityType: ApprovalEntityType
  name: string
  description: string
  active: boolean
  levels: ApprovalWorkflowLevel[]
}

export type ApprovalChainStep = {
  level: number
  levelLabel: string | null
  approverType: ApproverType
  approverName: string
  role: string
  department: string
  status: ApprovalStatus
  isCurrent: boolean
  actionedByName?: string
  actionedAt?: string
  signature?: string
  remarks?: string
}

export type ApprovalDocumentSection = {
  title: string
  rows: { label: string; value: string }[]
}

export type ApprovalRequest = {
  id: string
  identifier: string
  entityType: ApprovalEntityType
  originatorName: string
  originatorRole: string
  department: string
  requestedAt: string
  status: ApprovalStatus
  awaitingMyAction: boolean
  ownRequest: boolean
  workflowName: string
  workflowDescription: string
  currentStep: number
  document: ApprovalDocumentSection[]
  steps: ApprovalChainStep[]
}

export const approvalEntityTypes: ApprovalEntityType[] = [
  'LEAVE_REQUEST',
  'INVENTORY_TRANSFER',
  'SUPPLY_RECORD',
  'BULK_SUPPLY',
  'REQUISITION',
  'PROCUREMENT',
  'FINANCIAL_ADJUSTMENT',
  'BILLING_WAIVER',
  'WALLET_REFUND',
  'PROCEDURE_CONSENT',
]

export const approvalRoles = [
  'DEPARTMENT_HEAD',
  'ADMIN_OFFICER',
  'HR_OFFICER',
  'STORE_OFFICER',
  'PHARMACIST',
  'ACCOUNTANT',
  'FINANCE_MANAGER',
  'CHIEF_MEDICAL_OFFICER',
] as const

export const approvalStaff = [
  'Dr. T. Adeyemi',
  'Grace Johnson',
  'Nurse O. Bello',
  'Dr. A. Balogun',
  'Mrs. F. Okoro',
  'Chidi Nwosu',
  'Adaeze Okafor',
  'Pharm. H. Bello',
  'Sister M. Ojo',
  'Mr. J. Eze',
  'Engr. S. Musa',
  'Mrs. K. Adeleke',
  'Dr. N. Obi',
  'Halima Yusuf',
  'Peter Ogunleye',
  'Blessing Chukwu',
  'Dr. K. Mensah',
  'Rita Ozawa',
] as const

export const approvalDepartments = [
  'Administration',
  'Finance',
  'Human Resources',
  'Laboratory',
  'Nursing',
  'Pharmacy',
  'Radiology',
  'Store',
] as const

export const approvalWorkflows: ApprovalWorkflow[] = [
  {
    id: 'wf-req-01',
    ref: 'WF-0041',
    entityType: 'REQUISITION',
    name: 'Requisition Approval — HOD + Admin',
    description: 'Department head review followed by stores administration.',
    active: true,
    levels: [
      { id: 'wf-req-01-l1', levelLabel: 'HOD Review', approverType: 'ROLE', approverName: '', role: 'DEPARTMENT_HEAD', department: 'Nursing' },
      { id: 'wf-req-01-l2', levelLabel: 'Admin Check', approverType: 'USER', approverName: 'Grace Johnson', role: '', department: '' },
    ],
  },
  {
    id: 'wf-req-02',
    ref: 'WF-0042',
    entityType: 'REQUISITION',
    name: 'Urgent Requisition — Single Sign-off',
    description: 'Legacy path kept for time-sensitive ward requests.',
    active: false,
    levels: [
      { id: 'wf-req-02-l1', levelLabel: null, approverType: 'USER', approverName: 'Mrs. F. Okoro', role: '', department: '' },
    ],
  },
  {
    id: 'wf-leave-01',
    ref: 'WF-0038',
    entityType: 'LEAVE_REQUEST',
    name: 'Leave Approval — Line Manager + HR',
    description: 'Line manager checks cover, then HR confirms the entitlement.',
    active: true,
    levels: [
      { id: 'wf-leave-01-l1', levelLabel: 'Line Manager', approverType: 'ROLE', approverName: '', role: 'DEPARTMENT_HEAD', department: 'Administration' },
      { id: 'wf-leave-01-l2', levelLabel: 'HR Confirmation', approverType: 'ROLE', approverName: '', role: 'HR_OFFICER', department: 'Human Resources' },
    ],
  },
  {
    id: 'wf-proc-01',
    ref: 'WF-0051',
    entityType: 'PROCUREMENT',
    name: 'Procurement Fulfillment — Three Steps',
    description: 'Stores verification, finance check, then receipt authorization.',
    active: true,
    levels: [
      { id: 'wf-proc-01-l1', levelLabel: 'Stores Verification', approverType: 'ROLE', approverName: '', role: 'STORE_OFFICER', department: 'Store' },
      { id: 'wf-proc-01-l2', levelLabel: 'Finance Check', approverType: 'ROLE', approverName: '', role: 'FINANCE_MANAGER', department: 'Finance' },
      { id: 'wf-proc-01-l3', levelLabel: 'Receipt Authorization', approverType: 'USER', approverName: 'Dr. T. Adeyemi', role: '', department: '' },
    ],
  },
  {
    id: 'wf-inv-01',
    ref: 'WF-0033',
    entityType: 'INVENTORY_TRANSFER',
    name: 'Shipment Receipt — Pharmacy + Store',
    description: 'Confirms a transfer before stock is received into the ledger.',
    active: true,
    levels: [
      { id: 'wf-inv-01-l1', levelLabel: 'Pharmacy Check', approverType: 'ROLE', approverName: '', role: 'PHARMACIST', department: 'Pharmacy' },
      { id: 'wf-inv-01-l2', levelLabel: null, approverType: 'USER', approverName: 'Chidi Nwosu', role: '', department: '' },
    ],
  },
  {
    id: 'wf-supply-01',
    ref: 'WF-0029',
    entityType: 'SUPPLY_RECORD',
    name: 'Supply Record — Store Officer',
    description: 'Single store-officer sign-off for consumable movements.',
    active: true,
    levels: [
      { id: 'wf-supply-01-l1', levelLabel: 'Store Confirmation', approverType: 'ROLE', approverName: '', role: 'STORE_OFFICER', department: 'Store' },
    ],
  },
  {
    id: 'wf-bill-01',
    ref: 'WF-0047',
    entityType: 'BILLING_WAIVER',
    name: 'Billing Waiver — Accountant + Manager',
    description: 'Reviews the write-off reason before the finance manager signs.',
    active: true,
    levels: [
      { id: 'wf-bill-01-l1', levelLabel: 'Accountant Review', approverType: 'ROLE', approverName: '', role: 'ACCOUNTANT', department: 'Finance' },
      { id: 'wf-bill-01-l2', levelLabel: 'Manager Sign-off', approverType: 'USER', approverName: 'Grace Johnson', role: '', department: '' },
    ],
  },
  {
    id: 'wf-refund-01',
    ref: 'WF-0055',
    entityType: 'WALLET_REFUND',
    name: 'Wallet Refund — Finance + Director',
    description: 'Validates the patient ledger entry before releasing the refund.',
    active: true,
    levels: [
      { id: 'wf-refund-01-l1', levelLabel: 'Ledger Check', approverType: 'ROLE', approverName: '', role: 'ACCOUNTANT', department: 'Finance' },
      { id: 'wf-refund-01-l2', levelLabel: 'Director Approval', approverType: 'USER', approverName: 'Mrs. F. Okoro', role: '', department: '' },
    ],
  },
]

const sections = (title: string, rows: [string, string][]): ApprovalDocumentSection => ({
  title,
  rows: rows.map(([label, value]) => ({ label, value })),
})

type AuditSeed = {
  name: string
  at: string
  remarks: string
  signature?: string
  decision?: 'APPROVED' | 'REJECTED'
}

type ApprovalSeed = {
  id: string
  identifier: string
  entityType: ApprovalEntityType
  originatorName: string
  originatorRole: string
  department: string
  requestedAt: string
  status: ApprovalStatus
  awaitingMyAction: boolean
  ownRequest?: boolean
  workflowId: string
  currentStep: number
  document: ApprovalDocumentSection[]
  audit?: AuditSeed[]
}

function buildRequest(seed: ApprovalSeed): ApprovalRequest {
  const workflow = approvalWorkflows.find((entry) => entry.id === seed.workflowId)
  const levels: ApprovalWorkflowLevel[] = workflow?.levels ?? [
    {
      id: `${seed.id}-l1`,
      levelLabel: null,
      approverType: 'ROLE',
      approverName: '',
      role: 'DEPARTMENT_HEAD',
      department: seed.department,
    },
  ]
  const steps: ApprovalChainStep[] = levels.map((level, index) => {
    const entry = seed.audit?.[index]
    return {
      level: index + 1,
      levelLabel: level.levelLabel,
      approverType: level.approverType,
      approverName: level.approverName,
      role: level.role,
      department: level.department,
      status: entry ? entry.decision ?? 'APPROVED' : 'PENDING',
      isCurrent: seed.status === 'PENDING' && index + 1 === seed.currentStep,
      actionedByName: entry?.name,
      actionedAt: entry?.at,
      signature: entry?.signature,
      remarks: entry?.remarks,
    }
  })
  return {
    id: seed.id,
    identifier: seed.identifier,
    entityType: seed.entityType,
    originatorName: seed.originatorName,
    originatorRole: seed.originatorRole,
    department: seed.department,
    requestedAt: seed.requestedAt,
    status: seed.status,
    awaitingMyAction: seed.awaitingMyAction,
    ownRequest: seed.ownRequest ?? false,
    workflowName: workflow?.name ?? 'Single-Step Approval',
    workflowDescription: workflow?.description ?? 'One designated approver handles this request.',
    currentStep: seed.currentStep,
    document: seed.document,
    steps,
  }
}

export const approvalRequests: ApprovalRequest[] = [
  buildRequest({
    id: 'apr-001', identifier: 'REQ-2026-0148', entityType: 'REQUISITION',
    originatorName: 'Nurse O. Bello', originatorRole: 'WARD_NURSE', department: 'Nursing',
    requestedAt: '2026-03-12T13:42:00', status: 'PENDING', awaitingMyAction: true,
    workflowId: 'wf-req-01', currentStep: 2,
    document: [
      sections('Request', [['Purpose', 'Dressing change pack for two review cases'], ['Destination', 'Procedure room'], ['Needed by', '13 Mar 2026'], ['Priority', 'Urgent']]),
      sections('Lines', [['Sterile gauze', '40 packs'], ['Adhesive tape', '20 rolls'], ['Normal saline', '4 bottles']]),
    ],
    audit: [
      { name: 'Sister M. Ojo', at: '2026-03-12T13:55:00', remarks: 'Ward cover confirmed for the shift.', signature: 'Sister M. Ojo\nActing Ward Head' },
    ],
  }),
  buildRequest({
    id: 'apr-002', identifier: 'LV-2026-0091', entityType: 'LEAVE_REQUEST',
    originatorName: 'Grace Johnson', originatorRole: 'RECEPTIONIST', department: 'Administration',
    requestedAt: '2026-03-12T12:10:00', status: 'PENDING', awaitingMyAction: true,
    workflowId: 'wf-leave-01', currentStep: 1,
    document: [
      sections('Leave', [['Type', 'Annual Leave'], ['From', '18 Mar 2026'], ['To', '27 Mar 2026'], ['Days', '8 working days']]),
      sections('Cover', [['Relief officer', 'Blessing Chukwu'], ['Reason', 'Pre-approved family commitment']]),
    ],
  }),
  buildRequest({
    id: 'apr-003', identifier: 'PR-2026-0074', entityType: 'PROCUREMENT',
    originatorName: 'Pharm. H. Bello', originatorRole: 'PHARMACIST', department: 'Pharmacy',
    requestedAt: '2026-03-12T11:05:00', status: 'PENDING', awaitingMyAction: true,
    workflowId: 'wf-proc-01', currentStep: 3,
    document: [
      sections('Fulfillment', [['Supplier', 'Mediline Supply Co.'], ['Purchase order', 'PO-2026-0312'], ['Expected items', '12 line items'], ['Delivery note', 'DN-4419']]),
      sections('Checks', [['Stores verification', 'Complete'], ['Finance check', 'Complete'], ['Invoice total', '₦1,284,500']]),
    ],
    audit: [
      { name: 'Chidi Nwosu', at: '2026-03-12T11:26:00', remarks: 'Quantities match the delivery note.', signature: 'Chidi Nwosu' },
      { name: 'Halima Yusuf', at: '2026-03-12T12:40:00', remarks: 'Invoice within approved budget.', signature: 'Halima Yusuf\nFinance' },
    ],
  }),
  buildRequest({
    id: 'apr-004', identifier: 'BW-2026-0032', entityType: 'BILLING_WAIVER',
    originatorName: 'Rita Ozawa', originatorRole: 'ACCOUNTANT', department: 'Finance',
    requestedAt: '2026-03-12T10:18:00', status: 'PENDING', awaitingMyAction: true,
    workflowId: 'wf-bill-01', currentStep: 2,
    document: [
      sections('Waiver', [['Bill', 'BILL-2026-1881'], ['Patient ledger', 'Self-pay'], ['Amount', '₦42,000'], ['Reason', 'Documented charity case']]),
      sections('Supporting record', [['Approved by unit', 'Social welfare desk'], ['Reference', 'SW-2026-114']]),
    ],
    audit: [
      { name: 'Mr. J. Eze', at: '2026-03-12T10:51:00', remarks: 'Ledger entry checked; no prior waiver.', signature: 'Mr. J. Eze' },
    ],
  }),
  buildRequest({
    id: 'apr-005', identifier: 'INV-2026-0208', entityType: 'INVENTORY_TRANSFER',
    originatorName: 'Adaeze Okafor', originatorRole: 'LAB_TECHNICIAN', department: 'Laboratory',
    requestedAt: '2026-03-12T09:36:00', status: 'PENDING', awaitingMyAction: true,
    workflowId: 'wf-inv-01', currentStep: 2,
    document: [
      sections('Shipment', [['Transfer from', 'Central store'], ['Transfer to', 'Laboratory'], ['Cartons', '6'], ['Seal number', 'SL-7781']]),
      sections('Contents', [['Reagent kits', '4 boxes'], ['Collection tubes', '10 racks']]),
    ],
    audit: [
      { name: 'Pharm. H. Bello', at: '2026-03-12T09:58:00', remarks: 'Seal intact on arrival.', signature: 'Pharm. H. Bello' },
    ],
  }),
  buildRequest({
    id: 'apr-006', identifier: 'SR-2026-0519', entityType: 'SUPPLY_RECORD',
    originatorName: 'Sister M. Ojo', originatorRole: 'ICU_NURSE', department: 'Nursing',
    requestedAt: '2026-03-12T09:02:00', status: 'PENDING', awaitingMyAction: true,
    workflowId: 'wf-supply-01', currentStep: 1,
    document: [
      sections('Supply', [['Item group', 'Consumables'], ['Quantity', '18 units'], ['Ward', 'ICU'], ['Batch', 'BT-2098']]),
      sections('Note', [['Reason', 'Restocking after weekend'], ['Bin location', 'ICU / Shelf B']]),
    ],
  }),
  buildRequest({
    id: 'apr-007', identifier: 'REQ-2026-0149', entityType: 'REQUISITION',
    originatorName: 'Dr. N. Obi', originatorRole: 'RADIOLOGIST', department: 'Radiology',
    requestedAt: '2026-03-12T08:44:00', status: 'PENDING', awaitingMyAction: true,
    workflowId: 'wf-req-01', currentStep: 1,
    document: [
      sections('Request', [['Purpose', 'Contrast media for clinic list'], ['Destination', 'Radiology'], ['Needed by', '13 Mar 2026'], ['Priority', 'Routine']]),
      sections('Lines', [['Contrast medium', '10 vials'], ['Syringes', '20 units']]),
    ],
  }),
  buildRequest({
    id: 'apr-008', identifier: 'RF-2026-0027', entityType: 'WALLET_REFUND',
    originatorName: 'Halima Yusuf', originatorRole: 'ACCOUNTANT', department: 'Finance',
    requestedAt: '2026-03-11T16:20:00', status: 'PENDING', awaitingMyAction: true,
    workflowId: 'wf-refund-01', currentStep: 2,
    document: [
      sections('Refund', [['Patient ledger', 'Self-pay'], ['Amount', '₦18,500'], ['Method', 'Wallet reversal'], ['Reason', 'Duplicate wallet debit']]),
      sections('Evidence', [['Receipts', 'Two entries matched'], ['Bank reference', 'TRF-88210']]),
    ],
    audit: [
      { name: 'Mr. J. Eze', at: '2026-03-11T17:04:00', remarks: 'Duplicate confirmed on the ledger.', signature: 'Mr. J. Eze' },
    ],
  }),
  buildRequest({
    id: 'apr-009', identifier: 'PC-2026-0066', entityType: 'PROCEDURE_CONSENT',
    originatorName: 'Dr. A. Balogun', originatorRole: 'GENERAL_PRACTITIONER', department: 'Nursing',
    requestedAt: '2026-03-11T15:12:00', status: 'PENDING', awaitingMyAction: true,
    workflowId: 'wf-proc-01', currentStep: 1,
    document: [
      sections('Consent', [['Procedure', 'Minor laceration repair'], ['Patient category', 'Adult outpatient'], ['Consent form', 'Signed and filed'], ['Witness', 'Nurse O. Bello']]),
      sections('Review', [['Clinical indication', 'Documented in encounter'], ['Proposed date', '13 Mar 2026']]),
    ],
  }),
  buildRequest({
    id: 'apr-010', identifier: 'BS-2026-0018', entityType: 'BULK_SUPPLY',
    originatorName: 'Engr. S. Musa', originatorRole: 'MAINTENANCE_TECH', department: 'Maintenance',
    requestedAt: '2026-03-11T13:48:00', status: 'PENDING', awaitingMyAction: true,
    workflowId: 'wf-req-02', currentStep: 1,
    document: [
      sections('Bulk issue', [['Category', 'Engineering consumables'], ['Cartons', '9'], ['Destination', 'Maintenance store'], ['Requester unit', 'Maintenance']]),
      sections('Schedule', [['Issue date', '12 Mar 2026'], ['Reference', 'MNT-2026-091']]),
    ],
  }),
  buildRequest({
    id: 'apr-011', identifier: 'LV-2026-0092', entityType: 'LEAVE_REQUEST',
    originatorName: 'Dr. T. Adeyemi', originatorRole: 'DEPARTMENT_HEAD', department: 'Nursing',
    requestedAt: '2026-03-11T11:30:00', status: 'PENDING', awaitingMyAction: true, ownRequest: true,
    workflowId: 'wf-leave-01', currentStep: 2,
    document: [
      sections('Leave', [['Type', 'Sick Leave'], ['From', '16 Mar 2026'], ['To', '17 Mar 2026'], ['Days', '2 working days']]),
      sections('Cover', [['Relief officer', 'Sister M. Ojo'], ['Reason', 'Short medical review']]),
    ],
    audit: [
      { name: 'Sister M. Ojo', at: '2026-03-11T12:15:00', remarks: 'Ward cover arranged.', signature: 'Sister M. Ojo\nActing Ward Head' },
    ],
  }),
  buildRequest({
    id: 'apr-012', identifier: 'REQ-2026-0150', entityType: 'REQUISITION',
    originatorName: 'Blessing Chukwu', originatorRole: 'RECEPTIONIST', department: 'Administration',
    requestedAt: '2026-03-11T10:05:00', status: 'PENDING', awaitingMyAction: false,
    workflowId: 'wf-req-01', currentStep: 1,
    document: [
      sections('Request', [['Purpose', 'Front desk stationery'], ['Destination', 'Reception'], ['Needed by', '14 Mar 2026'], ['Priority', 'Routine']]),
      sections('Lines', [['Printing paper', '6 reams'], ['File folders', '30 units']]),
    ],
  }),
  buildRequest({
    id: 'apr-013', identifier: 'FR-2026-0044', entityType: 'FINANCIAL_ADJUSTMENT',
    originatorName: 'Peter Ogunleye', originatorRole: 'ACCOUNTANT', department: 'Finance',
    requestedAt: '2026-03-11T08:52:00', status: 'PENDING', awaitingMyAction: false,
    workflowId: 'wf-req-02', currentStep: 1,
    document: [
      sections('Adjustment', [['Ledger', 'Petty cash'], ['Amount', '₦7,200'], ['Reason', 'Corrected travel posting'], ['Period', 'Feb 2026']]),
      sections('Evidence', [['Voucher', 'PV-2026-233'], ['Attachments', '2 receipts']]),
    ],
  }),
  buildRequest({
    id: 'apr-014', identifier: 'PR-2026-0075', entityType: 'PROCUREMENT',
    originatorName: 'Chidi Nwosu', originatorRole: 'STORE_OFFICER', department: 'Store',
    requestedAt: '2026-03-10T15:40:00', status: 'PENDING', awaitingMyAction: false,
    workflowId: 'wf-proc-01', currentStep: 2,
    document: [
      sections('Fulfillment', [['Supplier', 'Northline Medical'], ['Purchase order', 'PO-2026-0309'], ['Expected items', '8 line items'], ['Delivery note', 'DN-4402']]),
      sections('Checks', [['Stores verification', 'Complete'], ['Invoice total', '₦640,000']]),
    ],
    audit: [
      { name: 'Chidi Nwosu', at: '2026-03-10T16:10:00', remarks: 'Delivery count verified at the store.', signature: 'Chidi Nwosu' },
    ],
  }),
  buildRequest({
    id: 'apr-015', identifier: 'REQ-2026-0143', entityType: 'REQUISITION',
    originatorName: 'Dr. K. Mensah', originatorRole: 'GENERAL_PRACTITIONER', department: 'Nursing',
    requestedAt: '2026-03-10T09:14:00', status: 'APPROVED', awaitingMyAction: false,
    workflowId: 'wf-req-01', currentStep: 3,
    document: [
      sections('Request', [['Purpose', 'Ward dressing restock'], ['Destination', 'Ward B'], ['Needed by', '11 Mar 2026'], ['Priority', 'Routine']]),
      sections('Lines', [['Gauze packs', '24'], ['Disposable gloves', '10 boxes']]),
    ],
    audit: [
      { name: 'Sister M. Ojo', at: '2026-03-10T09:50:00', remarks: 'Ward stock checked.', signature: 'Sister M. Ojo\nActing Ward Head' },
      { name: 'Grace Johnson', at: '2026-03-10T10:12:00', remarks: 'Released to stores.', signature: 'Grace Johnson' },
    ],
  }),
  buildRequest({
    id: 'apr-016', identifier: 'LV-2026-0088', entityType: 'LEAVE_REQUEST',
    originatorName: 'Rita Ozawa', originatorRole: 'ACCOUNTANT', department: 'Finance',
    requestedAt: '2026-03-09T14:26:00', status: 'APPROVED', awaitingMyAction: false,
    workflowId: 'wf-leave-01', currentStep: 3,
    document: [
      sections('Leave', [['Type', 'Compassionate Leave'], ['From', '10 Mar 2026'], ['To', '12 Mar 2026'], ['Days', '3 working days']]),
      sections('Cover', [['Relief officer', 'Peter Ogunleye'], ['Reason', 'Family matter']]),
    ],
    audit: [
      { name: 'Halima Yusuf', at: '2026-03-09T15:00:00', remarks: 'Finance cover agreed.', signature: 'Halima Yusuf\nFinance' },
      { name: 'Mrs. F. Okoro', at: '2026-03-09T15:42:00', remarks: 'Entitlement confirmed.', signature: 'Mrs. F. Okoro' },
    ],
  }),
  buildRequest({
    id: 'apr-017', identifier: 'SR-2026-0514', entityType: 'SUPPLY_RECORD',
    originatorName: 'Adaeze Okafor', originatorRole: 'LAB_TECHNICIAN', department: 'Laboratory',
    requestedAt: '2026-03-09T10:35:00', status: 'APPROVED', awaitingMyAction: false,
    workflowId: 'wf-supply-01', currentStep: 2,
    document: [
      sections('Supply', [['Item group', 'Lab consumables'], ['Quantity', '26 units'], ['Ward', 'Laboratory'], ['Batch', 'BT-2081']]),
      sections('Note', [['Reason', 'Monthly replenishment'], ['Bin location', 'Lab / Shelf A']]),
    ],
    audit: [
      { name: 'Chidi Nwosu', at: '2026-03-09T11:20:00', remarks: 'Batch recorded in the store book.', signature: 'Chidi Nwosu' },
    ],
  }),
  buildRequest({
    id: 'apr-018', identifier: 'BW-2026-0029', entityType: 'BILLING_WAIVER',
    originatorName: 'Peter Ogunleye', originatorRole: 'ACCOUNTANT', department: 'Finance',
    requestedAt: '2026-03-08T12:04:00', status: 'REJECTED', awaitingMyAction: false,
    workflowId: 'wf-bill-01', currentStep: 2,
    document: [
      sections('Waiver', [['Bill', 'BILL-2026-1840'], ['Patient ledger', 'Self-pay'], ['Amount', '₦96,000'], ['Reason', 'Requested goodwill reduction']]),
      sections('Supporting record', [['Approved by unit', 'None attached'], ['Reference', '-']]),
    ],
    audit: [
      { name: 'Mr. J. Eze', at: '2026-03-08T12:44:00', remarks: 'No supporting authorization on file.', signature: 'Mr. J. Eze' },
      { name: 'Grace Johnson', at: '2026-03-08T13:10:00', remarks: 'Declined — resubmit with social welfare approval.', signature: 'Grace Johnson', decision: 'REJECTED' },
    ],
  }),
  buildRequest({
    id: 'apr-019', identifier: 'INV-2026-0201', entityType: 'INVENTORY_TRANSFER',
    originatorName: 'Pharm. H. Bello', originatorRole: 'PHARMACIST', department: 'Pharmacy',
    requestedAt: '2026-03-08T09:18:00', status: 'REJECTED', awaitingMyAction: false,
    workflowId: 'wf-inv-01', currentStep: 2,
    document: [
      sections('Shipment', [['Transfer from', 'Central store'], ['Transfer to', 'Pharmacy'], ['Cartons', '3'], ['Seal number', 'SL-7702']]),
      sections('Contents', [['Tablets', 'Assorted'], ['Discrepancy', 'Seal number did not match note']]),
    ],
    audit: [
      { name: 'Pharm. H. Bello', at: '2026-03-08T09:32:00', remarks: 'Seal mismatch noted at receipt.', signature: 'Pharm. H. Bello' },
      { name: 'Chidi Nwosu', at: '2026-03-08T10:05:00', remarks: 'Returned to sender for correction.', signature: 'Chidi Nwosu', decision: 'REJECTED' },
    ],
  }),
  buildRequest({
    id: 'apr-020', identifier: 'RF-2026-0024', entityType: 'WALLET_REFUND',
    originatorName: 'Mrs. F. Okoro', originatorRole: 'ADMIN_OFFICER', department: 'Administration',
    requestedAt: '2026-03-07T16:48:00', status: 'REJECTED', awaitingMyAction: false,
    workflowId: 'wf-refund-01', currentStep: 1,
    document: [
      sections('Refund', [['Patient ledger', 'Self-pay'], ['Amount', '₦5,000'], ['Method', 'Wallet reversal'], ['Reason', 'Patient changed mind']]),
      sections('Evidence', [['Receipts', 'Valid charge'], ['Bank reference', '-']]),
    ],
    audit: [
      { name: 'Mr. J. Eze', at: '2026-03-07T17:22:00', remarks: 'Service was rendered; charge is valid.', signature: 'Mr. J. Eze', decision: 'REJECTED' },
    ],
  }),
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function entityLabel(type: string): string {
  return type.split('_').join(' ')
}

export function statusLabel(status: ApprovalStatus): string {
  return status.toUpperCase()
}

export function abbreviation(type: string): string {
  if (type.includes('LEAVE')) return 'LR'
  if (type.includes('INVENTORY')) return 'IR'
  if (type.includes('SUPPLY_RECORD')) return 'SR'
  if (type.includes('BULK')) return 'BS'
  if (type.includes('REQUISITION')) return 'RQ'
  if (type.includes('PROCUREMENT')) return 'PR'
  if (type.includes('FINANCIAL')) return 'FR'
  if (type.includes('BILLING') || type.includes('WAIVER')) return 'BW'
  return type.slice(0, 2).toUpperCase()
}

export function formatApprovalDate(value: string): string {
  const [date, time] = value.split('T')
  const [year, month, day] = (date ?? '').split('-')
  const monthLabel = MONTHS[Number(month) - 1] ?? month ?? ''
  return `${Number(day) || day} ${monthLabel} ${year} · ${time?.slice(0, 5) ?? ''}`
}

export function approvalRelativeTime(value: string): string {
  const reference = new Date('2026-03-12T14:00:00').getTime()
  const minutes = Math.max(0, Math.round((reference - new Date(value).getTime()) / 60000))
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes} min ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} hr ago`
  const days = Math.floor(hours / 24)
  if (days === 1) return 'Yesterday'
  return `${days} days ago`
}

export function approvalTitle(type: ApprovalEntityType): string {
  switch (type) {
    case 'LEAVE_REQUEST': return 'Approve Leave Request'
    case 'BULK_SUPPLY': return 'Approve Shipment'
    case 'SUPPLY_RECORD': return 'Approve Supply Record'
    case 'REQUISITION': return 'Approve Requisition'
    case 'PROCUREMENT': return 'Approve Procurement Fulfillment'
    case 'BILLING_WAIVER': return 'Review Billing Waiver Request'
    case 'WALLET_REFUND': return 'Approve Wallet Refund'
    case 'PROCEDURE_CONSENT': return 'Review Procedure Consent'
    default: return 'Approve Request'
  }
}

export function approvalActionLabel(type: ApprovalEntityType): string {
  switch (type) {
    case 'LEAVE_REQUEST': return 'Approve Leave'
    case 'BULK_SUPPLY': return 'Approve & Receive Items'
    case 'SUPPLY_RECORD': return 'Approve Supply'
    case 'REQUISITION': return 'Approve Requisition'
    case 'PROCUREMENT': return 'Approve Fulfillment'
    case 'BILLING_WAIVER': return 'Approve Waiver'
    case 'WALLET_REFUND': return 'Approve Refund'
    case 'PROCEDURE_CONSENT': return 'Approve Consent'
    default: return 'Approve Request'
  }
}
