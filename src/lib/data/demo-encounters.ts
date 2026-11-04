/* Encounters fixture for the preview's encounters screen.
   The ward rail, the status tabs, the idle triage select, the seven columns and
   their pills are lifted from the shipped encounters page; every VALUE here is
   generated from a fixed seed, and the ages are measured from one hard-coded
   "now" instead of the wall clock so the server render and the hydration pass
   cannot disagree.

   Nothing in this file is a person, an insurer or a facility: the surnames, the
   cover labels and the MRNs are shaped like real ones and belong to nobody. See
   AGENTS.md rule 8 and the "synthetic records" note in the demo shell. */

export type EncounterVisitType = 'OUTPATIENT' | 'INPATIENT' | 'DIRECT_SERVICE'

export type EncounterVisitStatus =
  | 'OPEN'
  | 'CLOSED'
  | 'CANCELLED'
  | 'PENDING_ADMISSION'
  | 'PENDING_DISCHARGE'
  | 'DISCHARGE_REQUESTED'

export type EncounterVisitPriority = 'NORMAL' | 'URGENT' | 'EMERGENCY'

/* The lifecycle the stage tracker reads: reception, triage, clinical, ready,
   closed. The label the table prints is derived from it, as the product does. */
export type EncounterLifecycle = 'OPEN' | 'TRIAGED' | 'ACTIVE' | 'READY' | 'CLOSED'

export type EncounterTabId = 'pending-discharge' | 'open' | 'all'

export type DemoEncounter = {
  id: string
  /** ENC-xxxx, printed as the encounter reference. */
  identifier: string
  patientName: string
  patientMrn: string
  payerKind: 'NHIS' | 'HMO' | 'STAFF_DISCOUNT' | 'SELF'
  payerLabel: string
  /** 1-based position, which is also the portrait the row draws. */
  row: number
  provider: string
  /** 'MMM dd, HH:mm', the format the table prints. */
  openedAt: string
  /** Hours since the last activity, measured from the fixture's fixed now. */
  idleHours: number
  visitType: EncounterVisitType
  priority: EncounterVisitPriority
  visitStatus: EncounterVisitStatus
  lifecycle: EncounterLifecycle
  /** Filled segments of the five-step tracker, 0-5. */
  stagesDone: number
  /** Nothing owed, so the desk can close the visit without a discharge order. */
  isClosable: boolean
  /** In-patient rows only; out-patient and direct-service rows have no ward. */
  ward: string | null
  stale: boolean
}

export const ENCOUNTER_PAGE_SIZE = 15

/* Tab order and the statuses each one pulls, exactly as the product groups them:
   Pending Discharge is the tail of the open work, Active is the open work, and
   Closed is the archive. */
export const ENCOUNTER_TABS: {
  id: EncounterTabId
  label: string
  statuses: EncounterVisitStatus[]
}[] = [
  {
    id: 'pending-discharge',
    label: 'Pending Discharge',
    statuses: ['PENDING_DISCHARGE', 'DISCHARGE_REQUESTED'],
  },
  {
    id: 'open',
    label: 'Active',
    statuses: ['OPEN', 'PENDING_ADMISSION', 'PENDING_DISCHARGE', 'DISCHARGE_REQUESTED'],
  },
  { id: 'all', label: 'Closed', statuses: ['CLOSED', 'CANCELLED'] },
]

/* Backlog triage, the idle thresholds the desk works a queue by. */
export const IDLE_OPTIONS: { days: number; label: string }[] = [
  { days: 0, label: 'Idle Any' },
  { days: 1, label: 'Idle 1+ day' },
  { days: 3, label: 'Idle 3+ days' },
  { days: 7, label: 'Idle 7+ days' },
  { days: 30, label: 'Idle 30+ days' },
]

export const CLOSABLE_LABEL = 'Closable now'

/* An open out-patient visit nobody has touched for a day is the backlog the
   triage select works through, and it is the only combination the product marks
   stale. */
const STALE_AFTER_HOURS = 24

export const STAGE_ORDER: { id: EncounterLifecycle; label: string }[] = [
  { id: 'OPEN', label: 'Reception' },
  { id: 'TRIAGED', label: 'Triage' },
  { id: 'ACTIVE', label: 'Clinical' },
  { id: 'READY', label: 'Ready' },
  { id: 'CLOSED', label: 'Closed' },
]

export function stageLabel(lifecycle: EncounterLifecycle) {
  return STAGE_ORDER.find((stage) => stage.id === lifecycle)?.label ?? 'Reception'
}

export const ENCOUNTER_WARDS = [
  'Emergency',
  'Female',
  'Male',
  'Private 1',
  'Private 2',
  'Maternity',
  'Private',
  'Pediatric',
  'Female 2',
] as const

/* Wards a woman is not admitted to by chance. Maternity and the two female
   wards take female patients; the rest are mixed. */
const FEMALE_WARDS = new Set<string>(['Female', 'Female 2', 'Maternity'])

const FIRST_M = [
  'Adebayo', 'Babatunde', 'Chinedu', 'Damilola', 'Emeka', 'Femi', 'Gbenga',
  'Hakeem', 'Ibrahim', 'Jide', 'Kelechi', 'Lanre', 'Musa', 'Nnamdi', 'Obinna',
  'Sadiq', 'Tunde', 'Uche', 'Yusuf',
]

const FIRST_F = [
  'Abimbola', 'Bola', 'Chiamaka', 'Eno', 'Folake', 'Hafsat', 'Iretioluwa',
  'Joke', 'Kemi', 'Lara', 'Morenike', 'Ngozi', 'Ola', 'Precious', 'Ronke',
  'Sade', 'Uju', 'Yewande', 'Zainab',
]

const LAST = [
  'Abiola', 'Balogun', 'Chukwu', 'Duru', 'Eze', 'Falade', 'Gbadamosi',
  'Habib', 'Ibeh', 'Kalu', 'Lawal', 'Madu', 'Nwachukwu', 'Obi', 'Ogundipe',
  'Okafor', 'Popoola', 'Rasheed', 'Udeh', 'Uzo', 'Wali',
]

const PROVIDERS = [
  'Dr. Ifeoma Nwankwo',
  'Dr. Segun Afolayan',
  'Dr. Hafsat Yusuf',
  'Dr. Bode Adeoye',
  'Dr. Rima Chukwu',
  'Dr. Tunde Balogun',
  'Dr. Amaka Eze',
  'Dr. Jibril Musa',
  'Dr. Kemi Soroye',
  'Dr. Emeka Nwosu',
]

/* Cover labels are invented schemes, plus the one government scheme the demo
   names outright. No real insurer, and the staff benefit is the hospital's own,
   not a partner's. Every HMO name ends in HMO so payerLabel()'s suffix rule
   never has to invent one. */
const COVERS: { kind: DemoEncounter['payerKind']; label: string }[] = [
  { kind: 'NHIS', label: 'NHIS' },
  { kind: 'HMO', label: 'Ashford Health HMO' },
  { kind: 'HMO', label: 'Brightpath Care HMO' },
  { kind: 'HMO', label: 'Lakeshore Mutual HMO' },
  { kind: 'HMO', label: 'Federated Health HMO' },
  { kind: 'STAFF_DISCOUNT', label: 'Staff Discount' },
  { kind: 'SELF', label: 'Self-paying' },
]

type Plan = {
  type: EncounterVisitType
  status: EncounterVisitStatus
  priority: EncounterVisitPriority
  ward: string | null
  idleHours: number
  lifecycle: EncounterLifecycle
  stagesDone: number
  closable?: boolean
}

/* 31 rows: 15 on Active (page 1 of 1), 4 of them pending discharge, and a
   16-row archive so the pagination has something to page through. Every ward
   carries at least one live admission, so no ward tile is dead, and the idle
   thresholds 1/3/7/30 days each land on a different number of rows. */
const PLAN: Plan[] = [
  /* Active. 13 in-patient admissions, one per ward and three more, then the two
     out-patient backlog rows the stale badge is for. */
  { type: 'INPATIENT', status: 'OPEN', priority: 'EMERGENCY', ward: 'Emergency', idleHours: 3, lifecycle: 'ACTIVE', stagesDone: 2 },
  { type: 'INPATIENT', status: 'OPEN', priority: 'URGENT', ward: 'Emergency', idleHours: 7, lifecycle: 'ACTIVE', stagesDone: 3 },
  { type: 'INPATIENT', status: 'OPEN', priority: 'URGENT', ward: 'Male', idleHours: 9, lifecycle: 'TRIAGED', stagesDone: 1 },
  { type: 'INPATIENT', status: 'PENDING_DISCHARGE', priority: 'NORMAL', ward: 'Male', idleHours: 44, lifecycle: 'READY', stagesDone: 4, closable: true },
  { type: 'INPATIENT', status: 'PENDING_ADMISSION', priority: 'NORMAL', ward: 'Female', idleHours: 2, lifecycle: 'OPEN', stagesDone: 0 },
  { type: 'INPATIENT', status: 'PENDING_DISCHARGE', priority: 'URGENT', ward: 'Female', idleHours: 18, lifecycle: 'READY', stagesDone: 4 },
  { type: 'INPATIENT', status: 'PENDING_DISCHARGE', priority: 'NORMAL', ward: 'Female 2', idleHours: 26, lifecycle: 'READY', stagesDone: 4, closable: true },
  { type: 'INPATIENT', status: 'OPEN', priority: 'NORMAL', ward: 'Private', idleHours: 20, lifecycle: 'ACTIVE', stagesDone: 2, closable: true },
  { type: 'INPATIENT', status: 'OPEN', priority: 'NORMAL', ward: 'Private 1', idleHours: 11, lifecycle: 'ACTIVE', stagesDone: 2 },
  { type: 'INPATIENT', status: 'DISCHARGE_REQUESTED', priority: 'NORMAL', ward: 'Private 1', idleHours: 33, lifecycle: 'READY', stagesDone: 4 },
  { type: 'INPATIENT', status: 'OPEN', priority: 'NORMAL', ward: 'Private 2', idleHours: 100, lifecycle: 'TRIAGED', stagesDone: 1 },
  { type: 'INPATIENT', status: 'OPEN', priority: 'NORMAL', ward: 'Maternity', idleHours: 800, lifecycle: 'ACTIVE', stagesDone: 3 },
  { type: 'INPATIENT', status: 'OPEN', priority: 'NORMAL', ward: 'Pediatric', idleHours: 5, lifecycle: 'ACTIVE', stagesDone: 2 },
  { type: 'OUTPATIENT', status: 'OPEN', priority: 'NORMAL', ward: null, idleHours: 200, lifecycle: 'ACTIVE', stagesDone: 2, closable: true },
  { type: 'OUTPATIENT', status: 'OPEN', priority: 'EMERGENCY', ward: null, idleHours: 30, lifecycle: 'ACTIVE', stagesDone: 3 },

  /* Archive. Twelve closed visits and four cancellations. */
  { type: 'INPATIENT', status: 'CLOSED', priority: 'NORMAL', ward: 'Female', idleHours: 240, lifecycle: 'CLOSED', stagesDone: 5 },
  { type: 'INPATIENT', status: 'CLOSED', priority: 'NORMAL', ward: 'Pediatric', idleHours: 400, lifecycle: 'CLOSED', stagesDone: 5 },
  { type: 'INPATIENT', status: 'CLOSED', priority: 'NORMAL', ward: 'Male', idleHours: 600, lifecycle: 'CLOSED', stagesDone: 5 },
  { type: 'INPATIENT', status: 'CLOSED', priority: 'NORMAL', ward: 'Private 1', idleHours: 96, lifecycle: 'CLOSED', stagesDone: 5 },
  { type: 'INPATIENT', status: 'CLOSED', priority: 'NORMAL', ward: 'Private 2', idleHours: 168, lifecycle: 'CLOSED', stagesDone: 5 },
  { type: 'INPATIENT', status: 'CLOSED', priority: 'NORMAL', ward: 'Maternity', idleHours: 720, lifecycle: 'CLOSED', stagesDone: 5 },
  { type: 'INPATIENT', status: 'CLOSED', priority: 'NORMAL', ward: 'Emergency', idleHours: 24, lifecycle: 'CLOSED', stagesDone: 5 },
  { type: 'INPATIENT', status: 'CLOSED', priority: 'NORMAL', ward: 'Female 2', idleHours: 48, lifecycle: 'CLOSED', stagesDone: 5 },
  { type: 'INPATIENT', status: 'CLOSED', priority: 'NORMAL', ward: 'Private', idleHours: 120, lifecycle: 'CLOSED', stagesDone: 5 },
  { type: 'INPATIENT', status: 'CLOSED', priority: 'URGENT', ward: 'Pediatric', idleHours: 300, lifecycle: 'CLOSED', stagesDone: 5 },
  { type: 'OUTPATIENT', status: 'CLOSED', priority: 'NORMAL', ward: null, idleHours: 96, lifecycle: 'CLOSED', stagesDone: 5 },
  { type: 'OUTPATIENT', status: 'CLOSED', priority: 'NORMAL', ward: null, idleHours: 720, lifecycle: 'CLOSED', stagesDone: 5 },
  { type: 'OUTPATIENT', status: 'CANCELLED', priority: 'NORMAL', ward: null, idleHours: 72, lifecycle: 'CLOSED', stagesDone: 3 },
  { type: 'OUTPATIENT', status: 'CANCELLED', priority: 'EMERGENCY', ward: null, idleHours: 2, lifecycle: 'CLOSED', stagesDone: 2 },
  { type: 'OUTPATIENT', status: 'CANCELLED', priority: 'NORMAL', ward: null, idleHours: 400, lifecycle: 'CLOSED', stagesDone: 3 },
  { type: 'DIRECT_SERVICE', status: 'CLOSED', priority: 'NORMAL', ward: null, idleHours: 120, lifecycle: 'CLOSED', stagesDone: 5 },
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const DAYS_IN_MONTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

/* The preview's now: 16:20 on the Wednesday 12 March 2026 the app chrome prints.
   Fixed, so an age is the same string on the server and on the client. */
const NOW = { year: 2026, month: 2, day: 12, minutes: 16 * 60 + 20 }

function pad(value: number, width = 2) {
  return value.toString().padStart(width, '0')
}

/* Walks the clock back by whole hours with plain integer arithmetic, so the
   timestamp never goes through Date and never shifts with the host timezone. */
function stampBack(hours: number) {
  let { year, month, day } = NOW
  let minutes = NOW.minutes - Math.round(hours * 60)
  while (minutes < 0) {
    minutes += 1440
    day -= 1
    if (day === 0) {
      month -= 1
      if (month < 0) {
        month = 11
        year -= 1
      }
      day = DAYS_IN_MONTH[month]
    }
  }
  return `${MONTHS[month]} ${pad(day)}, ${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`
}

/* Days a stale badge counts, the floor of the hours the product divides by 24. */
export function staleDays(idleHours: number) {
  return Math.floor(idleHours / 24)
}

/* The string the Patient column prints as the payer line. The scheme types keep
   the product's own wording; an HMO name is upper-cased and given the HMO
   suffix, because that is the one label rule the shipped badge applies. */
export function payerLabel(row: DemoEncounter) {
  if (row.payerKind === 'HMO') {
    const base = row.payerLabel.trim().toUpperCase()
    return base.endsWith('HMO') ? base : `${base} HMO`
  }
  return row.payerLabel
}

/* Linear congruential generator: stable across server and client renders, which
   Math.random is not. */
function lcg(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

const pick = <T,>(rand: () => number, pool: readonly T[]): T => pool[Math.floor(rand() * pool.length)]

function buildEncounters(): DemoEncounter[] {
  const rand = lcg(20260320)
  const taken = new Set<string>()

  /* Re-draws a name until it is new, so no two rows on the page carry the same
     patient and a reader cannot think they are looking at one visit twice. */
  const uniqueName = (male: boolean) => {
    for (let attempt = 0; attempt < 40; attempt += 1) {
      const name = `${pick(rand, male ? FIRST_M : FIRST_F)} ${pick(rand, LAST)}`
      if (!taken.has(name)) {
        taken.add(name)
        return name
      }
    }
    const fallback = `${pick(rand, FIRST_F)} ${pick(rand, LAST)} ${taken.size}`
    taken.add(fallback)
    return fallback
  }

  return PLAN.map((plan, index) => {
    const cover = pick(rand, COVERS)
    const number = index + 1
    const female = plan.ward ? FEMALE_WARDS.has(plan.ward) : rand() > 0.5
    return {
      id: `enc-${number}`,
      identifier: `ENC-05${pad(number)}`,
      patientName: uniqueName(!female),
      patientMrn: `MRN-2026-07${pad(number)}`,
      payerKind: cover.kind,
      payerLabel: cover.label,
      row: number,
      provider: pick(rand, PROVIDERS),
      openedAt: stampBack(plan.idleHours),
      idleHours: plan.idleHours,
      visitType: plan.type,
      priority: plan.priority,
      visitStatus: plan.status,
      lifecycle: plan.lifecycle,
      stagesDone: plan.stagesDone,
      isClosable: plan.closable ?? false,
      ward: plan.ward,
      stale:
        plan.status === 'OPEN' && plan.type === 'OUTPATIENT' && plan.idleHours > STALE_AFTER_HOURS,
    }
  })
}

export const encounterRows: DemoEncounter[] = buildEncounters()

/* What the table's search box matches: the identity a clerk would have in front
   of them, plus the reference, the clinician and the ward. */
export function matchesQuery(row: DemoEncounter, term: string) {
  return `${row.patientName} ${row.patientMrn} ${row.identifier} ${row.provider} ${row.payerLabel} ${row.ward ?? ''}`
    .toLowerCase()
    .includes(term)
}