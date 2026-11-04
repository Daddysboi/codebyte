'use client'

import React, { useState } from 'react'
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  Download,
  FileText,
  Mail,
  Printer,
  ShieldCheck,
  User,
} from 'lucide-react'
import {
  encounters,
  patientById,
  type Encounter,
  type LabOrder,
  type Patient,
} from '@/lib/data/demo'
import type { DemoNav } from '@/components/demo/screens/clinical'
import { cn } from '@/lib/utils'

export function LabResultScreen({
  orderId,
  nav,
}: {
  orderId?: string
  nav: DemoNav
}) {
  const [downloading, setDownloading] = useState(false)
  const [downloadNotice, setDownloadNotice] = useState(false)

  // Find the requested lab order across all encounters, or default to the PCV/LFT order
  let matchedOrder: LabOrder | undefined
  let matchedEncounter: Encounter | undefined

  for (const enc of encounters) {
    const found = enc.labOrders?.find((o) => o.id === orderId || o.reportId === orderId)
    if (found) {
      matchedOrder = found
      matchedEncounter = enc
      break
    }
  }

  // Fallback to first completed lab order if not found
  if (!matchedOrder || !matchedEncounter) {
    for (const enc of encounters) {
      const found = enc.labOrders?.find((o) => o.status === 'COMPLETED')
      if (found) {
        matchedOrder = found
        matchedEncounter = enc
        break
      }
    }
  }

  const order = matchedOrder ?? encounters[0]?.labOrders?.[0]
  const encounter = matchedEncounter ?? encounters[0]
  const patient: Patient = patientById[encounter.patientId] ?? {
    id: 'p-default',
    name: 'Marvelous Onimisi',
    mrn: 'MRN-2026-0402',
    age: 23,
    sex: 'F',
    bloodGroup: 'B+',
    genotype: 'AA',
    phone: '0812 345 6789',
    carePlan: { kind: 'SELF', label: 'Self-paying' },
    registeredOn: '11 Jan 2026',
    allergies: [],
    history: '',
  }

  if (!order) {
    return (
      <div className="py-12 text-center">
        <p className="text-slate-500">Laboratory order not found</p>
        <button
          type="button"
          onClick={() => nav('laboratory')}
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Laboratory
        </button>
      </div>
    )
  }

  const currentDate = order.verifiedAt ?? '11/2/2026'

  const handleDownload = () => {
    setDownloading(true)
    setTimeout(() => {
      setDownloading(false)
      setDownloadNotice(true)
      setTimeout(() => setDownloadNotice(false), 3500)
    }, 800)
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-5 pb-12">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] text-slate-500 print:hidden">
        <button
          type="button"
          onClick={() => nav('laboratory')}
          className="flex items-center gap-1 font-semibold text-slate-600 transition-colors hover:text-slate-900"
        >
          <ArrowLeft className="h-3 w-3" />
          <span>Laboratory</span>
        </button>
        <span className="text-slate-300">/</span>
        <span className="truncate font-semibold text-slate-900">
          Lab Results - {order.testName}
        </span>
      </nav>

      {/* Header Banner & Toolbar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between print:hidden">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Lab Results - {order.testName}
            </h1>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold uppercase text-emerald-800">
              <CheckCircle className="h-3.5 w-3.5" />
              {order.status}
            </span>
          </div>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-slate-700">{patient.name}</span>
            <span>&bull;</span>
            <span>{currentDate}</span>
            <span>&bull;</span>
            <span className="font-mono font-bold text-blue-700">MRN: {patient.mrn}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => nav('laboratory')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:bg-slate-50"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print Report</span>
          </button>
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1F2E5F] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#16234b] disabled:opacity-75"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{downloading ? 'Preparing PDF...' : 'Download PDF'}</span>
          </button>
        </div>
      </div>

      {downloadNotice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-800 shadow-xs print:hidden">
          Official diagnostic PDF prepared for {order.testName} (ID: {order.reportId}). Ready for hospital download.
        </div>
      )}

      {/* Official Hospital Laboratory Report A4 Canvas */}
      <div className="mx-auto flex min-h-[960px] w-full max-w-[794px] flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white text-[#1F2E5F] shadow-md transition-all print:m-0 print:min-h-0 print:max-w-none print:rounded-none print:border-none print:shadow-none">
        <div className="flex w-full flex-1 flex-col">
          {/* Hospital Official Letterhead Header */}
          <div className="border-b border-slate-200/80 bg-white px-8 pt-8 pb-5 select-none sm:px-10">
            <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-2">
              {/* Logo & Brand Name */}
              <div className="flex items-center gap-3.5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#1F2E5F] text-white shadow-xs">
                  <svg
                    className="h-9 w-9 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2v20M2 12h20" strokeWidth="3" />
                    <circle cx="12" cy="12" r="9" strokeWidth="1.5" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-lg font-bold tracking-wide text-[#1F2E5F]">
                    GENERAL HOSPITAL
                  </h1>
                  <p className="text-[10px] font-medium tracking-wider text-slate-500 uppercase">
                    Diagnostic & Clinical Centre
                  </p>
                </div>
              </div>

              {/* Address & Official Hospital Contacts */}
              <div className="flex items-center sm:justify-end">
                <address className="flex flex-col gap-1 text-[11px] leading-relaxed font-semibold not-italic text-[#1F2E5F]">
                  <div className="flex items-start gap-2">
                    <svg
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1F2E5F]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span className="whitespace-normal sm:whitespace-nowrap">
                      #19, General Avenue, Edumo, off Kabba-Olle Rd, Kogi State
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg
                      className="h-3.5 w-3.5 shrink-0 text-[#1F2E5F]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                    </svg>
                    <span>www.generalhospital.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg
                      className="h-3.5 w-3.5 shrink-0 text-[#1F2E5F]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                    <span>generalhospital@gmail.com</span>
                  </div>
                </address>
              </div>
            </div>
          </div>

          {/* Document Title Block */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50 px-8 py-3 sm:px-10">
            <div>
              <h2 className="text-xs font-bold tracking-wider text-[#1F2E5F] uppercase sm:text-sm">
                Laboratory Services Report
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-right">
              <span className="inline-block rounded bg-slate-900 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white">
                LABORATORY REPORT
              </span>
              <span className="rounded bg-slate-200/80 px-2 py-1 font-mono text-[11px] font-bold text-slate-700">
                Code: {order.testCode}
              </span>
              <span className="font-mono text-[10px] text-slate-500">ID: {order.reportId}</span>
            </div>
          </div>

          {/* Patient Context Grid */}
          <section className="grid grid-cols-2 gap-4 border-b border-slate-200/70 bg-slate-50/50 p-6 px-8 sm:grid-cols-4 sm:px-10">
            <div className="min-w-0">
              <p className="truncate text-[9px] font-bold tracking-widest text-slate-400 uppercase">
                Patient Name
              </p>
              <p className="truncate text-sm font-bold text-slate-900">{patient.name}</p>
            </div>
            <div className="min-w-0">
              <p className="truncate text-[9px] font-bold tracking-widest text-slate-400 uppercase">
                Hospital No.
              </p>
              <p className="truncate font-mono text-sm font-bold text-blue-700">{patient.mrn}</p>
            </div>
            <div className="min-w-0">
              <p className="truncate text-[9px] font-bold tracking-widest text-slate-400 uppercase">
                Age / Sex
              </p>
              <p className="truncate text-sm font-bold text-slate-700">
                {patient.age} Yrs / {patient.sex}
              </p>
            </div>
            <div className="min-w-0">
              <p className="truncate text-[9px] font-bold tracking-widest text-slate-400 uppercase">
                Requested By
              </p>
              <p className="truncate text-sm font-bold text-slate-700">{order.requestedBy}</p>
            </div>
          </section>

          {/* Main Results Table */}
          <section className="flex-1 p-6 px-8 sm:px-10">
            <div className="overflow-x-auto rounded-lg">
              <table className="w-full min-w-[500px] border-collapse">
                <thead>
                  <tr className="border-b-2 border-slate-200">
                    <th className="py-2.5 text-left text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                      Test Parameter
                    </th>
                    <th className="py-2.5 text-left text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                      Result
                    </th>
                    <th className="py-2.5 text-left text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                      Ref. Range
                    </th>
                    <th className="py-2.5 text-left text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                      Unit
                    </th>
                    <th className="py-2.5 text-right text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {order.panels && order.panels.length > 0 ? (
                    order.panels.flatMap((panel) =>
                      panel.rows.map((row, idx) => {
                        const isAbnormal = row.flag === 'H' || row.flag === 'L'
                        const isHigh = row.flag === 'H'
                        const statusLabel = row.flag ? (isHigh ? 'HIGH' : 'LOW') : 'NORMAL'
                        const statusStyle = isAbnormal
                          ? 'text-red-700 bg-red-50 border border-red-200 font-semibold'
                          : 'text-emerald-700 bg-emerald-50 border border-emerald-200 font-semibold'

                        return (
                          <tr key={`${panel.id}-${row.analyte}-${idx}`} className="group hover:bg-slate-50/50">
                            <td className="py-3 text-sm font-semibold text-slate-800">
                              {row.analyte}
                            </td>
                            <td className="py-3 font-mono text-sm font-semibold text-slate-900">
                              {row.value}
                            </td>
                            <td className="py-3 font-medium text-[11px] text-slate-500">
                              {row.range}
                            </td>
                            <td className="py-3 text-xs font-normal text-slate-500">
                              {row.unit || '---'}
                            </td>
                            <td className="py-3 text-right">
                              <span
                                className={cn(
                                  'inline-block rounded px-2.5 py-0.5 text-[9px] uppercase',
                                  statusStyle
                                )}
                              >
                                {statusLabel}
                              </span>
                            </td>
                          </tr>
                        )
                      })
                    )
                  ) : (
                    <tr>
                      <td className="py-3 text-sm font-semibold text-slate-800">{order.testName}</td>
                      <td className="py-3 font-mono text-sm font-semibold text-slate-900">38</td>
                      <td className="py-3 font-medium text-[11px] text-slate-500">36-48</td>
                      <td className="py-3 text-xs font-normal text-slate-500">%</td>
                      <td className="py-3 text-right">
                        <span className="inline-block rounded border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[9px] font-semibold uppercase text-emerald-700">
                          NORMAL
                        </span>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Clinical Interpretation */}
            {order.interpretation && (
              <div className="mt-8 rounded-xl border-l-4 border-blue-600 bg-slate-50/80 p-4">
                <h3 className="mb-1 text-[10px] font-bold tracking-widest text-blue-800 uppercase">
                  Clinical Interpretation
                </h3>
                <p className="text-sm italic leading-relaxed text-slate-700">
                  {order.interpretation}
                </p>
              </div>
            )}
          </section>

          {/* Official Sign-off Section */}
          <section className="mt-auto border-t border-slate-100 px-8 pt-6 pb-4 sm:px-10">
            <div className="grid grid-cols-2 items-end gap-12">
              <div className="text-left">
                {/* Signature representation */}
                <div className="flex h-12 items-end justify-start pb-1">
                  <span className="font-serif text-xl italic text-blue-950/70 underline decoration-slate-300">
                    {order.technician || 'Favour Egene'}
                  </span>
                </div>
                <p className="text-[10px] font-bold text-slate-900 uppercase">
                  {order.technicianRole || 'LAB_TECH Signature'}
                </p>
                <p className="text-[9px] tracking-tight text-slate-600 uppercase">
                  {order.technician || 'Favour Egene'}
                </p>
                <p className="text-[9px] tracking-tight text-slate-400 uppercase">
                  Verified: {order.verifiedAt || currentDate}
                </p>
              </div>

              <div className="text-right">
                <div className="flex h-12 items-end justify-end pb-1">
                  <span className="font-serif text-xl italic text-slate-900/70 underline decoration-slate-300">
                    {order.reviewedBy || 'Dr. T. Adeyemi'}
                  </span>
                </div>
                <p className="text-[10px] font-bold text-slate-900 uppercase">
                  Consultant / Pathologist
                </p>
                <p className="text-[9px] tracking-tight text-slate-600 uppercase">
                  {order.reviewedBy || 'Dr. T. Adeyemi'}
                </p>
                <p className="text-[9px] tracking-tight text-slate-400 uppercase">
                  Released: {order.releasedAt || currentDate}
                </p>
              </div>
            </div>
          </section>

          {/* Document Meta Footer */}
          <div className="flex items-center justify-between border-t border-slate-100 px-8 py-3 text-[9px] text-slate-500 sm:px-10">
            <div>
              <p className="font-bold text-slate-700">GENERAL HOSPITAL SYSTEM</p>
              <p>Document Identifier {order.reportId}</p>
            </div>
            <div className="text-right">
              <p>Generated: {currentDate}</p>
              <p className="font-bold text-red-500">NOT VALID WITHOUT OFFICIAL SEAL</p>
            </div>
          </div>
        </div>

        {/* Navy Bottom Bar */}
        <div className="h-2 w-full bg-[#1F2E5F]" aria-hidden="true" />
      </div>
    </div>
  )
}

