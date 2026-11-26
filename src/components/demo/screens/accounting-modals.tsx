'use client'

import { useState, type FormEvent, type ReactNode } from 'react'
import {
  Banknote,
  Briefcase,
  Building2,
  Check,
  CreditCard,
  Landmark,
  Paperclip,
  Plus,
  Smartphone,
  Trash2,
  UploadCloud,
  Wallet,
  WalletCards,
  X,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  expenseCodes,
  formatMoney,
  internalAccounts,
  ledgerTrial,
  payrollAllocations,
  statusLabel,
  visibleAccountOptions,
  type AccountPayable,
  type ExpenseCode,
} from '@/lib/data/demo-accounting'

const HELD = 'This is outside this preview — nothing was saved and no accounting record changed.'

export function AccountingNotice({ text, onDismiss }: { text: string; onDismiss: () => void }) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-600">
      <span>{text} {HELD}</span>
      <button type="button" onClick={onDismiss} className="shrink-0 font-semibold text-[#243062]">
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
  className,
}: {
  title: string
  subtitle?: string
  onClose: () => void
  children: ReactNode
  className?: string
}) {
  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center bg-black/50 md:items-center md:p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(
          'flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl md:rounded-2xl',
          className ?? 'max-w-md',
        )}
      >
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-gray-100 px-5 py-4 md:px-6">
          <div className="min-w-0">
            <h3 className="text-lg leading-tight font-bold text-gray-900 md:text-xl">{title}</h3>
            {subtitle ? <p className="hidden text-xs text-gray-500 sm:block md:text-sm">{subtitle}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

const fieldLabel = 'mb-1 block text-[10px] font-bold tracking-widest text-gray-500 uppercase'
const fieldClass = 'h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm outline-none focus:border-slate-400'

export function AccountTypeIcon({ type, className }: { type: string; className?: string }) {
  const Icon: LucideIcon =
    type === 'BANK_ACCOUNT'
      ? Landmark
      : type === 'OPERATIONAL'
        ? Building2
        : type === 'DIRECTOR_LOAN'
          ? Briefcase
          : Wallet
  const tint =
    type === 'BANK_ACCOUNT'
      ? 'bg-blue-50 text-blue-500'
      : type === 'OPERATIONAL'
        ? 'bg-emerald-50 text-emerald-500'
        : type === 'DIRECTOR_LOAN'
          ? 'bg-amber-50 text-amber-500'
          : 'bg-gray-50 text-gray-500'
  return (
    <span className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-lg', tint, className)}>
      <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
    </span>
  )
}

export function FundAccountModal({
  open,
  onClose,
  onNotice,
}: {
  open: boolean
  onClose: () => void
  onNotice: (text: string) => void
}) {
  const [accountId, setAccountId] = useState('')
  const [amount, setAmount] = useState('')
  const [reference, setReference] = useState('')
  const [notes, setNotes] = useState('')

  if (!open) return null

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!accountId || !Number(amount) || Number(amount) <= 0) {
      onNotice('Please select an account and enter a valid amount')
      return
    }
    onNotice('Account funded successfully')
    setAccountId('')
    setAmount('')
    setReference('')
    setNotes('')
    onClose()
  }

  return (
    <ModalShell
      title="Fund Wallet"
      subtitle="Add Capital to Internal Account"
      onClose={onClose}
      className="z-[100] max-w-md"
    >
      <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
        <div className="space-y-4 overflow-y-auto px-5 py-4 md:px-6">
          <label className="block">
            <span className={fieldLabel}>Target Account</span>
            <select value={accountId} onChange={(event) => setAccountId(event.target.value)} className={fieldClass} aria-label="Target Account">
              <option value="">Select Wallet to Fund</option>
              {visibleAccountOptions.map((account) => (
                <option key={account.id} value={account.id}>{account.name}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className={fieldLabel}>Funding Amount (₦)</span>
            <input type="number" min="0" step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0.00" className={fieldClass} aria-label="Funding Amount" />
          </label>
          <label className="block">
            <span className={fieldLabel}>Reference / Source</span>
            <input value={reference} onChange={(event) => setReference(event.target.value)} placeholder="e.g. Bank Transfer Ref" className={fieldClass} aria-label="Reference / Source" />
          </label>
          <label className="block">
            <span className={fieldLabel}>Notes</span>
            <textarea rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Reason for funding" className={cn(fieldClass, 'h-auto py-2')} aria-label="Notes" />
          </label>
        </div>
        <div className="flex shrink-0 flex-col gap-2 border-t border-gray-100 px-5 py-4 sm:flex-row sm:justify-end md:px-6">
          <button type="button" onClick={onClose} className="min-h-[44px] rounded-xl bg-gray-300 px-4 text-sm font-bold text-gray-800">Cancel</button>
          <button type="submit" className="min-h-[44px] rounded-xl bg-[#243062] px-4 text-sm font-bold text-white">Confirm Funding</button>
        </div>
      </form>
    </ModalShell>
  )
}

export function AddAccountModal({
  open,
  onClose,
  onNotice,
}: {
  open: boolean
  onClose: () => void
  onNotice: (text: string) => void
}) {
  const [name, setName] = useState('')
  const [bankName, setBankName] = useState('')
  const [accountNumber, setAccountNumber] = useState('')
  const [type, setType] = useState('OPERATIONAL')

  if (!open) return null

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onNotice('Account created successfully')
    setName('')
    setBankName('')
    setAccountNumber('')
    setType('OPERATIONAL')
    onClose()
  }

  return (
    <ModalShell title="Add New Account" subtitle="Configure bank or digital wallet" onClose={onClose}>
      <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
        <div className="space-y-4 overflow-y-auto px-5 py-4 md:px-6">
          <label className="block">
            <span className={fieldLabel}>Account Display Name</span>
            <input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Zenith Main Inflow" className={fieldClass} aria-label="Account Display Name" />
          </label>
          <label className="block">
            <span className={fieldLabel}>Bank Name</span>
            <input value={bankName} onChange={(event) => setBankName(event.target.value)} placeholder="e.g. Zenith Bank" className={fieldClass} aria-label="Bank Name" />
          </label>
          <label className="block">
            <span className={fieldLabel}>Account Number</span>
            <input value={accountNumber} onChange={(event) => setAccountNumber(event.target.value)} placeholder="10 digits" className={fieldClass} aria-label="Account Number" />
          </label>
          <label className="block">
            <span className={fieldLabel}>Account Category</span>
            <select value={type} onChange={(event) => setType(event.target.value)} className={fieldClass} aria-label="Account Category">
              {['OPERATIONAL', 'BANK_ACCOUNT', 'DIRECTOR_LOAN'].map((entry) => (
                <option key={entry} value={entry}>{entry}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="flex shrink-0 flex-col gap-2 border-t border-gray-100 px-5 py-4 sm:flex-row sm:justify-end md:px-6">
          <button type="button" onClick={onClose} className="min-h-[44px] rounded-xl bg-gray-300 px-4 text-sm font-bold text-gray-800">Cancel</button>
          <button type="submit" className="min-h-[44px] rounded-xl bg-[#243062] px-4 text-sm font-bold text-white">Create Account</button>
        </div>
      </form>
    </ModalShell>
  )
}

export function AllAccountsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null
  return (
    <ModalShell title="All Accounts" subtitle={`${internalAccounts.length} accounts`} onClose={onClose} className="max-w-2xl">
      <div className="max-h-[60vh] overflow-y-auto px-5 py-4 md:px-6">
        {internalAccounts.length ? (
          <ul className="divide-y divide-gray-100">
            {internalAccounts.map((account) => (
              <li key={account.id} className="flex items-center gap-3 py-3">
                <AccountTypeIcon type={account.type} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-semibold text-gray-900">{account.name}</p>
                  <p className="text-[10px] text-gray-400">{account.type.replace('_', ' ')}</p>
                </div>
                <span className={cn('text-xs font-bold tabular-nums', account.balance < 0 ? 'text-rose-500' : 'text-gray-900')}>
                  {formatMoney(account.balance)}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-8 text-center text-xs text-gray-400">No accounts available</p>
        )}
      </div>
    </ModalShell>
  )
}

export function CreatePayableModal({
  open,
  onClose,
  onNotice,
}: {
  open: boolean
  onClose: () => void
  onNotice: (text: string) => void
}) {
  const [invoiceNumber, setInvoiceNumber] = useState('')
  const [invoiceDate, setInvoiceDate] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [amount, setAmount] = useState('')
  const [liabilityCode, setLiabilityCode] = useState('')
  const [recurring, setRecurring] = useState(false)
  const [cycle, setCycle] = useState('MONTHLY')
  const [reference, setReference] = useState('')
  const [notes, setNotes] = useState('')
  const [files, setFiles] = useState<string[]>([])

  if (!open) return null

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!dueDate || !Number(amount) || Number(amount) <= 0) {
      onNotice('Due date and valid amount are required')
      return
    }
    if (!liabilityCode) {
      onNotice('A liability code is required (use OTHER for unclassified expenses)')
      return
    }
    onNotice('Account payable created successfully')
    if (files.length) onNotice(`${files.length} attachment(s) uploaded successfully`)
    onClose()
  }

  return (
    <ModalShell title="Create Account Payable" onClose={onClose} className="max-w-2xl">
      <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
        <div className="space-y-4 overflow-y-auto px-5 py-4 md:px-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className={fieldLabel}>Invoice Number (Optional)</span>
              <input value={invoiceNumber} onChange={(event) => setInvoiceNumber(event.target.value)} placeholder="INV-2024-001" className={fieldClass} aria-label="Invoice Number" />
            </label>
            <label className="block">
              <span className={fieldLabel}>Invoice Date (Optional)</span>
              <input type="date" value={invoiceDate} onChange={(event) => setInvoiceDate(event.target.value)} className={fieldClass} aria-label="Invoice Date" />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className={fieldLabel}>Due Date *</span>
              <input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} className={fieldClass} aria-label="Due Date" />
            </label>
            <label className="block">
              <span className={fieldLabel}>Total Amount *</span>
              <input type="number" min="0" step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0.00" className={fieldClass} aria-label="Total Amount" />
            </label>
          </div>
          <label className="block">
            <span className={fieldLabel}>Expense Classification (Liability Code) *</span>
            <span className="mb-2 block rounded-xl bg-blue-50 px-3 py-2 text-[11px] leading-relaxed text-blue-700">
              Choose the code that matches this liability. Unclassified expenses must use OTHER.
            </span>
            <select value={liabilityCode} onChange={(event) => setLiabilityCode(event.target.value)} className={fieldClass} aria-label="Expense Classification">
              <option value="">e.g. INT</option>
              {expenseCodes.filter((code) => code.active).map((code) => (
                <option key={code.id} value={code.code}>
                  {code.code} — {code.name} — {code.category} (GL {code.glAccountCode})
                </option>
              ))}
              <option value="OTHER">Locked to OTHER (Miscellaneous / Unclassified) — matches exactly to avoid unrecognized codes</option>
            </select>
          </label>
          <label className="flex items-center gap-2 text-xs font-semibold text-gray-700">
            <input type="checkbox" checked={recurring} onChange={(event) => setRecurring(event.target.checked)} className="h-4 w-4" />
            Recurring Expense
          </label>
          {recurring ? (
            <div className="rounded-xl border border-gray-200 p-3">
              <label className="block">
                <span className={fieldLabel}>Billing Cycle</span>
                <select value={cycle} onChange={(event) => setCycle(event.target.value)} className={fieldClass} aria-label="Billing Cycle">
                  {['MONTHLY', 'QUARTERLY', 'YEARLY'].map((entry) => <option key={entry} value={entry}>{entry}</option>)}
                </select>
              </label>
              <p className="mt-2 text-[10px] text-gray-400">* You will receive a notification 7 days before the next due date.</p>
            </div>
          ) : null}
          <label className="block">
            <span className={fieldLabel}>Internal Reference (Optional)</span>
            <input value={reference} onChange={(event) => setReference(event.target.value)} placeholder="MANUAL-2024-001" className={fieldClass} aria-label="Internal Reference" />
          </label>
          <label className="block">
            <span className={fieldLabel}>Notes / Description</span>
            <textarea rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} className={cn(fieldClass, 'h-auto py-2')} aria-label="Notes / Description" />
          </label>
          <div>
            <span className={fieldLabel}>Attachments (Invoices, Receipts, etc.)</span>
            <label className="flex min-h-[96px] cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-gray-300 bg-gray-50/60 text-center">
              <UploadCloud className="h-5 w-5 text-gray-400" strokeWidth={2} aria-hidden="true" />
              <span className="text-xs font-semibold text-gray-600">Drag & drop files here</span>
              <span className="text-[10px] text-gray-400">or click to browse</span>
              <span className="text-[10px] text-gray-400">PDF, Images, Documents (Max 10MB)</span>
              <input
                type="file"
                multiple
                className="sr-only"
                onChange={(event) => setFiles(Array.from(event.target.files ?? []).map((file) => file.name))}
              />
            </label>
            {files.length ? (
              <p className="mt-2 flex items-center gap-1 text-[10px] text-gray-500">
                <Paperclip className="h-3 w-3" aria-hidden="true" /> {files.join(', ')}
              </p>
            ) : null}
          </div>
        </div>
        <div className="flex shrink-0 flex-col gap-2 border-t border-gray-100 px-5 py-4 sm:flex-row sm:justify-end md:px-6">
          <button type="button" onClick={onClose} className="min-h-[44px] rounded-xl bg-gray-300 px-4 text-sm font-bold text-gray-800">Cancel</button>
          <button type="submit" className="min-h-[44px] rounded-xl bg-[#243062] px-4 text-sm font-bold text-white">Create Payable</button>
        </div>
      </form>
    </ModalShell>
  )
}

export function ExpenseCodesModal({
  open,
  onClose,
  onNotice,
}: {
  open: boolean
  onClose: () => void
  onNotice: (text: string) => void
}) {
  const [codes, setCodes] = useState<ExpenseCode[]>(expenseCodes)
  const [editingId, setEditingId] = useState('')
  const [code, setCode] = useState('')
  const [name, setName] = useState('')
  const [type, setType] = useState('OTHER')
  const [category, setCategory] = useState<ExpenseCode['category']>('OTHER')
  const [glAccount, setGlAccount] = useState('')
  const [inventoryLinked, setInventoryLinked] = useState(false)
  const [active, setActive] = useState(true)

  if (!open) return null

  const editing = codes.find((entry) => entry.id === editingId)

  const reset = () => {
    setEditingId('')
    setCode('')
    setName('')
    setType('OTHER')
    setCategory('OTHER')
    setGlAccount('')
    setInventoryLinked(false)
    setActive(true)
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (editingId) {
      setCodes((prev) => prev.map((entry) => (entry.id === editingId
        ? { ...entry, code, name, type, category, glAccountCode: glAccount, inventoryLinked, active }
        : entry)))
      onNotice('Expense code updated successfully')
    } else {
      setCodes((prev) => [...prev, {
        id: `code-${prev.length + 1}`,
        code,
        name,
        type,
        category,
        glAccountCode: glAccount,
        inventoryLinked,
        active,
      }])
      onNotice('Expense code created successfully')
    }
    reset()
  }

  const startEdit = (entry: ExpenseCode) => {
    setEditingId(entry.id)
    setCode(entry.code)
    setName(entry.name)
    setType(entry.type)
    setCategory(entry.category)
    setGlAccount(entry.glAccountCode)
    setInventoryLinked(entry.inventoryLinked)
    setActive(entry.active)
  }

  return (
    <ModalShell title="Manage Expense Codes" onClose={onClose} className="max-w-3xl">
      <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
        <div className="space-y-4 overflow-y-auto px-5 py-4 md:px-6">
          <h4 className="text-[11px] font-bold tracking-wider text-gray-500 uppercase">
            {editing ? `Edit ${editing.code}` : 'New expense code'}
          </h4>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block"><span className={fieldLabel}>Code *</span><input value={code} onChange={(event) => setCode(event.target.value)} className={fieldClass} aria-label="Code" /></label>
            <label className="block"><span className={fieldLabel}>Name *</span><input value={name} onChange={(event) => setName(event.target.value)} className={fieldClass} aria-label="Name" /></label>
            <label className="block"><span className={fieldLabel}>Expense Type *</span><input value={type} onChange={(event) => setType(event.target.value)} className={fieldClass} aria-label="Expense Type" /></label>
            <label className="block">
              <span className={fieldLabel}>Expense Category *</span>
              <select value={category} onChange={(event) => setCategory(event.target.value as ExpenseCode['category'])} className={fieldClass} aria-label="Expense Category">
                {['UTILITIES', 'OPERATING', 'MAINTENANCE', 'MEDICAL SUPPLY', 'SERVICES', 'OTHER'].map((entry) => <option key={entry} value={entry}>{entry}</option>)}
              </select>
            </label>
            <label className="block"><span className={fieldLabel}>GL Account *</span><input value={glAccount} onChange={(event) => setGlAccount(event.target.value)} className={fieldClass} aria-label="GL Account" /></label>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <label className="flex items-center gap-2 text-xs font-semibold text-gray-700"><input type="checkbox" checked={inventoryLinked} onChange={(event) => setInventoryLinked(event.target.checked)} className="h-4 w-4" /> Inventory-linked (DR 1200/Cr 2000)</label>
            <label className="flex items-center gap-2 text-xs font-semibold text-gray-700"><input type="checkbox" checked={active} onChange={(event) => setActive(event.target.checked)} className="h-4 w-4" /> Active</label>
          </div>
          <div className="flex gap-2">
            {editing ? <button type="button" onClick={reset} className="min-h-[44px] rounded-xl border border-gray-200 px-4 text-xs font-bold text-gray-600">Cancel edit</button> : null}
            <button type="submit" className="min-h-[44px] rounded-xl bg-[#243062] px-4 text-xs font-bold text-white">{editing ? 'Save changes' : 'Create code'}</button>
          </div>

          <div className="border-t border-gray-100 pt-4">
            <h4 className="text-[11px] font-bold tracking-wider text-gray-500 uppercase">Existing expense codes ({codes.length})</h4>
            {codes.length ? (
              <ul className="mt-3 divide-y divide-gray-100">
                {codes.map((entry) => (
                  <li key={entry.id} className="flex flex-wrap items-center gap-2 py-2.5">
                    <span className="rounded-md bg-gray-100 px-2 py-0.5 font-mono text-[10px] font-bold text-gray-700">{entry.code}</span>
                    <span className="min-w-0 flex-1 truncate text-xs font-semibold text-gray-800">{entry.name} · {entry.category} · GL {entry.glAccountCode}</span>
                    {!entry.active ? <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-semibold text-gray-500">Archived</span> : null}
                    <button type="button" onClick={() => startEdit(entry)} title="Edit expense code" aria-label={`Edit expense code ${entry.code}`} className="min-h-[44px] min-w-[44px] rounded-lg px-2 text-xs font-bold text-[#243062] hover:bg-blue-50">Edit</button>
                    <button
                      type="button"
                      onClick={() => setCodes((prev) => prev.map((item) => item.id === entry.id ? { ...item, active: !item.active } : item))}
                      title={entry.active ? 'Archive this expense code' : 'Re-activate this expense code'}
                      aria-label={`${entry.active ? 'Archive' : 'Re-activate'} expense code ${entry.code}`}
                      className="min-h-[44px] min-w-[44px] rounded-lg px-2 text-xs font-bold text-gray-500 hover:bg-gray-100"
                    >
                      {entry.active ? 'Archive' : 'Activate'}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-6 text-center text-xs text-gray-400">No expense codes loaded.</p>
            )}
          </div>
        </div>
      </form>
    </ModalShell>
  )
}

const PAYMENT_METHODS: { label: string; value: string; icon: LucideIcon; tint: string; disabled?: string }[] = [
  { label: 'Cash', value: 'CASH', icon: Banknote, tint: 'text-emerald-600' },
  { label: 'Transfer', value: 'BANK_TRANSFER', icon: Landmark, tint: 'text-blue-600' },
  { label: 'POS', value: 'POS', icon: Smartphone, tint: 'text-purple-600' },
  { label: 'Wallet', value: 'WALLET', icon: Wallet, tint: 'text-teal-600' },
  { label: 'Salary Deduction', value: 'SALARY_DEDUCTION', icon: WalletCards, tint: 'text-sky-600' },
  { label: 'Card', value: 'CARD', icon: CreditCard, tint: 'text-amber-500', disabled: 'Card payment is not yet supported. Please select another method.' },
]

export function PaymentMethodModal({
  payable,
  onClose,
  onNotice,
}: {
  payable: AccountPayable
  onClose: () => void
  onNotice: (text: string) => void
}) {
  const [method, setMethod] = useState('CASH')
  const [accountId, setAccountId] = useState('')

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!accountId) {
      onNotice('Please select the destination funding account.')
      return
    }
    onNotice('Payment recorded successfully')
    onClose()
  }

  return (
    <ModalShell title="Payment" subtitle="Confirm & complete" onClose={onClose} className="max-w-2xl">
      <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
        <div className="grid min-h-0 flex-1 gap-5 overflow-y-auto px-5 py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:px-6">
          <div>
            <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Payment</p>
            <p className="mt-1 text-lg font-bold text-gray-900">{formatMoney(payable.balanceDue)}</p>
            <p className="mt-1 text-xs text-gray-500">{payable.title}</p>
            <p className="mt-4 rounded-xl bg-gray-50 px-3 py-2 text-[11px] text-gray-500">All payments are securely processed.</p>
          </div>
          <div>
            <p className="mb-2 text-[10px] font-bold tracking-wider text-gray-400 uppercase">Payment method</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {PAYMENT_METHODS.map((entry) => {
                const Icon = entry.icon
                const disabled = Boolean(entry.disabled)
                return (
                  <button
                    key={entry.value}
                    type="button"
                    disabled={disabled}
                    title={entry.disabled}
                    onClick={() => setMethod(entry.value)}
                    className={cn(
                      'flex min-h-[64px] flex-col items-center justify-center gap-1 rounded-xl border text-[10px] font-bold',
                      disabled ? 'cursor-not-allowed border-amber-100 bg-amber-50/60 text-amber-600' : method === entry.value ? 'border-slate-900 bg-slate-50 text-slate-900' : 'border-gray-200 bg-white text-gray-600',
                    )}
                  >
                    <Icon className={cn('h-4 w-4', entry.tint)} strokeWidth={2} aria-hidden="true" />
                    {entry.label}
                  </button>
                )
              })}
            </div>
            <p className="mt-4 mb-2 text-[10px] font-bold tracking-wider text-gray-400 uppercase">Destination account</p>
            <select value={accountId} onChange={(event) => setAccountId(event.target.value)} className={fieldClass} aria-label="Destination account">
              <option value="">Select account…</option>
              {visibleAccountOptions.map((account) => <option key={account.id} value={account.id}>{account.name}</option>)}
            </select>
            {!visibleAccountOptions.length ? <p className="mt-2 text-[10px] text-gray-400">No accounts configured</p> : null}
          </div>
        </div>
        <div className="flex shrink-0 flex-col gap-2 border-t border-gray-100 px-5 py-4 sm:flex-row sm:justify-end md:px-6">
          <button type="button" onClick={onClose} className="min-h-[44px] rounded-xl bg-gray-300 px-4 text-sm font-bold text-gray-800">Cancel</button>
          <button type="submit" className="min-h-[44px] rounded-xl bg-[#243062] px-4 text-sm font-bold text-white">Confirm</button>
        </div>
      </form>
    </ModalShell>
  )
}

export function PayrollDisbursementModal({
  payable,
  onClose,
  onNotice,
}: {
  payable: AccountPayable
  onClose: () => void
  onNotice: (text: string) => void
}) {
  const [allocations, setAllocations] = useState<Record<string, string>>({})
  const [accountId, setAccountId] = useState('')
  const [date, setDate] = useState('2026-03-15')
  const [reference, setReference] = useState('')
  const [remarks, setRemarks] = useState('')

  const total = Object.values(allocations).reduce((sum, value) => sum + (Number(value) || 0), 0)
  const outstanding = payable.balanceDue
  const percent = outstanding ? Math.min(100, Math.round((total / outstanding) * 100)) : 0

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!total) {
      onNotice('Please allocate payment amounts to employees')
      return
    }
    if (!accountId) {
      onNotice('Please select a funding source (account)')
      return
    }
    if (!payable.internalReference) {
      onNotice('Payroll run reference is missing. Please reopen the modal.')
      return
    }
    onNotice('Payroll disbursement processed successfully')
    onClose()
  }

  const setAllocation = (id: string, value: string) =>
    setAllocations((prev) => ({ ...prev, [id]: value }))

  return (
    <ModalShell
      title="Staff Payroll Disbursement"
      subtitle="Reconcile and Pay Monthly Salaries"
      onClose={onClose}
      className="max-w-3xl"
    >
      <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
        <div className="space-y-4 overflow-y-auto px-5 py-4 md:px-6">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-gray-200 p-3">
              <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Payroll Run</p>
              <p className="mt-1 font-mono text-xs font-bold text-gray-900">{payable.internalReference}</p>
            </div>
            <div className="rounded-xl border border-gray-200 p-3">
              <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Outstanding</p>
              <p className="mt-1 text-xs font-bold text-gray-900">{formatMoney(outstanding)}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Employee Allocations</p>
            <div className="flex gap-2">
              <button type="button" onClick={() => setAllocations(Object.fromEntries(payrollAllocations.map((entry) => [entry.id, String(entry.balance)])))} className="min-h-[44px] rounded-xl border border-gray-200 px-3 text-[10px] font-bold text-gray-600">Full Settlement</button>
              <button type="button" onClick={() => setAllocations({})} className="min-h-[44px] rounded-xl border border-gray-200 px-3 text-[10px] font-bold text-gray-600">Clear</button>
            </div>
          </div>
          <div className="hidden overflow-x-auto rounded-xl border border-gray-200 md:block">
            <table className="w-full table-fixed">
              <thead className="bg-gray-50"><tr><th className="px-4 py-2 text-left text-[10px] font-bold tracking-wider text-gray-400 uppercase">Employee</th><th className="px-4 py-2 text-right text-[10px] font-bold tracking-wider text-gray-400 uppercase">Balance</th><th className="w-40 px-4 py-2 text-left text-[10px] font-bold tracking-wider text-gray-400 uppercase">Payment</th></tr></thead>
              <tbody>
                {payrollAllocations.map((entry) => (
                  <tr key={entry.id} className="border-t border-gray-100">
                    <td className="px-4 py-2"><span className="block text-xs font-bold text-gray-900">{entry.name}</span><span className="text-[10px] text-gray-400">{entry.role}</span></td>
                    <td className="px-4 py-2 text-right text-xs text-gray-700">{formatMoney(entry.balance)}</td>
                    <td className="px-4 py-2"><input type="number" min="0" step="0.01" value={allocations[entry.id] ?? ''} onChange={(event) => setAllocation(entry.id, event.target.value)} placeholder="0.00" className="h-10 w-full rounded-lg border border-gray-200 px-2 text-xs" aria-label={` Payment for ${entry.name}`} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-2 md:hidden">
            {payrollAllocations.map((entry) => (
              <div key={entry.id} className="rounded-xl border border-gray-200 p-3">
                <p className="text-xs font-bold text-gray-900">{entry.name}</p>
                <p className="text-[10px] text-gray-400">{entry.role}</p>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  <div><p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Balance</p><p className="text-xs font-semibold">{formatMoney(entry.balance)}</p></div>
                  <label><span className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Payment</span><input type="number" min="0" step="0.01" value={allocations[entry.id] ?? ''} onChange={(event) => setAllocation(entry.id, event.target.value)} className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-2 text-xs" aria-label={`Payment for ${entry.name}`} /></label>
                </div>
              </div>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block"><span className={fieldLabel}>Funding Source (Wallet)</span><select value={accountId} onChange={(event) => setAccountId(event.target.value)} className={fieldClass} aria-label="Funding Source"><option value="">Select Source Account</option>{visibleAccountOptions.map((account) => <option key={account.id} value={account.id}>{account.name}</option>)}</select></label>
            <label className="block"><span className={fieldLabel}>Payment Date</span><input type="date" value={date} onChange={(event) => setDate(event.target.value)} className={fieldClass} aria-label="Payment Date" /></label>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block"><span className={fieldLabel}>Transaction Reference</span><input value={reference} onChange={(event) => setReference(event.target.value)} placeholder="e.g. TRF/PAY/2024/001" className={fieldClass} aria-label="Transaction Reference" /></label>
            <label className="block"><span className={fieldLabel}>Remarks / Notes</span><input value={remarks} onChange={(event) => setRemarks(event.target.value)} placeholder="Optional disbursement notes" className={fieldClass} aria-label="Remarks / Notes" /></label>
          </div>
        </div>
        <div className="shrink-0 border-t border-gray-100 px-5 py-4 md:px-6">
          <div className="mb-3">
            <div className="flex items-center justify-between text-xs"><span className="font-bold text-gray-700">Total To Process</span><span className="font-black text-gray-900">{formatMoney(total)}</span></div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-gray-100"><div className="h-full bg-[#243062]" style={{ width: `${percent}%` }} /></div>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
            <button type="button" onClick={onClose} className="min-h-[44px] rounded-xl bg-gray-300 px-4 text-sm font-bold text-gray-800">Cancel</button>
            <button type="submit" className="min-h-[44px] rounded-xl bg-[#243062] px-4 text-sm font-bold text-white">Complete Disbursement</button>
          </div>
        </div>
      </form>
    </ModalShell>
  )
}

export function CancelPayableModal({
  payable,
  onClose,
  onNotice,
}: {
  payable: AccountPayable
  onClose: () => void
  onNotice: (text: string) => void
}) {
  const [reason, setReason] = useState('')
  return (
    <ModalShell title="Cancel Account Payable" onClose={onClose}>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          if (!reason.trim()) return
          onNotice('Account payable cancelled successfully')
          onClose()
        }}
        className="flex min-h-0 flex-1 flex-col"
      >
        <div className="space-y-4 overflow-y-auto px-5 py-4 md:px-6">
          <p className="text-sm leading-relaxed text-slate-600">
            Are you sure you want to cancel this account payable? This action cannot be undone and will remove the liability from the system.
          </p>
          <label className="block">
            <span className={fieldLabel}>Reason for Cancellation</span>
            <textarea
              rows={4}
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              placeholder="Please explain the reason for cancelling this payable..."
              className={cn(fieldClass, 'h-auto py-2')}
              aria-label="Reason for Cancellation"
            />
          </label>
          <p className="font-mono text-[10px] text-gray-400">{payable.identifier}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-2 border-t border-gray-100 px-5 py-4 sm:flex-row sm:justify-end md:px-6">
          <button type="button" onClick={onClose} className="min-h-[44px] rounded-xl bg-gray-300 px-4 text-sm font-bold text-gray-800">Go Back</button>
          <button type="submit" disabled={!reason.trim()} className="min-h-[44px] rounded-xl bg-red-600 px-4 text-sm font-bold text-white disabled:opacity-50">Cancel Payable</button>
        </div>
      </form>
    </ModalShell>
  )
}

type JournalLine = { id: number; account: string; drCr: 'Dr' | 'Cr'; amount: string; memo: string }

export function NewJournalModal({
  open,
  onClose,
  onNotice,
}: {
  open: boolean
  onClose: () => void
  onNotice: (text: string) => void
}) {
  const [memo, setMemo] = useState('')
  const [entryDate, setEntryDate] = useState('2026-03-12')
  const [lines, setLines] = useState<JournalLine[]>([
    { id: 1, account: '', drCr: 'Dr', amount: '', memo: '' },
    { id: 2, account: '', drCr: 'Cr', amount: '', memo: '' },
  ])

  if (!open) return null

  const dr = lines.filter((line) => line.drCr === 'Dr').reduce((sum, line) => sum + (Number(line.amount) || 0), 0)
  const cr = lines.filter((line) => line.drCr === 'Cr').reduce((sum, line) => sum + (Number(line.amount) || 0), 0)

  const updateLine = (id: number, patch: Partial<JournalLine>) =>
    setLines((prev) => prev.map((line) => line.id === id ? { ...line, ...patch } : line))

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (dr !== cr) {
      onNotice('Debits must equal credits before posting.')
      return
    }
    if (!memo.trim()) {
      onNotice('A memo describing the adjustment is required.')
      return
    }
    onNotice('Manual journal entry posted successfully.')
    onClose()
  }

  return (
    <ModalShell title="New Journal Entry" subtitle="Manual double-entry ledger adjustment" onClose={onClose} className="max-w-4xl">
      <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
        <div className="space-y-4 overflow-y-auto px-5 py-4 md:px-6">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block"><span className={fieldLabel}>Memo / Reason *</span><input value={memo} onChange={(event) => setMemo(event.target.value)} placeholder="Describe the adjustment (required)" className={fieldClass} aria-label="Memo / Reason" /></label>
            <label className="block"><span className={fieldLabel}>Entry Date</span><input type="date" value={entryDate} onChange={(event) => setEntryDate(event.target.value)} className={fieldClass} aria-label="Entry Date" /></label>
          </div>
          <div className="hidden overflow-x-auto rounded-xl border border-gray-200 md:block">
            <table className="w-full table-fixed">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-2 text-left text-[10px] font-bold tracking-wider text-gray-400 uppercase">Account</th>
                  <th className="w-24 px-3 py-2 text-left text-[10px] font-bold tracking-wider text-gray-400 uppercase">Dr / Cr</th>
                  <th className="w-32 px-3 py-2 text-left text-[10px] font-bold tracking-wider text-gray-400 uppercase">Amount (₦)</th>
                  <th className="px-3 py-2 text-left text-[10px] font-bold tracking-wider text-gray-400 uppercase">Line memo</th>
                  <th className="w-12 px-3 py-2" />
                </tr>
              </thead>
              <tbody>
                {lines.map((line) => (
                  <tr key={line.id} className="border-t border-gray-100">
                    <td className="p-2"><select value={line.account} onChange={(event) => updateLine(line.id, { account: event.target.value })} className={cn(fieldClass, 'h-10')} aria-label="Account"><option value="">Select account</option>{ledgerTrial.rows.map((row) => <option key={row.code} value={row.code}>{row.code} · {row.name} ({row.type})</option>)}</select></td>
                    <td className="p-2"><select value={line.drCr} onChange={(event) => updateLine(line.id, { drCr: event.target.value as JournalLine['drCr'] })} className={cn(fieldClass, 'h-10')} aria-label="Dr / Cr"><option>Dr</option><option>Cr</option></select></td>
                    <td className="p-2"><input type="number" min="0" step="0.01" value={line.amount} onChange={(event) => updateLine(line.id, { amount: event.target.value })} className={cn(fieldClass, 'h-10')} aria-label="Amount" /></td>
                    <td className="p-2"><input value={line.memo} onChange={(event) => updateLine(line.id, { memo: event.target.value })} className={cn(fieldClass, 'h-10')} aria-label="Line memo" /></td>
                    <td className="p-2"><button type="button" onClick={() => setLines((prev) => prev.filter((entry) => entry.id !== line.id))} title="Remove line" aria-label="Remove line" className="min-h-[44px] min-w-[44px] rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-600"><Trash2 className="mx-auto h-4 w-4" aria-hidden="true" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-2 md:hidden">
            {lines.map((line) => (
              <div key={line.id} className="rounded-xl border border-gray-200 p-3">
                <div className="grid grid-cols-2 gap-2">
                  <select value={line.account} onChange={(event) => updateLine(line.id, { account: event.target.value })} className={cn(fieldClass, 'h-10')} aria-label="Account"><option value="">Select account</option>{ledgerTrial.rows.map((row) => <option key={row.code} value={row.code}>{row.code} · {row.name}</option>)}</select>
                  <select value={line.drCr} onChange={(event) => updateLine(line.id, { drCr: event.target.value as JournalLine['drCr'] })} className={cn(fieldClass, 'h-10')} aria-label="Dr / Cr"><option>Dr</option><option>Cr</option></select>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <input type="number" min="0" step="0.01" value={line.amount} onChange={(event) => updateLine(line.id, { amount: event.target.value })} className={cn(fieldClass, 'h-10')} aria-label="Amount" />
                  <input value={line.memo} onChange={(event) => updateLine(line.id, { memo: event.target.value })} className={cn(fieldClass, 'h-10')} aria-label="Line memo" />
                </div>
              </div>
            ))}
          </div>
          <button type="button" onClick={() => setLines((prev) => [...prev, { id: Math.max(0, ...prev.map((line) => line.id)) + 1, account: '', drCr: 'Dr', amount: '', memo: '' }])} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-gray-200 px-3 text-xs font-bold text-gray-600">
            <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Add line
          </button>
          <div className="flex flex-wrap items-center gap-3 rounded-xl bg-gray-50 px-3 py-2 text-xs">
            <span className="font-bold text-gray-700">Total Dr <span className="font-mono text-rose-600">{formatMoney(dr)}</span></span>
            <span className="font-bold text-gray-700">Total Cr <span className="font-mono text-emerald-600">{formatMoney(cr)}</span></span>
            {dr === cr ? (
              <span className="inline-flex items-center gap-1 font-bold text-emerald-600"><Check className="h-3.5 w-3.5" aria-hidden="true" /> Balanced</span>
            ) : (
              <span className="font-bold text-rose-600">Out of balance by {formatMoney(Math.abs(dr - cr))}</span>
            )}
          </div>
        </div>
        <div className="flex shrink-0 flex-col gap-2 border-t border-gray-100 px-5 py-4 sm:flex-row sm:justify-end md:px-6">
          <button type="button" onClick={onClose} className="min-h-[44px] rounded-xl bg-gray-300 px-4 text-sm font-bold text-gray-800">Cancel</button>
          <button type="submit" className="min-h-[44px] rounded-xl bg-[#243062] px-4 text-sm font-bold text-white">Post Entry</button>
        </div>
      </form>
    </ModalShell>
  )
}

export function StatusPulse({ status }: { status: string }) {
  const cfg: Record<string, { label: string; dot: string; pill: string }> = {
    PAID: { label: 'Paid', dot: 'bg-emerald-500', pill: 'bg-emerald-50 text-emerald-700' },
    PENDING: { label: 'Pending', dot: 'bg-amber-400', pill: 'bg-amber-50 text-amber-700' },
    CANCELLED: { label: 'Cancelled', dot: 'bg-red-400', pill: 'bg-red-50 text-red-600' },
    SCHEDULED: { label: 'Scheduled', dot: 'bg-blue-400', pill: 'bg-blue-50 text-blue-700' },
    PARTIALLY_PAID: { label: 'Partial', dot: 'bg-orange-400', pill: 'bg-orange-50 text-orange-700' },
    OVERDUE: { label: 'Overdue', dot: 'bg-rose-500', pill: 'bg-rose-50 text-rose-700' },
  }
  const tone = cfg[status] ?? { label: statusLabel(status), dot: 'bg-gray-400', pill: 'bg-gray-50 text-gray-600' }
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold whitespace-nowrap', tone.pill)}>
      <span className={cn('h-1.5 w-1.5 rounded-full', tone.dot)} aria-hidden="true" />
      {tone.label}
    </span>
  )
}
