/**
 * Fixture for the AI Agent workspace preview at /demo.
 *
 * Names and module vocabulary mirror the CodeByte EMR so the preview describes
 * the shipped product. Every VALUE is synthetic — no record from a real
 * facility may appear here (AGENTS.md rule 8, NDPA 2023).
 */

export type AgentRiskLevel = 'low' | 'medium' | 'high'
export type AgentToolStatus = 'running' | 'done' | 'error'

export type AgentTool = {
  name: string
  description: string
  department: string
  riskLevel: AgentRiskLevel
  enabled: boolean
  examplePrompts: string[]
}

export type AgentPatientPin = {
  id: string
  name: string
  mrn: string
  encounterId: string
  encounterLabel: string
  visitType: string
  admittedAt: string
}

export type AgentParameterValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | Record<string, unknown>
  | unknown[]

export type AgentProposal = {
  actionName: string
  patientName: string
  mrn: string
  encounterLabel: string
  riskLevel: AgentRiskLevel
  warnings: string[]
  parameters: Record<string, AgentParameterValue>
  preconditions: string[]
  requiresReauth: boolean
}

export type AgentToolCall = {
  name: string
  status: AgentToolStatus
  summary?: string
}

export type AgentResponse = {
  id: string
  intent: 'er' | 'vitals' | 'triage' | 'summary'
  match: string[]
  textLines: string[]
  toolCalls: AgentToolCall[]
  proposal?: AgentProposal
}

export const agentName = 'Lucy'
export const agentLabel = 'AI Doctor'

export const agentIntro = "Hi, I'm Lucy, your AI Doctor."

export const agentSuggestedPrompts = [
  'Which patients are in the ER right now?',
  "Pull up Mrs Bello's latest vitals",
  'Triage Mrs Bello: BP 130/85, HR 88, temp 37.9, spo2 96',
] as const

export const agentNote = 'Sample replies in this preview. Nothing is sent and no hospital record changes.'

export const agentFooterNote = 'Actions require your approval. The agent respects your permissions.'

export const agentHeldNotice = 'This is outside this preview. Nothing was saved and no hospital record changed.'

export const agentTools: AgentTool[] = [
  {
    name: 'list_active_encounters',
    description: 'List open and in-progress encounters by department or triage priority.',
    department: 'Patient Management',
    riskLevel: 'low',
    enabled: true,
    examplePrompts: ['Which patients are in the ER right now?', 'Show open encounters'],
  },
  {
    name: 'get_patient_summary',
    description: 'Read a patient badge, care plan and demographics by name or MRN.',
    department: 'Patient Management',
    riskLevel: 'low',
    enabled: true,
    examplePrompts: ["Pull up Mrs Bello's record", 'Find patient by MRN'],
  },
  {
    name: 'get_latest_vitals',
    description: 'Read the most recent blood pressure, pulse, temperature, SpO2 and respiratory rate.',
    department: 'Clinical',
    riskLevel: 'low',
    enabled: true,
    examplePrompts: ["Pull up Mrs Bello's latest vitals", 'What is the latest temperature?'],
  },
  {
    name: 'view_lab_results',
    description: 'Review released laboratory panels and flag out-of-range analytes.',
    department: 'Laboratory',
    riskLevel: 'low',
    enabled: true,
    examplePrompts: ['Show the latest full blood count', 'Any abnormal labs today?'],
  },
  {
    name: 'check_drug_interactions',
    description: 'Cross-check a proposed prescription against allergies and current medication.',
    department: 'Pharmacy',
    riskLevel: 'medium',
    enabled: true,
    examplePrompts: ['Is this drug safe with penicillin allergy?', 'Check interactions for this prescription'],
  },
  {
    name: 'draft_clinical_note',
    description: 'Draft a consultation or triage note for clinician review before it is signed.',
    department: 'Clinical',
    riskLevel: 'medium',
    enabled: true,
    examplePrompts: ['Draft a note for this consultation', 'Write a triage note'],
  },
  {
    name: 'record_vitals',
    description: 'Propose a set of vital-sign readings for an existing encounter, pending approval.',
    department: 'Clinical',
    riskLevel: 'medium',
    enabled: true,
    examplePrompts: [
      'Triage Mrs Bello: BP 130/85, HR 88, temp 37.9, spo2 96',
      'Record these vitals on the open encounter',
    ],
  },
  {
    name: 'estimate_bill',
    description: 'Estimate the cost of a care plan or service using the hospital service-fee schedule.',
    department: 'Billing',
    riskLevel: 'low',
    enabled: true,
    examplePrompts: ['Estimate the cost of an ultrasound', 'What does this care plan cover?'],
  },
  {
    name: 'verify_insurance_eligibility',
    description: 'Check whether an HMO or NHIS plan is active for a patient encounter.',
    department: 'Claims',
    riskLevel: 'low',
    enabled: true,
    examplePrompts: ['Is this HMO plan active?', 'Check eligibility for this visit'],
  },
  {
    name: 'close_encounter',
    description: 'Propose closing a visit after all clinical tasks are completed, subject to approval.',
    department: 'Patient Management',
    riskLevel: 'high',
    enabled: true,
    examplePrompts: ['Close this visit', 'Finalize the encounter'],
  },
  {
    name: 'update_prescription',
    description: 'Propose a change to an existing prescription, subject to clinician approval.',
    department: 'Pharmacy',
    riskLevel: 'high',
    enabled: true,
    examplePrompts: ['Increase the dose', 'Change this prescription'],
  },
  {
    name: 'post_payment',
    description: 'Propose posting a payment against an invoice, subject to finance approval.',
    department: 'Billing',
    riskLevel: 'high',
    enabled: false,
    examplePrompts: ['Post this payment', 'Mark the invoice as paid'],
  },
]

export const agentPatientPins: AgentPatientPin[] = [
  {
    id: 'p-1',
    name: 'Mrs Bello',
    mrn: 'MRN-447129',
    encounterId: 'ENC-2026-0142',
    encounterLabel: 'ENC-2026-0142',
    visitType: 'Emergency',
    admittedAt: '12 Mar 2026',
  },
  {
    id: 'p-2',
    name: 'Mr Okonkwo',
    mrn: 'MRN-447088',
    encounterId: 'ENC-2026-0143',
    encounterLabel: 'ENC-2026-0143',
    visitType: 'Outpatient',
    admittedAt: '12 Mar 2026',
  },
  {
    id: 'p-3',
    name: 'Mrs Abdullahi',
    mrn: 'MRN-447203',
    encounterId: 'ENC-2026-0144',
    encounterLabel: 'ENC-2026-0144',
    visitType: 'Outpatient',
    admittedAt: '11 Mar 2026',
  },
  {
    id: 'p-4',
    name: 'Master Nwosu',
    mrn: 'MRN-447244',
    encounterId: 'ENC-2026-0145',
    encounterLabel: 'ENC-2026-0145',
    visitType: 'Emergency',
    admittedAt: '12 Mar 2026',
  },
  {
    id: 'p-5',
    name: 'Mrs Adeyemi',
    mrn: 'MRN-447010',
    encounterId: 'ENC-2026-0146',
    encounterLabel: 'ENC-2026-0146',
    visitType: 'Inpatient',
    admittedAt: '09 Mar 2026',
  },
  {
    id: 'p-6',
    name: 'Mr Musa',
    mrn: 'MRN-447176',
    encounterId: 'ENC-2026-0147',
    encounterLabel: 'ENC-2026-0147',
    visitType: 'Outpatient',
    admittedAt: '10 Mar 2026',
  },
  {
    id: 'p-7',
    name: 'Miss Oladipo',
    mrn: 'MRN-447290',
    encounterId: 'ENC-2026-0148',
    encounterLabel: 'ENC-2026-0148',
    visitType: 'Outpatient',
    admittedAt: '12 Mar 2026',
  },
]

export const agentResponses: AgentResponse[] = [
  {
    id: 'er',
    intent: 'er',
    match: ['er', 'emergency', 'emergency department', 'ed', 'encounters', 'right now', 'currently'],
    textLines: [
      'There are 2 open emergency encounters at Meridian General right now.',
      'Both are awaiting triage review; neither has been closed or admitted.',
    ],
    toolCalls: [
      { name: 'list_active_encounters', status: 'done', summary: '2 emergency encounters found' },
    ],
  },
  {
    id: 'vitals',
    intent: 'vitals',
    match: ['vital', 'vitals', 'bp', 'blood pressure', 'temperature', 'spo2', 'pulse'],
    textLines: [
      "Mrs Bello's latest vitals were recorded at 14:40 on 12 Mar 2026.",
      'Blood pressure 118/76 mmHg · Heart rate 88 bpm · Temperature 37.4 °C · SpO2 98% · Respiratory rate 16/min.',
      'All five readings are within the expected range for this encounter.',
    ],
    toolCalls: [
      { name: 'get_patient_summary', status: 'done', summary: 'Mrs Bello · MRN-447129' },
      { name: 'get_latest_vitals', status: 'done', summary: 'Recorded 12 Mar 2026, 14:40' },
    ],
  },
  {
    id: 'triage',
    intent: 'triage',
    match: ['triage', 'record vitals', 'recording vitals'],
    textLines: [
      'I found Mrs Bello on open encounter ENC-2026-0142.',
      'The readings you gave are complete and in range. I prepared a vitals proposal for review. Nothing has been written to the record.',
    ],
    toolCalls: [
      { name: 'get_patient_summary', status: 'done', summary: 'Mrs Bello · MRN-447129' },
      { name: 'get_latest_vitals', status: 'done', summary: 'Previous set from 14:40' },
      { name: 'record_vitals', status: 'done', summary: 'Proposal prepared for approval' },
    ],
    proposal: {
      actionName: 'record_vitals',
      patientName: 'Mrs Bello',
      mrn: 'MRN-447129',
      encounterLabel: 'ENC-2026-0142',
      riskLevel: 'medium',
      warnings: [
        'This replaces the most recent vitals set only after you confirm.',
        'The encounter stays open; no triage note is signed by this proposal.',
      ],
      parameters: {
        encounter_id: 'ENC-2026-0142',
        blood_pressure: '130/85 mmHg',
        heart_rate: 88,
        temperature: 37.9,
        spo2: 96,
        recorded_by: 'Dr. T. Adeyemi',
        attachments: null,
        meta: { source: 'chat-proposal', preview: true },
      },
      preconditions: [
        'Encounter ENC-2026-0142 is open.',
        'You have permission to record vitals in Emergency.',
        'The patient identity is confirmed by MRN-447129.',
      ],
      requiresReauth: true,
    },
  },
  {
    id: 'summary',
    intent: 'summary',
    match: [],
    textLines: [
      'I can read patient records, encounters, vitals, labs and bills from this preview, and prepare actions for your approval.',
      'Try asking which patients are in the ER, for a patient’s latest vitals, or to triage a patient with a set of readings.',
    ],
    toolCalls: [
      { name: 'get_patient_summary', status: 'done', summary: 'Fixture records only' },
    ],
  },
]

export function formatAgentEnum(value: string): string {
  return value
    .split('_')
    .map((part) => (part ? part.charAt(0).toUpperCase() + part.slice(1).toLowerCase() : part))
    .join(' ')
}

export function formatAgentShortDate(value: string): string {
  const match = value.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/)
  if (!match) return value
  const months: Record<string, string> = {
    jan: 'Jan', feb: 'Feb', mar: 'Mar', apr: 'Apr', may: 'May', jun: 'Jun',
    jul: 'Jul', aug: 'Aug', sep: 'Sep', oct: 'Oct', nov: 'Nov', dec: 'Dec',
  }
  const month = months[match[2].slice(0, 3).toLowerCase()] ?? match[2]
  return `${month} ${Number(match[1])}`
}

export function matchAgentResponse(prompt: string): AgentResponse {
  const text = prompt.toLowerCase()
  const ordered = ['triage', 'vitals', 'er'] as const
  const contains = (term: string) =>
    term.length <= 4
      ? new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(text)
      : text.includes(term)
  for (const intent of ordered) {
    const response = agentResponses.find((entry) => entry.intent === intent)
    if (response && response.match.some(contains)) return response
  }
  return agentResponses[agentResponses.length - 1]
}
