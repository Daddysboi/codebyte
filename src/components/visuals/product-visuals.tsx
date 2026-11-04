import {
  BatteryCharging,
  Check,
  CloudOff,
  FileText,
  FlaskConical,
  HardDrive,
  Minus,
  Pill,
  ScanLine,
  ShieldCheck,
  WifiOff,
} from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * The custom visuals that replace the stock photography.
 *
 * Each one is a small piece of product truth rendered in the site's own tokens
 * rather than a borrowed photograph: the record and what hangs off it, the
 * offline capture, the delivery plan, the access model. They share one surface
 * treatment — a white card, a hairline border, a real shadow — so they read as
 * a commissioned set, which is what the seven mismatched stock photos never
 * managed.
 */

const shell =
  'relative overflow-hidden rounded-xl border border-line bg-surface shadow-card'

/* ---------------------------------------------------------------------------
   1. The encounter and its attachments. Illustrates "one patient, one
   encounter, everything attached to it."
--------------------------------------------------------------------------- */

type Tone = 'green' | 'amber' | 'blue' | 'violet'

const toneChip: Record<Tone, string> = {
  green: 'bg-green/10 text-green',
  amber: 'bg-amber/15 text-accent',
  blue: 'bg-accent-2/10 text-accent-2',
  violet: 'bg-violet-500/10 text-violet-600',
}

const toneDot: Record<Tone, string> = {
  green: 'bg-green',
  amber: 'bg-amber',
  blue: 'bg-accent-2',
  violet: 'bg-violet-500',
}

const attachments: {
  icon: typeof FileText
  label: string
  meta: string
  tone: Tone
}[] = [
  { icon: FileText, label: 'Clinical note', meta: 'Signed · Dr. A. Bello', tone: 'green' },
  { icon: FlaskConical, label: 'Lab orders', meta: '2 results back', tone: 'amber' },
  { icon: ScanLine, label: 'Imaging', meta: '1 study stored', tone: 'blue' },
  { icon: Pill, label: 'Prescription', meta: 'Dispensed at pharmacy', tone: 'green' },
  { icon: ShieldCheck, label: 'HMO claim', meta: '₦150,000 approved', tone: 'green' },
]

export function EncounterGraphic({ className }: { className?: string }) {
  return (
    <div className={cn(shell, 'p-3', className)} aria-hidden="true">
      {/* Soft corner glow */}
      <div
        className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full"
        style={{
          background: 'radial-gradient(closest-side, color-mix(in srgb, var(--c-amber) 16%, transparent), transparent)',
        }}
      />
      <div className="relative flex items-center justify-between gap-3 rounded-lg bg-surface-2/70 px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-ink/5 ring-2 ring-white">
            <img src="/avatars/face-3.svg" alt="" className="h-full w-full object-cover" />
          </span>
          <div>
            <p className="text-caption font-semibold text-ink">Amara Okonkwo</p>
            <p className="font-mono text-tag tracking-[0.1em] text-faint uppercase">
              ENC-2026-0142
            </p>
          </div>
        </div>
        <span className="rounded-full bg-green/10 px-2.5 py-1 font-mono text-tag tracking-[0.1em] text-green uppercase">
          Open
        </span>
      </div>

      <div className="relative mt-2 pl-5">
        {/* The rail every attachment hangs from. */}
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-4 left-[7px] w-px bg-line-strong/70"
        />
        {attachments.map((item) => {
          const Icon = item.icon
          return (
            <div key={item.label} className="relative flex items-center gap-3 py-2.5">
              <span
                className={cn(
                  'absolute -left-[18px] h-2 w-2 rounded-full ring-4 ring-surface',
                  toneDot[item.tone],
                )}
              />
              <span
                className={cn(
                  'grid h-9 w-9 shrink-0 place-items-center rounded-lg',
                  toneChip[item.tone],
                )}
              >
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-caption font-semibold text-ink">{item.label}</p>
                <p className="truncate text-fine text-muted">{item.meta}</p>
              </div>
              <Check className="h-4 w-4 shrink-0 text-green/70" />
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------------------
   2. Offline-first. Illustrates "notes save on the device and sync when power
   returns."
--------------------------------------------------------------------------- */

export function OfflineGraphic({ className }: { className?: string }) {
  return (
    <div className={cn(shell, 'bg-deep text-on-deep', className)} aria-hidden="true">
      <div
        className="pointer-events-none absolute inset-0 opacity-90"
        style={{
          background:
            'radial-gradient(80% 120% at 85% 0%, color-mix(in srgb, var(--c-amber) 22%, transparent), transparent 60%)',
        }}
      />
      <div className="relative p-5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 font-mono text-tag tracking-[0.14em] text-on-deep-muted uppercase">
            <HardDrive className="h-3.5 w-3.5" />
            This device
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-green/15 px-2.5 py-1 font-mono text-tag tracking-[0.1em] text-green uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-green" />
            Saved locally
          </span>
        </div>

        <div className="mt-5 rounded-lg border border-line-on-deep bg-white/[0.03] p-4">
          <p className="text-fine text-on-deep-muted">Ward round · 08:42</p>
          <p className="mt-1 text-read font-semibold text-on-deep">
            Vitals charted for bed 12
          </p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-full rounded-full bg-gradient-to-r from-amber to-accent-on-deep" />
          </div>
          <p className="mt-2 font-mono text-tag tracking-[0.1em] text-on-deep-muted uppercase">
            Written to the record
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <span className="flex items-center gap-2 text-fine text-on-deep-muted">
            <WifiOff className="h-4 w-4 text-danger" />
            No network
          </span>
          <span className="flex items-center gap-2 text-fine text-on-deep-muted">
            <CloudOff className="h-4 w-4" />
            Server unreachable
          </span>
        </div>

        <div className="mt-5 flex items-center gap-3 rounded-lg border border-line-on-deep bg-white/[0.03] px-4 py-3">
          <BatteryCharging className="h-4 w-4 shrink-0 text-accent-on-deep" />
          <p className="text-fine text-on-deep-muted">
            <span className="font-semibold text-on-deep">12 queued changes</span> sync
            automatically when power returns.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------------------
   3. Access control. A least-privilege matrix: who can see what.
--------------------------------------------------------------------------- */

const roles = ['Clinician', 'Nurse', 'Admin', 'Billing']

const matrix: { resource: string; grants: (boolean | 'write')[] }[] = [
  { resource: 'Assigned patients', grants: ['write', 'write', true, true] },
  { resource: 'Other wards', grants: [true, false, true, false] },
  { resource: 'Billing & invoices', grants: [false, false, 'write', 'write'] },
  { resource: 'Audit log', grants: [true, false, false, false] },
]

export function AccessGraphic({ className }: { className?: string }) {
  return (
    <div className={cn(shell, 'p-6', className)} aria-hidden="true">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-tag tracking-[0.14em] text-faint uppercase">
          Access matrix
        </span>
        <span className="flex items-center gap-1.5 font-mono text-tag tracking-[0.1em] text-muted uppercase">
          Least privilege
        </span>
      </div>

      <div className="grid grid-cols-[minmax(0,1.4fr)_repeat(4,minmax(0,1fr))] items-center gap-y-1">
        <span />
        {roles.map((role) => (
          <span
            key={role}
            className="pb-2 text-center font-mono text-tag tracking-[0.08em] text-faint uppercase"
          >
            {role.slice(0, 4)}
          </span>
        ))}

        {matrix.map((row) => (
          <div key={row.resource} className="contents">
            <span className="border-t border-line py-3 text-fine font-medium text-ink">
              {row.resource}
            </span>
            {row.grants.map((grant, index) => (
              <span
                key={index}
                className="grid place-items-center border-t border-line py-3"
              >
                {grant === 'write' ? (
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-accent/10">
                    <Check className="h-3.5 w-3.5 text-accent" />
                  </span>
                ) : grant ? (
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-surface-2">
                    <Check className="h-3.5 w-3.5 text-green" />
                  </span>
                ) : (
                  <span className="grid h-6 w-6 place-items-center rounded-md">
                    <Minus className="h-3.5 w-3.5 text-faint/50" />
                  </span>
                )}
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-line pt-4 text-fine text-muted">
        <ShieldCheck className="h-4 w-4 text-green" />
        Every read and write attributed to a named user and a timestamp.
      </div>
    </div>
  )
}
