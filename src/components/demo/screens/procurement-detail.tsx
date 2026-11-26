'use client'

import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  Calculator,
  CheckCircle,
  Download,
  FileText,
  PackageCheck,
  X,
  XCircle,
} from 'lucide-react'
import type { DemoNav } from '@/components/demo/screens/clinical'
import { prod } from '@/components/demo/ui'
import { cn } from '@/lib/utils'
import {
  formatAmount,
  formatProcurementDate,
  procurements,
  suppliers,
} from '@/lib/data/demo-procurement'

type Modal = 'supplier' | 'receive' | 'void' | 'fulfill' | 'send' | null

function statusTone(status: string) {
  if (status === 'COMPLETED') return 'bg-green-100 text-green-700'
  if (status === 'APPROVED') return 'bg-blue-100 text-blue-700'
  if (status === 'CANCELLED' || status === 'REJECTED') return 'bg-red-100 text-red-700'
  return 'bg-amber-100 text-amber-700'
}

function MetaField({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="mb-2 text-[11px] font-black tracking-widest text-gray-400 uppercase sm:text-xs">
        {label}
      </p>
      <p className={cn('flex h-11 items-center truncate text-sm font-bold', prod.ink)}>{value}</p>
    </div>
  )
}

function Notice({ text, onDismiss }: { text: string; onDismiss: () => void }) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-600">
      <span>{text} is outside this preview — nothing was saved and no facility record changed.</span>
      <button
        type="button"
        onClick={onDismiss}
        className="shrink-0 text-[11px] font-semibold text-[#243062]"
      >
        Dismiss
      </button>
    </div>
  )
}

function ModalShell({
  title,
  subtitle,
  onClose,
  children,
}: {
  title: string
  subtitle?: string
  onClose: () => void
  children: React.ReactNode
}) {
  return (
    <div className="fixed inset-0 z-[70]">
      <button
        type="button"
        aria-label={`Close ${title}`}
        onClick={onClose}
        className="absolute inset-0 bg-black/50"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="absolute inset-x-0 bottom-0 max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:inset-0 sm:m-auto sm:h-fit sm:max-w-2xl sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-gray-100 px-5 py-4">
          <div>
            <h2 className="text-base font-bold text-gray-900">{title}</h2>
            {subtitle ? <p className="mt-0.5 text-xs text-gray-500">{subtitle}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="inline-flex h-11 min-h-[44px] w-11 min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-gray-50"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
        <div className="space-y-4 px-5 py-4">{children}</div>
      </div>
    </div>
  )
}

export function ProcurementDetailScreen({
  id,
  nav,
}: {
  id?: string
  nav: DemoNav
}) {
  const procurement = useMemo(
    () => procurements.find((entry) => entry.id === id) ?? procurements[0],
    [id],
  )
  const [notice, setNotice] = useState<string | null>(null)
  const [prices, setPrices] = useState<Record<string, number>>(() =>
    Object.fromEntries(
      procurement.procurementItems.map((item) => [item.id, item.unitPrice]),
    ),
  )
  const [modal, setModal] = useState<Modal>(null)
  const [supplierId, setSupplierId] = useState(procurement.supplierId)
  const [paymentTerms, setPaymentTerms] = useState(procurement.paymentTerms ?? '')
  const [expectedDeliveryDate, setExpectedDeliveryDate] = useState(
    procurement.expectedDeliveryDate ?? '',
  )
  const [invoiceNumber, setInvoiceNumber] = useState('')
  const [invoiceDate, setInvoiceDate] = useState('')
  const [invoiceAmount, setInvoiceAmount] = useState('')

  const isPending = procurement.procurementStatus === 'PENDING'
  const isApproved = procurement.procurementStatus === 'APPROVED'
  const hasPrices = procurement.procurementItems.every(
    (item) => (prices[item.id] ?? item.unitPrice) > 0,
  )
  const hasSupplier = Boolean(procurement.supplierId)
  const isApprovalPending = procurement.approvalPending
  const newTotal = procurement.procurementItems.reduce(
    (sum, item) => sum + item.quantityProcured * (prices[item.id] ?? item.unitPrice),
    0,
  )
  const held = (action: string) => {
    setNotice(action)
    setModal(null)
  }

  return (
    <div className={cn('mx-auto max-w-4xl px-4 pt-6 pb-24 sm:pb-16', prod.font)}>
      <button
        type="button"
        onClick={() => nav('procurements')}
        className="mb-6 hidden items-center px-4 py-2 text-sm font-bold text-gray-500 transition-colors hover:text-indigo-600 sm:inline-flex"
      >
        <ArrowLeft className="mr-2 h-4 w-4" strokeWidth={2} aria-hidden="true" />
        Back to Procurements
      </button>

      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0">
          <h2 className="text-lg font-black tracking-tight text-gray-900 sm:text-xl lg:text-2xl">
            PROC #{procurement.identifier.replace('PROC-', '')}
          </h2>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span
              className={cn(
                'rounded-md px-2 py-0.5 text-[10px] font-black uppercase',
                statusTone(procurement.procurementStatus),
              )}
            >
              {procurement.procurementStatus}
            </span>
            <span className="text-gray-300">•</span>
            {isApprovalPending ? (
              <>
                <span className="rounded-md border border-blue-100 bg-blue-50 px-2 py-0.5 text-[10px] font-black text-blue-600">
                  Pending Approval
                </span>
                <span className="text-gray-300">•</span>
              </>
            ) : null}
            {procurement.lpoNumber ? (
              <>
                <span className="rounded-md border border-violet-200 bg-violet-100 px-2 py-0.5 text-[10px] font-black text-violet-700">
                  LPO {procurement.lpoNumber}
                </span>
                <span className="text-gray-300">•</span>
              </>
            ) : null}
            <span className="text-xs font-medium text-gray-500">
              {formatProcurementDate(procurement.procurementDate)}
            </span>
          </div>
        </div>

        <div className="grid w-full gap-2 sm:grid-cols-2 md:w-auto md:grid-cols-1">
          {isPending && hasPrices && !hasSupplier && !isApprovalPending ? (
            <button
              type="button"
              onClick={() => setModal('supplier')}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-2 text-sm font-black text-white shadow-md transition-transform active:scale-95 sm:min-h-[44px] hover:bg-purple-700"
            >
              <AlertTriangle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Engage Supplier
            </button>
          ) : null}
          {isPending && hasSupplier && !isApprovalPending ? (
            <button
              type="button"
              onClick={() => held('Sending to supplier')}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-black text-white shadow-md transition-transform active:scale-95 sm:min-h-[44px] hover:bg-indigo-700"
            >
              <AlertTriangle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Send to Supplier
            </button>
          ) : null}
          {isApproved && !isApprovalPending ? (
            <button
              type="button"
              onClick={() => setModal('receive')}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-black text-white shadow-md transition-transform active:scale-95 sm:min-h-[44px] hover:bg-emerald-700"
            >
              <PackageCheck className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Receive Goods
            </button>
          ) : null}
          {isPending && hasPrices && !isApprovalPending ? (
            <button
              type="button"
              onClick={() => setModal('fulfill')}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-2 text-sm font-black text-white shadow-md transition-transform active:scale-95 sm:min-h-[44px] hover:bg-green-700"
            >
              <CheckCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Fulfill Procurement
            </button>
          ) : null}
          {isPending && !isApprovalPending ? (
            <button
              type="button"
              onClick={() => setModal('void')}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-black text-white shadow-md transition-transform active:scale-95 sm:min-h-[44px] hover:bg-red-700"
            >
              <XCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Void Procurement
            </button>
          ) : null}
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:space-y-8 sm:p-6">
        {notice ? <Notice text={notice} onDismiss={() => setNotice(null)} /> : null}

        <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-x-8 sm:gap-y-8">
          <MetaField label="From Requisition" value={procurement.requisitionIdentifier ?? 'No requisition'} />
          <MetaField label="Department" value={procurement.department ?? 'N/A'} />
          <MetaField label="Total Amount" value={formatAmount(procurement.totalAmount, procurement.currency)} />
          <MetaField label="Currency" value={procurement.currency} />
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex items-baseline gap-2">
              <h3 className="text-base font-bold text-gray-900 sm:text-lg">Procured Items</h3>
              <span className="text-xs text-gray-400">
                {procurement.procurementItems.length} items
              </span>
            </div>
          </div>

          {!hasPrices && !isApprovalPending ? (
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
              <Calculator className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" strokeWidth={2} aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-amber-800">Pricing Action Required</p>
                <p className="mt-1 text-xs text-amber-700">
                  Enter unit prices for each item below and save. These prices are required before
                  you can engage a supplier or fulfill the procurement.
                </p>
              </div>
            </div>
          ) : null}

          <div className="overflow-hidden rounded-2xl border border-gray-100">
            <div className="flex flex-col gap-3 border-b border-gray-100 bg-gray-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-bold text-gray-900">Item Pricing</p>
                <p className="text-[11px] text-gray-500">Edit unit prices and click save to update</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-[10px] font-black tracking-widest text-gray-400 uppercase">
                    New Total
                  </p>
                  <p className="text-sm font-black text-indigo-600">
                    {formatAmount(newTotal, procurement.currency)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => held('Saving prices')}
                  className="inline-flex min-h-[40px] items-center rounded-lg bg-blue-600 px-3 text-xs font-bold text-white sm:min-h-[44px]"
                >
                  Save Prices
                </button>
              </div>
            </div>

            <div className="hidden divide-y divide-gray-100 md:block">
              <div className="grid grid-cols-12 gap-2 bg-white px-4 py-2 text-xs font-black tracking-widest text-gray-400 uppercase">
                <span className="col-span-1">#</span>
                <span className="col-span-6">Item Name</span>
                <span className="col-span-2">Quantity</span>
                <span className="col-span-2">Unit Price</span>
                <span className="col-span-1 text-right">Total</span>
              </div>
              {procurement.procurementItems.map((item, index) => (
                <div key={item.id} className="grid grid-cols-12 items-center gap-2 px-4 py-3">
                  <span className="col-span-1 text-sm text-gray-400">{index + 1}</span>
                  <span className="col-span-6 text-sm font-medium text-gray-900">{item.itemName}</span>
                  <span className="col-span-2 text-sm text-gray-600">{item.quantityProcured}</span>
                  <input
                    type="number"
                    min={0}
                    step="0.01"
                    value={prices[item.id] ?? item.unitPrice}
                    onChange={(event) =>
                      setPrices((current) => ({
                        ...current,
                        [item.id]: Number(event.target.value),
                      }))
                    }
                    aria-label={`Unit price for ${item.itemName}`}
                    className="col-span-2 w-24 rounded border border-gray-200 px-2 py-1 text-right text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="col-span-1 text-right text-sm font-black text-gray-900">
                    {(
                      item.quantityProcured * (prices[item.id] ?? item.unitPrice)
                    ).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <div className="divide-y divide-gray-100 md:hidden">
              {procurement.procurementItems.map((item, index) => (
                <div key={item.id} className="space-y-2.5 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-bold text-gray-900">
                      {index + 1}. {item.itemName}
                    </span>
                    <span className="text-xs text-gray-500">Qty: {item.quantityProcured}</span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <input
                      type="number"
                      min={0}
                      step="0.01"
                      value={prices[item.id] ?? item.unitPrice}
                      onChange={(event) =>
                        setPrices((current) => ({
                          ...current,
                          [item.id]: Number(event.target.value),
                        }))
                      }
                      aria-label={`Unit price for ${item.itemName}`}
                      className="h-11 w-full rounded-lg border border-gray-200 px-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <div className="shrink-0 text-right">
                      <p className="text-[10px] font-black tracking-widest text-gray-400 uppercase">
                        Total
                      </p>
                      <p className="text-sm font-black text-gray-900">
                        {(
                          item.quantityProcured * (prices[item.id] ?? item.unitPrice)
                        ).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-base font-bold text-gray-900 sm:text-lg">Procurement Documents</h3>
          {procurement.lpoNumber || procurement.invoiceNumber || procurement.grnNumber ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {procurement.lpoNumber ? (
                <div className="rounded-xl border border-violet-100 bg-violet-50/50 p-4">
                  <p className="text-[10px] font-black tracking-widest text-violet-500 uppercase">
                    Local Purchase Order
                  </p>
                  <p className="mt-2 text-sm font-bold text-gray-900">{procurement.lpoNumber}</p>
                  {procurement.paymentTerms ? (
                    <p className="mt-1 text-xs text-gray-500">Terms: {procurement.paymentTerms}</p>
                  ) : null}
                  {procurement.expectedDeliveryDate ? (
                    <p className="mt-1 text-xs text-gray-500">
                      Expected: {formatProcurementDate(procurement.expectedDeliveryDate)}
                    </p>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => held(`Downloading LPO ${procurement.lpoNumber}`)}
                    className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-violet-600 px-3 text-xs font-bold text-white"
                  >
                    <FileText className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    Download LPO
                  </button>
                </div>
              ) : null}
              {procurement.invoiceNumber ? (
                <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-4">
                  <p className="text-[10px] font-black tracking-widest text-amber-600 uppercase">
                    Supplier Invoice
                  </p>
                  <p className="mt-2 text-sm font-bold text-gray-900">{procurement.invoiceNumber}</p>
                  {procurement.invoiceDate ? (
                    <p className="mt-1 text-xs text-gray-500">
                      Dated: {formatProcurementDate(procurement.invoiceDate)}
                    </p>
                  ) : null}
                  {procurement.invoiceAmount ? (
                    <p className="mt-1 text-xs text-gray-500">
                      Amount: {formatAmount(procurement.invoiceAmount, procurement.currency)}
                    </p>
                  ) : null}
                </div>
              ) : null}
              {procurement.grnNumber ? (
                <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-4">
                  <p className="text-[10px] font-black tracking-widest text-emerald-600 uppercase">
                    Goods Received Note
                  </p>
                  <p className="mt-2 text-sm font-bold text-gray-900">{procurement.grnNumber}</p>
                  {procurement.grnIssuedAt ? (
                    <p className="mt-1 text-xs text-gray-500">
                      Received: {formatProcurementDate(procurement.grnIssuedAt)}
                    </p>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => held(`Downloading GRN ${procurement.grnNumber}`)}
                    className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3 text-xs font-bold text-white"
                  >
                    <Download className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    Download GRN
                  </button>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 p-6 text-center">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-slate-100">
                <FileText className="h-5 w-5 text-slate-400" strokeWidth={2} aria-hidden="true" />
              </div>
              <p className="mt-3 text-sm font-bold text-gray-900">No documents issued yet</p>
              <p className="mx-auto mt-1 max-w-md text-xs text-gray-500">
                The LPO will be generated automatically when you engage a supplier. After goods are
                received, the GRN and supplier invoice will also appear here.
              </p>
            </div>
          )}
        </div>
      </div>

      {modal === 'supplier' ? (
        <ModalShell
          title="Engage Supplier"
          subtitle="Select a supplier for this procurement"
          onClose={() => setModal(null)}
        >
          <div>
            <p className="mb-2 text-xs font-black tracking-widest text-gray-400 uppercase">Select Supplier</p>
            <div className="max-h-52 space-y-2 overflow-y-auto">
              {suppliers.map((supplier) => {
                const selected = supplierId === supplier.id
                return (
                  <button
                    key={supplier.id}
                    type="button"
                    onClick={() => setSupplierId(supplier.id)}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-lg border p-4 text-left transition-colors',
                      selected ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300',
                    )}
                  >
                    <span
                      className={cn(
                        'flex h-4 w-4 shrink-0 items-center justify-center rounded-full border',
                        selected ? 'border-blue-600' : 'border-gray-300',
                      )}
                    >
                      {selected ? <span className="h-2 w-2 rounded-full bg-blue-600" /> : null}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold text-gray-900">{supplier.companyName}</span>
                      <span className="block truncate text-xs text-gray-500">{supplier.email}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs font-black tracking-widest text-gray-400 uppercase">
                Payment Terms
              </span>
              <input
                type="text"
                value={paymentTerms}
                onChange={(event) => setPaymentTerms(event.target.value)}
                placeholder="e.g. Net 30 days"
                className="h-11 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-black tracking-widest text-gray-400 uppercase">
                Expected Delivery Date
              </span>
              <input
                type="date"
                value={expectedDeliveryDate}
                onChange={(event) => setExpectedDeliveryDate(event.target.value)}
                className="h-11 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
              />
            </label>
          </div>
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => setModal(null)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-gray-100 px-4 text-sm font-bold text-gray-600"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => held('Engaging supplier')}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-purple-600 px-4 text-sm font-bold text-white"
            >
              Engage Supplier
            </button>
          </div>
        </ModalShell>
      ) : null}

      {modal === 'receive' ? (
        <ModalShell
          title="Receive Goods"
          subtitle="Record receipt, supplier invoice and generate the GRN"
          onClose={() => setModal(null)}
        >
          <label className="block">
            <span className="mb-1 block text-xs font-black tracking-widest text-gray-400 uppercase">
              Expiry Date (drugs)
            </span>
            <input
              type="date"
              className="h-11 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-black tracking-widest text-gray-400 uppercase">
              Invoice Number
            </span>
            <input
              type="text"
              value={invoiceNumber}
              onChange={(event) => setInvoiceNumber(event.target.value)}
              placeholder="e.g. INV-2026-1234"
              className="h-11 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </label>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs font-black tracking-widest text-gray-400 uppercase">
                Invoice Date
              </span>
              <input
                type="date"
                value={invoiceDate}
                onChange={(event) => setInvoiceDate(event.target.value)}
                className="h-11 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-black tracking-widest text-gray-400 uppercase">
                Invoice Amount
              </span>
              <input
                type="number"
                min={0}
                step="0.01"
                value={invoiceAmount}
                onChange={(event) => setInvoiceAmount(event.target.value)}
                placeholder="0.00"
                className="h-11 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
            </label>
          </div>
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => setModal(null)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-gray-100 px-4 text-sm font-bold text-gray-600"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => held('Receiving goods')}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-emerald-600 px-4 text-sm font-bold text-white"
            >
              Receive Goods
            </button>
          </div>
        </ModalShell>
      ) : null}

      {modal ? (
        <ModalShell
          title={
            modal === 'void'
              ? 'Void Procurement'
              : modal === 'fulfill'
                ? 'Fulfill Procurement'
                : 'Send to Supplier'
          }
          onClose={() => setModal(null)}
        >
          <p className="text-sm leading-relaxed text-gray-600">
            {modal === 'void'
              ? `Are you sure you want to void procurement #${procurement.identifier.replace('PROC-', '')}? This will cancel the procurement process.`
              : modal === 'fulfill'
                ? 'This confirms the prices, closes the approval step and marks the procurement complete. Account payable will be notified.'
                : 'This sends the procurement and its item list to the selected supplier.'}
          </p>
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => setModal(null)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-gray-100 px-4 text-sm font-bold text-gray-600"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() =>
                held(
                  modal === 'void'
                    ? 'Voiding procurement'
                    : modal === 'fulfill'
                      ? 'Requesting fulfillment'
                      : 'Sending to supplier',
                )
              }
              className={cn(
                'inline-flex min-h-[44px] items-center justify-center rounded-lg px-4 text-sm font-bold text-white',
                modal === 'void' ? 'bg-red-600' : 'bg-blue-600',
              )}
            >
              {modal === 'void'
                ? 'Void Procurement'
                : modal === 'fulfill'
                  ? 'Fulfill Procurement'
                  : 'Send to Supplier'}
            </button>
          </div>
        </ModalShell>
      ) : null}
    </div>
  )
}
