/* Patient registration roster for the preview. Every value is generated from a
   fixed seed off the arrays below, so the page is byte-stable across builds and
   stable between server and client. No field corresponds to a real person,
   facility, insurer or government scheme — see AGENTS.md rule 8 and the
   "synthetic records" note in the demo shell. The NIN and MRN shapes are
   realistic so the table reads correctly, but the digits are not issued. */

export type RegistrationStatus = 'REGISTERED' | 'PENDING'
export type CoverKind = 'HMO' | 'NHIS' | 'SELF' | 'STAFF_DISCOUNT'

export type RegistrationRecord = {
  id: string
  row: number
  firstName: string
  lastName: string
  dob: string
  sex: 'MALE' | 'FEMALE'
  mrn: string
  maritalStatus: string
  phone: string
  state: string
  street: string
  emergencyContact: string
  nin: string
  status: RegistrationStatus
  deceased: boolean
  cover: CoverKind
  coverLabel: string
  bloodGroup: string
  allergies: string[]
  lastSeen: string
  conditions: string[]
}

const FIRST_M = [
  'Adebayo', 'Babatunde', 'Chibuike', 'Damilola', 'Emeka', 'Folarin', 'Gbenga',
  'Hakeem', 'Ibrahim', 'Jide', 'Kelechi', 'Lanre', 'Musa', 'Nnamdi', 'Obinna',
  'Sadiq', 'Tunde', 'Uche', 'Yusuf', 'Zubairu', 'Bello', 'Chidi', 'Dele', 'Efe',
  'Femi', 'Gbolahan', 'Hassan', 'Ikechukwu', 'Jimoh', 'Kayode',
]

const FIRST_F = [
  'Abimbola', 'Bola', 'Chiamaka', 'Damilola', 'Eno', 'Folake', 'Gbolake',
  'Halima', 'Iretioluwa', 'Joke', 'Kemi', 'Lara', 'Morenike', 'Ngozi', 'Ola',
  'Precious', 'Ronke', 'Sade', 'Temitope', 'Uju', 'Yewande', 'Zainab', 'Adaeze',
  'Bisi', 'Chioma', 'Dupe', 'Ezinne', 'Fadekemi', 'Gifty', 'Hauwa', 'Idowu',
]

const LAST = [
  'Abiola', 'Balogun', 'Chukwu', 'Duru', 'Eze', 'Falade', 'Gbadamosi', 'Habib',
  'Ibeh', 'Jide', 'Kalu', 'Lawal', 'Madu', 'Nwachukwu', 'Obi', 'Ogundipe',
  'Okafor', 'Popoola', 'Quaquee', 'Rasheed', 'Sadiq', 'Tajudeen', 'Udeh', 'Uzo',
  'Wali', 'Yusuf', 'Adegbite', 'Bello', 'Danjuma', 'Ekwueme', 'Fagbemi', 'Gboyega',
]

const STATES = [
  'Kogi', 'Lagos', 'Ogun', 'Oyo', 'Enugu', 'Rivers', 'Kano', 'Abuja', 'Imo',
  'Anambra', 'Kwara', 'Nasarawa',
]

const STREETS = [
  'Ijao Road', 'Allen Avenue', 'Obafemi Awolowo Way', 'Ajaokuta Road', 'Murtala Road',
  'Ibadan Road', 'Iyako Road', 'Awolowo Estate', 'Gowon Road', 'Zaria Road',
  'Nnamdi Azikiwe Street', 'Maryland Avenue', 'Gana Street', 'Dantata Street',
  'Plot 14 Cadogan Close', 'Olumo Street', 'Kuyate Close', 'Emir Road',
]

const COVERS: { kind: CoverKind; label: string }[] = [
  { kind: 'HMO', label: 'Crestline Health HMO' },
  { kind: 'HMO', label: 'Sahara Assurance Health' },
  { kind: 'HMO', label: 'Meridian Mutual Health' },
  { kind: 'HMO', label: 'Northern Star Health Plan' },
  { kind: 'HMO', label: 'Delta Cover Health' },
  { kind: 'NHIS', label: 'NHIS' },
  { kind: 'SELF', label: 'Self-paying' },
  { kind: 'STAFF_DISCOUNT', label: 'Staff Discount' },
]

const MARITAL = ['MARRIED', 'MARRIED', 'MARRIED', 'SINGLE', 'SINGLE', 'WIDOWED', 'DIVORCED']
const BLOOD = ['O+', 'A+', 'B+', 'AB+', 'O-', 'A-', 'B-', 'AB-']
const GENOTYPE = ['AA', 'AS', 'AA', 'AC', 'AA', 'AS']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const ALLERGY_POOL = [
  'Penicillin', 'Sulfa drugs', 'Aspirin', 'Latex', 'Iodinated contrast', 'Shellfish', 'None',
]
const CONDITION_POOL = [
  'Hypertension', 'Type 2 diabetes', 'Asthma', 'Peptic ulcer disease', 'Sickle cell trait',
  'Chronic kidney disease', 'Osteoarthritis', 'Hypothyroidism', 'Epilepsy', 'Migraine', 'None',
]

const TOTAL = 422
const REGISTERED = 345
const PENDING = 75
const DECEASED = [137, 402]
const FIRST_MRN = 431

/* Linear congruential generator: stable across server and client renders, which
   Math.random is not, so the SSR and hydration passes cannot disagree. */
function lcg(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

const pick = <T,>(rand: () => number, pool: readonly T[]): T => pool[Math.floor(rand() * pool.length)]

function initials(first: string, last: string) {
  return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase()
}

function pad(value: number, width = 2) {
  return value.toString().padStart(width, '0')
}

/* Nigerian mobile numbers are 10 digits after the country code, written as
   +234 8XX XXX XXXX. The 803/906 style prefixes are what real handsets use. */
function phone(rand: () => number) {
  return `+234 8${Math.floor(rand() * 10)}${Math.floor(rand() * 10)} ${pad(
    Math.floor(rand() * 1000),
    3,
  )} ${pad(Math.floor(rand() * 10000), 4)}`
}

function buildRoster(): RegistrationRecord[] {
  const rand = lcg(20260312)
  const active = TOTAL - DECEASED.length

  /* Interleave the two registration statuses so the table does not read as two
     sorted blocks, while keeping the exact counts the stat tiles report. */
  const statuses: RegistrationStatus[] = [
    ...Array<RegistrationStatus>(REGISTERED).fill('REGISTERED'),
    ...Array<RegistrationStatus>(PENDING).fill('PENDING'),
  ]
  const shuffled = statuses
    .map((status, i) => ({ status, key: rand(), i }))
    .sort((a, b) => a.key - b.key)
    .map((entry) => entry.status)

  const rows: RegistrationRecord[] = []
  for (let i = 0; i < TOTAL; i += 1) {
    const sex = rand() > 0.5 ? 'MALE' : 'FEMALE'
    const first = pick(rand, sex === 'MALE' ? FIRST_M : FIRST_F)
    const last = pick(rand, LAST)
    const cover = pick(rand, COVERS)
    const status = i < active ? shuffled[i] : 'REGISTERED'

    const year = 1938 + Math.floor(rand() * 62)
    const month = MONTHS[Math.floor(rand() * 12)]
    const day = 1 + Math.floor(rand() * 28)

    rows.push({
      id: `reg-${i + 1}`,
      row: i + 1,
      firstName: first,
      lastName: last,
      dob: `${pad(day)} ${month} ${year}`,
      sex,
      mrn: `MRN-2026-${pad(FIRST_MRN - i, 4)}`,
      maritalStatus: pick(rand, MARITAL),
      phone: phone(rand),
      state: pick(rand, STATES),
      street: pick(rand, STREETS),
      emergencyContact: phone(rand),
      nin: Array.from({ length: 11 }, () => Math.floor(rand() * 10)).join(''),
      status,
      deceased: DECEASED.includes(i),
      cover: cover.kind,
      coverLabel: cover.label,
      bloodGroup: `${pick(rand, BLOOD)} ${pick(rand, GENOTYPE)}`,
      allergies: [pick(rand, ALLERGY_POOL)],
      lastSeen: `${pad(1 + Math.floor(rand() * 28))} ${month} 2026`,
      conditions: [pick(rand, CONDITION_POOL)],
    })
  }
  return rows
}

export const registrationRoster: RegistrationRecord[] = buildRoster()

export const REGISTRATION_TOTALS = {
  total: registrationRoster.length,
  registered: registrationRoster.filter((r) => !r.deceased && r.status === 'REGISTERED').length,
  walkIn: registrationRoster.filter((r) => !r.deceased && r.status === 'PENDING').length,
  er: 0,
  ipd: 0,
  deceased: registrationRoster.filter((r) => r.deceased).length,
}

export const PAGE_SIZE = 50

/* Portrait set rendered into public/avatars by scripts/generate-avatars.mjs. The
   files are committed, so nothing here is fetched at runtime and the demo works
   offline. */
export const AVATAR_COUNT = 24

/* One face per row, stepped so no two neighbouring rows repeat and the whole set
   comes round again only after 24 rows. Fixed, so a row always draws the same
   face. */
export function avatarForRow(row: number) {
  return `/avatars/face-${((row * 7) % AVATAR_COUNT) + 1}.svg`
}
