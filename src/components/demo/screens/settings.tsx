'use client'

import { useEffect, useState, type ReactNode } from 'react'
import {
  Building,
  CheckCircle2,
  Clock,
  FileText,
  Globe,
  Lock,
  Mail,
  MapPin,
  Phone,
  Save,
  Share2,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { prod } from '@/components/demo/ui'
import { MdsReportModal } from '@/components/demo/screens/settings-modals'
import {
  AUTH_METHODS,
  CURRENCIES,
  SECURITY_NOTES,
  SETTINGS_SECTIONS,
  demoHospitalSettings,
  mdsReport,
  type AuthMethodId,
  type CurrencyId,
  type HospitalSettings,
  type SettingsSectionId,
} from '@/lib/data/demo-settings'

const HELD = 'This is outside this preview — nothing was saved and no hospital setting changed.'

const ICONS: Record<SettingsSectionId, LucideIcon> = {
  general: Building,
  operations: Zap,
  portal: Lock,
  location: MapPin,
  compliance: FileText,
  social: Share2,
}

const inputClass =
  'min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 outline-none transition-colors placeholder:font-normal placeholder:text-slate-400 focus:border-[#243062]'
const labelClass = cn('mb-1 block text-[10px] font-bold tracking-wider uppercase', prod.faint)
const hintClass = cn('mt-1 block text-[10px] leading-relaxed', prod.faint)

function TextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  icon: Icon,
  hint,
  type = 'text',
  min,
  max,
  className,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  icon?: LucideIcon
  hint?: string
  type?: 'text' | 'email' | 'tel' | 'url' | 'number'
  min?: number
  max?: number
  className?: string
}) {
  return (
    <div className={cn('min-w-0', className)}>
      <label htmlFor={id} className={labelClass}>{label}</label>
      <div className="relative">
        {Icon ? (
          <Icon
            className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
            strokeWidth={2}
            aria-hidden="true"
          />
        ) : null}
        <input
          id={id}
          type={type}
          min={min}
          max={max}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={cn(inputClass, Icon && 'pl-9')}
        />
      </div>
      {hint ? <p className={hintClass}>{hint}</p> : null}
    </div>
  )
}

function SectionCard({
  id,
  label,
  description,
  active,
  children,
}: {
  id: SettingsSectionId
  label: string
  description: string
  active: boolean
  children: ReactNode
}) {
  const Icon = ICONS[id]
  return (
    <section id={id} className={cn('scroll-mt-24 overflow-hidden rounded-2xl border bg-white shadow-sm', prod.line)}>
      <div className={cn('flex items-center gap-3 border-b px-4 py-3', prod.line)}>
        <span
          className={cn(
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl',
            active ? cn(prod.navyBg, 'text-white') : prod.pill.navy,
          )}
        >
          <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 className={cn('truncate text-[13px] font-bold', prod.ink)}>{label}</h2>
          <p className={cn('truncate text-[11px]', prod.faint)}>{description}</p>
        </div>
      </div>
      <div className="px-4 py-4 sm:px-5">{children}</div>
    </section>
  )
}

function HeldNotice({ text, onDismiss }: { text: string; onDismiss: () => void }) {
  return (
    <div
      role="status"
      className={cn('flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 shadow-lg', prod.font)}
    >
      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={2} aria-hidden="true" />
      <p className={cn('min-w-0 flex-1 text-[11px] leading-relaxed', prod.body)}>{text} {HELD}</p>
      <button
        type="button"
        onClick={onDismiss}
        className="shrink-0 text-[10px] font-bold text-[#243062] hover:underline"
      >
        Dismiss
      </button>
    </div>
  )
}

function MdsCard({ sending, onSend }: { sending: boolean; onSend: () => void }) {
  return (
    <div className={cn('rounded-2xl border bg-white shadow-sm', prod.line)}>
      <div className={cn('border-b px-4 py-3', prod.line)}>
        <h2 className={cn('text-[13px] font-bold', prod.ink)}>{mdsReport.title}</h2>
        <p className={cn('mt-0.5 text-[11px]', prod.faint)}>{mdsReport.subtitle}</p>
      </div>
      <div className="space-y-3 px-4 py-4">
        <p className={cn('text-[11px] leading-relaxed', prod.body)}>{mdsReport.copy}</p>
        <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold', prod.pill.navy)}>
          <Clock className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
          {mdsReport.schedule}
        </span>
        <button
          type="button"
          onClick={onSend}
          disabled={sending}
          className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#243062] px-4 text-xs font-bold text-white transition-colors hover:bg-[#1b254c] disabled:cursor-wait disabled:opacity-70"
        >
          {sending ? 'Sending...' : mdsReport.cta}
        </button>
      </div>
    </div>
  )
}

export function SettingsScreen() {
  const [draft, setDraft] = useState<HospitalSettings>({ ...demoHospitalSettings })
  const [active, setActive] = useState<SettingsSectionId>('general')
  const [notice, setNotice] = useState('')
  const [saving, setSaving] = useState(false)
  const [sending, setSending] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActive(visible.target.id as SettingsSectionId)
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    SETTINGS_SECTIONS.forEach((section) => {
      const node = document.getElementById(section.id)
      if (node) observer.observe(node)
    })
    return () => observer.disconnect()
  }, [])

  const patch = (updates: Partial<HospitalSettings>) =>
    setDraft((current) => ({ ...current, ...updates }))

  const goTo = (id: SettingsSectionId) => {
    setActive(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const saveSettings = () => {
    if (saving) return
    setSaving(true)
    window.setTimeout(() => {
      setSaving(false)
      setNotice('Saving hospital settings...')
    }, 800)
  }

  const confirmMds = () => {
    setConfirmOpen(false)
    setSending(true)
    setNotice(mdsReport.progress)
    window.setTimeout(() => setSending(false), 900)
  }

  const authMethod = AUTH_METHODS.find((method) => method.id === draft.authenticationMethod) ?? AUTH_METHODS[0]

  const sectionBody = (id: SettingsSectionId) => {
    if (id === 'general') {
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor="hospital-name" className={labelClass}>Hospital Name</label>
            <div className="relative">
              <input
                id="hospital-name"
                readOnly
                value={draft.hospitalName}
                className={cn(inputClass, 'pr-24 font-bold', prod.navy)}
              />
              <span className={cn('absolute top-1/2 right-2 inline-flex -translate-y-1/2 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold', prod.pill.green)}>
                <CheckCircle2 className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                Fixed
              </span>
            </div>
            <p className={hintClass}>Hospital name is fixed and cannot be changed from this interface.</p>
          </div>
          <TextField
            id="tax-id"
            label="Tax ID (TIN)"
            value={draft.taxId}
            onChange={(taxId) => patch({ taxId })}
            placeholder="Enter TIN"
          />
          <TextField
            id="hospital-email"
            label="Email Address"
            type="email"
            icon={Mail}
            value={draft.email}
            onChange={(email) => patch({ email })}
            placeholder="official@hospital.com"
          />
          <TextField
            id="hospital-phone"
            label="Phone Number"
            type="tel"
            icon={Phone}
            value={draft.phone}
            onChange={(phone) => patch({ phone })}
            placeholder="+234..."
          />
          <TextField
            id="hospital-website"
            label="Website URL"
            type="url"
            icon={Globe}
            value={draft.website}
            onChange={(website) => patch({ website })}
            placeholder="https://www.hospital.com"
            className="sm:col-span-2"
          />
          <div className="min-w-0 sm:col-span-2">
            <label htmlFor="hospital-description" className={labelClass}>Hospital Description</label>
            <textarea
              id="hospital-description"
              rows={3}
              value={draft.description}
              onChange={(event) => patch({ description: event.target.value })}
              placeholder="Brief overview of the hospital..."
              className={cn(inputClass, 'h-auto resize-y py-2.5')}
            />
          </div>
        </div>
      )
    }

    if (id === 'operations') {
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            id="consultation-validity"
            label="Consultation Validity (Days)"
            type="number"
            min={0}
            max={365}
            value={draft.consultationValidityDays}
            onChange={(consultationValidityDays) => patch({ consultationValidityDays })}
            placeholder="0"
            hint="Days a consultation stays valid before a new bill is raised. 0 bills on every visit."
          />
          <TextField
            id="max-encounters"
            label="Maximum Open Encounters"
            type="number"
            min={0}
            max={32000}
            value={draft.maximumOpenEncounters}
            onChange={(maximumOpenEncounters) => patch({ maximumOpenEncounters })}
            placeholder="0"
            hint="Hospital-wide hard cap on open encounters. Documented exemptions can exceed the cap. 0 means no limit."
          />
          <div className="min-w-0">
            <label htmlFor="default-currency" className={labelClass}>Default Currency</label>
            <select
              id="default-currency"
              value={draft.currency}
              onChange={(event) => patch({ currency: event.target.value as CurrencyId })}
              className={inputClass}
            >
              {CURRENCIES.map((currency) => (
                <option key={currency.id} value={currency.id}>{currency.label}</option>
              ))}
            </select>
            <p className={hintClass}>Currency used for billing and reports.</p>
          </div>
        </div>
      )
    }

    if (id === 'portal') {
      return (
        <div>
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p id="portal-toggle-label" className={cn('text-xs font-bold', prod.ink)}>Enable Patient Portal</p>
              <p className={cn('mt-1 text-[11px] leading-relaxed', prod.body)}>
                Allow patients to sign in, view results, and manage their care online.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={draft.patientPortalEnabled}
              aria-labelledby="portal-toggle-label"
              onClick={() => patch({ patientPortalEnabled: !draft.patientPortalEnabled })}
              className={cn(
                'inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl',
                draft.patientPortalEnabled ? 'bg-[#ecfdf5]' : 'bg-slate-100',
              )}
            >
              <span className={cn('relative h-5 w-9 rounded-full transition-colors', draft.patientPortalEnabled ? 'bg-[#243062]' : 'bg-slate-300')}>
                <span
                  className={cn(
                    'absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform',
                    draft.patientPortalEnabled ? 'translate-x-[18px]' : 'translate-x-0.5',
                  )}
                />
              </span>
            </button>
          </div>
          <div className={cn('mt-4 border-t pt-4', prod.hair)}>
            <label htmlFor="auth-method" className={labelClass}>Authentication Method</label>
            <select
              id="auth-method"
              value={draft.authenticationMethod}
              onChange={(event) => patch({ authenticationMethod: event.target.value as AuthMethodId })}
              className={inputClass}
            >
              {AUTH_METHODS.map((method) => (
                <option key={method.id} value={method.id}>{method.label}</option>
              ))}
            </select>
            <div className={cn('mt-2 rounded-xl border bg-slate-50 px-3 py-2.5', prod.hair)}>
              <p className={cn('text-[11px] font-bold', prod.ink)}>{authMethod.label}</p>
              <p className={cn('mt-1 text-[10px] leading-relaxed', prod.body)}>{authMethod.description}</p>
            </div>
            <div className="mt-4 flex gap-2.5 rounded-xl border border-blue-100 bg-blue-50 px-3 py-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" strokeWidth={2} aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-blue-900">Security limits are enforced automatically</p>
                <ul className="mt-1.5 space-y-1 text-[10px] leading-relaxed text-blue-800">
                  {SECURITY_NOTES.map((note) => (
                    <li key={note} className="flex gap-1.5">
                      <span aria-hidden="true">•</span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )
    }

    if (id === 'location') {
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            id="street-address"
            label="Street Address"
            value={draft.streetAddress}
            onChange={(streetAddress) => patch({ streetAddress })}
            placeholder="Enter full street address"
          />
          <TextField
            id="city"
            label="City"
            value={draft.city}
            onChange={(city) => patch({ city })}
            placeholder="City"
          />
          <TextField
            id="state"
            label="State / Province"
            value={draft.state}
            onChange={(state) => patch({ state })}
            placeholder="State"
          />
          <TextField
            id="country"
            label="Country"
            value={draft.country}
            onChange={(country) => patch({ country })}
            placeholder="Country"
            className="sm:col-span-2"
          />
        </div>
      )
    }

    if (id === 'compliance') {
      return (
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: 'License Number', value: draft.licenseNumber },
            { label: 'Accreditation Body', value: draft.accreditationBody },
            { label: 'Accreditation Number', value: draft.accreditationNumber },
          ].map((item) => (
            <div key={item.label} className="min-w-0">
              <p className={labelClass}>{item.label}</p>
              <p className={cn('truncate text-xs font-semibold', prod.ink)}>{item.value || '—'}</p>
            </div>
          ))}
        </div>
      )
    }

    return (
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          id="social-facebook"
          label="Facebook"
          type="url"
          value={draft.facebook}
          onChange={(facebook) => patch({ facebook })}
          placeholder="URL"
        />
        <TextField
          id="social-twitter"
          label="Twitter (X)"
          type="url"
          value={draft.twitter}
          onChange={(twitter) => patch({ twitter })}
          placeholder="URL"
        />
        <TextField
          id="social-instagram"
          label="Instagram"
          type="url"
          value={draft.instagram}
          onChange={(instagram) => patch({ instagram })}
          placeholder="URL"
        />
        <TextField
          id="social-linkedin"
          label="LinkedIn"
          type="url"
          value={draft.linkedin}
          onChange={(linkedin) => patch({ linkedin })}
          placeholder="URL"
        />
      </div>
    )
  }

  return (
    <div className={cn('mx-auto max-w-[120rem] space-y-4 p-4 pb-28 sm:p-6 lg:space-y-5 lg:pb-6', prod.font)}>
      <div className="grid gap-4 lg:grid-cols-[200px_minmax(0,1fr)] xl:grid-cols-[200px_minmax(0,1fr)_300px]">
        <aside className="hidden lg:col-start-1 lg:row-start-1 lg:block">
          <nav aria-label="Settings" className={cn('sticky top-4 rounded-2xl border bg-white p-2.5', prod.line)}>
            <h2 className={cn('px-2.5 py-2 text-[11px] font-bold tracking-wider uppercase', prod.faint)}>Settings</h2>
            <div className="space-y-0.5">
              {SETTINGS_SECTIONS.map((section) => {
                const Icon = ICONS[section.id]
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => goTo(section.id)}
                    aria-current={active === section.id ? 'true' : undefined}
                    className={cn(
                      'flex min-h-[44px] w-full items-center gap-2 rounded-xl px-2.5 text-left text-[11px] font-semibold transition-colors',
                      active === section.id ? cn(prod.navyBg, 'text-white') : cn('hover:bg-slate-100', prod.body),
                    )}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span className="truncate">{section.label}</span>
                  </button>
                )
              })}
            </div>
          </nav>
        </aside>

        <div className="min-w-0 space-y-4 lg:col-start-2 lg:row-start-1">
          <div className="-mx-4 overflow-x-auto px-4 pb-1 lg:hidden">
            <div className="flex w-max gap-2">
              {SETTINGS_SECTIONS.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => goTo(section.id)}
                  aria-current={active === section.id ? 'true' : undefined}
                  className={cn(
                    'inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-3.5 text-[11px] font-bold whitespace-nowrap',
                    active === section.id
                      ? 'border-[#243062] bg-[#243062] text-white'
                      : cn('border-slate-200 bg-white', prod.body),
                  )}
                >
                  {section.label}
                </button>
              ))}
            </div>
          </div>
          {SETTINGS_SECTIONS.map((section) => (
            <SectionCard
              key={section.id}
              id={section.id}
              label={section.label}
              description={section.description}
              active={active === section.id}
            >
              {sectionBody(section.id)}
            </SectionCard>
          ))}
        </div>

        <aside className="min-w-0 lg:col-start-2 xl:col-start-3 xl:row-start-1">
          <div className="xl:sticky xl:top-4">
            <MdsCard sending={sending} onSend={() => setConfirmOpen(true)} />
          </div>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgba(15,23,42,0.08)] backdrop-blur lg:sticky lg:bottom-0 lg:inset-x-auto lg:mx-0 lg:rounded-2xl lg:border lg:px-4 lg:py-3">
        <div className="mx-auto flex max-w-[120rem] flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className={cn('text-[10px] font-semibold', prod.body, 'lg:hidden')}>Changes apply across all departments.</p>
          <button
            type="button"
            onClick={saveSettings}
            disabled={saving}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#243062] px-5 text-xs font-bold text-white transition-colors hover:bg-[#1b254c] disabled:cursor-wait disabled:opacity-70 sm:w-auto"
          >
            <Save className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </div>

      {notice ? (
        <div className="pointer-events-auto fixed inset-x-4 bottom-24 z-50 lg:right-6 lg:bottom-20 lg:left-auto lg:w-[420px]">
          <HeldNotice text={notice} onDismiss={() => setNotice('')} />
        </div>
      ) : null}

      <MdsReportModal open={confirmOpen} onClose={() => setConfirmOpen(false)} onConfirm={confirmMds} />
    </div>
  )
}
