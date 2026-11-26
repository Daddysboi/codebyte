'use client'

import { useState } from 'react'
import {
  AlertCircle,
  ArrowLeft,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle,
  Clock,
  Mail,
  User,
  XCircle,
} from 'lucide-react'
import { prod } from '@/components/demo/ui'
import type { DemoNav } from '@/components/demo/screens/clinical'
import { MaskedValue } from '@/components/demo/screens/employees'
import { cn } from '@/lib/utils'
import {
  DEPARTMENTS,
  ROLES,
  employees,
  leaveBalancesFor,
  leaveRequests,
  type LeaveRequest,
} from '@/lib/data/demo-employees'

function InfoCard({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4">
      <span className="mt-0.5 text-gray-400">{icon}</span>
      <div className="min-w-0">
        <p className="text-[10px] font-semibold tracking-wider text-gray-400 uppercase">{label}</p>
        <div className="mt-1 text-sm font-medium text-gray-800">{children}</div>
      </div>
    </div>
  )
}

function LeaveBadge({ status }: { status: LeaveRequest['status'] }) {
  const config = status === 'Approved'
    ? { tone: 'bg-green-100 text-green-800', icon: <CheckCircle className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />, label: 'Approved' }
    : status === 'Rejected'
      ? { tone: 'bg-red-100 text-red-800', icon: <XCircle className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />, label: 'Rejected' }
      : { tone: 'bg-yellow-100 text-yellow-800', icon: <AlertCircle className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />, label: 'Pending' }
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium', config.tone)}>
      {config.icon}{config.label}
    </span>
  )
}

export function EmployeeDetailScreen({ id, nav }: { id?: string; nav: DemoNav }) {
  const [tab, setTab] = useState<'overview' | 'leave'>('overview')
  const [year, setYear] = useState('2026')
  const employee = employees.find((entry) => entry.id === id)

  if (!employee) {
    return (
      <div className={cn('p-6 text-center', prod.font)}>
        <p className="text-sm font-semibold text-gray-700">Employee not found</p>
        <button type="button" onClick={() => nav('employees')} className="mt-3 min-h-[44px] rounded-lg bg-[#243062] px-4 text-xs font-bold text-white">Go Back</button>
      </div>
    )
  }

  const department = DEPARTMENTS.find((entry) => entry.id === employee.departmentId)
  const role = ROLES.find((entry) => entry.id === employee.roleId)
  const balances = leaveBalancesFor(employee.id)
  const totalAllocated = balances.reduce((sum, entry) => sum + entry.allocatedDays, 0)
  const totalUsed = balances.reduce((sum, entry) => sum + entry.usedDays, 0)
  const totalRemaining = balances.reduce((sum, entry) => sum + entry.remainingDays, 0)
  const leaves = leaveRequests.filter((entry) => entry.employeeId === employee.id)

  return (
    <div className={cn('p-6 max-w-7xl mx-auto space-y-6', prod.font)}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <button type="button" onClick={() => nav('employees')} aria-label="Go back to employees" className="rounded-lg p-2 hover:bg-gray-100">
            <ArrowLeft className="h-5 w-5 text-gray-600" strokeWidth={2} aria-hidden="true" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{employee.firstName} {employee.lastName}</h1>
            <p className="mt-0.5 text-xs text-gray-500">{employee.identifier} · {department?.name || 'No Department'}</p>
          </div>
        </div>
        <span className={cn('inline-flex rounded-full px-3 py-1 text-sm font-medium', employee.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800')}>
          {employee.status === 'ACTIVE' ? 'Active' : employee.status === 'INACTIVE' ? 'Inactive' : employee.status}
        </span>
      </div>

      <div className="border-b border-gray-200">
        <nav className="flex gap-6" aria-label="Employee sections">
          <button type="button" onClick={() => setTab('overview')} aria-current={tab === 'overview' ? 'page' : undefined} className={cn('flex items-center gap-1.5 border-b-2 pb-3 text-sm font-medium transition-colors', tab === 'overview' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700')}>
            <User className="h-4 w-4" strokeWidth={2} aria-hidden="true" /> Overview
          </button>
          <button type="button" onClick={() => setTab('leave')} aria-current={tab === 'leave' ? 'page' : undefined} className={cn('flex items-center gap-1.5 border-b-2 pb-3 text-sm font-medium transition-colors', tab === 'leave' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700')}>
            <Calendar className="h-4 w-4" strokeWidth={2} aria-hidden="true" /> Leave History
          </button>
        </nav>
      </div>

      {tab === 'overview' ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={<User className="h-4 w-4" strokeWidth={2} aria-hidden="true" />} label="Full Name">{employee.firstName} {employee.lastName}</InfoCard>
          <InfoCard icon={<Mail className="h-4 w-4" strokeWidth={2} aria-hidden="true" />} label="Email">{employee.email}</InfoCard>
          <InfoCard icon={<Building2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />} label="Department">{department?.name || 'No Department'}</InfoCard>
          <InfoCard icon={<Briefcase className="h-4 w-4" strokeWidth={2} aria-hidden="true" />} label="Role">{role?.name || 'N/A'}</InfoCard>
          <InfoCard icon={<Calendar className="h-4 w-4" strokeWidth={2} aria-hidden="true" />} label="Start Date">{employee.startDate}</InfoCard>
          <InfoCard icon={<Clock className="h-4 w-4" strokeWidth={2} aria-hidden="true" />} label="Status">{employee.status === 'ACTIVE' ? 'Active' : 'Inactive'}</InfoCard>
          {employee.baseSalary !== null ? <InfoCard icon={<span className="text-sm font-bold">₦</span>} label="Salary"><MaskedValue value={employee.baseSalary} kind="salary" /></InfoCard> : null}
          {employee.bankName ? <InfoCard icon={<Building2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />} label="Bank">{employee.bankName}</InfoCard> : null}
          {employee.bankAccountNumber ? <InfoCard icon={<span className="text-sm font-bold">#</span>} label="Account No."><MaskedValue value={employee.bankAccountNumber} kind="text" /></InfoCard> : null}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <label htmlFor="leave-year" className="text-sm font-medium text-gray-600">Year:</label>
            <select id="leave-year" value={year} onChange={(event) => setYear(event.target.value)} className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
              {[2026, 2025, 2024, 2023, 2022].map((entry) => <option key={entry} value={entry}>{entry}</option>)}
            </select>
          </div>

          {balances.length ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
              {balances.map((balance) => (
                <div key={balance.leaveTypeName} className={cn('rounded-xl border p-4', balance.remainingDays > 0 ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-gray-50')}>
                  <p className="text-xs font-semibold text-gray-700">{balance.leaveTypeName}</p>
                  <p className="mt-1 text-sm font-bold text-gray-900">{balance.remainingDays} / {balance.allocatedDays}d left</p>
                  <p className="text-[10px] text-gray-500">{balance.usedDays} used</p>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-gray-200">
                    <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${balance.allocatedDays ? Math.min(100, (balance.usedDays / balance.allocatedDays) * 100) : 0}%` }} />
                  </div>
                </div>
              ))}
              <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                <p className="text-xs font-semibold text-blue-800">Total</p>
                <p className="mt-1 text-sm font-bold text-blue-900">{totalRemaining} / {totalAllocated}d left</p>
                <p className="text-[10px] text-blue-700">{totalUsed} used</p>
              </div>
            </div>
          ) : null}

          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
            <table className="w-full">
              <thead className="border-b border-gray-200 bg-gray-50">
                <tr>
                  {['Type', 'Start Date', 'End Date', 'Days', 'Status', 'Reason'].map((heading) => (
                    <th key={heading} scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {leaves.length ? leaves.map((leave) => {
                  const days = Math.max(1, Math.ceil((new Date(leave.endDate).getTime() - new Date(leave.startDate).getTime()) / 86400000) + 1)
                  return (
                    <tr key={leave.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-xs font-medium text-gray-800">{leave.type}</td>
                      <td className="px-4 py-3 text-xs text-gray-600">{leave.startDate}</td>
                      <td className="px-4 py-3 text-xs text-gray-600">{leave.endDate}</td>
                      <td className="px-4 py-3 text-xs text-gray-600">{days}d</td>
                      <td className="px-4 py-3"><LeaveBadge status={leave.status} /></td>
                      <td className="max-w-[200px] truncate px-4 py-3 text-xs text-gray-600">{leave.reason || '—'}</td>
                    </tr>
                  )
                }) : (
                  <tr><td colSpan={6} className="px-4 py-8 text-center text-xs text-gray-400">No leave requests found for {year}</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
