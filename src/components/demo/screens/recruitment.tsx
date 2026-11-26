'use client'

import { useState, type FormEvent } from 'react'
import { Briefcase, Building2, Edit, PlusCircle, Trash2, X } from 'lucide-react'
import { prod } from '@/components/demo/ui'
import { cn } from '@/lib/utils'
import { DEPARTMENTS } from '@/lib/data/demo-employees'
import {
  jobListings,
  type JobListing,
  type JobListingStatus,
} from '@/lib/data/demo-recruitment'

type FormState = {
  title: string
  departmentId: string
  description: string
  responsibilities: string
  requirements: string
  closingDate: string
  status: JobListingStatus
}

const emptyForm: FormState = {
  title: '',
  departmentId: '',
  description: '',
  responsibilities: '',
  requirements: '',
  closingDate: '',
  status: 'OPEN',
}

const displayValue = (value: string, fallback = '---') => value.trim() || fallback

const truncatedValue = (value: string, fallback = 'N/A') => {
  if (!value.trim()) return fallback
  return value.length > 50 ? `${value.substring(0, 50)}...` : value
}

function HeldNotice({ text, onDismiss }: { text: string; onDismiss: () => void }) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-600">
      <span>{text} This is outside this preview — nothing was saved and no job listing changed.</span>
      <button type="button" onClick={onDismiss} className="shrink-0 font-semibold text-[#243062]">Dismiss</button>
    </div>
  )
}

export function RecruitmentScreen() {
  const [editing, setEditing] = useState<JobListing | null>(null)
  const [form, setForm] = useState<FormState | null>(null)
  const [deleting, setDeleting] = useState<JobListing | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const departmentName = (id: string) => DEPARTMENTS.find((entry) => entry.id === id)?.name ?? 'N/A'

  const openCreate = () => {
    setEditing(null)
    setForm({ ...emptyForm })
  }

  const openEdit = (job: JobListing) => {
    setEditing(job)
    setForm({
      title: job.title,
      departmentId: job.departmentId,
      description: job.description,
      responsibilities: job.responsibilities,
      requirements: job.requirements,
      closingDate: job.closingDate,
      status: job.status,
    })
  }

  const saveForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form) return
    setNotice(editing ? 'Job listing updated successfully!' : 'Job listing created successfully!')
    setForm(null)
    setEditing(null)
  }

  return (
    <div className={cn('relative min-h-screen p-4 sm:p-6', prod.font)}>
      <div className="mt-4 space-y-4">
        {notice ? <HeldNotice text={notice} onDismiss={() => setNotice(null)} /> : null}

        <div className="flex justify-end items-center mb-4">
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex w-full min-h-[44px] items-center justify-center rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 px-4 py-2.5 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg sm:w-auto"
          >
            <PlusCircle className="mr-2 h-4 w-4" strokeWidth={2} aria-hidden="true" /> Add Job
          </button>
        </div>

        <div className="hidden overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_1px_3px_rgba(15,23,42,0.06)] md:block">
          <table className="min-w-[1560px] table-fixed border-collapse">
            <colgroup>
              <col className="w-[40px]" />
              <col className="w-[200px]" />
              <col className="w-[150px]" />
              <col className="w-[120px]" />
              <col className="w-[120px]" />
              <col className="w-[120px]" />
              <col className="w-[250px]" />
              <col className="w-[250px]" />
              <col className="w-[250px]" />
              <col className="w-[70px]" />
            </colgroup>
            <thead className="sticky top-0 bg-[#f8fafc]">
              <tr>
                {['S/N', 'Job Title', 'Department', 'Status', 'Posted Date', 'Closing Date', 'Description', 'Requirements', 'Responsibilities'].map((heading) => (
                  <th key={heading} scope="col" className="border-b border-[#f1f5f9] px-3 py-2 text-left text-[11px] font-semibold tracking-[0.04em] text-[#475569] uppercase">
                    {heading}
                  </th>
                ))}
                <th scope="col" className="border-b border-[#f1f5f9] px-3 py-2" aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {jobListings.length ? jobListings.map((job, index) => (
                <tr key={job.id} className="hover:bg-[#f8fafc]">
                  <td className="border-b border-[#f1f5f9] px-3 py-1.5 text-xs text-[#374151]">{index + 1}</td>
                  <td className="border-b border-[#f1f5f9] px-3 py-1.5 text-xs text-[#374151]"><span title={job.title}>{displayValue(job.title)}</span></td>
                  <td className="border-b border-[#f1f5f9] px-3 py-1.5 text-xs text-[#374151]"><span title={departmentName(job.departmentId)}>{departmentName(job.departmentId)}</span></td>
                  <td className="border-b border-[#f1f5f9] px-3 py-1.5 text-xs text-[#374151]">{displayValue(job.status)}</td>
                  <td className="border-b border-[#f1f5f9] px-3 py-1.5 text-xs text-[#374151]">{job.postedDate}</td>
                  <td className="border-b border-[#f1f5f9] px-3 py-1.5 text-xs text-[#374151]">{job.closingDate || 'N/A'}</td>
                  <td className="border-b border-[#f1f5f9] px-3 py-1.5 text-xs text-[#374151]"><span title={job.description}>{truncatedValue(job.description, 'N/A')}</span></td>
                  <td className="border-b border-[#f1f5f9] px-3 py-1.5 text-xs text-[#374151]"><span title={job.requirements}>{truncatedValue(job.requirements)}</span></td>
                  <td className="border-b border-[#f1f5f9] px-3 py-1.5 text-xs text-[#374151]"><span title={job.responsibilities}>{truncatedValue(job.responsibilities)}</span></td>
                  <td className="sticky right-0 z-[5] border-b border-l border-[#f1f5f9] bg-white px-3 py-1.5">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(job)}
                        aria-label={`Edit ${job.title}`}
                        title="Edit"
                        className="inline-flex h-6 w-6 items-center justify-center rounded text-gray-500 opacity-50 transition hover:bg-blue-50 hover:text-blue-500 hover:opacity-100"
                      >
                        <Edit className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleting(job)}
                        aria-label={`Delete ${job.title}`}
                        title="Delete"
                        className="inline-flex h-6 w-6 items-center justify-center rounded text-gray-500 opacity-50 transition hover:bg-red-50 hover:text-red-500 hover:opacity-100"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={10} className="px-3 py-8 text-center text-xs text-gray-400">No job listings found. Click &apos;Add Job&apos; to get started.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="space-y-3 md:hidden">
          {jobListings.length ? jobListings.map((job, index) => {
            const rows: [string, string][] = [
              ['Job Title', displayValue(job.title)],
              ['Department', departmentName(job.departmentId)],
              ['Status', displayValue(job.status)],
              ['Posted Date', job.postedDate],
              ['Closing Date', job.closingDate || 'N/A'],
              ['Description', job.description || 'N/A'],
              ['Requirements', job.requirements || 'N/A'],
              ['Responsibilities', job.responsibilities || 'N/A'],
            ]
            return (
              <div key={job.id} className="space-y-2 overflow-hidden rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
                <p className="text-[10px] font-black tracking-widest text-gray-400 uppercase">#{index + 1}</p>
                {rows.map(([label, value]) => (
                  <div key={label} className="flex gap-3">
                    <span className="w-1/3 shrink-0 text-[10px] font-bold tracking-wider text-gray-400 uppercase">{label}</span>
                    <span className="min-w-0 flex-1 break-words text-right text-sm text-gray-800">{value}</span>
                  </div>
                ))}
                <div className="flex min-h-[44px] items-center gap-2 border-t border-gray-100 pt-1.5">
                  <button type="button" onClick={() => openEdit(job)} className="inline-flex min-h-[44px] items-center gap-2 rounded-lg p-3 text-[12px] font-bold text-blue-600 hover:bg-gray-100">
                    <Edit className="h-4 w-4" strokeWidth={2} aria-hidden="true" /> Edit
                  </button>
                  <button type="button" onClick={() => setDeleting(job)} className="inline-flex min-h-[44px] items-center gap-2 rounded-lg p-3 text-[12px] font-bold text-blue-600 hover:bg-gray-100">
                    <Trash2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" /> Delete
                  </button>
                </div>
              </div>
            )
          }) : (
            <div className="py-12 text-center text-sm text-gray-400">No job listings found. Click &apos;Add Job&apos; to get started.</div>
          )}
        </div>
      </div>

      {form ? (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/50 md:items-center md:p-4">
          <div role="dialog" aria-modal="true" aria-label={editing ? 'Edit Job Listing' : 'Create New Job Listing'} className="flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl md:max-h-[calc(100vh-4rem)] md:rounded-2xl">
            <div className="mx-auto mt-3 h-1.5 w-12 rounded-full bg-gray-300 md:hidden" />
            <div className="flex shrink-0 items-start justify-between gap-3 border-b border-gray-100 px-5 py-4 md:px-8">
              <div className="min-w-0">
                <h3 className="truncate text-base font-bold text-[#243062] md:text-2xl">{editing ? 'Edit Job Listing' : 'Create New Job Listing'}</h3>
                <p className="hidden text-xs text-gray-500 sm:block md:text-sm">
                  {editing ? `Editing "${editing.title}"` : 'Post new job openings for various departments.'}
                </p>
              </div>
              <button type="button" onClick={() => { setForm(null); setEditing(null) }} aria-label="Close" className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-gray-500 hover:bg-gray-100 hover:text-gray-900">
                <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={saveForm} className="flex min-h-0 flex-1 flex-col">
              <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4 md:space-y-6 md:px-8">
                <label className="block">
                  <span className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700"><Briefcase className="h-4 w-4 text-[#243062]" strokeWidth={2} aria-hidden="true" /> Job Title</span>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(event) => setForm({ ...form, title: event.target.value })}
                    placeholder="e.g., Senior Software Engineer"
                    aria-label="Job Title"
                    className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 text-base font-medium text-gray-900 outline-none placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700"><Building2 className="h-4 w-4 text-[#243062]" strokeWidth={2} aria-hidden="true" /> Department</span>
                  <select
                    required
                    value={form.departmentId}
                    onChange={(event) => setForm({ ...form, departmentId: event.target.value })}
                    aria-label="Department"
                    className="h-12 w-full rounded-lg border-0 bg-gray-50/50 px-3 text-base text-gray-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  >
                    <option value="" disabled>Select Department</option>
                    {DEPARTMENTS.map((department) => (
                      <option key={department.id} value={department.id}>{department.name}</option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-gray-700">Job Description</span>
                  <textarea
                    required
                    rows={5}
                    value={form.description}
                    onChange={(event) => setForm({ ...form, description: event.target.value })}
                    placeholder="Provide a detailed description of the job..."
                    aria-label="Job Description"
                    className="w-full rounded-xl border-0 bg-gray-50/50 px-4 py-3 text-base text-gray-900 outline-none placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-gray-700">Responsibilities</span>
                  <textarea
                    rows={4}
                    value={form.responsibilities}
                    onChange={(event) => setForm({ ...form, responsibilities: event.target.value })}
                    placeholder="List key responsibilities..."
                    aria-label="Responsibilities"
                    className="w-full rounded-xl border-0 bg-gray-50/50 px-4 py-3 text-base text-gray-900 outline-none placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-gray-700">Requirements</span>
                  <textarea
                    rows={4}
                    value={form.requirements}
                    onChange={(event) => setForm({ ...form, requirements: event.target.value })}
                    placeholder="Outline required qualifications and skills..."
                    aria-label="Requirements"
                    className="w-full rounded-xl border-0 bg-gray-50/50 px-4 py-3 text-base text-gray-900 outline-none placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </label>

                <label className="block">
                  <span className="mb-1 block text-xs font-bold text-gray-500">Application Deadline</span>
                  <input
                    type="date"
                    value={form.closingDate}
                    onChange={(event) => setForm({ ...form, closingDate: event.target.value })}
                    aria-label="Application Deadline"
                    className="h-11 min-h-[44px] w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 sm:text-base"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700"><Briefcase className="h-4 w-4 text-[#243062]" strokeWidth={2} aria-hidden="true" /> Status</span>
                  <select
                    required
                    value={form.status}
                    onChange={(event) => setForm({ ...form, status: event.target.value as JobListingStatus })}
                    aria-label="Status"
                    className="h-12 w-full rounded-lg border-0 bg-gray-50/50 px-3 text-base text-gray-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  >
                    {(['OPEN', 'CLOSED', 'DRAFT'] as const).map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-gray-100 bg-white px-5 pt-4 pb-[env(safe-area-inset-bottom,16px)] md:flex-row md:justify-end md:px-8 md:pb-6">
                <button type="button" onClick={() => { setForm(null); setEditing(null) }} className="min-h-[44px] rounded-xl bg-gray-300 px-4 text-sm font-bold text-gray-800 hover:bg-gray-400 md:w-auto">Cancel</button>
                <button type="submit" className="min-h-[44px] rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 px-4 text-sm font-bold text-white shadow-md hover:-translate-y-0.5 hover:shadow-lg md:w-auto">
                  {editing ? 'Update Job Listing' : 'Save Job Listing'}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {deleting ? (
        <div className="fixed inset-0 z-[70] flex min-h-screen items-center justify-center bg-black/50 p-4">
          <div role="dialog" aria-modal="true" aria-label="Delete Job Listing" className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-gray-100 p-4 md:p-6">
              <h3 className="text-lg font-bold tracking-tight text-gray-900 md:text-xl">Delete Job Listing</h3>
              <button type="button" onClick={() => setDeleting(null)} aria-label="Close" className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100"><X className="h-4 w-4" strokeWidth={2} aria-hidden="true" /></button>
            </div>
            <div className="px-4 py-5 md:px-6">
              <p className="text-sm leading-relaxed text-slate-600">Are you sure you want to delete the job listing &quot;{deleting.title}&quot;? This action cannot be undone.</p>
            </div>
            <div className="flex flex-col gap-3 border-t border-gray-200 p-4 sm:flex-row sm:justify-end md:p-6">
              <button type="button" onClick={() => setDeleting(null)} className="min-h-[44px] rounded-md bg-gray-300 px-4 text-sm font-bold text-gray-700">Cancel</button>
              <button
                type="button"
                onClick={() => {
                  setNotice('Job listing deleted successfully!')
                  setDeleting(null)
                }}
                className="min-h-[44px] rounded-md bg-red-600 px-4 text-sm font-bold text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
