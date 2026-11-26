/* Job listings for the preview's Recruitment screen. Field names and status
   values follow the shipped Southward Job Listing Management page. Every VALUE
   is synthetic — no posting or department record belongs to a real facility
   (AGENTS.md rule 8, NDPA 2023). */

export type JobListingStatus = 'OPEN' | 'CLOSED' | 'DRAFT'

export type JobListing = {
  id: string
  title: string
  description: string
  responsibilities: string
  requirements: string
  departmentId: string
  status: JobListingStatus
  postedDate: string
  closingDate: string
}

export const jobListings: JobListing[] = [
  {
    id: 'job-1',
    title: 'Senior Radiologist',
    description: 'Lead diagnostic imaging Services and report complex studies for inpatient and outpatient teams.',
    responsibilities: 'Report imaging studies, mentor junior radiologists and support clinical quality reviews.',
    requirements: 'Medical degree, radiology residency and current practice licence.',
    departmentId: 'dept-1',
    status: 'OPEN',
    postedDate: '2026-02-18',
    closingDate: '2026-03-20',
  },
  {
    id: 'job-2',
    title: 'ICU Nurse',
    description: 'Provide critical nursing care to patients in the intensive care unit across rotating shifts.',
    responsibilities: 'Monitor vital signs, administer prescribed therapy and maintain accurate nursing records.',
    requirements: 'Nursing qualification, ICU experience and current professional registration.',
    departmentId: 'dept-2',
    status: 'OPEN',
    postedDate: '2026-02-24',
    closingDate: '2026-03-28',
  },
  {
    id: 'job-3',
    title: 'Staff Pharmacist',
    description: 'Support dispensing, stock control and medicines reconciliation for the main pharmacy.',
    responsibilities: 'Verify prescriptions, counsel patients and supervise pharmacy assistants.',
    requirements: 'Pharmacy degree, internship completion and current professional registration.',
    departmentId: 'dept-3',
    status: 'DRAFT',
    postedDate: '2026-03-02',
    closingDate: '2026-04-02',
  },
  {
    id: 'job-4',
    title: 'Front Office Supervisor',
    description: 'Coordinate reception, patient registration and appointment desk coverage during peak hours.',
    responsibilities: 'Supervise front desk staff, resolve visitor concerns and review daily registration logs.',
    requirements: 'Diploma in administration, two years of front office experience and clear communication.',
    departmentId: 'dept-4',
    status: 'OPEN',
    postedDate: '2026-01-30',
    closingDate: '2026-02-28',
  },
  {
    id: 'job-5',
    title: 'Laboratory Technician',
    description: 'Process routine specimens and support timely release of diagnostic laboratory results.',
    responsibilities: 'Receive samples, run approved test methods and document quality control checks.',
    requirements: 'Science laboratory qualification and experience with automated analysers.',
    departmentId: 'dept-5',
    status: 'CLOSED',
    postedDate: '2025-12-12',
    closingDate: '2026-01-15',
  },
  {
    id: 'job-6',
    title: 'Accounts Officer',
    description: 'Maintain billing reconciliation records and support monthly closure of accounts.',
    responsibilities: 'Reconcile receipts, prepare payment schedules and maintain audit-ready supporting documents.',
    requirements: 'Accounting qualification, spreadsheet confidence and attention to detail.',
    departmentId: 'dept-6',
    status: 'DRAFT',
    postedDate: '2026-03-05',
    closingDate: '2026-04-05',
  },
  {
    id: 'job-7',
    title: 'Security Officer',
    description: 'Manage gate access, visitor screening and routine patrols across the facility.',
    responsibilities: 'Check access credentials, log incidents and respond to safety concerns.',
    requirements: 'Security training, valid identification and shift availability.',
    departmentId: 'dept-7',
    status: 'OPEN',
    postedDate: '2026-02-08',
    closingDate: '2026-03-10',
  },
  {
    id: 'job-8',
    title: 'Maintenance Technician',
    description: 'Attend routine repairs and preventive maintenance across wards and support areas.',
    responsibilities: 'Diagnose faults, complete work orders and record completed maintenance tasks.',
    requirements: 'Technical certificate, electrical or mechanical experience and safe work practices.',
    departmentId: 'dept-9',
    status: 'CLOSED',
    postedDate: '2025-11-20',
    closingDate: '2025-12-20',
  },
]
