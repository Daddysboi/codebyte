/* Store cupboard book for the preview's store screen.
   Columns, status tabs and stock thresholds follow the shipped store page.
   Every VALUE is synthetic — no barcode, item or price here belongs to a real
   facility record (AGENTS.md rule 8, NDPA 2023). */

export type StoreStatus = 'ACTIVE' | 'INACTIVE' | 'DISCONTINUED'

export type StoreItem = {
  id: string
  itemName: string
  barcode: string
  category: string
  quantity: number
  unitOfMeasure: string
  minStockLevel: number
  maxStockLevel: number
  unitCost: number
  status: StoreStatus
  description: string
  location: string
  supplier: string
}

export type StoreLedgerEntry = {
  id: string
  at: string
  type: 'STOCK_IN' | 'STOCK_OUT' | 'OPENING_BALANCE'
  quantity: number
  previousQuantity: number
  newQuantity: number
  reason: string
  notes: string
}

const SEEDS: Omit<StoreItem, 'id' | 'barcode' | 'description' | 'location' | 'supplier'>[] = [
  { itemName: 'Surgical gloves, medium', category: 'Consumables', quantity: 1200, unitOfMeasure: 'pairs', minStockLevel: 200, maxStockLevel: 800, unitCost: 950, status: 'ACTIVE' },
  { itemName: 'Paracetamol 500 mg tablets', category: 'Pharmaceuticals', quantity: 480, unitOfMeasure: 'tablets', minStockLevel: 200, maxStockLevel: 600, unitCost: 25, status: 'ACTIVE' },
  { itemName: 'Disposable face masks', category: 'Safety', quantity: 60, unitOfMeasure: 'pieces', minStockLevel: 200, maxStockLevel: 800, unitCost: 40, status: 'ACTIVE' },
  { itemName: 'IV cannula, 18G', category: 'Consumables', quantity: 340, unitOfMeasure: 'pieces', minStockLevel: 100, maxStockLevel: 400, unitCost: 180, status: 'ACTIVE' },
  { itemName: 'Normal saline, 500 mL', category: 'Pharmaceuticals', quantity: 64, unitOfMeasure: 'bottles', minStockLevel: 50, maxStockLevel: 200, unitCost: 320, status: 'ACTIVE' },
  { itemName: 'Disposable syringe, 5 mL', category: 'Consumables', quantity: 2400, unitOfMeasure: 'pieces', minStockLevel: 400, maxStockLevel: 1200, unitCost: 18, status: 'ACTIVE' },
  { itemName: 'Gauze swabs', category: 'Consumables', quantity: 800, unitOfMeasure: 'pieces', minStockLevel: 300, maxStockLevel: 1000, unitCost: 55, status: 'ACTIVE' },
  { itemName: 'Adhesive plaster roll', category: 'Consumables', quantity: 20, unitOfMeasure: 'rolls', minStockLevel: 100, maxStockLevel: 300, unitCost: 260, status: 'ACTIVE' },
  { itemName: 'Cotton wool', category: 'Consumables', quantity: 150, unitOfMeasure: 'rolls', minStockLevel: 80, maxStockLevel: 400, unitCost: 340, status: 'ACTIVE' },
  { itemName: 'Examination gloves, large', category: 'Safety', quantity: 45, unitOfMeasure: 'pairs', minStockLevel: 150, maxStockLevel: 600, unitCost: 980, status: 'ACTIVE' },
  { itemName: 'Alcohol swabs', category: 'Consumables', quantity: 900, unitOfMeasure: 'sachets', minStockLevel: 200, maxStockLevel: 700, unitCost: 12, status: 'ACTIVE' },
  { itemName: 'Surgical blade, no. 11', category: 'Consumables', quantity: 120, unitOfMeasure: 'pieces', minStockLevel: 100, maxStockLevel: 400, unitCost: 75, status: 'ACTIVE' },
  { itemName: 'Suture pack, 2/0', category: 'Consumables', quantity: 75, unitOfMeasure: 'packs', minStockLevel: 60, maxStockLevel: 250, unitCost: 640, status: 'ACTIVE' },
  { itemName: 'Disposable needle, 21G', category: 'Consumables', quantity: 0, unitOfMeasure: 'pieces', minStockLevel: 100, maxStockLevel: 500, unitCost: 15, status: 'ACTIVE' },
  { itemName: 'Patient identification bands', category: 'Stationery', quantity: 600, unitOfMeasure: 'rolls', minStockLevel: 200, maxStockLevel: 800, unitCost: 30, status: 'ACTIVE' },
  { itemName: 'A4 paper, ream', category: 'Stationery', quantity: 40, unitOfMeasure: 'reams', minStockLevel: 20, maxStockLevel: 100, unitCost: 2200, status: 'ACTIVE' },
  { itemName: 'Printer toner cartridge', category: 'Stationery', quantity: 6, unitOfMeasure: 'cartridges', minStockLevel: 10, maxStockLevel: 30, unitCost: 18500, status: 'ACTIVE' },
  { itemName: 'Clipboards', category: 'Stationery', quantity: 28, unitOfMeasure: 'pieces', minStockLevel: 20, maxStockLevel: 60, unitCost: 1500, status: 'ACTIVE' },
  { itemName: 'Bed sheets', category: 'Linen', quantity: 90, unitOfMeasure: 'pieces', minStockLevel: 60, maxStockLevel: 200, unitCost: 4200, status: 'ACTIVE' },
  { itemName: 'Pillow cases', category: 'Linen', quantity: 24, unitOfMeasure: 'pieces', minStockLevel: 60, maxStockLevel: 180, unitCost: 1800, status: 'ACTIVE' },
  { itemName: 'Laundry detergent, 5 kg', category: 'Cleaning', quantity: 36, unitOfMeasure: 'packs', minStockLevel: 20, maxStockLevel: 80, unitCost: 6500, status: 'ACTIVE' },
  { itemName: 'Surface disinfectant, 1 L', category: 'Cleaning', quantity: 14, unitOfMeasure: 'bottles', minStockLevel: 20, maxStockLevel: 60, unitCost: 2400, status: 'ACTIVE' },
  { itemName: 'Floor mops', category: 'Cleaning', quantity: 12, unitOfMeasure: 'pieces', minStockLevel: 8, maxStockLevel: 30, unitCost: 3200, status: 'ACTIVE' },
  { itemName: 'Waste bin liners', category: 'Cleaning', quantity: 500, unitOfMeasure: 'rolls', minStockLevel: 100, maxStockLevel: 300, unitCost: 90, status: 'ACTIVE' },
  { itemName: 'Blood pressure cuffs', category: 'Equipment', quantity: 8, unitOfMeasure: 'pieces', minStockLevel: 5, maxStockLevel: 20, unitCost: 14500, status: 'ACTIVE' },
  { itemName: 'Digital thermometers', category: 'Equipment', quantity: 4, unitOfMeasure: 'pieces', minStockLevel: 10, maxStockLevel: 25, unitCost: 6800, status: 'ACTIVE' },
  { itemName: 'Test tube racks', category: 'Laboratory', quantity: 15, unitOfMeasure: 'pieces', minStockLevel: 10, maxStockLevel: 40, unitCost: 4200, status: 'ACTIVE' },
  { itemName: 'Microscope slide boxes', category: 'Laboratory', quantity: 3, unitOfMeasure: 'boxes', minStockLevel: 12, maxStockLevel: 50, unitCost: 3600, status: 'INACTIVE' },
  { itemName: 'Manual BP machine, older model', category: 'Equipment', quantity: 2, unitOfMeasure: 'pieces', minStockLevel: 5, maxStockLevel: 20, unitCost: 25000, status: 'DISCONTINUED' },
  { itemName: 'ECG electrode packs', category: 'Laboratory', quantity: 85, unitOfMeasure: 'packs', minStockLevel: 40, maxStockLevel: 200, unitCost: 1200, status: 'ACTIVE' },
]

const LOCATIONS = [
  'Store room A · Shelf 1',
  'Store room A · Shelf 2',
  'Store room B · Shelf 1',
  'Store room B · Bin 3',
  'Store room C · Shelf 2',
]
const SUPPLIERS = [
  'Central medical stores',
  'Regional supply depot',
  'General supplies vendor',
  'District medical depot',
]
const DESCRIPTIONS: Record<string, string> = {
  Consumables: 'Single-use item issued to wards and clinics.',
  Pharmaceuticals: 'Stock item dispensed on clinical request.',
  Safety: 'Protective item for clinical and housekeeping staff.',
  Stationery: 'Office and records supplies.',
  Linen: 'Ward and laundry stock.',
  Cleaning: 'Housekeeping and infection-control supplies.',
  Equipment: 'Reusable clinical equipment.',
  Laboratory: 'Consumable for the laboratory bench.',
}

export const storeItems: StoreItem[] = SEEDS.map((seed, index) => ({
  ...seed,
  id: `store-${index + 1}`,
  barcode: `SKU-${(index + 1).toString().padStart(4, '0')}`,
  description: DESCRIPTIONS[seed.category],
  location: LOCATIONS[index % LOCATIONS.length],
  supplier: SUPPLIERS[index % SUPPLIERS.length],
}))

const LEDGER_DATES = ['12 Mar 2026', '05 Mar 2026', '24 Feb 2026']

export function storeLedgerFor(item: StoreItem): StoreLedgerEntry[] {
  const quantity = item.quantity
  if (quantity <= 1) {
    return [
      {
        id: `${item.id}-ledger-1`,
        at: LEDGER_DATES[0],
        type: 'OPENING_BALANCE',
        quantity,
        previousQuantity: 0,
        newQuantity: quantity,
        reason: 'Opening balance',
        notes: 'Carried forward',
      },
    ]
  }

  const received = Math.max(1, Math.round(quantity * 0.4))
  const issued = Math.max(1, Math.round(quantity * 0.15))
  const afterIssue = quantity - received
  const opening = afterIssue + issued

  return [
    {
      id: `${item.id}-ledger-3`,
      at: LEDGER_DATES[0],
      type: 'STOCK_IN',
      quantity: received,
      previousQuantity: afterIssue,
      newQuantity: quantity,
      reason: 'Replenishment',
      notes: `Delivery received · ${item.barcode}`,
    },
    {
      id: `${item.id}-ledger-2`,
      at: LEDGER_DATES[1],
      type: 'STOCK_OUT',
      quantity: issued,
      previousQuantity: opening,
      newQuantity: afterIssue,
      reason: 'Issued to department',
      notes: 'Routine store issue',
    },
    {
      id: `${item.id}-ledger-1`,
      at: LEDGER_DATES[2],
      type: 'OPENING_BALANCE',
      quantity: opening,
      previousQuantity: 0,
      newQuantity: opening,
      reason: 'Opening balance',
      notes: 'Carried forward',
    },
  ]
}

export const STORE_PAGE_SIZE = 20

export const storeCategories: string[] = [
  ...new Set(storeItems.map((item) => item.category)),
].sort()

export const storeStats = {
  totalItems: storeItems.length,
  lowStockCount: storeItems.filter((item) => item.quantity <= item.minStockLevel).length,
  overStockCount: storeItems.filter((item) => item.quantity >= item.maxStockLevel).length,
  totalValue: storeItems.reduce((sum, item) => sum + item.quantity * item.unitCost, 0),
}
