/* Central stock book for the preview's inventory screen.
   Columns, batch selection and the search/filter row follow the shipped
   inventory page. Every VALUE is synthetic: no drug, batch number, facility or
   supplier here belongs to a real record (AGENTS.md rule 8, NDPA 2023). */

export type DosageForm =
  | 'Tablet'
  | 'Capsule'
  | 'Injection'
  | 'Syrup'
  | 'Suspension'
  | 'Infusion'
  | 'Cream'
  | 'Ointment'
  | 'Eye Drop'
  | 'Inhaler'
  | 'Sachet'

export type InventoryBatch = {
  id: string
  batchNumber: string
  quantity: number
  expiresOn: string
}

export type InventoryItem = {
  id: string
  identifier: string
  name: string
  strength: string
  dosageForm: DosageForm
  baseUnit: string
  quantity: number
  packageUnit?: string
  conversionFactor?: number
  batches: InventoryBatch[]
  lastSync: string
}

type Seed = Pick<
  InventoryItem,
  'name' | 'strength' | 'dosageForm' | 'baseUnit' | 'quantity' | 'packageUnit' | 'conversionFactor'
>

const SEEDS: Seed[] = [
  { name: 'Paracetamol', strength: '500 mg', dosageForm: 'Tablet', baseUnit: 'tablets', quantity: 480 },
  { name: 'Amoxicillin', strength: '500 mg', dosageForm: 'Capsule', baseUnit: 'capsules', quantity: 240 },
  { name: 'Artemether / Lumefantrine', strength: '20 mg / 120 mg', dosageForm: 'Tablet', baseUnit: 'tablets', quantity: 180 },
  { name: 'Metronidazole', strength: '400 mg', dosageForm: 'Tablet', baseUnit: 'tablets', quantity: 320 },
  { name: 'Ciprofloxacin', strength: '500 mg', dosageForm: 'Tablet', baseUnit: 'tablets', quantity: 96 },
  { name: 'Ibuprofen', strength: '400 mg', dosageForm: 'Tablet', baseUnit: 'tablets', quantity: 210 },
  { name: 'Amlodipine', strength: '5 mg', dosageForm: 'Tablet', baseUnit: 'tablets', quantity: 150 },
  { name: 'Losartan', strength: '50 mg', dosageForm: 'Tablet', baseUnit: 'tablets', quantity: 0 },
  { name: 'Insulin Glargine', strength: '100 IU/mL', dosageForm: 'Injection', baseUnit: 'vials', quantity: 18 },
  { name: 'Normal Saline', strength: '0.9%, 500 mL', dosageForm: 'Infusion', baseUnit: 'bottles', quantity: 64 },
  { name: 'Dextrose', strength: '5%, 500 mL', dosageForm: 'Infusion', baseUnit: 'bottles', quantity: 42 },
  { name: 'Ceftriaxone', strength: '1 g', dosageForm: 'Injection', baseUnit: 'vials', quantity: 75 },
  { name: 'Gentamicin', strength: '80 mg', dosageForm: 'Injection', baseUnit: 'vials', quantity: 48 },
  { name: 'Diclofenac', strength: '75 mg', dosageForm: 'Injection', baseUnit: 'amps', quantity: 0 },
  { name: 'Salbutamol', strength: '100 mcg', dosageForm: 'Inhaler', baseUnit: 'inhalers', quantity: 26 },
  { name: 'Omeprazole', strength: '20 mg', dosageForm: 'Capsule', baseUnit: 'capsules', quantity: 132 },
  { name: 'Azithromycin', strength: '500 mg', dosageForm: 'Tablet', baseUnit: 'tablets', quantity: 88 },
  { name: 'Prednisolone', strength: '5 mg', dosageForm: 'Tablet', baseUnit: 'tablets', quantity: 0 },
  { name: 'Oral Rehydration Salt', strength: '67.5 g', dosageForm: 'Sachet', baseUnit: 'sachets', quantity: 400 },
  { name: 'Methylated Spirit', strength: '70%, 100 mL', dosageForm: 'Syrup', baseUnit: 'bottles', quantity: 120 },
  { name: 'Surgical Gloves, Medium', strength: 'Powder-free', dosageForm: 'Sachet', baseUnit: 'pairs', quantity: 1200 },
  { name: 'Sodium Chloride Eye Drops', strength: '0.9%, 10 mL', dosageForm: 'Eye Drop', baseUnit: 'bottles', quantity: 30 },
  { name: 'Miconazole Cream', strength: '2%, 15 g', dosageForm: 'Cream', baseUnit: 'tubes', quantity: 44 },
  { name: 'Zinc Sulphate', strength: '20 mg', dosageForm: 'Tablet', baseUnit: 'tablets', quantity: 260 },
  { name: 'Vitamin K', strength: '1 mg', dosageForm: 'Injection', baseUnit: 'amps', quantity: 36 },
  { name: 'Furosemide', strength: '40 mg', dosageForm: 'Tablet', baseUnit: 'tablets', quantity: 0 },
  { name: 'Quinine Sulphate', strength: '300 mg', dosageForm: 'Tablet', baseUnit: 'tablets', quantity: 54 },
  { name: 'Tetracycline Eye Ointment', strength: '1%, 5 g', dosageForm: 'Ointment', baseUnit: 'tubes', quantity: 22 },
  { name: 'Amoxicillin Suspension', strength: '250 mg / 5 mL', dosageForm: 'Suspension', baseUnit: 'mL', quantity: 5000, packageUnit: 'bottles', conversionFactor: 100 },
  { name: 'Promethazine Syrup', strength: '5 mg / 5 mL', dosageForm: 'Syrup', baseUnit: 'mL', quantity: 2400, packageUnit: 'bottles', conversionFactor: 100 },
]

const EXPIRY = ['Apr 2027', 'Jul 2027', 'Oct 2027', 'Jan 2028', 'May 2028', 'Sep 2028']
const SYNC = ['8 minutes ago', '26 minutes ago', '1 hour ago', '3 hours ago', 'Yesterday']

function pad(value: number) {
  return value.toString().padStart(4, '0')
}

function buildBatches(index: number, quantity: number): InventoryBatch[] {
  const first = Math.ceil(quantity * 0.6)
  return [
    {
      id: `batch-${index + 1}-a`,
      batchNumber: `BN-26-${pad(index * 2 + 1)}`,
      quantity: first,
      expiresOn: EXPIRY[index % EXPIRY.length],
    },
    {
      id: `batch-${index + 1}-b`,
      batchNumber: `BN-26-${pad(index * 2 + 2)}`,
      quantity: quantity - first,
      expiresOn: EXPIRY[(index + 2) % EXPIRY.length],
    },
  ]
}

export const inventoryBook: InventoryItem[] = SEEDS.map((seed, index) => ({
  ...seed,
  id: `inv-${index + 1}`,
  identifier: `INV-2026-${pad(index + 1)}`,
  batches: seed.quantity === 0 ? [] : buildBatches(index, seed.quantity),
  lastSync: SYNC[index % SYNC.length],
}))

export const INVENTORY_PAGE_SIZE = 10

export const inventoryDosageForms: string[] = [
  ...new Set(inventoryBook.map((item) => item.dosageForm)),
].sort()

export function displayQuantity(item: InventoryItem) {
  if (item.conversionFactor && item.conversionFactor > 1) {
    return {
      primary: `${item.quantity / item.conversionFactor} ${item.packageUnit ?? 'packs'}`,
      secondary: `Total: ${item.quantity} ${item.baseUnit}`,
    }
  }
  return { primary: `${item.quantity} ${item.baseUnit}`, secondary: null }
}
