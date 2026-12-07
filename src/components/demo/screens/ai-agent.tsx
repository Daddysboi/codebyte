'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { CheckCircle2, Pin, PinOff, RotateCcw, Search } from 'lucide-react'
import { prod } from '@/components/demo/ui'
import {
  AgentChatPanel,
  type AgentChatTurn,
} from '@/components/demo/screens/agent-chat'
import { cn } from '@/lib/utils'
import {
  agentHeldNotice,
  agentLabel,
  agentPatientPins,
  agentTools,
  formatAgentEnum,
  formatAgentShortDate,
  matchAgentResponse,
  type AgentPatientPin,
  type AgentRiskLevel,
} from '@/lib/data/demo-ai-agent'

const riskDot: Record<AgentRiskLevel, string> = {
  low: 'bg-emerald-500',
  medium: 'bg-amber-500',
  high: 'bg-red-500',
}

function HeldNotice({ text, onDismiss }: { text: string; onDismiss: () => void }) {
  return (
    <div
      role="status"
      className={cn('flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 shadow-lg', prod.font)}
    >
      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={2} aria-hidden="true" />
      <p className={cn('min-w-0 flex-1 text-[11px] leading-relaxed', prod.body)}>{text}</p>
      <button
        type="button"
        onClick={onDismiss}
        className="inline-flex min-h-[44px] shrink-0 items-center text-[10px] font-bold text-[#243062] hover:underline"
      >
        Dismiss
      </button>
    </div>
  )
}

function PatientBadge({ patient }: { patient: AgentPatientPin }) {
  return (
    <div className={cn('min-w-0 rounded-xl border px-3 py-2', prod.line, prod.surface)}>
      <p className={cn('truncate text-[11px] font-bold', prod.ink)}>{patient.name}</p>
      <p className={cn('mt-0.5 truncate font-mono text-[10px]', prod.faint)}>{patient.mrn ?? 'No MRN'}</p>
    </div>
  )
}

export function AiAgentScreen() {
  const [turns, setTurns] = useState<AgentChatTurn[]>([])
  const [streaming, setStreaming] = useState(false)
  const [draft, setDraft] = useState('')
  const [notice, setNotice] = useState('')
  const [pinned, setPinned] = useState<AgentPatientPin | null>(null)
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')
  const timers = useRef<number[]>([])

  useEffect(() => {
    const handle = window.setTimeout(() => setQuery(search), 300)
    return () => window.clearTimeout(handle)
  }, [search])

  useEffect(() => () => {
    timers.current.forEach((handle) => window.clearTimeout(handle))
  }, [])

  const matches = useMemo(() => {
    const term = query.trim().toLowerCase()
    const pool = term
      ? agentPatientPins.filter((patient) =>
          patient.name.toLowerCase().includes(term) ||
          patient.mrn.toLowerCase().includes(term),
        )
      : agentPatientPins
    return pool.slice(0, 10)
  }, [query])

  const newChat = () => {
    timers.current.forEach((handle) => window.clearTimeout(handle))
    timers.current = []
    setTurns([])
    setDraft('')
    setStreaming(false)
    setPinned(null)
    setSearch('')
    setQuery('')
    setNotice(`New chat started. ${agentHeldNotice}`)
  }

  const send = (prompt?: string) => {
    const text = (prompt ?? draft).trim()
    if (!text || streaming) return
    const response = matchAgentResponse(text)
    const assistantId = `assistant-${Date.now()}`
    setDraft('')
    setTurns((current) => [...current, { id: `user-${Date.now()}`, role: 'user', text }])
    setStreaming(true)
    timers.current.push(window.setTimeout(() => {
      setTurns((current) => [...current, {
        id: assistantId,
        role: 'assistant',
        text: '',
        response: {
          ...response,
          toolCalls: response.toolCalls.map((call) => ({ ...call, status: 'running' as const, summary: undefined })),
        },
      }])
    }, 320))
    timers.current.push(window.setTimeout(() => {
      setTurns((current) => current.map((turn) =>
        turn.id === assistantId
          ? { ...turn, text: response.textLines.join('\n'), response }
          : turn,
      ))
      setStreaming(false)
      timers.current = []
    }, 900))
  }

  return (
    <div className={cn('flex min-h-[600px] flex-col gap-4 lg:flex-row', prod.font)}>
      {notice ? (
        <div className="fixed inset-x-4 bottom-24 z-50 lg:top-20 lg:right-6 lg:bottom-auto lg:left-auto lg:w-[380px]">
          <HeldNotice text={notice} onDismiss={() => setNotice('')} />
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col bg-slate-50 p-4 sm:p-6">
        <div className="mx-auto w-full max-w-3xl">
          <AgentChatPanel
            turns={turns}
            streaming={streaming}
            draft={draft}
            onDraftChange={setDraft}
            onSend={send}
            onNotice={setNotice}
          />
        </div>
      </div>

      <aside className={cn('hidden w-80 shrink-0 flex-col gap-4 border-l bg-white p-4 lg:flex', prod.line)} aria-label="Agent context">
        <div className="flex items-center justify-between gap-2">
          <h2 className={cn('text-[13px] font-bold', prod.ink)}>Context</h2>
          <span className={cn('rounded-full px-2 py-0.5 text-[9px] font-bold', prod.pill.navy)}>{agentLabel}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={newChat}
            title="Start a new chat"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> New
          </button>
          <button
            type="button"
            onClick={() => setPinned(null)}
            disabled={!pinned}
            title="Detach patient"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <PinOff className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Detach
          </button>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" strokeWidth={2} aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Pin a patient by name or MRN…"
            aria-label="Pin a patient by name or MRN"
            className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white pr-3 pl-9 text-[11px] text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#243062]"
          />
          {search.trim() ? (
            <div className={cn('absolute inset-x-0 top-full z-20 mt-1 max-h-64 overflow-y-auto rounded-xl border bg-white shadow-lg', prod.line)}>
              {matches.length ? matches.map((patient) => (
                <button
                  key={patient.id}
                  type="button"
                  onClick={() => {
                    setPinned(patient)
                    setSearch('')
                    setQuery('')
                  }}
                  className={cn('flex min-h-[44px] w-full items-center justify-between gap-2 px-3 py-2 text-left', prod.rowBg, prod.hair)}
                >
                  <span className={cn('truncate text-[11px] font-semibold', prod.ink)}>{patient.name}</span>
                  <span className={cn('shrink-0 font-mono text-[10px]', prod.faint)}>{patient.mrn || 'No MRN'}</span>
                </button>
              )) : (
                <p className={cn('px-3 py-3 text-[11px]', prod.faint)}>No patients found</p>
              )}
            </div>
          ) : null}
        </div>

        <section className={cn('rounded-2xl border', prod.line, prod.surface)}>
          <div className={cn('flex items-center gap-2 border-b px-3 py-2.5', prod.line)}>
            <Pin className="h-3.5 w-3.5 shrink-0 text-[#243062]" strokeWidth={2} aria-hidden="true" />
            <h3 className={cn('text-[11px] font-bold', prod.ink)}>Pinned Patient</h3>
          </div>
          {pinned ? (
            <div className="space-y-2 p-3">
              <PatientBadge patient={pinned} />
              <p className={cn('font-mono text-[10px]', prod.faint)}>{pinned.encounterLabel}</p>
              {pinned.visitType ? (
                <p className={cn('text-[10px] leading-relaxed', prod.faint)}>
                  {formatAgentEnum(pinned.visitType)} · Admitted/Opened {formatAgentShortDate(pinned.admittedAt)}
                </p>
              ) : null}
            </div>
          ) : (
            <div className="p-3">
              <p className={cn('text-[11px] font-bold', prod.ink)}>No patient pinned</p>
              <p className={cn('mt-1 text-[10px] leading-relaxed', prod.faint)}>
                Open a patient record or search above to pin. Lucy can also find patients by name or MRN.
              </p>
            </div>
          )}
        </section>

        <section className={cn('rounded-2xl border', prod.line, prod.surface)}>
          <div className={cn('border-b px-3 py-2.5', prod.line)}>
            <h3 className={cn('text-[11px] font-bold', prod.ink)}>Available Tools</h3>
          </div>
          <ul className="divide-y divide-slate-100">
            {agentTools.slice(0, 8).map((tool) => (
              <li key={tool.name} className="flex min-h-[44px] items-center gap-2 px-3 py-2">
                <span className={cn('h-1.5 w-1.5 shrink-0 rounded-full', riskDot[tool.riskLevel])} aria-hidden="true" />
                <span className={cn('min-w-0 truncate text-[11px] font-semibold', prod.body)}>{formatAgentEnum(tool.name)}</span>
              </li>
            ))}
          </ul>
        </section>
      </aside>
    </div>
  )
}
