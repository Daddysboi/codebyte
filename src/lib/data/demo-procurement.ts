/* Procurement and supplier book for the preview's supply-chain screens.
   Statuses, field names and section order follow the shipped Southward desk.
   Every VALUE is synthetic — no supplier, document number or price here belongs
   to a real facility record (AGENTS.md rule 8, NDPA 2023). */

import { inventoryBook } from '@/lib/data/demo-inventory'
import { requisitions } from '@/lib/data/demo-requisitions'
import { storeItems } from '@/lib/data/demo-store'

export type ProcurementStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'REJECTED'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'IN_PROGRESS'
  | 'FULFILLED'
  | 'VOIDED'

export type ProcurementFilter = 'ALL' | 'PENDING' | 'APPROVED' | 'COMPLETED' | 'CANCELLED'

export type SupplierType =
  | 'PHARMACEUTICAL'
  | 'MEDICAL_EQUIPMENT'
  | 'GENERAL_SUPPLY'
  | 'SERVICE_PROVIDER'

export type Supplier = {
  id: string
  firstName: string
  lastName: string
  companyName: string
  email: string
  phoneNumber: string
  supplierType: SupplierType
  isExternal: boolean
  isVerified: boolean
  state: string
  street: string
  createdAt: string
}

export type ProcurementItem = {
  id: string
  itemName: string
  quantityProcured: number
  unitOfMeasure: string
  unitPrice: number
}

export type Procurement = {
  id: string
  identifier: string
  requisitionId?: string
  requisitionIdentifier?: string
  department?: string
  supplierId: string
  supplierName: string
  procurementDate: string
  currency: string
  totalAmount: number
  procurementStatus: ProcurementStatus
  approvalPending: boolean
  procurementItems: ProcurementItem[]
  lpoNumber?: string
  paymentTerms?: string
  expectedDeliveryDate?: string
  invoiceNumber?: string
  invoiceDate?: string
  invoiceAmount?: number
  grnNumber?: string
  grnIssuedAt?: string
}

export type SupplyBatch = {
  id: string
  reference: string
  supplier: string
  uploadDate: string
  itemCount: number
  totalValue: number
  approvedBy: string
  status: 'APPROVED' | 'PENDING_APPROVAL' | 'REVERSED' | 'REJECTED' | 'MIXED'
  reversible: boolean
}

type SupplierSeed = Omit<Supplier, 'id'>

const SUPPLIER_SEEDS: SupplierSeed[] = [
  { firstName: 'Ada', lastName: 'Okeke', companyName: 'Lagos Medical Depot', email: 'orders@lagosmedical.example', phoneNumber: '+234 801 000 0101', supplierType: 'PHARMACEUTICAL', isExternal: true, isVerified: true, state: 'Lagos', street: '12 Broad Street', createdAt: '2025-11-04' },
  { firstName: 'Tunde', lastName: 'Adebayo', companyName: 'Northline Pharma Supply', email: 'sales@northline.example', phoneNumber: '+234 802 000 0102', supplierType: 'PHARMACEUTICAL', isExternal: true, isVerified: true, state: 'Ogun', street: '8 Abeokuta Road', createdAt: '2025-11-18' },
  { firstName: 'Ngozi', lastName: 'Eze', companyName: 'Veritas Clinical Equipment', email: 'hello@veritasclinical.example', phoneNumber: '+234 803 000 0103', supplierType: 'MEDICAL_EQUIPMENT', isExternal: true, isVerified: false, state: 'Lagos', street: '21 Allen Avenue', createdAt: '2025-12-02' },
  { firstName: 'Musa', lastName: 'Bello', companyName: 'Clearpath General Stores', email: 'supply@clearpath.example', phoneNumber: '+234 804 000 0104', supplierType: 'GENERAL_SUPPLY', isExternal: true, isVerified: true, state: 'Kano', street: '4 Airport Road', createdAt: '2025-12-20' },
  { firstName: 'Bisi', lastName: 'Akinwale', companyName: 'Riverside Surgical Depot', email: 'desk@riversidesurgical.example', phoneNumber: '+234 805 000 0105', supplierType: 'MEDICAL_EQUIPMENT', isExternal: true, isVerified: true, state: 'Rivers', street: '9 Warri Road', createdAt: '2026-01-07' },
  { firstName: 'Chidi', lastName: 'Nwachukwu', companyName: 'Southbridge Diagnostics', email: 'orders@southbridge.example', phoneNumber: '+234 806 000 0106', supplierType: 'MEDICAL_EQUIPMENT', isExternal: true, isVerified: false, state: 'Enugu', street: '3 Ogui Road', createdAt: '2026-01-22' },
  { firstName: 'Folake', lastName: 'Adeyemi', companyName: 'Haven Pharmacy Partners', email: 'accounts@havenpharmacy.example', phoneNumber: '+234 807 000 0107', supplierType: 'PHARMACEUTICAL', isExternal: false, isVerified: true, state: 'Lagos', street: '17 Victoria Island', createdAt: '2026-02-03' },
  { firstName: 'Yusuf', lastName: 'Danladi', companyName: 'Meridian Support Services', email: 'admin@meridiansupport.example', phoneNumber: '+234 808 000 0108', supplierType: 'SERVICE_PROVIDER', isExternal: true, isVerified: true, state: 'Abuja', street: '6 Wuse II', createdAt: '2026-02-15' },
]

export const suppliers: Supplier[] = SUPPLIER_SEEDS.map((seed, index) => ({
  ...seed,
  id: `supplier-${index + 1}`,
}))

export const SUPPLIER_TYPES: SupplierType[] = [
  'PHARMACEUTICAL',
  'MEDICAL_EQUIPMENT',
  'GENERAL_SUPPLY',
  'SERVICE_PROVIDER',
]

export const PROCUREMENT_FILTERS: { value: ProcurementFilter; label: string }[] = [
  { value: 'ALL', label: 'All' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'APPROVED', label: 'Approved' },
  { value: 'COMPLETED', label: 'Completed' },
  { value: 'CANCELLED', label: 'Cancelled' },
]

export const PROCUREMENT_PAGE_SIZE = 10

type ItemSeed = { source: 'store' | 'drug'; item: number; quantity: number; unitPrice: number }

type ProcurementSeed = {
  identifier: string
  requisition: number
  supplier: number
  date: string
  status: ProcurementStatus
  approvalPending?: boolean
  lpoNumber?: string
  paymentTerms?: string
  expectedDeliveryDate?: string
  invoiceNumber?: string
  invoiceDate?: string
  invoiceAmount?: number
  grnNumber?: string
  grnIssuedAt?: string
  items: ItemSeed[]
}

const SEEDS: ProcurementSeed[] = [
  { identifier: 'PROC-2026-0089', requisition: 0, supplier: 4, date: '2026-03-12', status: 'PENDING', items: [{ source: 'store', item: 0, quantity: 40, unitPrice: 1020 }, { source: 'store', item: 6, quantity: 20, unitPrice: 62 }, { source: 'store', item: 12, quantity: 4, unitPrice: 710 }] },
  { identifier: 'PROC-2026-0088', requisition: 1, supplier: 6, date: '2026-03-12', status: 'PENDING', items: [{ source: 'store', item: 0, quantity: 30, unitPrice: 1020 }, { source: 'store', item: 3, quantity: 12, unitPrice: 195 }, { source: 'store', item: 4, quantity: 10, unitPrice: 340 }] },
  { identifier: 'PROC-2026-0087', requisition: 2, supplier: 3, date: '2026-03-11', status: 'APPROVED', lpoNumber: 'LPO-2026-0311', paymentTerms: 'Net 30 days', expectedDeliveryDate: '2026-03-20', items: [{ source: 'store', item: 2, quantity: 100, unitPrice: 45 }, { source: 'store', item: 9, quantity: 80, unitPrice: 1050 }, { source: 'store', item: 6, quantity: 50, unitPrice: 62 }] },
  { identifier: 'PROC-2026-0086', requisition: 3, supplier: 4, date: '2026-03-11', status: 'APPROVED', lpoNumber: 'LPO-2026-0309', paymentTerms: 'Net 21 days', expectedDeliveryDate: '2026-03-18', items: [{ source: 'store', item: 0, quantity: 60, unitPrice: 1020 }, { source: 'store', item: 12, quantity: 10, unitPrice: 710 }, { source: 'store', item: 11, quantity: 8, unitPrice: 82 }] },
  { identifier: 'PROC-2026-0085', requisition: 4, supplier: 0, date: '2026-03-08', status: 'COMPLETED', lpoNumber: 'LPO-2026-0302', paymentTerms: 'Net 30 days', expectedDeliveryDate: '2026-03-11', invoiceNumber: 'INV-2026-0311', invoiceDate: '2026-03-11', invoiceAmount: 28960, grnNumber: 'GRN-2026-0220', grnIssuedAt: '2026-03-11', items: [{ source: 'drug', item: 0, quantity: 60, unitPrice: 32 }, { source: 'drug', item: 2, quantity: 30, unitPrice: 640 }, { source: 'drug', item: 15, quantity: 20, unitPrice: 48 }] },
  { identifier: 'PROC-2026-0084', requisition: 5, supplier: 1, date: '2026-03-07', status: 'COMPLETED', lpoNumber: 'LPO-2026-0298', paymentTerms: 'Net 14 days', expectedDeliveryDate: '2026-03-10', invoiceNumber: 'INV-2026-0304', invoiceDate: '2026-03-10', invoiceAmount: 83400, grnNumber: 'GRN-2026-0214', grnIssuedAt: '2026-03-10', items: [{ source: 'drug', item: 1, quantity: 40, unitPrice: 740 }, { source: 'drug', item: 4, quantity: 25, unitPrice: 980 }, { source: 'drug', item: 11, quantity: 12, unitPrice: 3250 }] },
  { identifier: 'PROC-2026-0083', requisition: 6, supplier: 4, date: '2026-03-06', status: 'COMPLETED', lpoNumber: 'LPO-2026-0291', paymentTerms: 'Net 30 days', expectedDeliveryDate: '2026-03-09', invoiceNumber: 'INV-2026-0298', invoiceDate: '2026-03-09', invoiceAmount: 61920, grnNumber: 'GRN-2026-0207', grnIssuedAt: '2026-03-09', items: [{ source: 'store', item: 3, quantity: 20, unitPrice: 195 }, { source: 'store', item: 4, quantity: 12, unitPrice: 340 }, { source: 'store', item: 13, quantity: 30, unitPrice: 18 }] },
  { identifier: 'PROC-2026-0082', requisition: 7, supplier: 3, date: '2026-03-05', status: 'CANCELLED', items: [{ source: 'store', item: 15, quantity: 10, unitPrice: 2350 }, { source: 'store', item: 16, quantity: 6, unitPrice: 19500 }, { source: 'store', item: 17, quantity: 2, unitPrice: 1600 }] },
  { identifier: 'PROC-2026-0081', requisition: 8, supplier: 7, date: '2026-03-04', status: 'PENDING', approvalPending: true, items: [{ source: 'store', item: 18, quantity: 30, unitPrice: 4450 }, { source: 'store', item: 19, quantity: 20, unitPrice: 1900 }] },
  { identifier: 'PROC-2026-0080', requisition: 9, supplier: 3, date: '2026-03-03', status: 'APPROVED', lpoNumber: 'LPO-2026-0284', paymentTerms: 'Net 30 days', expectedDeliveryDate: '2026-03-14', items: [{ source: 'store', item: 20, quantity: 8, unitPrice: 6900 }, { source: 'store', item: 21, quantity: 4, unitPrice: 2550 }, { source: 'store', item: 22, quantity: 50, unitPrice: 95 }] },
  { identifier: 'PROC-2026-0079', requisition: 10, supplier: 1, date: '2026-03-02', status: 'COMPLETED', lpoNumber: 'LPO-2026-0277', paymentTerms: 'Net 30 days', expectedDeliveryDate: '2026-03-06', invoiceNumber: 'INV-2026-0286', invoiceDate: '2026-03-06', invoiceAmount: 44760, grnNumber: 'GRN-2026-0198', grnIssuedAt: '2026-03-06', items: [{ source: 'drug', item: 1, quantity: 40, unitPrice: 740 }, { source: 'drug', item: 4, quantity: 25, unitPrice: 980 }, { source: 'drug', item: 11, quantity: 12, unitPrice: 3250 }] },
  { identifier: 'PROC-2026-0078', requisition: 11, supplier: 6, date: '2026-02-28', status: 'PENDING', items: [{ source: 'drug', item: 17, quantity: 20, unitPrice: 58 }, { source: 'drug', item: 21, quantity: 12, unitPrice: 340 }] },
  { identifier: 'PROC-2026-0077', requisition: 12, supplier: 4, date: '2026-02-27', status: 'COMPLETED', lpoNumber: 'LPO-2026-0269', paymentTerms: 'Net 14 days', expectedDeliveryDate: '2026-03-02', invoiceNumber: 'INV-2026-0277', invoiceDate: '2026-03-02', invoiceAmount: 42180, grnNumber: 'GRN-2026-0190', grnIssuedAt: '2026-03-02', items: [{ source: 'store', item: 0, quantity: 50, unitPrice: 1020 }, { source: 'store', item: 6, quantity: 40, unitPrice: 62 }, { source: 'store', item: 7, quantity: 10, unitPrice: 280 }] },
  { identifier: 'PROC-2026-0076', requisition: 13, supplier: 3, date: '2026-02-25', status: 'CANCELLED', items: [{ source: 'store', item: 20, quantity: 6, unitPrice: 6900 }, { source: 'store', item: 22, quantity: 2, unitPrice: 95 }] },
]

function itemFor(seed: ItemSeed) {
  if (seed.source === 'drug') {
    const entry = inventoryBook[seed.item % inventoryBook.length]
    return {
      itemName: `${entry.name} ${entry.strength}`,
      unitOfMeasure: entry.baseUnit,
    }
  }
  const entry = storeItems[seed.item % storeItems.length]
  return { itemName: entry.itemName, unitOfMeasure: entry.unitOfMeasure }
}

export const procurements: Procurement[] = SEEDS.map((seed, index) => {
  const requisition = requisitions[seed.requisition % requisitions.length]
  const supplier = suppliers[seed.supplier % suppliers.length]
  const procurementItems: ProcurementItem[] = seed.items.map((item, itemIndex) => ({
    id: `procurement-${index + 1}-item-${itemIndex + 1}`,
    ...itemFor(item),
    quantityProcured: item.quantity,
    unitPrice: item.unitPrice,
  }))

  return {
    id: `procurement-${index + 1}`,
    identifier: seed.identifier,
    requisitionId: requisition?.id,
    requisitionIdentifier: requisition?.identifier,
    department: requisition?.department,
    supplierId: supplier.id,
    supplierName: supplier.companyName,
    procurementDate: seed.date,
    currency: 'NGN',
    totalAmount: procurementItems.reduce(
      (sum, item) => sum + item.quantityProcured * item.unitPrice,
      0,
    ),
    procurementStatus: seed.status,
    approvalPending: seed.approvalPending ?? false,
    procurementItems,
    lpoNumber: seed.lpoNumber,
    paymentTerms: seed.paymentTerms,
    expectedDeliveryDate: seed.expectedDeliveryDate,
    invoiceNumber: seed.invoiceNumber,
    invoiceDate: seed.invoiceDate,
    invoiceAmount: seed.invoiceAmount,
    grnNumber: seed.grnNumber,
    grnIssuedAt: seed.grnIssuedAt,
  }
})

export const supplyBatches: SupplyBatch[] = [
  { id: 'batch-1', reference: 'BATCH-20260312-001', supplier: suppliers[0].companyName, uploadDate: '2026-03-12', itemCount: 18, totalValue: 486200, approvedBy: 'A. Ojo', status: 'PENDING_APPROVAL', reversible: false },
  { id: 'batch-2', reference: 'BATCH-20260310-003', supplier: suppliers[1].companyName, uploadDate: '2026-03-10', itemCount: 12, totalValue: 318450, approvedBy: 'A. Ojo', status: 'APPROVED', reversible: false },
  { id: 'batch-3', reference: 'BATCH-20260308-002', supplier: suppliers[4].companyName, uploadDate: '2026-03-08', itemCount: 24, totalValue: 721600, approvedBy: 'M. Bello', status: 'APPROVED', reversible: false },
  { id: 'batch-4', reference: 'BATCH-20260305-001', supplier: suppliers[3].companyName, uploadDate: '2026-03-05', itemCount: 9, totalValue: 144900, approvedBy: 'A. Ojo', status: 'MIXED', reversible: false },
  { id: 'batch-5', reference: 'BATCH-20260228-004', supplier: suppliers[6].companyName, uploadDate: '2026-02-28', itemCount: 15, totalValue: 262300, approvedBy: 'M. Bello', status: 'REVERSED', reversible: false },
  { id: 'batch-6', reference: 'BATCH-20260224-002', supplier: suppliers[2].companyName, uploadDate: '2026-02-24', itemCount: 7, totalValue: 98750, approvedBy: 'A. Ojo', status: 'REJECTED', reversible: false },
]

export function formatProcurementDate(value: string) {
  const [year, month, day] = value.split('-')
  const label = new Date(Number(year), Number(month) - 1, Number(day)).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
  return label
}

export function formatAmount(value: number, currency = 'NGN') {
  return `${currency} ${Number(value || 0).toLocaleString()}`
}

export function supplierName(supplierId: string) {
  return suppliers.find((supplier) => supplier.id === supplierId)?.companyName ?? 'Unknown supplier'
}
