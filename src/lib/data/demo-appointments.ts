/* Appointment book for the preview's appointments screen.
   The status enum, the column order and the filter tabs mirror the shipped
   appointments page. Every VALUE is generated from a fixed seed off the pools
   below, so the book is byte-stable across builds and identical on the server
   and the client, which Math.random is not. No name, mailbox or handset number
   here belongs to a real person or facility: mailboxes sit on the reserved
   example.com domain and the numbers are shaped like Nigerian mobiles without
   being issued. See AGENTS.md rule 8 and the "synthetic records" note in the
   demo shell. */

export type AppointmentStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'CANCELLED'
  | 'COMPLETED'
  | 'NO_SHOW'

/* Tab order is the enum order the product renders, so the filter row never has
   to be re-sorted to agree with the pills. */
export const APPOINTMENT_STATUSES: AppointmentStatus[] = [
  'PENDING',
  'CONFIRMED',
  'CANCELLED',
  'COMPLETED',
  'NO_SHOW',
]

export type AppointmentProvider = { name: string; specialty: string }

export type Appointment = {
  id: string
  reference: string
  patientName: string
  patientEmail: string
  patientPhone: string
  /** 'MMM DD, YYYY', the format the table prints. */
  date: string
  /** 24-hour clock, 'HH:MM'. */
  startTime: string
  endTime: string
  provider: AppointmentProvider
  /** Reason the booking was made. Empty renders as the em dash, as it does live. */
  notes: string
  status: AppointmentStatus
}

const FIRST_M = [
  'Adebayo', 'Chibuike', 'Emeka', 'Hakeem', 'Ibrahim', 'Kelechi', 'Musa',
  'Nnamdi', 'Sadiq', 'Uche', 'Yusuf', 'Bello', 'Dele', 'Kayode', 'Tunde',
]

const FIRST_F = [
  'Abimbola', 'Bola', 'Chiamaka', 'Eno', 'Folake', 'Halima', 'Joke', 'Kemi',
  'Morenike', 'Ngozi', 'Precious', 'Sade', 'Yewande', 'Zainab', 'Adaeze', 'Gifty',
]

const LAST = [
  'Abiola', 'Balogun', 'Chukwu', 'Duru', 'Eze', 'Falade', 'Habib', 'Kalu',
  'Lawal', 'Obi', 'Ogundipe', 'Rasheed', 'Tajudeen', 'Udeh', 'Uzo', 'Wali',
]

const PROVIDERS: AppointmentProvider[] = [
  { name: 'Dr. T. Adeyemi', specialty: 'General Practice' },
  { name: 'Dr. N. Balogun', specialty: 'Cardiology' },
  { name: 'Dr. S. Yusuf', specialty: 'Obstetrics & Gynaecology' },
  { name: 'Dr. K. Eze', specialty: 'Paediatrics' },
  { name: 'Dr. M. Abubakar', specialty: 'Orthopaedics' },
  { name: 'Dr. A. Okonkwo', specialty: 'Internal Medicine' },
]

/* Ten weekdays from the header's "today", so the book reads as a forward
   schedule with a few stragglers behind it. */
const DATES = [
  'Mar 10, 2026', 'Mar 11, 2026', 'Mar 12, 2026', 'Mar 13, 2026',
  'Mar 16, 2026', 'Mar 17, 2026', 'Mar 18, 2026', 'Mar 19, 2026',
  'Mar 20, 2026', 'Mar 23, 2026',
]

const SLOTS: [string, string][] = [
  ['09:00', '10:00'],
  ['10:30', '11:15'],
  ['11:30', '12:15'],
  ['12:45', '13:30'],
  ['14:00', '14:45'],
  ['15:15', '16:00'],
  ['16:30', '17:15'],
]

const REASONS = [
  'Follow-up on abdominal ultrasound results',
  'Routine blood pressure review',
  'Post-operative wound check',
  'Second review of persistent cough',
  'Quarterly diabetes clinic',
  'Antenatal booking, 24 weeks',
  'Paediatric immunisation visit',
  'Skin rash, three-day history',
  'Knee pain after a fall at home',
  'Repeat prescription collection',
  '',
  '',
]

/* 44 bookings: PENDING 11, CONFIRMED 15, CANCELLED 7, COMPLETED 8, NO_SHOW 3. */
const TOTAL = 44
const SPREAD: Record<AppointmentStatus, number> = {
  PENDING: 11,
  CONFIRMED: 15,
  CANCELLED: 7,
  COMPLETED: 8,
  NO_SHOW: 3,
}

/* Linear congruential generator, same construction as the register fixture so
   the two books are generated the same way and neither drifts between the
   server render and hydration. */
function lcg(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

const pick = <T,>(rand: () => number, pool: readonly T[]): T => pool[Math.floor(rand() * pool.length)]

function pad(value: number, width = 2) {
  return value.toString().padStart(width, '0')
}

function phone(rand: () => number) {
  return `+234 8${Math.floor(rand() * 10)}${Math.floor(rand() * 10)} ${pad(
    Math.floor(rand() * 1000),
    3,
  )} ${pad(Math.floor(rand() * 10000), 4)}`
}

function buildBook(): Appointment[] {
  const rand = lcg(20260318)

  /* Interleave the statuses so the table does not read as five sorted blocks,
     while the per-tab counts stay exactly what SPREAD declares. */
  const statuses: AppointmentStatus[] = APPOINTMENT_STATUSES.flatMap((status) =>
    Array<AppointmentStatus>(SPREAD[status]).fill(status),
  )
  if (statuses.length !== TOTAL) {
    throw new Error(`appointment fixture: ${statuses.length} statuses for ${TOTAL} rows`)
  }
  const shuffled = statuses
    .map((status, i) => ({ status, key: rand(), i }))
    .sort((a, b) => a.key - b.key)
    .map((entry) => entry.status)

  const rows: Appointment[] = []
  for (let i = 0; i < TOTAL; i += 1) {
    const male = rand() > 0.5
    const first = pick(rand, male ? FIRST_M : FIRST_F)
    const last = pick(rand, LAST)
    const [startTime, endTime] = pick(rand, SLOTS)

    rows.push({
      id: `apt-${i + 1}`,
      reference: `APT-2026-${pad(i + 1, 4)}`,
      patientName: `${first} ${last}`,
      patientEmail: `${first}.${last}@example.com`.toLowerCase(),
      patientPhone: phone(rand),
      date: pick(rand, DATES),
      startTime,
      endTime,
      provider: pick(rand, PROVIDERS),
      notes: pick(rand, REASONS),
      status: shuffled[i],
    })
  }
  return rows
}

export const appointmentBook: Appointment[] = buildBook()

export const APPOINTMENT_PAGE_SIZE = 10

/* Read off the rows rather than declared, so a tab can never disagree with
   what the table would show for it. */
export const appointmentCounts: Record<AppointmentStatus, number> = APPOINTMENT_STATUSES.reduce(
  (acc, status) => ({ ...acc, [status]: appointmentBook.filter((row) => row.status === status).length }),
  {} as Record<AppointmentStatus, number>,
)
