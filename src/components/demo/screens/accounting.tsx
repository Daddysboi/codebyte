'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Activity,
  AlertTriangle,
  ArrowUpCircle,
  ChevronDown,
  Plus,
  RefreshCw,
  Settings2,
  TrendingDown,
  TrendingUp,
  Wallet,
  WalletCards,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  accountingStatsFor,
  chartData,
  findInternalAccount,
  formatMoney,
  paymentMethodLabels,
  percentChange,
  previousDateRange,
  totalsForRange,
  visibleAccountOptions,
  type AccountingTabId,
  type GroupBy,
  type PaymentMethod,
  type TrendPoint,
} from '@/lib/data/demo-accounting'
import {
  AccountTypeIcon,
  AccountingNotice,
  AddAccountModal,
  AllAccountsModal,
  FundAccountModal,
} from '@/components/demo/screens/accounting-modals'
import {
  AgingTab,
  BankReconTab,
  DailyAuditTab,
  GeneralLedgerTab,
  PayablesTab,
  TransactionsTab,
} from '@/components/demo/screens/accounting-tabs'

const TABS: { id: AccountingTabId; label: string }[] = [
  { id: 'transactions', label: 'Transactions' },
  { id: 'payables', label: 'Payables' },
  { id: 'daily-audit', label: 'Daily Audit' },
  { id: 'aging', label: 'Aging' },
  { id: 'bank-recon', label: 'Bank Recon' },
  { id: 'general-ledger', label: 'General Ledger' },
]

const GROUPINGS: GroupBy[] = ['daily', 'weekly', 'monthly']
const CHART_COLORS = ['#10b981', '#6366f1', '#f59e0b', '#0ea5e9', '#8b5cf6', '#f43f5e', '#14b8a6', '#fb7185', '#94a3b8']

const card = 'rounded-2xl border border-slate-200 bg-white shadow-sm'
const sectionTitle = 'text-[10px] font-bold tracking-wider text-slate-400 uppercase'
const pillRow = 'flex items-center gap-0.5 rounded-full border border-slate-200 bg-slate-50 p-0.5'

function readQuery() {
  const fallback = { tab: 'transactions' as AccountingTabId, groupBy: 'monthly' as GroupBy, from: '', to: '', account: '' }
  if (typeof window === 'undefined') return fallback
  const params = new URLSearchParams(window.location.search)
  const tab = TABS.find((entry) => entry.id === params.get('tab'))?.id ?? fallback.tab
  const groupBy = GROUPINGS.find((entry) => entry === params.get('groupBy')) ?? fallback.groupBy
  return {
    tab,
    groupBy,
    from: params.get('startDate') ?? '',
    to: params.get('endDate') ?? '',
    account: params.get('account') ?? '',
  }
}

function syncQuery(tab: AccountingTabId, groupBy: GroupBy, from: string, to: string, account: string) {
  if (typeof window === 'undefined') return
  const params = new URLSearchParams(window.location.search)
  const values: Record<string, string> = { tab, groupBy, startDate: from, endDate: to, account }
  Object.entries(values).forEach(([key, value]) => {
    if (value) params.set(key, value)
    else params.delete(key)
  })
  const query = params.toString()
  window.history.replaceState(
    window.history.state,
    '',
    `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`,
  )
}

function RevenueTrendChart({ data, groupBy }: { data: TrendPoint[]; groupBy: GroupBy }) {
  const width = 640
  const height = 200
  const left = 46
  const right = 12
  const top = 16
  const bottom = 34
  const max = Math.max(1, ...data.flatMap((point) => [point.revenue, point.expenses])) * 1.1
  const x = (index: number) => left + (index * (width - left - right)) / Math.max(1, data.length - 1)
  const y = (value: number) => height - bottom - (value / max) * (height - bottom - top)
  const path = (key: 'revenue' | 'expenses') =>
    data.map((point, index) => `${index === 0 ? 'M' : 'L'}${x(index)},${y(point[key])}`).join(' ')
  const step = Math.max(1, Math.ceil(data.length / 8))

  return (
    <div className="h-[220px] w-full p-3">
      {data.length ? (
        <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full" role="img" aria-label={`Revenue Trend (${groupBy})`}>
          {[0, 0.25, 0.5, 0.75, 1].map((fraction) => {
            const value = max * (1 - fraction)
            const lineY = top + fraction * (height - bottom - top)
            return (
              <g key={fraction}>
                <line x1={left} x2={width - right} y1={lineY} y2={lineY} stroke="#f1f5f9" strokeDasharray="4 4" />
                <text x={left - 8} y={lineY + 3} textAnchor="end" className="fill-slate-400 text-[9px]">
                  {Math.round(value / 1000)}k
                </text>
              </g>
            )
          })}
          <path d={path('revenue')} fill="none" stroke="#10b981" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
          <path d={path('expenses')} fill="none" stroke="#f43f5e" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
          {data.map((point, index) => (
            <g key={point.label}>
              <circle cx={x(index)} cy={y(point.revenue)} r={3.5} fill="#10b981">
                <title>{`${point.label} · Revenue ${formatMoney(point.revenue)}`}</title>
              </circle>
              <circle cx={x(index)} cy={y(point.expenses)} r={3.5} fill="#f43f5e">
                <title>{`${point.label} · Expenses ${formatMoney(point.expenses)}`}</title>
              </circle>
              {index % step === 0 || index === data.length - 1 ? (
                <text x={x(index)} y={height - 10} textAnchor="middle" className="fill-slate-400 text-[9px]">
                  {point.label}
                </text>
              ) : null}
            </g>
          ))}
        </svg>
      ) : (
        <div className="grid h-full place-items-center text-xs text-slate-400">No chart data</div>
      )}
      <div className="flex items-center justify-center gap-4 text-[9px] font-bold tracking-wider text-slate-500 uppercase">
        <span className="flex items-center gap-1.5"><span className="h-1.5 w-4 rounded bg-emerald-500" />Revenue</span>
        <span className="flex items-center gap-1.5"><span className="h-1.5 w-4 rounded bg-rose-500" />Expenses</span>
      </div>
    </div>
  )
}

function PaymentMethodChart() {
  const data = chartData.paymentMethodBreakdown
  const total = data.reduce((sum, row) => sum + row.amount, 0)
  const radius = 58
  const circumference = 2 * Math.PI * radius
  let offset = 0

  if (!data.length || !total) {
    return <div className="grid h-[220px] place-items-center text-xs text-slate-400">No payment data</div>
  }

  return (
    <div className="flex h-[220px] flex-col gap-2 p-3 sm:flex-row sm:items-center">
      <svg viewBox="0 0 200 200" className="mx-auto h-[150px] w-[150px] shrink-0" role="img" aria-label="Revenue by Payment">
        <circle cx="100" cy="100" r={radius} fill="none" stroke="#f1f5f9" strokeWidth={26} />
        {data.map((row, index) => {
          const length = (row.amount / total) * circumference
          const dashOffset = -offset
          offset += length
          return (
            <circle
              key={row.method}
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke={CHART_COLORS[index % CHART_COLORS.length]}
              strokeWidth={26}
              strokeDasharray={`${Math.max(0, length - 2)} ${circumference - Math.max(0, length - 2)}`}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 100 100)"
            >
              <title>{`${paymentMethodLabels[row.method as PaymentMethod] ?? row.method}: ${formatMoney(row.amount)}`}</title>
            </circle>
          )
        })}
        <text x="100" y="94" textAnchor="middle" className="fill-slate-400 text-[9px] font-bold">TOTAL</text>
        <text x="100" y="114" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">{Math.round(total / 1000)}k</text>
      </svg>
      <ul className="min-w-0 flex-1 space-y-1.5">
        {data.map((row, index) => (
          <li key={row.method} className="flex items-center gap-2 text-[10px]">
            <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: CHART_COLORS[index % CHART_COLORS.length] }} />
            <span className="min-w-0 flex-1 truncate text-slate-600">{paymentMethodLabels[row.method as PaymentMethod] ?? row.method}</span>
            <span className="shrink-0 font-bold text-slate-800 tabular-nums">{Math.round((row.amount / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ExpenseDistributionChart() {
  const data = chartData.expenseBreakdown.slice(0, 10)
  const max = Math.max(1, ...data.map((row) => row.amount))
  return (
    <div className="h-[220px] overflow-x-auto p-3">
      {data.length ? (
        <div className="flex h-full min-w-[520px] items-end gap-3">
          {data.map((row, index) => (
            <div key={row.name} className="flex min-w-[44px] flex-1 flex-col items-center justify-end gap-1" title={`${row.name}: ${formatMoney(row.amount)}`}>
              <span className="text-[9px] font-bold text-slate-500 tabular-nums">{Math.round(row.amount / 1000)}k</span>
              <div className="w-full rounded-t bg-indigo-400" style={{ height: `${Math.max(8, (row.amount / max) * 140)}px`, backgroundColor: CHART_COLORS[index % CHART_COLORS.length] }} />
              <span className="h-8 text-center text-[9px] leading-tight text-slate-400">{row.name}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid h-full place-items-center text-xs text-slate-400">No expense data</div>
      )}
    </div>
  )
}

function DepartmentRevenueChart() {
  const data = chartData.departmentRevenue.slice(0, 8)
  const max = Math.max(1, ...data.map((row) => row.revenue))
  return (
    <div className="h-[220px] overflow-x-auto p-3">
      {data.length ? (
        <div className="flex h-full min-w-[520px] items-end gap-3">
          {data.map((row, index) => (
            <div
              key={row.name}
              className="flex min-w-[50px] flex-1 flex-col items-center justify-end gap-1"
              title={`${row.name} · Revenue ${formatMoney(row.revenue)} · Transactions ${row.transactions} · Growth ${row.growth >= 0 ? '+' : ''}${row.growth}%`}
            >
              <span className="text-[9px] font-bold text-slate-500 tabular-nums">{Math.round(row.revenue / 1000)}k</span>
              <div className="w-full rounded-t bg-emerald-400" style={{ height: `${Math.max(8, (row.revenue / max) * 140)}px`, backgroundColor: CHART_COLORS[index % CHART_COLORS.length] }} />
              <span className="h-8 text-center text-[9px] leading-tight text-slate-400">{row.name}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid h-full place-items-center text-xs text-slate-400">No department data</div>
      )}
    </div>
  )
}

function AccountsOverviewCard({
  onAddAccount,
  onViewAll,
}: {
  onAddAccount: () => void
  onViewAll: () => void
}) {
  if (!visibleAccountOptions.length) return null
  return (
    <div className="flex h-[220px] flex-col px-4 pt-4 pb-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <h3 className={sectionTitle}>Accounts Overview</h3>
        <button type="button" onClick={onAddAccount} className="inline-flex min-h-[28px] items-center gap-1 rounded-full bg-blue-50 px-2.5 text-[10px] font-bold text-blue-600">
          <Plus className="h-3 w-3" strokeWidth={2} aria-hidden="true" /> Add Account
        </button>
      </div>
      <ul className="min-h-0 flex-1 space-y-2 overflow-y-auto">
        {visibleAccountOptions.slice(0, 6).map((account) => (
          <li key={account.id} className="flex items-center gap-2.5">
            <AccountTypeIcon type={account.type} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-semibold text-gray-900">{account.name}</p>
              <p className="text-[10px] text-gray-400">{account.type.replace('_', ' ')}</p>
            </div>
            <span className={cn('shrink-0 text-[11px] font-bold tabular-nums', account.balance < 0 ? 'text-rose-500' : 'text-gray-900')}>
              {formatMoney(account.balance)}
            </span>
          </li>
        ))}
      </ul>
      <button type="button" onClick={onViewAll} className="mt-2 min-h-[36px] text-left text-[10px] font-bold text-blue-600">
        View all {visibleAccountOptions.length} accounts →
      </button>
    </div>
  )
}

export function AccountingScreen() {
  const initial = readQuery()
  const [activeTab, setActiveTab] = useState<AccountingTabId>(initial.tab)
  const [groupBy, setGroupBy] = useState<GroupBy>(initial.groupBy)
  const [from, setFrom] = useState(initial.from)
  const [to, setTo] = useState(initial.to)
  const [accountId, setAccountId] = useState(initial.account)
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const [showMoreCharts, setShowMoreCharts] = useState(false)
  const [notice, setNotice] = useState('')
  const [fundOpen, setFundOpen] = useState(false)
  const [addOpen, setAddOpen] = useState(false)
  const [allAccountsOpen, setAllAccountsOpen] = useState(false)

  useEffect(() => syncQuery(activeTab, groupBy, from, to, accountId), [activeTab, groupBy, from, to, accountId])

  const validation = useMemo(() => {
    if (from && to && from > to) return 'The From date must be on or before the To date.'
    if ((from && !to) || (!from && to)) return 'Pick both a From and a To date to filter by period.'
    return ''
  }, [from, to])

  const stats = useMemo(() => accountingStatsFor(from, to, accountId), [from, to, accountId])
  const previous = useMemo(() => previousDateRange(from, to), [from, to])
  const priorTotals = useMemo(() => totalsForRange(previous.start, previous.end), [previous.start, previous.end])
  const hasPeriod = Boolean(from && to)
  const account = findInternalAccount(accountId)
  const trend = chartData.revenueTrend[groupBy]

  const kpis = [
    {
      title: 'Revenue',
      icon: TrendingUp,
      tint: 'bg-emerald-50 text-emerald-600',
      value: stats.totalRevenue,
      detail: hasPeriod
        ? `${percentChange(stats.totalRevenue, priorTotals.revenue)}% vs prior`
        : 'Recognized · incl. opening balance',
    },
    {
      title: 'Expenses',
      icon: TrendingDown,
      tint: 'bg-rose-50 text-rose-600',
      value: stats.totalExpenses,
      detail: hasPeriod
        ? `${percentChange(stats.totalExpenses, priorTotals.expenses)}% vs prior`
        : 'Register cash-out basis',
    },
    {
      title: 'Net Income',
      icon: Activity,
      tint: 'bg-indigo-50 text-indigo-600',
      value: stats.netProfit,
      detail: 'After expenses',
    },
    {
      title: 'Balance',
      icon: Wallet,
      tint: 'bg-blue-50 text-blue-600',
      value: stats.totalBalance,
      detail: account?.name ?? 'Cash on hand',
    },
    {
      title: 'Payables',
      icon: WalletCards,
      tint: 'bg-amber-50 text-amber-600',
      value: stats.totalPayables,
      detail: 'Outstanding vendor invoices',
    },
  ] as const

  const notify = (text: string) => setNotice(text)

  return (
    <div className="animate-in fade-in duration-500 space-y-5 p-4 pb-24 md:p-6 md:pb-8">
      <div className={cn(card, 'p-3 md:p-4')}>
        <div className="mb-3 flex items-center justify-between gap-3 lg:hidden">
          <span className={sectionTitle}>Period</span>
          <button
            type="button"
            onClick={() => setShowMobileFilters((open) => !open)}
            title="Toggle period filters"
            aria-label="Toggle period filters"
            aria-expanded={showMobileFilters}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white"
          >
            <Settings2 className="h-4 w-4 text-slate-500" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
        <div
          className={cn(
            'grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-5 items-center',
            showMobileFilters ? 'grid' : 'hidden lg:grid',
          )}
        >
          <div title="Scopes the Cash Balance card and the Transactions register only. Revenue, Expenses, Net Income and Payables stay ledger-wide.">
            <select
              value={accountId}
              onChange={(event) => setAccountId(event.target.value)}
              aria-label="Account"
              className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 outline-none"
            >
              <option value="">All Accounts</option>
              {visibleAccountOptions.map((entry) => (
                <option key={entry.id} value={entry.id}>{entry.name}</option>
              ))}
            </select>
          </div>
          <div className={pillRow}>
            {GROUPINGS.map((entry) => (
              <button
                key={entry}
                type="button"
                onClick={() => setGroupBy(entry)}
                className={cn(
                  'min-h-[36px] flex-1 rounded-full px-3 text-[11px] font-semibold capitalize',
                  groupBy === entry ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800',
                )}
              >
                {entry}
              </button>
            ))}
          </div>
          <label className="relative flex h-10 min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-2">
            <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">From</span>
            <input type="date" value={from} onChange={(event) => setFrom(event.target.value)} aria-label="From" className="min-w-0 flex-1 bg-transparent text-xs font-medium text-slate-600 outline-none" />
            {!from ? <span className="pointer-events-none absolute right-2 text-xs text-slate-400">dd/mm/yyyy</span> : null}
          </label>
          <label className="relative flex h-10 min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-2">
            <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">To</span>
            <input type="date" value={to} onChange={(event) => setTo(event.target.value)} aria-label="To" className="min-w-0 flex-1 bg-transparent text-xs font-medium text-slate-600 outline-none" />
            {!to ? <span className="pointer-events-none absolute right-2 text-xs text-slate-400">dd/mm/yyyy</span> : null}
          </label>
          <button
            type="button"
            onClick={() => setFundOpen(true)}
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#243062] px-4 text-[11px] font-bold tracking-wider text-white uppercase"
          >
            <ArrowUpCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" /> Fund Wallet
          </button>
        </div>
        {accountId ? (
          <p className="mt-2 text-[10px] leading-relaxed text-slate-500">
            Account scope applies to the Cash Balance card and the Transactions register only — Revenue, Expenses, Net Income and Payables remain ledger-wide.
          </p>
        ) : null}
      </div>

      {notice ? <AccountingNotice text={notice} onDismiss={() => setNotice('')} /> : null}

      {validation ? (
        <div className="flex items-center gap-2 rounded-xl border border-rose-100 bg-rose-50 px-3 py-2">
          <AlertTriangle className="h-4 w-4 shrink-0 text-rose-500" strokeWidth={2} aria-hidden="true" />
          <span className="min-w-0 flex-1 text-xs font-semibold text-rose-700">{validation}</span>
          <button
            type="button"
            onClick={() => { setFrom(''); setTo('') }}
            title="Retry"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-2.5 text-[10px] font-bold text-rose-600"
          >
            <RefreshCw className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Retry
          </button>
        </div>
      ) : null}

      <div className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-3 lg:overflow-visible lg:px-0 lg:pb-0">
        {kpis.map((kpi) => {
          const Icon = kpi.icon
          return (
            <div key={kpi.title} className="w-[180px] shrink-0 snap-start rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:w-auto">
              <div className="flex items-center justify-between gap-2">
                <p className={cn(sectionTitle, 'truncate')}>{kpi.title}</p>
                <span className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-lg', kpi.tint)}>
                  <Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                </span>
              </div>
              {kpi.title === 'Net Income' ? (
                <p className={cn('mt-3 truncate text-lg font-bold tabular-nums lg:text-xl', kpi.value < 0 ? 'text-rose-500' : 'text-gray-900')}>
                  {kpi.value < 0 ? '-' : ''}{formatMoney(Math.abs(kpi.value))}
                </p>
              ) : (
                <p className="mt-3 truncate text-lg font-bold text-gray-900 tabular-nums lg:text-xl">{formatMoney(kpi.value)}</p>
              )}
              <p className="mt-1 truncate text-[10px] text-gray-400">{kpi.detail}</p>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <div className={cn(card, 'min-w-0')}>
          <h3 className="px-4 pt-4 pb-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">Revenue Trend ({groupBy})</h3>
          <RevenueTrendChart data={trend} groupBy={groupBy} />
        </div>
        <div className={cn(card, 'min-w-0')}>
          <h3 className="px-4 pt-4 pb-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">Revenue by Payment</h3>
          <PaymentMethodChart />
        </div>
        <div className={cn(card, 'min-w-0 md:col-span-2 xl:col-span-1')}>
          <AccountsOverviewCard
            onAddAccount={() => setAddOpen(true)}
            onViewAll={() => setAllAccountsOpen(true)}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={() => setShowMoreCharts((open) => !open)}
        className="mx-auto flex min-h-[40px] items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-[10px] font-bold tracking-wider text-slate-500 uppercase"
      >
        {showMoreCharts ? 'Show Less Charts' : 'View More Charts'}
        <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', showMoreCharts && 'rotate-180')} strokeWidth={2} aria-hidden="true" />
      </button>

      {showMoreCharts ? (
        <div className="animate-in slide-in-from-top-2 fade-in grid grid-cols-1 gap-4 duration-300 md:grid-cols-2">
          <div className={cn(card, 'min-w-0')}>
            <h3 className="px-4 pt-4 pb-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">Expense Distribution</h3>
            <ExpenseDistributionChart />
          </div>
          <div className={cn(card, 'min-w-0')}>
            <h3 className="px-4 pt-4 pb-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">Department Revenue</h3>
            <DepartmentRevenueChart />
          </div>
        </div>
      ) : null}

      <div>
        <div
          role="tablist"
          aria-label="Accounting sections"
          className="h-auto w-full flex-shrink-0 flex-wrap gap-1 rounded-xl border border-gray-100/80 bg-gray-50/80 p-1"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'min-h-[40px] min-w-[76px] flex-1 rounded-lg px-3 py-2 text-[9px] font-semibold tracking-wider uppercase sm:min-w-[100px] sm:px-5 sm:text-[10px]',
                activeTab === tab.id ? 'bg-white text-slate-900 shadow-md' : 'text-slate-500 hover:text-slate-800',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div role="tabpanel" className="mt-4">
          {activeTab === 'transactions' ? <TransactionsTab accountId={accountId} onNotice={notify} /> : null}
          {activeTab === 'payables' ? <PayablesTab onNotice={notify} /> : null}
          {activeTab === 'daily-audit' ? <DailyAuditTab onNotice={notify} /> : null}
          {activeTab === 'aging' ? <AgingTab onNotice={notify} /> : null}
          {activeTab === 'bank-recon' ? <BankReconTab onNotice={notify} /> : null}
          {activeTab === 'general-ledger' ? <GeneralLedgerTab onNotice={notify} /> : null}
        </div>
      </div>

      <FundAccountModal open={fundOpen} onClose={() => setFundOpen(false)} onNotice={notify} />
      <AddAccountModal open={addOpen} onClose={() => setAddOpen(false)} onNotice={notify} />
      <AllAccountsModal open={allAccountsOpen} onClose={() => setAllAccountsOpen(false)} />
    </div>
  )
}
