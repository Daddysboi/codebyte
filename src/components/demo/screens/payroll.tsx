'use client'

import { useState } from 'react'
import {
  Calendar,
  CheckCircle,
  Eye,
  FileText,
  PlusCircle,
  Settings2,
  Trash2,
  User,
  Wallet,
  X,
} from 'lucide-react'
import { TablePagination } from '@/components/emr/data-table'
import { prod } from '@/components/demo/ui'
import type { DemoNav } from '@/components/demo/screens/clinical'
import { cn } from '@/lib/utils'
import {
  PAYROLL_PAGE_SIZE,
  PAYROLL_PERIOD,
  payrollRuns,
  totalNetDisbursement,
  type PayrollRun,
  type PayrollRunStatus,
} from '@/lib/data/demo-payroll'

const parseDateKey = (value: string) => new Date(`${value}T00:00:00`)

export const shortDate = (value: string) =>
  parseDateKey(value).toLocaleDateString('en-US', { month: 'short', day: '2-digit' })

export const monthYear = (value: string) =>
  parseDateKey(value).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

const listCurrency = (value: number) =>
  `₦${value.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

export const detailCurrency = (value: number) =>
  `₦${value.toLocaleString('en-NG', { maximumFractionDigits: 0 })}`

const BADGE: Record<PayrollRunStatus, string> = {
  PAID: 'border-green-100 bg-green-50 text-green-700',
  PARTIALLY_PAID: 'border-blue-100 bg-blue-50 text-blue-700',
  FINALIZED: 'border-indigo-100 bg-indigo-50 text-indigo-700',
  REVIEW: 'border-amber-100 bg-amber-50 text-amber-800',
  DRAFT: 'border-slate-100 bg-slate-50 text-slate-700',
  CANCELLED: 'border-red-100 bg-red-50 text-red-700',
}

function StatusBadge({ status, mobile = false }: { status: PayrollRunStatus; mobile?: boolean }) {
  return (
    <span className={cn('inline-flex rounded-lg border px-2.5 py-1 font-black uppercase tracking-widest', mobile ? 'text-[9px]' : 'text-[8px]', BADGE[status])}>
      {status}
    </span>
  )
}

export function PayrollNotice({ text, onDismiss }: { text: string; onDismiss: () => void }) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-600">
      <span>{text} This is outside this preview — nothing was saved and no payroll record changed.</span>
      <button type="button" onClick={onDismiss} className="shrink-0 font-semibold text-[#243062]">Dismiss</button>
    </div>
  )
}

export function PayrollScreen({ nav }: { nav: DemoNav }) {
  const [from, setFrom] = useState(PAYROLL_PERIOD.start)
  const [to, setTo] = useState(PAYROLL_PERIOD.end)
  const [showControls, setShowControls] = useState(false)
  const [page, setPage] = useState(1)
  const [voidRun, setVoidRun] = useState<PayrollRun | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const pages = Math.max(1, Math.ceil(payrollRuns.length / PAYROLL_PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = payrollRuns.slice((current - 1) * PAYROLL_PAGE_SIZE, current * PAYROLL_PAGE_SIZE)
  const draftReviewCount = visible.filter((run) => run.payrollRunStatus === 'DRAFT' || run.payrollRunStatus === 'REVIEW').length

  return (
    <div className={cn('p-4 sm:p-6 max-w-7xl mx-auto space-y-4 sm:space-y-6 animate-in fade-in duration-700', prod.font)}>
      {notice ? <PayrollNotice text={notice} onDismiss={() => setNotice(null)} /> : null}

      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6 lg:flex-row lg:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50">
            <Calendar className="h-6 w-6 text-blue-600" strokeWidth={2} aria-hidden="true" />
          </div>
          <div>
            <p className="text-[10px] font-black tracking-widest text-gray-400 uppercase">Active Processing Period</p>
            <p className="text-sm font-black text-gray-900">{monthYear(from)}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowControls((open) => !open)}
            title="Toggle payroll controls"
            aria-label="Toggle payroll controls"
            aria-expanded={showControls}
            className="ml-auto inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-gray-200 sm:hidden"
          >
            <Settings2 className={cn('h-4 w-4', showControls ? 'text-blue-600' : 'text-gray-400')} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className={cn('flex-col gap-3 sm:flex-row sm:items-end', showControls ? 'flex' : 'hidden sm:flex')}>
          <label className="block">
            <span className="mb-1 block text-[10px] font-black tracking-widest text-gray-400 uppercase">From</span>
            <input
              type="date"
              value={from}
              onChange={(event) => {
                setFrom(event.target.value)
                setPage(1)
              }}
              aria-label="Pay period start"
              className="h-11 w-[150px] rounded-xl border border-gray-100 bg-gray-50 px-3 py-2 text-xs font-bold outline-none focus:bg-white sm:w-auto"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] font-black tracking-widest text-gray-400 uppercase">To</span>
            <input
              type="date"
              value={to}
              onChange={(event) => setTo(event.target.value)}
              aria-label="Pay period end"
              className="h-11 w-[150px] rounded-xl border border-gray-100 bg-gray-50 px-3 py-2 text-xs font-bold outline-none focus:bg-white sm:w-auto"
            />
          </label>
          <button
            type="button"
            onClick={() => setNotice('Payroll generated successfully')}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-2xl bg-gray-900 px-6 text-[10px] font-black tracking-widest text-white uppercase shadow-xl shadow-gray-200 hover:bg-black sm:w-auto sm:px-8"
          >
            <PlusCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" /> Run Monthly Payroll
          </button>
        </div>
      </div>

      <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 sm:mx-0 sm:px-0 md:grid md:grid-cols-3">
        <div className="flex min-w-[180px] flex-shrink-0 items-center gap-4 rounded-3xl border border-gray-100 bg-white p-5 shadow-sm md:min-w-0 md:shrink">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-50 lg:h-12 lg:w-12">
            <User className="h-5 w-5 text-indigo-600" strokeWidth={2} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[9px] font-black tracking-widest text-gray-400 uppercase lg:text-[10px]">Payroll Runs</p>
            <p className="text-lg font-black text-gray-900 lg:text-xl">{visible.length}</p>
          </div>
        </div>
        <div className="flex min-w-[180px] flex-shrink-0 items-center gap-4 rounded-3xl border border-gray-100 bg-white p-5 shadow-sm md:min-w-0 md:shrink">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 lg:h-12 lg:w-12">
            <Wallet className="h-5 w-5 text-emerald-600" strokeWidth={2} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[9px] font-black tracking-widest text-gray-400 uppercase lg:text-[10px]">Total Net Disbursement</p>
            <p className="text-lg font-black text-gray-900 lg:text-xl">{listCurrency(totalNetDisbursement)}</p>
          </div>
        </div>
        <div className="flex min-w-[180px] flex-shrink-0 items-center gap-4 rounded-3xl border border-gray-100 bg-white p-5 shadow-sm md:min-w-0 md:shrink">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-50 lg:h-12 lg:w-12">
            <CheckCircle className="h-5 w-5 text-amber-600" strokeWidth={2} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[9px] font-black tracking-widest text-gray-400 uppercase lg:text-[10px]">Draft / review runs</p>
            <p className="text-lg font-black text-gray-900 lg:text-xl">{draftReviewCount}</p>
          </div>
        </div>
      </div>

      <div className="hidden overflow-x-auto rounded-lg border border-gray-100 bg-white shadow-sm md:block">
        <table className="min-w-full divide-y divide-gray-50 border-collapse">
          <thead className="bg-[#F8FAFC]">
            <tr>
              {['Payroll Run', 'Period', 'Employees', 'Total Net', 'Status', 'Actions'].map((heading, index) => (
                <th
                  key={heading}
                  scope="col"
                  className={cn(
                    'border-r border-gray-50 px-8 py-5 text-[10px] font-black tracking-widest text-gray-400 uppercase',
                    index === 3 && 'text-right',
                    index === 4 && 'text-center',
                    index === 5 && 'text-right',
                  )}
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {visible.length ? visible.map((run) => (
              <tr key={run.id} className="group cursor-pointer text-xs hover:bg-gray-50/50">
                <td className="border-r border-gray-50 px-8 py-4">
                  <p className="mb-1 text-xs leading-none font-black text-gray-900">{run.runTitle}</p>
                  <p className="text-[9px] font-bold tracking-tighter text-gray-400 uppercase">{run.identifier}</p>
                </td>
                <td className="border-r border-gray-50 px-8 py-4">
                  <span className="font-black text-gray-900">{shortDate(run.payPeriodStart)}</span>
                  <span className="text-[8px] font-black text-gray-400 uppercase"> to {shortDate(run.payPeriodEnd)}</span>
                </td>
                <td className="border-r border-gray-50 px-8 py-4"><span className="font-bold text-gray-600">{run.totalEmployees} staff</span></td>
                <td className="border-r border-gray-50 px-8 py-4 text-right"><span className="text-sm font-black text-blue-600">{listCurrency(run.totalNetPay)}</span></td>
                <td className="border-r border-gray-50 px-8 py-4 text-center"><StatusBadge status={run.payrollRunStatus} /></td>
                <td className="border-r border-gray-50 px-8 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => nav('payroll-run', run.id)}
                      title="View Details"
                      aria-label={`View ${run.runTitle}`}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-blue-50 hover:text-blue-600"
                    >
                      <Eye className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </button>
                    {run.payrollRunStatus === 'DRAFT' || run.payrollRunStatus === 'REVIEW' ? (
                      <button
                        type="button"
                        onClick={() => setVoidRun(run)}
                        title="Void Payroll Run"
                        aria-label={`Void ${run.runTitle}`}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      </button>
                    ) : null}
                  </div>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={6} className="px-8 py-20 text-center">
                  <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-50 text-gray-200">
                    <FileText className="h-8 w-8" strokeWidth={2} aria-hidden="true" />
                  </div>
                  <p className="text-sm font-black text-gray-900">No Payroll Runs</p>
                  <p className="text-xs font-medium text-gray-400">Select a period and click &quot;Run Monthly Payroll&quot; to start processing staff salaries.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {visible.length ? visible.map((run) => (
          <div key={run.id} className="space-y-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm leading-tight font-black text-gray-900">{run.runTitle}</p>
                <p className="mt-0.5 text-[10px] font-bold tracking-wider text-gray-400 uppercase">{run.identifier}</p>
              </div>
              <StatusBadge status={run.payrollRunStatus} mobile />
            </div>
            <div className="flex justify-between border-t border-gray-100 pt-2">
              <span className="text-[11px] font-bold tracking-wider text-gray-400 uppercase">Period</span>
              <span className="text-xs font-bold text-gray-900">{shortDate(run.payPeriodStart)} — {shortDate(run.payPeriodEnd)}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-gray-50/70 px-3 py-2">
                <p className="text-[9px] font-bold tracking-wider text-gray-400 uppercase">Employees</p>
                <p className="text-sm font-black text-gray-900">{run.totalEmployees} staff</p>
              </div>
              <div className="rounded-xl bg-blue-50/50 px-3 py-2">
                <p className="text-[9px] font-bold tracking-wider text-blue-400 uppercase">Total Net</p>
                <p className="truncate text-sm font-black text-blue-700">{listCurrency(run.totalNetPay)}</p>
              </div>
            </div>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => nav('payroll-run', run.id)}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-gray-900 text-xs font-bold text-white"
              >
                <Eye className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> View
              </button>
              {run.payrollRunStatus === 'DRAFT' || run.payrollRunStatus === 'REVIEW' ? (
                <button
                  type="button"
                  onClick={() => setVoidRun(run)}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-red-50 text-xs font-bold text-red-600 hover:bg-red-100"
                >
                  <Trash2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Void
                </button>
              ) : null}
            </div>
          </div>
        )) : (
          <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 text-gray-300">
              <FileText className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
            </div>
            <p className="text-xs font-bold text-gray-400">No payroll runs found</p>
          </div>
        )}
      </div>

      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
        <TablePagination
          page={current}
          pageCount={pages}
          from={(current - 1) * PAYROLL_PAGE_SIZE + 1}
          to={Math.min(current * PAYROLL_PAGE_SIZE, payrollRuns.length)}
          total={payrollRuns.length}
          onPageChange={setPage}
        />
      </div>

      {voidRun ? (
        <div className="fixed inset-0 z-[70] flex min-h-screen items-center justify-center bg-black/50 p-4">
          <div role="dialog" aria-modal="true" aria-label="Void Payroll Run" className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-bold text-gray-900">Void Payroll Run</h3>
              <button type="button" onClick={() => setVoidRun(null)} aria-label="Close" className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100"><X className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">Are you sure you want to void this payroll run? This action cannot be undone.</p>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setVoidRun(null)} className="min-h-[44px] rounded-md bg-gray-300 px-4 text-sm font-bold text-gray-700">Cancel</button>
              <button
                type="button"
                onClick={() => {
                  setNotice('Payroll run has been voided successfully.')
                  setVoidRun(null)
                }}
                className="min-h-[44px] rounded-md bg-red-600 px-4 text-sm font-bold text-white"
              >
                Void Payroll Run
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
