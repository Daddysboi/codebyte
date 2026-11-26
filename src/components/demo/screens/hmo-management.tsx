'use client'

import { useState } from 'react'
import { ArrowLeft, ClipboardList, History, LayoutDashboard, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { prod } from '@/components/demo/ui'
import type { DemoNav } from '@/components/demo/screens/clinical'
import {
  ClaimableClaimsTab,
  ClaimHistoryTab,
  HmoNotice,
  InProgressInvoicesTab,
} from '@/components/demo/screens/hmo-tabs'

type HmoTab = 'claimable' | 'in-progress' | 'history'

const TABS: { id: HmoTab; label: string; icon: LucideIcon }[] = [
  { id: 'claimable', label: 'Claimable Claims', icon: ClipboardList },
  { id: 'in-progress', label: 'In-Progress', icon: LayoutDashboard },
  { id: 'history', label: 'History', icon: History },
]

export function HmoManagementScreen({ nav }: { nav: DemoNav }) {
  const [tab, setTab] = useState<HmoTab>('claimable')
  const [notice, setNotice] = useState('')

  return (
    <div className={cn('mx-auto max-w-7xl space-y-6 px-4 pt-5 pb-24 md:p-6 md:pb-12', prod.font)}>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => nav('billing')}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#243062] bg-white px-4 text-[11px] font-bold tracking-wider text-[#243062] uppercase hover:bg-[#eef0f8]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" /> Back to Billing
        </button>
      </div>

      {notice ? <HmoNotice text={notice} onDismiss={() => setNotice('')} /> : null}

      <div role="tablist" aria-label="Claims and revenue sections" className="flex gap-1 overflow-x-auto border-b border-gray-200">
        {TABS.map((entry) => {
          const Icon = entry.icon
          return (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={tab === entry.id}
              onClick={() => setTab(entry.id)}
              className={cn(
                'inline-flex min-h-[44px] shrink-0 items-center gap-2 border-b-2 px-4 text-[11px] font-bold tracking-wider whitespace-nowrap uppercase transition-colors',
                tab === entry.id ? 'border-[#243062] text-[#243062]' : 'border-transparent text-gray-500 hover:text-gray-800',
              )}
            >
              <Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> {entry.label}
            </button>
          )
        })}
      </div>

      <div role="tabpanel" className="animate-in fade-in duration-300">
        {tab === 'claimable' ? <ClaimableClaimsTab onNotice={setNotice} /> : null}
        {tab === 'in-progress' ? <InProgressInvoicesTab onNotice={setNotice} /> : null}
        {tab === 'history' ? <ClaimHistoryTab onNotice={setNotice} /> : null}
      </div>
    </div>
  )
}
