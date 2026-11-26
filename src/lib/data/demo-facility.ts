/* Ward and bed book for the preview's facility-management screens.
   Field names, enums and occupancy rules follow the shipped Southward pages.
   Every VALUE is synthetic — no ward, bed number or patient here belongs to a
   real facility record (AGENTS.md rule 8, NDPA 2023). */

export type WardType = 'GENERAL' | 'PRIVATE' | 'SEMI_PRIVATE' | 'ICU' | 'NICU'
export type BedType = 'SINGLE_BED' | 'DOUBLE_BED' | 'DELUXE_BED' | 'ICU_BED' | 'NICU_BED'
export type WardBlock = 'MAIN' | 'MARY_OMOYEMI'

export type Ward = {
  id: string
  name: string
  wardType: WardType
  floor: string
  block: WardBlock
  capacity: number
  currentOccupancy: number
  availableBeds: number
  isFull: boolean
  utilizationPercentage: number
}

export type Bed = {
  id: string
  bedNumber: string
  bedType: BedType
  wardId: string
  wardName: string
  isAvailable: boolean
  currentOccupantId?: string
  currentPatientName?: string
}

export const WARD_TYPES: WardType[] = ['GENERAL', 'PRIVATE', 'SEMI_PRIVATE', 'ICU', 'NICU']

export const BED_TYPES: BedType[] = [
  'SINGLE_BED',
  'DOUBLE_BED',
  'DELUXE_BED',
  'ICU_BED',
  'NICU_BED',
]

export const BED_TYPE_LABEL: Record<BedType, string> = {
  SINGLE_BED: 'Single',
  DOUBLE_BED: 'Double',
  DELUXE_BED: 'Deluxe',
  ICU_BED: 'ICU Bed',
  NICU_BED: 'NICU Bed',
}

export const WARD_FLOORS = [
  { value: 'Ground', label: 'Ground Floor' },
  { value: '1st', label: '1st Floor' },
]

export const WARD_BLOCKS: { value: WardBlock; label: string }[] = [
  { value: 'MAIN', label: 'Main' },
  { value: 'MARY_OMOYEMI', label: 'Mary Omoyemi' },
]

type WardSeed = Pick<Ward, 'name' | 'wardType' | 'floor' | 'block' | 'capacity' | 'currentOccupancy'>

const WARD_SEEDS: WardSeed[] = [
  { name: 'General Ward A', wardType: 'GENERAL', floor: 'Ground', block: 'MAIN', capacity: 30, currentOccupancy: 24 },
  { name: 'General Ward B', wardType: 'GENERAL', floor: '1st', block: 'MAIN', capacity: 30, currentOccupancy: 19 },
  { name: 'Intensive Care', wardType: 'ICU', floor: 'Ground', block: 'MAIN', capacity: 12, currentOccupancy: 11 },
  { name: 'Neonatal Care', wardType: 'NICU', floor: '1st', block: 'MARY_OMOYEMI', capacity: 10, currentOccupancy: 7 },
  { name: 'Private Suite 1', wardType: 'PRIVATE', floor: '1st', block: 'MAIN', capacity: 8, currentOccupancy: 8 },
  { name: 'Semi-Private Ward', wardType: 'SEMI_PRIVATE', floor: 'Ground', block: 'MARY_OMOYEMI', capacity: 16, currentOccupancy: 9 },
  { name: 'Emergency Observation', wardType: 'GENERAL', floor: 'Ground', block: 'MAIN', capacity: 20, currentOccupancy: 14 },
  { name: 'Paediatric Ward', wardType: 'GENERAL', floor: '1st', block: 'MARY_OMOYEMI', capacity: 18, currentOccupancy: 12 },
]

export const wards: Ward[] = WARD_SEEDS.map((seed, index) => ({
  ...seed,
  id: `ward-${index + 1}`,
  availableBeds: Math.max(0, seed.capacity - seed.currentOccupancy),
  isFull: seed.currentOccupancy >= seed.capacity,
  utilizationPercentage:
    seed.capacity === 0 ? 0 : Math.round((seed.currentOccupancy / seed.capacity) * 100),
}))

type BedSeed = {
  bedNumber: string
  bedType: BedType
  ward: number
  occupant?: string
}

const BED_SEEDS: BedSeed[] = [
  { bedNumber: '101', bedType: 'SINGLE_BED', ward: 0, occupant: 'Amara Okafor' },
  { bedNumber: '102', bedType: 'SINGLE_BED', ward: 0, occupant: 'Tobi Adeniran' },
  { bedNumber: '103', bedType: 'DOUBLE_BED', ward: 0 },
  { bedNumber: '104', bedType: 'SINGLE_BED', ward: 0, occupant: 'Grace Ibekwe' },
  { bedNumber: '105', bedType: 'SINGLE_BED', ward: 0 },
  { bedNumber: '201', bedType: 'SINGLE_BED', ward: 1, occupant: 'Chidi Nwosu' },
  { bedNumber: '202', bedType: 'DOUBLE_BED', ward: 1 },
  { bedNumber: '203', bedType: 'SINGLE_BED', ward: 1, occupant: 'Fatima Bello' },
  { bedNumber: '204', bedType: 'SINGLE_BED', ward: 1 },
  { bedNumber: '301', bedType: 'ICU_BED', ward: 2, occupant: 'Oluwaseun Adeyemi' },
  { bedNumber: '302', bedType: 'ICU_BED', ward: 2, occupant: 'Ngozi Eze' },
  { bedNumber: '303', bedType: 'ICU_BED', ward: 2 },
  { bedNumber: '304', bedType: 'ICU_BED', ward: 2, occupant: 'Musa Danladi' },
  { bedNumber: '401', bedType: 'NICU_BED', ward: 3, occupant: 'Infant Balogun' },
  { bedNumber: '402', bedType: 'NICU_BED', ward: 3 },
  { bedNumber: '403', bedType: 'NICU_BED', ward: 3, occupant: 'Infant Adebayo' },
  { bedNumber: '501', bedType: 'DELUXE_BED', ward: 4, occupant: 'Bisi Akinwale' },
  { bedNumber: '502', bedType: 'DELUXE_BED', ward: 4, occupant: 'Kelechi Obi' },
  { bedNumber: '601', bedType: 'DOUBLE_BED', ward: 5, occupant: 'Yusuf Bello' },
  { bedNumber: '602', bedType: 'DOUBLE_BED', ward: 5 },
  { bedNumber: '603', bedType: 'SINGLE_BED', ward: 5, occupant: 'Zainab Sani' },
  { bedNumber: '701', bedType: 'SINGLE_BED', ward: 6, occupant: 'Folake Adeyemi' },
  { bedNumber: '702', bedType: 'SINGLE_BED', ward: 6 },
  { bedNumber: '801', bedType: 'SINGLE_BED', ward: 7, occupant: 'Halima Umar' },
]

export const beds: Bed[] = BED_SEEDS.map((seed, index) => {
  const ward = wards[seed.ward % wards.length]
  return {
    id: `bed-${index + 1}`,
    bedNumber: seed.bedNumber,
    bedType: seed.bedType,
    wardId: ward.id,
    wardName: ward.name,
    isAvailable: !seed.occupant,
    currentOccupantId: seed.occupant ? `patient-${index + 1}` : undefined,
    currentPatientName: seed.occupant,
  }
})

export const BED_PAGE_SIZE = 20
