'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Building2,
  Check,
  ChevronDown,
  Info,
  Plus,
  Search,
  Shield,
  Trash2,
  Wallet,
  X,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { prod } from '@/components/demo/ui'
import {
  CONSULTATION_CODES,
  CONSULTATION_REPEAT_LABELS,
  CONSULTATION_REPEAT_POLICIES,
  NHIS_LIMIT_LABELS,
  NHIS_LIMIT_TYPES,
  categoryLabel,
  freeItemCatalogue,
  payerRuleSeeds,
  serviceFeePayers,
  serviceMoney,
  type FreeItem,
  type PayerRule,
  type ServiceFeeItem,
} from '@/lib/data/demo-service-fees'

const FIELD = 'h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-xs outline-none focus:border-blue-500'
const PILL_ROW = 'inline-flex items-center gap-0.5 rounded-full border border-gray-200 bg-gray-50 p-0.5'
const PILL_BUTTON = 'inline-flex min-h-[44px] items-center justify-center rounded-full px-2.5 text-[10px] font-bold'

const FREE_ITEM_TYPES = [
  { value: 'DRUG', label: 'Drug', tone: 'bg-blue-50 text-blue-700' },
  { value: 'LAB_TEST', label: 'Lab', tone: 'bg-purple-50 text-purple-700' },
  { value: 'RADIOLOGY_SCAN', label: 'Scan', tone: 'bg-orange-50 text-orange-700' },
  { value: 'SERVICE', label: 'Service', tone: 'bg-teal-50 text-teal-700' },
] as const

type RuleDraft = Omit<PayerRule, 'price' | 'coverage' | 'annualLimit'> & {
  price: string
  coverage: string
  annualLimit: string
  seeded: boolean
}

type PayerOption = {
  key: string
  label: string
  kind: 'NHIS' | 'HMO'
  coverage: number
}

function buildRules(service: ServiceFeeItem): RuleDraft[] {
  const toDraft = (rule: PayerRule, seeded: boolean): RuleDraft => ({
    ...rule,
    price: rule.price == null ? '' : String(rule.price),
    coverage: rule.coverage == null ? '' : String(rule.coverage),
    annualLimit: rule.annualLimit == null ? '' : String(rule.annualLimit),
    freeItems: rule.freeItems.map((item) => ({ ...item })),
    seeded,
  })

  const rules = (payerRuleSeeds[service.id] ?? []).map((rule) => toDraft(rule, true))
  const has = (key: string) => rules.some((rule) => rule.payerKey === key)
  const base = {
    applicable: true,
    free: false,
    limitType: '',
    annualLimit: '',
    bedGraceMode: 'STANDARD' as const,
    bedGraceHours: '24',
    repeatPolicy: '',
  }

  if (!has('NHIS')) {
    rules.unshift({
      ...base,
      id: `draft-nhis-${service.id}`,
      payerKey: 'NHIS',
      payerLabel: 'NHIS / NHIA',
      price: service.nhisPrice == null ? '' : String(service.nhisPrice),
      coverage: '100',
      freeItems: [],
      seeded: false,
    })
  }
  if (!has('CASH')) {
    const afterNhis = rules.findIndex((rule) => rule.payerKey === 'NHIS') + 1
    rules.splice(afterNhis, 0, {
      ...base,
      id: `draft-cash-${service.id}`,
      payerKey: 'CASH',
      payerLabel: 'Cash / Self-Pay',
      price: String(service.standardAmount),
      coverage: '',
      freeItems: [],
      seeded: false,
    })
  }
  return rules
}

function payerVisual(rule: RuleDraft): { Icon: LucideIcon; tint: string } {
  if (rule.payerKey === 'NHIS') return { Icon: Shield, tint: 'bg-emerald-50 text-emerald-600' }
  if (rule.payerKey === 'CASH') return { Icon: Wallet, tint: 'bg-amber-50 text-amber-600' }
  return { Icon: Building2, tint: 'bg-blue-50 text-blue-600' }
}

function limitLabel(rule: RuleDraft) {
  if (!rule.limitType) return 'No Limit'
  return NHIS_LIMIT_LABELS[rule.limitType as keyof typeof NHIS_LIMIT_LABELS] ?? rule.limitType
}

function ruleSummary(rule: RuleDraft, consultation: boolean) {
  if (!rule.applicable) return 'Not applicable'
  if (rule.free) return 'Free'
  const configured = Boolean(
    rule.price.trim() ||
    rule.coverage.trim() ||
    rule.limitType ||
    rule.annualLimit.trim() ||
    rule.repeatPolicy ||
    rule.bedGraceMode !== 'STANDARD' ||
    rule.freeItems.length > 0,
  )
  if (!configured) return 'No rule configured'
  const parts: string[] = []
  if (rule.price.trim()) parts.push(serviceMoney(Number(rule.price)))
  if (rule.coverage.trim()) parts.push(`${rule.coverage}% cover`)
  parts.push(limitLabel(rule))
  if (consultation && rule.repeatPolicy) {
    parts.push(CONSULTATION_REPEAT_LABELS[rule.repeatPolicy as keyof typeof CONSULTATION_REPEAT_LABELS] ?? rule.repeatPolicy)
  }
  return parts.length ? parts.join(' · ') : 'Rule set'
}

function freeItemPrice(amount: number | null) {
  return amount == null || amount === 0 ? 'Free' : serviceMoney(amount)
}

function freeItemType(type: FreeItem['type']) {
  return FREE_ITEM_TYPES.find((entry) => entry.value === type) ?? FREE_ITEM_TYPES[0]
}

export function AdvancedSettingsDrawer({
  open,
  service,
  onClose,
  onNotice,
}: {
  open: boolean
  service: ServiceFeeItem | null
  onClose: () => void
  onNotice: (text: string) => void
}) {
  const serviceId = service?.id ?? ''
  const [rules, setRules] = useState<RuleDraft[]>(() => (service ? buildRules(service) : []))
  const [expandedId, setExpandedId] = useState('')
  const [addMenuOpen, setAddMenuOpen] = useState(false)
  const [pendingPayer, setPendingPayer] = useState('')
  const [deleteId, setDeleteId] = useState('')
  const [addingItemFor, setAddingItemFor] = useState('')
  const [itemType, setItemType] = useState<FreeItem['type']>('DRUG')
  const [itemQuery, setItemQuery] = useState('')
  const [itemId, setItemId] = useState('')
  const [itemQty, setItemQty] = useState('1')
  const [itemPrice, setItemPrice] = useState('')

  useEffect(() => {
    if (!open || !service) return
    const next = buildRules(service)
    setRules(next)
    setExpandedId(next.find((rule) => rule.payerKey === 'NHIS')?.id ?? '')
    setAddMenuOpen(false)
    setPendingPayer('')
    setDeleteId('')
    setAddingItemFor('')
  }, [open, serviceId])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const payerOptions = useMemo<PayerOption[]>(() => {
    const options: PayerOption[] = []
    if (!rules.some((rule) => rule.payerKey === 'NHIS')) {
      options.push({ key: 'NHIS', label: 'NHIS / NHIA', kind: 'NHIS', coverage: 0 })
    }
    serviceFeePayers.forEach((payer) => {
      const key = `HMO:${payer.id}`
      if (!rules.some((rule) => rule.payerKey === key)) {
        options.push({ key, label: payer.name, kind: 'HMO', coverage: payer.coverage })
      }
    })
    return options
  }, [rules])

  if (!open || !service) return null

  const consultation = (CONSULTATION_CODES as readonly string[]).includes(service.code)
  const bedPolicy = (['DELIVERY', 'PROCEDURE', 'ADMISSION'] as string[]).includes(service.category)
  const pendingOption = payerOptions.find((option) => option.key === pendingPayer)
  const catalogueMatches = freeItemCatalogue.filter((entry) =>
    entry.type === itemType && entry.name.toLowerCase().includes(itemQuery.trim().toLowerCase()),
  )

  const patchRule = (id: string, patch: Partial<RuleDraft>) =>
    setRules((prev) => prev.map((rule) => (rule.id === id ? { ...rule, ...patch } : rule)))

  const resetItemForm = () => {
    setItemType('DRUG')
    setItemQuery('')
    setItemId('')
    setItemQty('1')
    setItemPrice('')
  }

  const confirmAddRule = () => {
    if (!pendingOption) return
    const nextRule: RuleDraft = {
      id: `draft-${pendingOption.key}-${service.id}`,
      payerKey: pendingOption.key,
      payerLabel: pendingOption.label,
      price: pendingOption.kind === 'NHIS' && service.nhisPrice != null ? String(service.nhisPrice) : '',
      coverage: pendingOption.kind === 'NHIS' ? '100' : '',
      applicable: true,
      free: false,
      limitType: '',
      annualLimit: '',
      bedGraceMode: 'STANDARD',
      bedGraceHours: '24',
      repeatPolicy: '',
      freeItems: [],
      seeded: false,
    }
    setRules((prev) => [...prev, nextRule])
    setPendingPayer('')
    setAddMenuOpen(false)
    onNotice('Saving payer rule')
  }

  const confirmRemoveRule = (rule: RuleDraft) => {
    setRules((prev) => prev.filter((entry) => entry.id !== rule.id))
    setDeleteId('')
    setExpandedId('')
    if (addingItemFor === rule.id) setAddingItemFor('')
    onNotice('Removing payer rule')
  }

  const saveItem = (ruleId: string) => {
    const selected = freeItemCatalogue.find((entry) => entry.id === itemId)
    if (!selected) return
    const item: FreeItem = {
      ...selected,
      id: `fi-${Date.now()}`,
      quantity: Number(itemQty) || 1,
      price: itemPrice.trim() === '' ? null : Number(itemPrice),
    }
    setRules((prev) => prev.map((rule) => (
      rule.id === ruleId ? { ...rule, freeItems: [...rule.freeItems, item] } : rule
    )))
    setAddingItemFor('')
    resetItemForm()
    onNotice('Adding free item')
  }

  const removeItem = (ruleId: string, item: FreeItem) => {
    setRules((prev) => prev.map((rule) => (
      rule.id === ruleId
        ? { ...rule, freeItems: rule.freeItems.filter((entry) => entry.id !== item.id) }
        : rule
    )))
    onNotice('Removing free item')
  }

  return (
    <div className="fixed inset-0 z-[90]">
      <button
        type="button"
        aria-label="Close drawer"
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Advanced Settings"
        className={cn('absolute inset-y-0 right-0 z-[100] flex w-full flex-col bg-white shadow-2xl sm:w-[640px]', prod.font)}
      >
        <div className={cn('flex shrink-0 items-start justify-between gap-3 border-b px-5 py-4 sm:px-6', prod.line)}>
          <div className="min-w-0">
            <h2 className={cn('text-lg leading-tight font-bold', prod.ink)}>Advanced Settings</h2>
            <p className={cn('mt-0.5 text-[11px]', prod.body)}>Payer rules &amp; free items</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6">
          <div className={cn('rounded-2xl border p-3.5', prod.line, prod.panel)}>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className={cn('truncate text-[13px] font-bold', prod.ink)}>{service.name}</p>
                <p className={cn('mt-0.5 font-mono text-[10px]', prod.faint)}>{service.code}</p>
              </div>
              <span className={cn('shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase', prod.chip, prod.body)}>
                {categoryLabel(service.category)}
              </span>
            </div>
            <p className={cn('mt-2 text-[11px]', prod.body)}>{categoryLabel(service.category)} — one rule per payer</p>
            <p className={cn('mt-2 rounded-xl border bg-white/80 px-3 py-2 text-[10px] leading-relaxed', prod.line, prod.body)}>
              Rules are resolved for each patient&apos;s payer. Leave a field empty to fall back to the payer default (cash price × coverage). No rule = standard billing.
            </p>
          </div>

          <div className="mt-5">
            <h3 className={cn('text-[12px] font-bold', prod.ink)}>Coverage Rules</h3>
            <p className={cn('mt-1 text-[11px] leading-relaxed', prod.body)}>
              NHIS and/or each HMO — every rule carries its own price, coverage, limits &amp; free items.
            </p>
          </div>

          <div className="relative mt-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setAddMenuOpen((value) => !value)}
              aria-expanded={addMenuOpen}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 text-[11px] font-bold text-blue-700"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              Add HMO Rule
              <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', addMenuOpen && 'rotate-180')} strokeWidth={2} aria-hidden="true" />
            </button>
            {addMenuOpen ? (
              <div className="absolute top-full left-0 z-20 mt-1 w-[min(340px,100%)] rounded-xl border border-gray-200 bg-white p-1 shadow-lg">
                {payerOptions.length ? payerOptions.map((option) => (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => { setPendingPayer(option.key); setAddMenuOpen(false) }}
                    className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg px-2 text-left text-[11px] font-semibold text-gray-700 hover:bg-gray-50"
                  >
                    <span className="min-w-0 truncate">{option.label}</span>
                    {option.kind === 'HMO' ? (
                      <span className="shrink-0 text-[10px] font-bold text-blue-600">{option.coverage}% default coverage</span>
                    ) : null}
                  </button>
                )) : (
                  <p className="px-2 py-3 text-center text-[10px] text-gray-400">All available payers already have a rule.</p>
                )}
              </div>
            ) : null}
          </div>

          {pendingOption ? (
            <div className="mt-2 flex flex-wrap items-center gap-2 rounded-xl border border-blue-100 bg-blue-50/60 px-3 py-2">
              <span className="min-w-0 flex-1 text-[10px] font-semibold text-blue-800">
                Add {pendingOption.label} rule?
              </span>
              <button
                type="button"
                onClick={confirmAddRule}
                className="min-h-[44px] rounded-lg bg-[#243062] px-3 text-[10px] font-bold text-white"
              >
                Add Rule
              </button>
              <button
                type="button"
                onClick={() => setPendingPayer('')}
                className="min-h-[44px] rounded-lg border border-gray-200 bg-white px-3 text-[10px] font-bold text-gray-600"
              >
                Cancel
              </button>
            </div>
          ) : null}

          <div className="mt-3 space-y-3">
            {rules.map((rule) => {
              const expanded = expandedId === rule.id
              const { Icon, tint } = payerVisual(rule)
              const configured = Boolean(
                rule.price.trim() ||
                rule.coverage.trim() ||
                rule.freeItems.length > 0 ||
                rule.limitType ||
                rule.repeatPolicy ||
                rule.bedGraceMode !== 'STANDARD',
              )
              return (
                <div key={rule.id} className={cn('overflow-hidden rounded-2xl border', prod.line, prod.surface)}>
                  <button
                    type="button"
                    onClick={() => setExpandedId(expanded ? '' : rule.id)}
                    aria-expanded={expanded}
                    className="flex min-h-[44px] w-full items-center gap-3 px-3 py-3 text-left"
                  >
                    <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-xl', tint)}>
                      <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-1.5">
                        <span className={cn('truncate text-[12px] font-bold', prod.ink)}>{rule.payerLabel}</span>
                        {configured ? (
                          <span className={cn('shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold', prod.pill.slate)}>Configured</span>
                        ) : null}
                        {!rule.applicable ? (
                          <span className={cn('shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold', prod.pill.slate)}>Not applicable</span>
                        ) : null}
                        {rule.free ? (
                          <span className={cn('shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold', prod.pill.green)}>Free</span>
                        ) : null}
                      </span>
                      <span className={cn('mt-0.5 block truncate text-[10px]', prod.faint)}>{ruleSummary(rule, consultation)}</span>
                    </span>
                    <ChevronDown className={cn('h-4 w-4 shrink-0 text-gray-400 transition-transform', expanded && 'rotate-180')} strokeWidth={2} aria-hidden="true" />
                  </button>

                  {expanded ? (
                    <div className={cn('border-t px-3 py-3 sm:px-4', prod.line)}>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <label className="block">
                          <span className={cn('mb-1 block text-[10px] font-bold tracking-wider uppercase', prod.faint)}>Price (₦)</span>
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={rule.price}
                            onChange={(event) => patchRule(rule.id, { price: event.target.value })}
                            placeholder="Payer default"
                            aria-label={`Price for ${rule.payerLabel}`}
                            className={FIELD}
                          />
                        </label>
                        <label className="block">
                          <span className={cn('mb-1 block text-[10px] font-bold tracking-wider uppercase', prod.faint)}>Coverage %</span>
                          <input
                            type="number"
                            min="0"
                            max="100"
                            step="1"
                            value={rule.coverage}
                            onChange={(event) => patchRule(rule.id, { coverage: event.target.value })}
                            placeholder="Override"
                            aria-label={`Coverage for ${rule.payerLabel}`}
                            className={FIELD}
                          />
                          <span className={cn('mt-1 block text-[10px] leading-relaxed', prod.faint)}>
                            Empty = uses global default. Enter 0–100 to override for this service.
                          </span>
                        </label>
                        <label className="block">
                          <span className={cn('mb-1 block text-[10px] font-bold tracking-wider uppercase', prod.faint)}>Limit Type</span>
                          <select
                            value={rule.limitType}
                            onChange={(event) => patchRule(rule.id, { limitType: event.target.value })}
                            aria-label={`Limit type for ${rule.payerLabel}`}
                            className={FIELD}
                          >
                            <option value="">No Limit</option>
                            {NHIS_LIMIT_TYPES.map((type) => (
                              <option key={type} value={type}>{NHIS_LIMIT_LABELS[type]}</option>
                            ))}
                          </select>
                        </label>
                        {rule.limitType ? (
                          <label className="block">
                            <span className={cn('mb-1 block text-[10px] font-bold tracking-wider uppercase', prod.faint)}>Annual Limit</span>
                            <input
                              type="number"
                              min="0"
                              step="1"
                              value={rule.annualLimit}
                              onChange={(event) => patchRule(rule.id, { annualLimit: event.target.value })}
                              placeholder="Max per year"
                              aria-label={`Annual limit for ${rule.payerLabel}`}
                              className={FIELD}
                            />
                          </label>
                        ) : null}
                      </div>

                      {consultation ? (
                        <label className="mt-3 block">
                          <span className={cn('mb-1 block text-[10px] font-bold tracking-wider uppercase', prod.faint)}>Returning patient</span>
                          <select
                            value={rule.repeatPolicy}
                            onChange={(event) => patchRule(rule.id, { repeatPolicy: event.target.value })}
                            aria-label={`Returning patient policy for ${rule.payerLabel}`}
                            className={FIELD}
                          >
                            <option value="">Payer default</option>
                            {CONSULTATION_REPEAT_POLICIES.map((policy) => (
                              <option key={policy} value={policy}>{CONSULTATION_REPEAT_LABELS[policy]}</option>
                            ))}
                          </select>
                          <span className={cn('mt-1 block text-[10px] leading-relaxed', prod.faint)}>
                            Controls whether this payer is billed once, at every visit, or a follow-up after the first.
                          </span>
                        </label>
                      ) : null}

                      {bedPolicy ? (
                        <fieldset className="mt-3 rounded-xl border border-gray-200 p-3">
                          <legend className={cn('px-1 text-[10px] font-bold tracking-wider uppercase', prod.faint)}>Bed Stay Policy</legend>
                          <div className="space-y-2">
                            <label className="flex min-h-[44px] cursor-pointer items-center gap-2 text-[11px] font-semibold text-gray-700">
                              <input
                                type="radio"
                                name={`bed-${rule.id}`}
                                checked={rule.bedGraceMode === 'STANDARD'}
                                onChange={() => patchRule(rule.id, { bedGraceMode: 'STANDARD' })}
                                className="h-4 w-4 accent-blue-600"
                              />
                              <span>
                                Standard
                                <span className={cn('block text-[10px] font-normal', prod.faint)}>Standard daily admission bed charges apply</span>
                              </span>
                            </label>
                            <label className="flex min-h-[44px] cursor-pointer items-center gap-2 text-[11px] font-semibold text-gray-700">
                              <input
                                type="radio"
                                name={`bed-${rule.id}`}
                                checked={rule.bedGraceMode === 'CUSTOM'}
                                onChange={() => patchRule(rule.id, { bedGraceMode: 'CUSTOM' })}
                                className="h-4 w-4 accent-blue-600"
                              />
                              <span className="flex flex-wrap items-center gap-1">
                                First
                                <input
                                  type="number"
                                  min="0"
                                  step="1"
                                  value={rule.bedGraceHours}
                                  onChange={(event) => patchRule(rule.id, { bedGraceHours: event.target.value, bedGraceMode: 'CUSTOM' })}
                                  aria-label={`Free bed stay hours for ${rule.payerLabel}`}
                                  className="h-9 w-16 rounded-lg border border-gray-200 px-2 text-[11px] font-bold text-gray-800 outline-none focus:border-blue-500"
                                />
                                Hours Free <span className={cn('font-normal', prod.faint)}>(e.g. 24h, 48h)</span>
                              </span>
                            </label>
                            <label className="flex min-h-[44px] cursor-pointer items-center gap-2 text-[11px] font-semibold text-gray-700">
                              <input
                                type="radio"
                                name={`bed-${rule.id}`}
                                checked={rule.bedGraceMode === 'FREE'}
                                onChange={() => patchRule(rule.id, { bedGraceMode: 'FREE' })}
                                className="h-4 w-4 accent-blue-600"
                              />
                              100% Free for entire admission
                            </label>
                          </div>
                        </fieldset>
                      ) : null}

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <div className={PILL_ROW}>
                          <button
                            type="button"
                            onClick={() => patchRule(rule.id, { applicable: true })}
                            className={cn(PILL_BUTTON, rule.applicable ? 'bg-slate-900 text-white' : 'text-slate-500')}
                          >
                            Applicable
                          </button>
                          <button
                            type="button"
                            onClick={() => patchRule(rule.id, { applicable: false })}
                            className={cn(PILL_BUTTON, !rule.applicable ? 'bg-slate-900 text-white' : 'text-slate-500')}
                          >
                            Not Applicable
                          </button>
                        </div>
                        <div className={PILL_ROW}>
                          <button
                            type="button"
                            disabled={!rule.applicable}
                            onClick={() => patchRule(rule.id, { free: true })}
                            className={cn(PILL_BUTTON, rule.free ? 'bg-emerald-600 text-white' : 'text-slate-500', 'disabled:cursor-not-allowed disabled:opacity-40')}
                          >
                            Free
                          </button>
                          <button
                            type="button"
                            disabled={!rule.applicable}
                            onClick={() => patchRule(rule.id, { free: false })}
                            className={cn(PILL_BUTTON, !rule.free ? 'bg-slate-900 text-white' : 'text-slate-500', 'disabled:cursor-not-allowed disabled:opacity-40')}
                          >
                            Paid
                          </button>
                        </div>
                      </div>

                      {rule.payerKey === 'NHIS' && rule.applicable && rule.price.trim() === '' ? (
                        <p className="mt-2 rounded-xl border border-amber-100 bg-amber-50 px-3 py-2 text-[10px] leading-relaxed text-amber-700">
                          No negotiated price: falls back to the service&apos;s NHIS price, then the patient pays full cash when neither is set.
                        </p>
                      ) : null}

                      <div className="mt-4 border-t border-gray-100 pt-3">
                        <p className="flex items-start gap-1.5 text-[10px] leading-relaxed font-semibold text-amber-700">
                          <Info className="mt-px h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                          FOR FREE ITEMS : Set the price to 0, or leave it empty.
                        </p>
                        <div className="mt-2 grid grid-cols-[70px_minmax(0,1fr)_44px_64px_64px] gap-1 rounded-lg bg-gray-50 px-2 py-1.5 text-[9px] font-bold tracking-wider text-gray-400 uppercase">
                          <span>Type</span>
                          <span>Item</span>
                          <span>Qty</span>
                          <span>Price</span>
                          <span>Actions</span>
                        </div>
                        {rule.freeItems.length ? (
                          <div className="divide-y divide-gray-100">
                            {rule.freeItems.map((item) => {
                              const type = freeItemType(item.type)
                              return (
                                <div key={item.id} className="grid grid-cols-[70px_minmax(0,1fr)_44px_64px_64px] items-center gap-1 px-2 py-1.5">
                                  <span className={cn('w-fit rounded-full px-1.5 py-0.5 text-[9px] font-bold', type.tone)}>{type.label}</span>
                                  <span className="min-w-0">
                                    <span className={cn('block truncate text-[10px] font-semibold', prod.ink)}>{item.name}</span>
                                    <span className={cn('block truncate font-mono text-[9px]', prod.faint)}>{item.code}</span>
                                  </span>
                                  <span className="text-[10px] font-semibold text-gray-600 tabular-nums">×{item.quantity}</span>
                                  <span className={cn('text-[10px] font-bold', item.price == null || item.price === 0 ? 'text-emerald-600' : 'text-gray-700')}>
                                    {freeItemPrice(item.price)}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => removeItem(rule.id, item)}
                                    aria-label={`Remove ${item.name}`}
                                    title={`Remove ${item.name}`}
                                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-600"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                                  </button>
                                </div>
                              )
                            })}
                          </div>
                        ) : (
                          <p className="py-3 text-center text-[10px] text-gray-400">
                            No items attached yet. Click &quot;Add Item&quot; to attach free/discounted items.
                          </p>
                        )}

                        <button
                          type="button"
                          onClick={() => { setAddingItemFor(rule.id); resetItemForm() }}
                          className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3 text-[10px] font-bold text-slate-600"
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Add Item
                        </button>

                        {addingItemFor === rule.id ? (
                          <div className="mt-2 rounded-xl border border-blue-100 bg-blue-50/40 p-2">
                            <div className="grid grid-cols-2 gap-2 sm:grid-cols-[92px_minmax(0,1fr)_62px_88px_72px]">
                              <label className="block">
                                <span className={cn('mb-1 block text-[9px] font-bold tracking-wider uppercase', prod.faint)}>Type</span>
                                <select
                                  value={itemType}
                                  onChange={(event) => { setItemType(event.target.value as FreeItem['type']); setItemId('') }}
                                  aria-label="Free item type"
                                  className={cn(FIELD, 'px-2 text-[11px]')}
                                >
                                  {FREE_ITEM_TYPES.map((entry) => (
                                    <option key={entry.value} value={entry.value}>{entry.label}</option>
                                  ))}
                                </select>
                              </label>
                              <div className="col-span-2 min-w-0 sm:col-span-1">
                                <span className={cn('mb-1 block text-[9px] font-bold tracking-wider uppercase', prod.faint)}>Item</span>
                                <div className="relative">
                                  <Search className="absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" strokeWidth={2} aria-hidden="true" />
                                  <input
                                    type="text"
                                    value={itemQuery}
                                    onChange={(event) => { setItemQuery(event.target.value); setItemId('') }}
                                    placeholder="Type to search..."
                                    aria-label="Search free items"
                                    className={cn(FIELD, 'pr-2 pl-8 text-[11px]')}
                                  />
                                </div>
                                <div className="mt-1 max-h-28 overflow-y-auto rounded-lg border border-gray-200 bg-white">
                                  {catalogueMatches.length ? catalogueMatches.map((entry) => (
                                    <button
                                      key={entry.id}
                                      type="button"
                                      onClick={() => { setItemId(entry.id); setItemQuery(entry.name) }}
                                      className={cn(
                                        'flex min-h-[44px] w-full items-center justify-between gap-2 px-2 text-left text-[10px]',
                                        itemId === entry.id ? 'bg-blue-50 font-bold text-blue-700' : 'font-semibold text-gray-600 hover:bg-gray-50',
                                      )}
                                    >
                                      <span className="min-w-0 truncate">{entry.name}</span>
                                      <span className="shrink-0 font-mono text-[9px] text-gray-400">{entry.code}</span>
                                    </button>
                                  )) : (
                                    <p className="px-2 py-3 text-center text-[10px] text-gray-400">No items found</p>
                                  )}
                                </div>
                              </div>
                              <label className="block">
                                <span className={cn('mb-1 block text-[9px] font-bold tracking-wider uppercase', prod.faint)}>Qty</span>
                                <select
                                  value={itemQty}
                                  onChange={(event) => setItemQty(event.target.value)}
                                  aria-label="Free item quantity"
                                  className={cn(FIELD, 'px-2 text-[11px]')}
                                >
                                  {Array.from({ length: 100 }, (_, index) => index + 1).map((quantity) => (
                                    <option key={quantity} value={quantity}>{quantity}</option>
                                  ))}
                                </select>
                              </label>
                              <label className="block">
                                <span className={cn('mb-1 block text-[9px] font-bold tracking-wider uppercase', prod.faint)}>Price</span>
                                <input
                                  type="number"
                                  min="0"
                                  step="0.01"
                                  value={itemPrice}
                                  onChange={(event) => setItemPrice(event.target.value)}
                                  placeholder="Default"
                                  aria-label="Free item price override"
                                  className={cn(FIELD, 'px-2 text-[11px]')}
                                />
                              </label>
                              <div className="col-span-2 flex items-end justify-end gap-1 sm:col-span-1">
                                <button
                                  type="button"
                                  onClick={() => saveItem(rule.id)}
                                  disabled={!itemId}
                                  aria-label="Save free item"
                                  title="Save free item"
                                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                  <Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                                </button>
                                <button
                                  type="button"
                                  onClick={resetItemForm}
                                  aria-label="Cancel adding free item"
                                  title="Cancel"
                                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg bg-gray-100 text-gray-500"
                                >
                                  <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ) : null}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setDeleteId(rule.id)}
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 text-[10px] font-bold text-rose-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                            {rule.seeded ? 'Delete Rule' : 'Remove'}
                          </button>
                          {deleteId === rule.id ? (
                            <span className="flex items-center gap-1 text-[10px] font-semibold text-rose-700">
                              Remove this rule?
                              <button type="button" onClick={() => confirmRemoveRule(rule)} className="min-h-[44px] px-2 font-bold">Confirm</button>
                              <button type="button" onClick={() => setDeleteId('')} className="min-h-[44px] px-2 font-bold text-gray-500">Cancel</button>
                            </span>
                          ) : null}
                        </div>
                        <button
                          type="button"
                          onClick={() => { onNotice('Saving payer rule'); setExpandedId('') }}
                          className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#243062] px-3 text-[11px] font-bold text-white"
                        >
                          {rule.seeded ? 'Update Rule' : 'Save Rule'}
                        </button>
                      </div>
                    </div>
                  ) : null}
                </div>
              )
            })}
          </div>
        </div>

        <div className={cn('flex shrink-0 items-center justify-between gap-3 border-t px-5 py-3 sm:px-6', prod.line)}>
          <span className={cn('text-[10px]', prod.faint)}>{rules.length} payer rule{rules.length === 1 ? '' : 's'}</span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#243062] px-4 text-[11px] font-bold text-white"
          >
            Done
          </button>
        </div>
      </aside>
    </div>
  )
}
