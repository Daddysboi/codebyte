/* Pharmacy fixture for the preview's pharmacy screen.
   The three tabs, the status filters, the column sets, the pill colours and the
   stock toolbar are lifted from the shipped pharmacy page and its
   DispensingQueueTab / PendingReturnsTab components; every VALUE here is
   generated from fixed seeds off the pools below, and every timestamp is walked
   back from one hard-coded "now" with integer arithmetic, so the server render
   and the hydration pass cannot disagree.

   Nothing in this file belongs to a real person, facility, insurer or
   manufacturer: the patient and requester names are shaped like real ones and
   own nobody, the medication names are invented compounds that are not on any
   formulary, and the batch numbers were never issued. See AGENTS.md rule 8 and
   the "synthetic records" note in the demo shell. */

/* ------------------------------------------------------------------ types */

export type PharmacyTabId = 'dispensing' | 'stock' | 'returns'

/** The shipped DispensingQueueTab's own filter enum. */
export type QueueFilter = 'PENDING' | 'DISPENSED' | 'ALL'

/** The shipped PendingReturnsTab's own filter enum. */
export type ReturnFilter = 'PENDING' | 'APPROVED' | 'REJECTED'

export type ReturnStatus = ReturnFilter

/** The shipped stock select, verbatim and in the shipped order. */
export const DOSAGE_FORMS = [
  'Tablet',
  'Injection',
  'Syrup',
  'Capsule',
  'Suspension',
  'Cream',
  'Gel',
  'Eye Drop',
  'Liquid',
  'Ointment',
  'Inhaler',
  'Suppository',
  'Powder',
  'Drop',
  'Lotion',
  'Infusion',
  'Consumables',
] as const

export type DosageForm = (typeof DOSAGE_FORMS)[number]

export type PricingUnit = 'PACKAGE' | 'BASE'

export type QueueRow = {
  id: string
  /** RX-xxxx, printed as the queue reference. */
  identifier: string
  /** 1-based position, which is also the portrait the row draws. */
  row: number
  patientName: string
  patientMrn: string
  /** A prescription raised at the counter: no encounter behind it. */
  isWalkIn: boolean
  visitType: 'INPATIENT' | 'OUTPATIENT'
  isEmergency: boolean
  /** In-patient and emergency visits accrue, so billing is bypassed. */
  paymentBypassed: boolean
  /** Clean partition: dispensed + ready + awaiting + cancelled. */
  itemCount: number
  dispensedCount: number
  readyCount: number
  awaitingCount: number
  cancelledCount: number
  requestedBy: string
  requesterCount: number
  /** 'MMM DD, HH:mm', the format the table prints. */
  lastActivityAt: string
}

export type StockRow = {
  id: string
  row: number
  drug: string
  strength: string
  dosageForm: DosageForm
  controlled: boolean
  batchNumber: string
  /** 'MMM YYYY', the format the table prints; null renders as No expiry. */
  expiresOn: string | null
  expired: boolean
  quantity: number
  sellingPrice: number
  pricingUnit: PricingUnit
  packageUnit: string
  baseUnit: string
  packSize: string
  adultDosage: string | null
  childDosage: string | null
}

export type ReturnRow = {
  id: string
  row: number
  itemName: string
  quantity: number
  baseUnit: string
  reason: string
  requestedBy: string
  /** 'DD MMM YYYY', the format the table prints. */
  createdAt: string
  returnStatus: ReturnStatus
}

/* ------------------------------------------------------------------ pools */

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

const REQUESTERS = [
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

/* Invented compounds. None of these is a marketed medicine: the stems are
   synthetic, so the table can carry a realistic name/strength/form split
   without putting a real product next to a synthetic patient. */
const DRUGS: {
  name: string
  strength: string
  dosageForm: DosageForm
  controlled?: boolean
  adult?: string
  child?: string
}[] = [
  { name: 'Zolpivia', strength: '500 mg', dosageForm: 'Tablet', adult: '1 tablet twice daily', child: 'Half a tablet twice daily' },
  { name: 'Ambervex', strength: '250 mg', dosageForm: 'Capsule', adult: '1 capsule at night', child: 'Not indicated below 12 years' },
  { name: 'Fenolyte', strength: '5 ml', dosageForm: 'Syrup', adult: '15 ml every 8 hours', child: '5 ml every 8 hours' },
  { name: 'Cardinova', strength: '5 mg', dosageForm: 'Tablet', adult: '1 tablet once daily', child: 'Half a tablet once daily' },
  { name: 'Pulmora', strength: '90 mcg', dosageForm: 'Inhaler', adult: '2 puffs as needed', child: '1 puff as needed' },
  { name: 'Nefrizole', strength: '20 mg', dosageForm: 'Tablet', adult: '1 tablet before breakfast', child: 'Half a tablet once daily' },
  { name: 'Gastrolyn', strength: '400 mg', dosageForm: 'Tablet', adult: '1 tablet twice daily', child: 'Half a tablet twice daily' },
  { name: 'Dermaquil', strength: '1%', dosageForm: 'Cream', adult: 'Apply a thin layer twice daily', child: 'Apply once daily' },
  { name: 'Neurovane', strength: '300 mg', dosageForm: 'Tablet', adult: '1 tablet at night', child: 'Not indicated below 12 years' },
  { name: 'Otisol', strength: '0.3%', dosageForm: 'Eye Drop', adult: '1 drop every 8 hours', child: '1 drop every 8 hours' },
  { name: 'Quinclave', strength: '500 mg/5 ml', dosageForm: 'Suspension', adult: '10 ml every 12 hours', child: '5 ml every 12 hours' },
  { name: 'Thrombex', strength: '40 mg', dosageForm: 'Tablet', adult: '1 tablet twice daily', child: 'Not indicated below 12 years' },
  { name: 'Agerase', strength: '5 mg', dosageForm: 'Tablet', adult: '1 tablet at night', child: 'Half a tablet at night' },
  { name: 'Levocura', strength: '250 mg', dosageForm: 'Tablet', adult: '1 capsule every 8 hours', child: 'Half a capsule every 8 hours' },
  { name: 'Ferroval', strength: '200 mg', dosageForm: 'Tablet', adult: '1 tablet twice daily', child: 'Half a tablet once daily' },
  { name: 'Bronchal', strength: '2 mg/ml', dosageForm: 'Syrup', adult: '10 ml every 8 hours', child: '5 ml every 8 hours' },
  { name: 'Septorin', strength: '1 g', dosageForm: 'Injection', adult: '1 g every 12 hours', child: 'Weight-based, 8 hourly' },
  { name: 'Menthacool', strength: '2%', dosageForm: 'Ointment', adult: 'Apply to the affected area nightly', child: 'Apply once daily' },
  { name: 'Thyrobalance', strength: '50 mcg', dosageForm: 'Tablet', adult: '1 tablet once daily on an empty stomach', child: 'Not indicated below 12 years' },
  { name: 'Immunex', strength: '500 mg', dosageForm: 'Powder', adult: '1 sachet twice daily', child: 'Half a sachet twice daily' },
  { name: 'Rheumaquin', strength: '75 mg', dosageForm: 'Capsule', adult: '1 capsule once daily', child: 'Not indicated below 12 years' },
  { name: 'Vasodil', strength: '5 mg', dosageForm: 'Tablet', adult: '1 tablet every 8 hours', child: 'Not indicated below 12 years' },
  { name: 'Urinolyn', strength: '100 mg', dosageForm: 'Tablet', adult: '1 tablet three times daily', child: 'Half a tablet three times daily' },
  { name: 'Kerafem', strength: '1%', dosageForm: 'Gel', adult: 'Apply a thin layer at night', child: 'Apply once daily' },
  { name: 'Vitarine', strength: '100 IU', dosageForm: 'Drop', adult: '2 drops once daily', child: '1 drop once daily' },
  { name: 'Derma Lotion', strength: '0.5%', dosageForm: 'Lotion', adult: 'Apply twice daily', child: 'Apply once daily' },
  { name: 'Oralisyn', strength: '200 mg', dosageForm: 'Liquid', adult: '10 ml every 8 hours', child: '5 ml every 8 hours' },
  { name: 'Rectisol', strength: '100 mg', dosageForm: 'Suppository', adult: '1 suppository at night', child: 'Half a suppository at night' },
  { name: 'Salvera', strength: '500 ml', dosageForm: 'Infusion', adult: '500 ml over 4 hours', child: 'Volume adjusted by weight' },
  { name: 'Sterile Gauze Pack', strength: '10 x 10 cm', dosageForm: 'Consumables' },
  { name: 'Cannula Set 18G', strength: '18 G', dosageForm: 'Consumables' },
]

/* Selling units, so the "/ Bottle" and "/ Tablet" lines under the price are real
   words rather than a repeat of the dosage form. */
const UNITS: Record<string, { packageUnit: string; baseUnit: string; packSize: string }> = {
  Tablet: { packageUnit: 'Carton', baseUnit: 'Tablet', packSize: '30 tablets' },
  Capsule: { packageUnit: 'Carton', baseUnit: 'Capsule', packSize: '60 capsules' },
  Syrup: { packageUnit: 'Bottle', baseUnit: 'ml', packSize: '100 ml' },
  Liquid: { packageUnit: 'Bottle', baseUnit: 'ml', packSize: '200 ml' },
  Suspension: { packageUnit: 'Bottle', baseUnit: 'ml', packSize: '100 ml' },
  Cream: { packageUnit: 'Tube', baseUnit: 'g', packSize: '30 g' },
  Ointment: { packageUnit: 'Tube', baseUnit: 'g', packSize: '30 g' },
  Gel: { packageUnit: 'Tube', baseUnit: 'g', packSize: '30 g' },
  Lotion: { packageUnit: 'Bottle', baseUnit: 'ml', packSize: '200 ml' },
  'Eye Drop': { packageUnit: 'Carton', baseUnit: 'bottle', packSize: '10 bottles' },
  Drop: { packageUnit: 'Carton', baseUnit: 'bottle', packSize: '12 bottles' },
  Inhaler: { packageUnit: 'Carton', baseUnit: 'inhaler', packSize: '20 inhalers' },
  Injection: { packageUnit: 'Carton', baseUnit: 'vial', packSize: '10 vials' },
  Infusion: { packageUnit: 'Box', baseUnit: 'bag', packSize: '5 bags' },
  Powder: { packageUnit: 'Carton', baseUnit: 'sachet', packSize: '30 sachets' },
  Suppository: { packageUnit: 'Carton', baseUnit: 'piece', packSize: '10 pieces' },
  Consumables: { packageUnit: 'Pack', baseUnit: 'unit', packSize: '50 units' },
}

const RETURN_REASONS = [
  'Patient changed the course after the first three days.',
  'Two cartons arrived with split seals and were quarantined.',
  'Bearing changed mid-course, so the remaining stock came back.',
  'Dose was reduced on review, leaving surplus on the shelf.',
  'Wrong strength was charted; the pharmacy reissued from the correct shelf.',
  'Item was dispensed against the wrong encounter and returned unopened.',
  'Cold-chain excursion logged, remaining units pulled from sale.',
  'Patient recovered before the course was finished.',
]

/* ------------------------------------------------------------------ clock */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

/* The preview's now: 16:20 on the Wednesday 12 March 2026 the app chrome prints.
   Fixed, so a timestamp is the same string on the server and on the client. */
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

/* Walks the calendar back by whole days, for the return dates the shipped table
   prints through toLocaleDateString(). */
function stampDaysBack(days: number) {
  let { year, month, day } = NOW
  let left = days
  while (left > 0) {
    day -= 1
    left -= 1
    if (day === 0) {
      month -= 1
      if (month < 0) {
        month = 11
        year -= 1
      }
      day = DAYS_IN_MONTH[month]
    }
  }
  return `${pad(day)} ${MONTHS[month]} ${year}`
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

/* ------------------------------------------------------------------ queue */

/* One encounter-grouped queue entry. The four item counts are declared here so
   the summary tiles can be read off the rows rather than asserted: the product's
   own guarantee is itemCount = dispensed + ready + awaiting + cancelled, and a
   row with ready and awaiting both at zero is a finished prescription. */
type QueuePlan = {
  visitType: 'INPATIENT' | 'OUTPATIENT'
  walkIn?: boolean
  emergency?: boolean
  dispensed: number
  ready: number
  awaiting: number
  cancelled?: number
  requesters?: number
  idleHours: number
}

/* 24 entries: 18 still owing something and 6 fully dispensed, so the shipped
   PENDING / DISPENSED / ALL split has a number in each. Every pending entry
   carries at least one item in hand or waiting, and two of them are walk-in
   sales with no encounter behind them. */
const QUEUE_PLAN: QueuePlan[] = [
  { visitType: 'INPATIENT', emergency: true, dispensed: 0, ready: 3, awaiting: 1, idleHours: 1 },
  { visitType: 'INPATIENT', dispensed: 1, ready: 1, awaiting: 0, cancelled: 1, requesters: 2, idleHours: 2 },
  { visitType: 'OUTPATIENT', emergency: true, dispensed: 0, ready: 2, awaiting: 2, idleHours: 3 },
  { visitType: 'INPATIENT', dispensed: 1, ready: 0, awaiting: 2, cancelled: 1, idleHours: 4 },
  { visitType: 'INPATIENT', dispensed: 0, ready: 4, awaiting: 0, requesters: 3, idleHours: 5 },
  { visitType: 'OUTPATIENT', dispensed: 0, ready: 1, awaiting: 3, idleHours: 6 },
  { visitType: 'INPATIENT', dispensed: 2, ready: 2, awaiting: 0, idleHours: 8 },
  { visitType: 'OUTPATIENT', dispensed: 0, ready: 0, awaiting: 2, requesters: 2, idleHours: 9 },
  { visitType: 'INPATIENT', dispensed: 1, ready: 1, awaiting: 1, cancelled: 1, idleHours: 11 },
  { visitType: 'OUTPATIENT', dispensed: 0, ready: 3, awaiting: 1, idleHours: 14 },
  { visitType: 'INPATIENT', walkIn: true, dispensed: 2, ready: 0, awaiting: 1, idleHours: 17 },
  { visitType: 'OUTPATIENT', dispensed: 0, ready: 1, awaiting: 0, idleHours: 20 },
  { visitType: 'INPATIENT', dispensed: 1, ready: 0, awaiting: 3, cancelled: 1, requesters: 2, idleHours: 26 },
  { visitType: 'OUTPATIENT', emergency: true, dispensed: 0, ready: 2, awaiting: 1, cancelled: 1, idleHours: 31 },
  { visitType: 'INPATIENT', dispensed: 0, ready: 1, awaiting: 1, idleHours: 38 },
  { visitType: 'OUTPATIENT', dispensed: 2, ready: 1, awaiting: 1, requesters: 2, idleHours: 44 },
  { visitType: 'INPATIENT', dispensed: 0, ready: 0, awaiting: 1, idleHours: 52 },
  { visitType: 'OUTPATIENT', walkIn: true, dispensed: 1, ready: 2, awaiting: 0, idleHours: 68 },

  /* Fully handed over. */
  { visitType: 'INPATIENT', dispensed: 3, ready: 0, awaiting: 0, idleHours: 5 },
  { visitType: 'OUTPATIENT', dispensed: 2, ready: 0, awaiting: 0, idleHours: 12 },
  { visitType: 'INPATIENT', dispensed: 4, ready: 0, awaiting: 0, requesters: 2, idleHours: 29 },
  { visitType: 'OUTPATIENT', dispensed: 1, ready: 0, awaiting: 0, idleHours: 46 },
  { visitType: 'INPATIENT', dispensed: 3, ready: 0, awaiting: 0, idleHours: 73 },
  { visitType: 'OUTPATIENT', dispensed: 2, ready: 0, awaiting: 0, idleHours: 96 },
]

/* ------------------------------------------------------------------ stock */

/* Offsets in months from the fixture's now, and which rows are past it. The
   shipped table prints a past expiry in red, so the set has to be mixed. */
const SHELF_LIFE: Record<string, number[]> = {
  /* -months until expiry */
  Tablet: [-2, 4, 11],
  Capsule: [-1, 6],
  Syrup: [3, 9],
  Cream: [-4, 8],
  Suspension: [5],
  'Eye Drop': [1, 7],
  Inhaler: [10],
  Injection: [-3, 2],
  Ointment: [6],
  Gel: [12],
  Powder: [8],
  Lotion: [14],
  Drop: [3],
  Liquid: [7, 15],
  Infusion: [-1],
  Consumables: [0, 18],
  Suppository: [5],
}

/* ------------------------------------------------------------------ build */

function buildQueue(): QueueRow[] {
  const rand = lcg(20260324)
  const taken = new Set<string>()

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

  return QUEUE_PLAN.map((plan, index) => {
    const number = index + 1
    const male = rand() > 0.5
    const cancelled = plan.cancelled ?? 0
    return {
      id: `phq-${number}`,
      identifier: `RX-2026-${pad(840 + number, 4)}`,
      row: number,
      patientName: plan.walkIn ? `Walk-in · ${uniqueName(male)}` : uniqueName(male),
      patientMrn: plan.walkIn ? '' : `MRN-2026-07${pad(number)}`,
      isWalkIn: plan.walkIn ?? false,
      visitType: plan.visitType,
      isEmergency: plan.emergency ?? false,
      paymentBypassed: plan.visitType === 'INPATIENT' || plan.emergency === true,
      itemCount: plan.dispensed + plan.ready + plan.awaiting + cancelled,
      dispensedCount: plan.dispensed,
      readyCount: plan.ready,
      awaitingCount: plan.awaiting,
      cancelledCount: cancelled,
      requestedBy: pick(rand, REQUESTERS),
      requesterCount: plan.requesters ?? 1,
      lastActivityAt: stampBack(plan.idleHours),
    }
  })
}

function buildStock(): StockRow[] {
  const rand = lcg(20260325)
  return DRUGS.map((drug, index) => {
    const number = index + 1
    const offsets = SHELF_LIFE[drug.dosageForm] ?? [6]
    const offset = offsets[index % offsets.length]
    let month = NOW.month + offset
    let year = NOW.year
    while (month > 11) {
      month -= 12
      year += 1
    }
    while (month < 0) {
      month += 12
      year -= 1
    }
    const units = UNITS[drug.dosageForm]
    const perPack = 2 + Math.floor(rand() * 6)
    const pack: PricingUnit = rand() > 0.55 ? 'PACKAGE' : 'BASE'
    return {
      id: `phs-${number}`,
      row: number,
      drug: drug.name,
      strength: drug.strength,
      dosageForm: drug.dosageForm,
      controlled: drug.controlled ?? false,
      batchNumber: `${String.fromCharCode(65 + (index % 6))}${pad(4100 + index * 7)}/${year % 100}`,
      expiresOn: `${MONTHS[month]} ${year}`,
      expired: offset < 0,
      quantity: 8 + Math.floor(rand() * 940),
      sellingPrice: Math.floor((180 + rand() * 24000) / 10) * 10,
      pricingUnit: pack,
      packageUnit: units.packageUnit,
      baseUnit: units.baseUnit,
      packSize: `${perPack} ${units.baseUnit} per ${units.packageUnit.toLowerCase()}`,
      adultDosage: drug.adult ?? null,
      childDosage: drug.child ?? null,
    }
  })
}

/* 14 requests, six of them still pending, so the shipped PENDING / APPROVED /
   REJECTED split has a row in each and the tab's red badge has a number. */
const RETURN_PLAN: { status: ReturnStatus; daysAgo: number }[] = [
  { status: 'PENDING', daysAgo: 0 },
  { status: 'PENDING', daysAgo: 1 },
  { status: 'PENDING', daysAgo: 1 },
  { status: 'PENDING', daysAgo: 2 },
  { status: 'PENDING', daysAgo: 3 },
  { status: 'PENDING', daysAgo: 5 },
  { status: 'APPROVED', daysAgo: 1 },
  { status: 'APPROVED', daysAgo: 2 },
  { status: 'APPROVED', daysAgo: 4 },
  { status: 'REJECTED', daysAgo: 1 },
  { status: 'REJECTED', daysAgo: 3 },
  { status: 'REJECTED', daysAgo: 7 },
  { status: 'APPROVED', daysAgo: 8 },
  { status: 'REJECTED', daysAgo: 9 },
]

function buildReturns(): ReturnRow[] {
  const rand = lcg(20260326)
  const dispensable = DRUGS.filter((drug) => drug.dosageForm !== 'Consumables')
  return RETURN_PLAN.map((plan, index) => {
    const number = index + 1
    const drug = dispensable[(index * 5) % dispensable.length]
    const units = UNITS[drug.dosageForm]
    const perPack = 2 + ((number * 3) % 6)
    return {
      id: `phr-${number}`,
      row: number,
      itemName: `${drug.name} ${drug.strength}`,
      quantity: perPack * (1 + (number % 4)),
      baseUnit: units.baseUnit,
      reason: RETURN_REASONS[index % RETURN_REASONS.length],
      requestedBy: pick(rand, REQUESTERS),
      createdAt: stampDaysBack(plan.daysAgo),
      returnStatus: plan.status,
    }
  })
}

export const dispensingQueue: QueueRow[] = buildQueue()
export const pharmacyStock: StockRow[] = buildStock()
export const pendingReturns: ReturnRow[] = buildReturns()

/* ------------------------------------------------------------------ filters */

/* The shipped queue and returns tabs both page at 20
   (DispensingQueueTab.tsx:166, PendingReturnsTab.tsx:46). */
export const PHARMACY_PAGE_SIZE = 20

/* The shipped DispensingQueueTab's filter row, in its own order. */
export const QUEUE_FILTERS: { value: QueueFilter; label: string }[] = [
  { value: 'PENDING', label: 'Pending' },
  { value: 'DISPENSED', label: 'Dispensed' },
  { value: 'ALL', label: 'All' },
]

/* The shipped PendingReturnsTab's filter row, in its own order. */
export const RETURN_FILTERS: { value: ReturnFilter; label: string }[] = [
  { value: 'PENDING', label: 'Pending' },
  { value: 'APPROVED', label: 'Approved' },
  { value: 'REJECTED', label: 'Rejected' },
]

/* A row still owes a handover when something is in hand or waiting. A finished
   prescription has nothing ready, nothing waiting and nothing cancelled. */
function isPending(row: QueueRow) {
  return row.readyCount + row.awaitingCount > 0
}

function isDispensed(row: QueueRow) {
  return row.itemCount > 0 && row.dispensedCount === row.itemCount
}

export function matchesQueue(row: QueueRow, filter: QueueFilter, term: string) {
  if (filter === 'PENDING' && !isPending(row)) return false
  if (filter === 'DISPENSED' && !isDispensed(row)) return false
  if (!term) return true
  return `${row.patientName} ${row.patientMrn} ${row.identifier} ${row.requestedBy}`
    .toLowerCase()
    .includes(term)
}

export function matchesStock(row: StockRow, form: string, term: string) {
  if (form && row.dosageForm !== form) return false
  if (!term) return true
  return `${row.drug} ${row.strength} ${row.dosageForm} ${row.batchNumber}`
    .toLowerCase()
    .includes(term)
}

/* Every count below is read off the rows, so a badge or a caption can never
   disagree with what a table would show for the same filter. */
export const pharmacyTotals = {
  pendingEntries: dispensingQueue.filter(isPending).length,
  pendingReturns: pendingReturns.filter((row) => row.returnStatus === 'PENDING').length,
  expiredBatches: pharmacyStock.filter((row) => row.expired).length,
  stockLines: pharmacyStock.length,
}