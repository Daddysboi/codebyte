'use client'

import { useEffect, useRef, useState } from 'react'
import {
  ArrowUp,
  CheckCircle2,
  Loader2,
  Paperclip,
  Sparkles,
  XCircle,
} from 'lucide-react'
import { prod } from '@/components/demo/ui'
import { AgentProposalCard } from '@/components/demo/screens/agent-proposal'
import { cn } from '@/lib/utils'
import {
  agentFooterNote,
  agentIntro,
  agentLabel,
  agentName,
  agentNote,
  agentSuggestedPrompts,
  agentTools,
  formatAgentEnum,
  type AgentResponse,
  type AgentToolStatus,
} from '@/lib/data/demo-ai-agent'

export type AgentChatTurn = {
  id: string
  role: 'user' | 'assistant'
  text: string
  response?: AgentResponse
}

function ToolChip({ name, status, summary }: { name: string; status: AgentToolStatus; summary?: string }) {
  return (
    <span
      className={cn(
        'inline-flex max-w-full items-center gap-1.5 rounded-lg border px-2 py-1 text-[10px] font-semibold',
        status === 'error' ? 'border-rose-200 bg-rose-50 text-rose-700' : 'border-slate-200 bg-white',
      )}
    >
      {status === 'running' ? (
        <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-slate-400" strokeWidth={2} aria-hidden="true" />
      ) : status === 'done' ? (
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" strokeWidth={2} aria-hidden="true" />
      ) : (
        <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-600" strokeWidth={2} aria-hidden="true" />
      )}
      <span className={prod.ink}>{formatAgentEnum(name)}</span>
      {summary ? <span className={cn('truncate', prod.faint)}>· {summary}</span> : null}
    </span>
  )
}

function AssistantTurn({ turn, onNotice }: { turn: AgentChatTurn; onNotice: (text: string) => void }) {
  const response = turn.response
  return (
    <div className="flex max-w-[85%] flex-col items-start gap-2">
      <div className="flex items-center gap-1.5">
        <span className={cn('flex h-6 w-6 items-center justify-center rounded-lg', prod.pill.navy)}>
          <Sparkles className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
        </span>
        <span className={cn('text-[10px] font-bold', prod.faint)}>{agentLabel}</span>
      </div>
      {turn.text ? (
        <div className={cn('rounded-2xl rounded-tl-sm border bg-white px-3.5 py-2.5 shadow-sm', prod.line)}>
          {turn.text.split('\n').map((line, index) => (
            <p key={`${turn.id}-line-${index}`} className={cn('text-[12px] leading-relaxed', index > 0 && 'mt-1.5', prod.body)}>
              {line}
            </p>
          ))}
        </div>
      ) : null}
      {response?.toolCalls.length ? (
        <div className="flex flex-wrap gap-1.5">
          {response.toolCalls.map((call, index) => (
            <ToolChip key={`${turn.id}-tool-${index}`} {...call} />
          ))}
        </div>
      ) : null}
      {response?.proposal ? <AgentProposalCard proposal={response.proposal} onNotice={onNotice} /> : null}
    </div>
  )
}

export function AgentChatPanel({
  turns,
  streaming,
  draft,
  onDraftChange,
  onSend,
  onNotice,
}: {
  turns: AgentChatTurn[]
  streaming: boolean
  draft: string
  onDraftChange: (value: string) => void
  onSend: (prompt?: string) => void
  onNotice: (text: string) => void
}) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' })
  }, [turns, streaming])

  const send = (prompt?: string) => {
    const text = prompt ?? draft
    if (!text.trim() || streaming) return
    onSend(text)
  }

  return (
    <div className={cn('flex min-h-[600px] flex-col overflow-hidden rounded-2xl border bg-white shadow-sm lg:min-h-[calc(100vh-190px)]', prod.line, prod.font)}>
      <div className={cn('flex shrink-0 items-center justify-between gap-2 border-b px-4 py-3', prod.line)}>
        <div className="flex min-w-0 items-center gap-2">
          <span className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-xl', prod.pill.navy)}>
            <Sparkles className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className={cn('truncate text-[13px] font-bold', prod.ink)}>{agentName}</p>
            <p className={cn('truncate text-[10px]', prod.faint)}>{agentLabel} · {agentTools.length} tools available</p>
          </div>
        </div>
        <span className={cn('hidden rounded-full px-2 py-0.5 text-[9px] font-bold sm:inline-flex', prod.pill.green)}>
          Preview mode
        </span>
      </div>

      <div className={cn('min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-5', prod.panel)}>
        {turns.length === 0 && !streaming ? (
          <div className="flex min-h-[320px] flex-col items-center justify-center gap-4 text-center">
            <span className={cn('flex h-12 w-12 items-center justify-center rounded-2xl', prod.pill.navy)}>
              <Sparkles className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </span>
            <h2 className={cn('text-[18px] font-bold tracking-[-0.02em]', prod.ink)}>{agentIntro}</h2>
            <div className="grid w-full max-w-lg gap-2">
              {agentSuggestedPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => { onDraftChange(prompt); send(prompt) }}
                  className={cn(
                    'rounded-lg border bg-white px-2.5 py-1.5 text-left text-[11px] font-semibold transition-colors hover:border-[#243062] hover:bg-slate-50',
                    prod.line,
                    prod.body,
                  )}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {turns.map((turn) =>
          turn.role === 'user' ? (
            <div key={turn.id} className="flex justify-end">
              <div className={cn('max-w-[85%] rounded-2xl rounded-tr-sm bg-slate-200 px-3.5 py-2.5 text-[12px] leading-relaxed whitespace-pre-wrap', prod.ink)}>
                {turn.text}
              </div>
            </div>
          ) : (
            <AssistantTurn key={turn.id} turn={turn} onNotice={onNotice} />
          ),
        )}

        {streaming ? (
          <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-500">
            <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={2} aria-hidden="true" />
            {turns.some((turn) => turn.role === 'assistant') ? 'Streaming…' : 'Thinking…'}
          </div>
        ) : null}
        <div ref={bottomRef} />
      </div>

      <div className={cn('shrink-0 border-t bg-white px-4 py-3', prod.line)}>
        <div className={cn('flex items-end gap-2 rounded-2xl border bg-white px-3 py-2', prod.line)}>
          <button
            type="button"
            disabled
            title="Attach files, coming soon"
            aria-label="Attach files (coming soon)"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg text-slate-300"
          >
            <Paperclip className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
          <textarea
            rows={3}
            value={draft}
            onChange={(event) => onDraftChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault()
                send()
              }
            }}
            placeholder="Ask Lucy anything… (Enter to send)"
            aria-label="Ask Lucy anything"
            className="min-h-[44px] max-h-40 min-w-0 flex-1 resize-y bg-transparent py-2 text-[12px] leading-relaxed text-slate-700 outline-none placeholder:text-slate-400"
          />
          <button
            type="button"
            onClick={() => send()}
            disabled={streaming || !draft.trim()}
            aria-label="Send message"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#243062] text-white transition-colors hover:bg-[#1b254c] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowUp className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <p className={cn('text-[10px] font-semibold', prod.faint)}>{agentFooterNote}</p>
          <p className={cn('text-[10px] leading-relaxed', prod.faint)}>{agentNote}</p>
        </div>
      </div>
    </div>
  )
}
