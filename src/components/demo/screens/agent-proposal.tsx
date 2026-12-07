'use client'

import { useState } from 'react'
import { Check, ShieldCheck, X } from 'lucide-react'
import { prod } from '@/components/demo/ui'
import { cn } from '@/lib/utils'
import {
  agentHeldNotice,
  formatAgentEnum,
  type AgentParameterValue,
  type AgentProposal,
  type AgentRiskLevel,
} from '@/lib/data/demo-ai-agent'

const RISK_LABEL: Record<AgentRiskLevel, string> = {
  low: 'Low risk',
  medium: 'Medium risk',
  high: 'High risk',
}

const RISK_CLASS: Record<AgentRiskLevel, string> = {
  low: 'bg-emerald-50 text-emerald-700',
  medium: 'bg-amber-50 text-amber-700',
  high: 'bg-rose-50 text-rose-700',
}

function parameterText(value: AgentParameterValue): string {
  if (value === null || value === undefined) return '—'
  if (typeof value === 'object') return JSON.stringify(value) ?? '—'
  return String(value)
}

export function AgentProposalCard({
  proposal,
  onNotice,
}: {
  proposal: AgentProposal
  onNotice: (text: string) => void
}) {
  const [rejecting, setRejecting] = useState(false)
  const [reason, setReason] = useState('')
  const [reauth, setReauth] = useState('')

  const confirm = () => onNotice(`Proposal confirmed. ${agentHeldNotice}`)
  const reject = () => {
    setRejecting(false)
    setReason('')
    onNotice(`Proposal rejected. ${agentHeldNotice}`)
  }

  return (
    <div className={cn('mt-3 overflow-hidden rounded-2xl border border-indigo-200 bg-white shadow-sm', prod.font)}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-100 bg-indigo-50 px-4 py-3">
        <span className={cn('text-[12px] font-bold', prod.ink)}>
          Proposal · {formatAgentEnum(proposal.actionName)}
        </span>
        <span className={cn('rounded-full px-2 py-0.5 text-[9px] font-bold whitespace-nowrap uppercase', RISK_CLASS[proposal.riskLevel])}>
          {RISK_LABEL[proposal.riskLevel]}
        </span>
      </div>

      <div className="space-y-3 px-4 py-4">
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className={cn('font-semibold', prod.faint)}>Target:</span>
          <span className={cn('font-bold', prod.ink)}>{proposal.patientName} · {proposal.mrn}</span>
          {proposal.encounterLabel ? (
            <>
              <span className={prod.faint}>·</span>
              <span className={cn('font-mono text-[10px]', prod.body)}>{proposal.encounterLabel}</span>
            </>
          ) : null}
        </div>

        {proposal.warnings.length ? (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5">
            {proposal.warnings.map((warning) => (
              <p key={warning} className="text-[10px] leading-relaxed text-rose-700">{warning}</p>
            ))}
          </div>
        ) : null}

        <dl className={cn('grid grid-cols-1 gap-x-4 gap-y-2 rounded-xl border px-3 py-3 sm:grid-cols-2', prod.line, prod.panel)}>
          {Object.entries(proposal.parameters).map(([key, value]) => (
            <div key={key} className="min-w-0">
              <dt className={cn('text-[10px] font-semibold', prod.faint)}>{key.replace(/_/g, ' ')}</dt>
              <dd className={cn('mt-0.5 text-[11px] font-semibold break-words', prod.ink)}>{parameterText(value)}</dd>
            </div>
          ))}
        </dl>

        <details className={cn('rounded-xl border px-3 py-2', prod.line, prod.surface)}>
          <summary className={cn('flex min-h-[44px] cursor-pointer items-center text-[10px] font-bold', prod.navy)}>
            Supporting facts (preconditions)
          </summary>
          <ul className="mt-2 space-y-1">
            {proposal.preconditions.map((fact) => (
              <li key={fact} className={cn('text-[10px] leading-relaxed', prod.body)}>{fact}</li>
            ))}
          </ul>
        </details>

        {proposal.requiresReauth ? (
          <label className="block">
            <span className={cn('mb-1 block text-[10px] font-bold tracking-wider uppercase', prod.faint)}>Re-auth</span>
            <input
              type="password"
              value={reauth}
              onChange={(event) => setReauth(event.target.value)}
              placeholder="Enter your password to authorise"
              aria-label="Re-auth"
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none placeholder:font-normal placeholder:text-slate-400 focus:border-[#243062]"
            />
          </label>
        ) : null}

        {rejecting ? (
          <div className="space-y-2 border-t border-slate-100 pt-3">
            <label className="block">
              <span className={cn('mb-1 block text-[10px] font-bold', prod.body)}>Optional rejection reason</span>
              <input
                type="text"
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                placeholder="Optional rejection reason"
                aria-label="Optional rejection reason"
                className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none placeholder:font-normal placeholder:text-slate-400 focus:border-[#243062]"
              />
            </label>
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => { setRejecting(false); setReason('') }}
                className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-600"
              >
                <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Cancel
              </button>
              <button
                type="button"
                onClick={reject}
                className="inline-flex items-center justify-center gap-1 rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-bold text-white"
              >
                <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Reject
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-3">
            <button
              type="button"
              onClick={() => setRejecting(true)}
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-600"
            >
              Reject
            </button>
            <button
              type="button"
              onClick={confirm}
              disabled={proposal.requiresReauth && !reauth.trim()}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#243062] px-2.5 py-1 text-[11px] font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              Confirm &amp; Execute
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
