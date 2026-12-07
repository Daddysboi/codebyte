/**
 * Fixture data for the interactive product preview at /demo.
 *
 * Field names, enum values and module names are lifted from the CodeByte EMR
 * (DashboardSidebar.tsx, EncounterTabContent.tsx, PatientBadge.tsx,
 * types/index.ts) so the preview does not describe a different product to the
 * one being sold. Every VALUE is synthetic — no record from a real facility may
 * appear in this file (AGENTS.md rule 8, NDPA 2023).
 */

export type VisitPriority = 'NORMAL' | 'URGENT' | 'EMERGENCY'
export type VisitStatus = 'OPEN' | 'PENDING_ADMISSION' | 'PENDING_DISCHARGE' | 'CLOSED'
export type VisitType = 'OUTPATIENT' | 'INPATIENT' | 'EMERGENCY'
export type OrderStatus = 'ORDERED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
export type ClaimsStatus = 'PENDING' | 'APPROVED' | 'QUERY' | 'DENIED' | null
export type Flag = 'H' | 'L' | null

export type ScreenId =
  | 'dashboard'
  | 'encounters'
  | 'encounter'
  | 'patients'
  | 'patient'
  | 'appointments'
  | 'laboratory'
  | 'lab-result'
  | 'pharmacy'
  | 'inventory'
  | 'store'
  | 'store-detail'
  | 'requisitions'
  | 'requisition-create'
  | 'procurements'
  | 'procurement-detail'
  | 'procurement-create'
  | 'suppliers'
  | 'wards'
  | 'beds'
  | 'radiology'
  | 'billing'
  | 'accounting'
  | 'bill-detail'
  | 'registration'
  | 'employees'
  | 'employee'
  | 'leave-types'
  | 'payroll'
  | 'payroll-run'
  | 'recruitment'
  | 'audit'
  | 'service-fees'
  | 'hmo-management'
  | 'care-plans'
  | 'settings'
  | 'approvals'
  | 'my-profile'
  | 'ai-agent'
  | 'outside-preview'

export type Vital = {
  label: string
  value: string
  unit: string
  flag?: Exclude<Flag, null>
}

export type LabResult = { analyte: string; value: string; range: string; flag: Flag; unit?: string | null }
export type LabPanel = { id: string; title: string; rows: LabResult[] }

export type LabOrder = {
  id: string
  reportId: string
  testName: string
  testCode: string
  requestedBy: string
  requestedAt: string
  status: OrderStatus
  paid?: boolean
  collectedBy?: string
  reviewedBy?: string
  releasedAt?: string
  technician?: string
  technicianRole?: string
  verifiedAt?: string
  interpretation?: string
  panels?: LabPanel[]
}

export type ClinicalNote = {
  at: string
  author: string
  role: string
  kind: 'CLINICAL_NOTE' | 'TRIAGE'
  text: string
}

export type Diagnosis = {
  term: string
  code: string
  type: 'PRIMARY' | 'SECONDARY'
  note: string
}

export type Prescription = {
  drug: string
  dose: string
  frequency: string
  duration: string
  route: string
  dispensed: boolean
}

export type ImagingOrder = {
  id: string
  reference: string
  study: string
  code: string
  requestedAt: string
  status: OrderStatus
  radiologist?: string
  paid?: boolean
  completedAt?: string
  report?: string
}

export type CarePlan = { kind: 'NHIS' | 'HMO' | 'SELF' | 'STAFF_DISCOUNT'; label: string }

export type Patient = {
  id: string
  name: string
  sex: 'M' | 'F'
  age: number
  mrn: string
  phone: string
  bloodGroup: string
  genotype: string
  carePlan: CarePlan
  registeredOn: string
  allergies: string[]
  history: string
}

export type Encounter = {
  id: string
  identifier: string
  patientId: string
  visitType: VisitType
  priority: VisitPriority
  visitStatus: VisitStatus
  openedAt: string
  clinician: string
  department: string
  complaint: string
  waitMins: number
  claimsStatus: ClaimsStatus
  vitals: Vital[]
  bmi: { value: string; band: string }
  notes: ClinicalNote[]
  diagnoses: Diagnosis[]
  labOrders: LabOrder[]
  imagingOrders: ImagingOrder[]
  prescriptions: Prescription[]
}

export type InvoiceStatus = 'UNPAID' | 'PARTIAL' | 'PAID'
export type ClaimStatus = 'NONE' | 'SUBMITTED' | 'APPROVED' | 'QUERY' | 'REJECTED'

export type Invoice = {
  id: string
  patientId: string
  encounterId: string
  items: { label: string; amount: number }[]
  payer: string
  status: InvoiceStatus
  claimStatus: ClaimStatus
}

export type DemoNotification = {
  id: string
  module: 'Laboratory' | 'Radiology' | 'Pharmacy' | 'Billing' | 'Claims'
  title: string
  detail: string
  at: string
  unread: boolean
  screen: ScreenId
  encounterId?: string
}

export type NavIcon =
  | 'dashboard'
  | 'userPlus'
  | 'fileText'
  | 'testTube'
  | 'pill'
  | 'activity'
  | 'creditCard'
  | 'shield'
  | 'eye'

export type NavLeaf = { label: string; icon: NavIcon; screen: ScreenId }
export type NavChild = { label: string; screen: ScreenId }
export type NavGroup = { label: string; icon: NavIcon; children: NavChild[] }

export const facility = {
  name: 'Meridian General Hospital',
  short: 'Meridian General',
  lga: 'Ikeja, Lagos',
}

export const demoUser = {
  name: 'Dr. T. Adeyemi',
  role: 'Consultant Physician',
  initials: 'TA',
}

export const navLeaves: NavLeaf[] = [
  { label: 'Dashboard', icon: 'dashboard', screen: 'dashboard' },
  { label: 'Patients', icon: 'userPlus', screen: 'patients' },
]

export const navGroups: NavGroup[] = [
  {
    label: 'Patient Management',
    icon: 'userPlus',
    children: [
      { label: 'Registration', screen: 'registration' },
      { label: 'Appointments', screen: 'appointments' },
      { label: 'Encounters', screen: 'encounters' },
    ],
  },
  {
    label: 'Clinical Services',
    icon: 'testTube',
    children: [
      { label: 'Pharmacy', screen: 'pharmacy' },
      { label: 'Laboratory', screen: 'laboratory' },
      { label: 'Radiology', screen: 'radiology' },
      { label: 'Procedures', screen: 'outside-preview' },
      { label: 'Optometry', screen: 'outside-preview' },
    ],
  },
  {
    label: 'Finance',
    icon: 'creditCard',
    children: [
      { label: 'Billing', screen: 'billing' },
      { label: 'Accounting', screen: 'accounting' },
      { label: 'Service Fees', screen: 'service-fees' },
      { label: 'HMO Management', screen: 'hmo-management' },
      { label: 'Care Plans', screen: 'care-plans' },
    ],
  },
  {
    label: 'Administration',
    icon: 'shield',
    children: [
      { label: 'Settings', screen: 'settings' },
      { label: 'Approvals', screen: 'approvals' },
      { label: 'Audit Trail', screen: 'audit' },
    ],
  },
]

export const patients: Patient[] = [
  {
    id: 'p-1',
    name: 'Amara Okonkwo',
    sex: 'F',
    age: 34,
    mrn: 'MRN-447129',
    phone: '0803 555 0142',
    bloodGroup: 'O+',
    genotype: 'AA',
    carePlan: { kind: 'HMO', label: 'Zenith Health HMO' },
    registeredOn: '04 Sep 2025',
    allergies: ['Penicillin'],
    history:
      'No prior admission. Two uncomplicated upper respiratory infections treated in 2023.',
  },
  {
    id: 'p-2',
    name: 'Chinedu Okafor',
    sex: 'M',
    age: 58,
    mrn: 'MRN-447088',
    phone: '0806 221 7788',
    bloodGroup: 'B+',
    genotype: 'AS',
    carePlan: { kind: 'NHIS', label: 'NHIS' },
    registeredOn: '19 Feb 2025',
    allergies: [],
    history: 'Hypertension since 2021, controlled on amlodipine. Sickle cell trait.',
  },
  {
    id: 'p-3',
    name: 'Fatima Abdullahi',
    sex: 'F',
    age: 27,
    mrn: 'MRN-447203',
    phone: '0705 908 3311',
    bloodGroup: 'A+',
    genotype: 'AA',
    carePlan: { kind: 'HMO', label: 'Leadway Health HMO' },
    registeredOn: '11 Jan 2026',
    allergies: ['Sulfa drugs'],
    history: 'Asthma, intermittent. Uses a reliever inhaler. No hospital admissions.',
  },
  {
    id: 'p-4',
    name: 'Emeka Nwosu',
    sex: 'M',
    age: 7,
    mrn: 'MRN-447244',
    phone: '0813 440 2290',
    bloodGroup: 'O-',
    genotype: 'AA',
    carePlan: { kind: 'SELF', label: 'Self-paying' },
    registeredOn: '27 Feb 2026',
    allergies: [],
    history: 'Paediatric. Three-day fever. Immunisation current.',
  },
  {
    id: 'p-5',
    name: 'Bola Adeyemi',
    sex: 'F',
    age: 45,
    mrn: 'MRN-447010',
    phone: '0802 667 4433',
    bloodGroup: 'AB+',
    genotype: 'AA',
    carePlan: { kind: 'HMO', label: 'Total Health HMO' },
    registeredOn: '07 Sep 2024',
    allergies: [],
    history: 'Type 2 diabetes since 2019, last HbA1c 8.4%. Attends quarterly clinic.',
  },
  {
    id: 'p-6',
    name: 'Yusuf Musa',
    sex: 'M',
    age: 62,
    mrn: 'MRN-447176',
    phone: '0814 009 5566',
    bloodGroup: 'A-',
    genotype: 'AC',
    carePlan: { kind: 'STAFF_DISCOUNT', label: 'Staff Discount' },
    registeredOn: '22 Aug 2023',
    allergies: ['Aspirin'],
    history: 'Retired staff. Chronic kidney disease stage 2, under quarterly review.',
  },
  {
    id: 'p-7',
    name: 'Miracle Oladipo',
    sex: 'F',
    age: 24,
    mrn: 'MRN-447290',
    phone: '0812 345 6789',
    bloodGroup: 'B+',
    genotype: 'AA',
    carePlan: { kind: 'SELF', label: 'Self-paying' },
    registeredOn: '11 Jan 2026',
    allergies: [],
    history: 'Routine health checkup. Baseline haemoglobin and haematocrit check.',
  },
]

export const patientById: Record<string, Patient> = patients.reduce(
  (acc, patient) => ({ ...acc, [patient.id]: patient }),
  {} as Record<string, Patient>,
)

export const encounters: Encounter[] = [
  {
    id: 'e-1',
    identifier: 'ENC-2026-0142',
    patientId: 'p-1',
    visitType: 'OUTPATIENT',
    priority: 'URGENT',
    visitStatus: 'OPEN',
    openedAt: '12 Mar 2026 · 13:18',
    clinician: 'Dr. T. Adeyemi',
    department: 'General Outpatient',
    complaint: 'Acute right upper quadrant pain, 2 days',
    waitMins: 18,
    claimsStatus: 'PENDING',
    vitals: [
      { label: 'Blood Pressure (BP)', value: '128/84', unit: 'mmHg' },
      { label: 'Pulse Rate', value: '88', unit: 'bpm' },
      { label: 'Temperature', value: '37.4', unit: '°C' },
      { label: 'Respiratory Rate (RR)', value: '16', unit: 'breaths/min' },
      { label: 'SpO₂', value: '98', unit: '%' },
      { label: 'Weight', value: '68.0', unit: 'kg' },
      { label: 'Height', value: '165.0', unit: 'cm' },
    ],
    bmi: { value: '24.97', band: 'Normal' },
    notes: [
      {
        at: '12 Mar 2026 · 13:26',
        author: 'Nurse O. Bello',
        role: 'Triage Nurse',
        kind: 'TRIAGE',
        text: 'Walked in unreferred. Pain localised to the right hypochondrium, worse on deep inspiration. Afebrile on arrival, no vomiting. Triaged urgent on pain score.',
      },
      {
        at: '12 Mar 2026 · 13:52',
        author: 'Dr. T. Adeyemi',
        role: 'Consultant Physician',
        kind: 'CLINICAL_NOTE',
        text: 'Two-day history of right upper quadrant pain, worse after fatty meals. No fever, no jaundice, no dark urine. Soft abdomen, marked RHC tenderness, Murphy sign equivocal, no guarding.',
      },
    ],
    diagnoses: [
      { term: 'Acute cholecystitis, suspected', code: 'K81.9', type: 'PRIMARY', note: 'Awaiting ultrasound.' },
      { term: 'Abdominal pain, unspecified', code: 'R10.31', type: 'SECONDARY', note: 'Right upper quadrant.' },
    ],
    labOrders: [
      {
        id: 'lo-1',
        reportId: 'LAB-044871',
        testName: 'Liver Function Tests',
        testCode: 'LFT',
        requestedBy: 'Dr. T. Adeyemi',
        requestedAt: '12 Mar 2026 · 13:58',
        status: 'COMPLETED',
        paid: true,
        collectedBy: 'Nurse O. Bello',
        reviewedBy: 'Dr. T. Adeyemi',
        releasedAt: '12 Mar 2026 · 14:02',
        technician: 'K. Adeleke, MLS',
        technicianRole: 'LAB_TECH',
        verifiedAt: '12/3/2026',
        interpretation: 'Mildly elevated transaminases (ALT 62 U/L) and inflammatory markers (CRP 24.6 mg/L). Correlates with suspected acute cholecystitis. Bilirubin normal.',
        panels: [
          {
            id: 'haematology',
            title: 'Haematology',
            rows: [
              { analyte: 'WBC', value: '11.8', range: '4.0–11.0', unit: '10⁹/L', flag: 'H' },
              { analyte: 'Haemoglobin', value: '13.4', range: '12.0–15.5', unit: 'g/dL', flag: null },
              { analyte: 'Platelets', value: '286', range: '150–450', unit: '10⁹/L', flag: null },
            ],
          },
          {
            id: 'clinical-chemistry',
            title: 'Clinical chemistry',
            rows: [
              { analyte: 'CRP', value: '24.6', range: '< 5.0', unit: 'mg/L', flag: 'H' },
              { analyte: 'Creatinine', value: '0.92', range: '0.60–1.20', unit: 'mg/dL', flag: null },
              { analyte: 'ALT', value: '62', range: '7–56', unit: 'U/L', flag: 'H' },
              { analyte: 'Total bilirubin', value: '9.1', range: '3.4–20.5', unit: 'mg/dL', flag: null },
            ],
          },
          {
            id: 'microbiology',
            title: 'Microbiology',
            rows: [
              { analyte: 'Urine PCR', value: '—', range: 'in progress', unit: '—', flag: null },
            ],
          },
        ],
      },
      {
        id: 'lo-2',
        reportId: 'LAB-044872',
        testName: 'Full Blood Count',
        testCode: 'FBC',
        requestedBy: 'Dr. T. Adeyemi',
        requestedAt: '12 Mar 2026 · 13:58',
        status: 'IN_PROGRESS',
        paid: true,
        collectedBy: 'Nurse O. Bello',
      },
      {
        id: 'lo-7',
        reportId: 'LAB-044873',
        testName: 'Urinalysis',
        testCode: 'UA',
        requestedBy: 'Dr. T. Adeyemi',
        requestedAt: '12 Mar 2026 · 14:02',
        status: 'ORDERED',
        paid: false,
      },
    ],
    imagingOrders: [
      {
        id: 'ro-1',
        reference: 'RO-0209',
        study: 'Abdominal Ultrasound',
        code: 'USS-ABD',
        requestedAt: '12 Mar 2026 · 14:01',
        status: 'ORDERED',
        paid: false,
      },
      {
        id: 'ro-2',
        reference: 'RO-0208',
        study: 'Chest X-Ray PA',
        code: 'CXR-PA',
        requestedAt: '12 Mar 2026 · 14:01',
        status: 'ORDERED',
        paid: true,
      },
    ],
    prescriptions: [
      { drug: 'Ceftriaxone', dose: '1 g', frequency: 'BD', duration: '5 days', route: 'IV', dispensed: true },
      { drug: 'Metronidazole', dose: '400 mg', frequency: 'TDS', duration: '5 days', route: 'PO', dispensed: true },
      { drug: 'Paracetamol', dose: '1 g', frequency: 'TDS', duration: 'PRN', route: 'PO', dispensed: false },
    ],
  },
  {
    id: 'e-2',
    identifier: 'ENC-2026-0141',
    patientId: 'p-2',
    visitType: 'OUTPATIENT',
    priority: 'NORMAL',
    visitStatus: 'OPEN',
    openedAt: '12 Mar 2026 · 12:40',
    clinician: 'Dr. T. Adeyemi',
    department: 'General Outpatient',
    complaint: 'Routine blood pressure review',
    waitMins: 34,
    claimsStatus: 'APPROVED',
    vitals: [
      { label: 'Blood Pressure (BP)', value: '148/92', unit: 'mmHg', flag: 'H' },
      { label: 'Pulse Rate', value: '76', unit: 'bpm' },
      { label: 'Temperature', value: '36.8', unit: '°C' },
      { label: 'Respiratory Rate (RR)', value: '15', unit: 'breaths/min' },
      { label: 'SpO₂', value: '97', unit: '%' },
      { label: 'Weight', value: '84.0', unit: 'kg' },
      { label: 'Height', value: '172.0', unit: 'cm' },
    ],
    bmi: { value: '28.40', band: 'Overweight' },
    notes: [
      {
        at: '12 Mar 2026 · 13:10',
        author: 'Dr. T. Adeyemi',
        role: 'Consultant Physician',
        kind: 'CLINICAL_NOTE',
        text: 'Quarterly hypertension review. Adherent to amlodipine 10 mg. Occasional early-morning headache. No chest pain, no visual disturbance, no pedal swelling.',
      },
    ],
    diagnoses: [
      { term: 'Essential hypertension', code: 'I10', type: 'PRIMARY', note: 'Stage 2, uncontrolled.' },
      { term: 'Obesity', code: 'E66.9', type: 'SECONDARY', note: 'BMI 28.4.' },
    ],
    labOrders: [
      {
        id: 'lo-3',
        reportId: 'LAB-044860',
        testName: 'Renal Function',
        testCode: 'RFT',
        requestedBy: 'Dr. T. Adeyemi',
        requestedAt: '12 Mar 2026 · 12:45',
        status: 'COMPLETED',
        paid: true,
        collectedBy: 'Nurse F. Bello',
        reviewedBy: 'Dr. T. Adeyemi',
        releasedAt: '12 Mar 2026 · 13:22',
        panels: [
          {
            id: 'clinical-chemistry',
            title: 'Clinical chemistry',
            rows: [
              { analyte: 'Sodium', value: '139', range: '135–145', unit: 'mmol/L', flag: null },
              { analyte: 'Potassium', value: '4.4', range: '3.5–5.1', unit: 'mmol/L', flag: null },
              { analyte: 'Creatinine', value: '1.04', range: '0.60–1.20', unit: 'mg/dL', flag: null },
              { analyte: 'Urea', value: '5.8', range: '2.5–7.1', unit: 'mg/dL', flag: null },
            ],
          },
        ],
      },
    ],
    imagingOrders: [
      {
        id: 'ro-4',
        reference: 'RO-0207',
        study: 'Chest X-Ray PA',
        code: 'CXR-PA',
        requestedAt: '12 Mar 2026 · 12:47',
        status: 'COMPLETED',
        paid: true,
        radiologist: 'Dr. A. Aduma',
        completedAt: '12 Mar 2026 · 13:26',
        report:
          'Lungs clear. Cardiothoracic ratio within normal limits. No focal consolidation, effusion or pneumothorax. Bony thorax intact. Impression: normal chest radiograph.',
      },
    ],
    prescriptions: [
      { drug: 'Amlodipine', dose: '10 mg', frequency: 'OD', duration: '30 days', route: 'PO', dispensed: true },
      { drug: 'Amlodipine', dose: '5 mg', frequency: 'OD', duration: '30 days', route: 'PO', dispensed: false },
    ],
  },
  {
    id: 'e-3',
    identifier: 'ENC-2026-0140',
    patientId: 'p-3',
    visitType: 'OUTPATIENT',
    priority: 'NORMAL',
    visitStatus: 'OPEN',
    openedAt: '12 Mar 2026 · 11:55',
    clinician: 'Dr. T. Adeyemi',
    department: 'General Outpatient',
    complaint: 'Wheeze and shortness of breath, 2 days',
    waitMins: 51,
    claimsStatus: 'QUERY',
    vitals: [
      { label: 'Blood Pressure (BP)', value: '118/76', unit: 'mmHg' },
      { label: 'Pulse Rate', value: '104', unit: 'bpm', flag: 'H' },
      { label: 'Temperature', value: '37.1', unit: '°C' },
      { label: 'Respiratory Rate (RR)', value: '22', unit: 'breaths/min', flag: 'H' },
      { label: 'SpO₂', value: '94', unit: '%', flag: 'L' },
      { label: 'Weight', value: '61.0', unit: 'kg' },
      { label: 'Height', value: '160.0', unit: 'cm' },
    ],
    bmi: { value: '23.83', band: 'Normal' },
    notes: [
      {
        at: '12 Mar 2026 · 12:35',
        author: 'Dr. T. Adeyemi',
        role: 'Consultant Physician',
        kind: 'CLINICAL_NOTE',
        text: 'Known asthmatic. Two nights of wheeze, worse on exertion, partially relieved by reliever inhaler. Speaking in full sentences. No fever. Chest auscultation: bilateral expiratory wheeze.',
      },
    ],
    diagnoses: [
      { term: 'Asthma, unspecified', code: 'J45.9', type: 'PRIMARY', note: 'Acute exacerbation.' },
    ],
    labOrders: [
      {
        id: 'lo-4',
        reportId: 'LAB-044855',
        testName: 'Full Blood Count',
        testCode: 'FBC',
        requestedBy: 'Dr. T. Adeyemi',
        requestedAt: '12 Mar 2026 · 12:40',
        status: 'COMPLETED',
        paid: true,
        collectedBy: 'Nurse O. Bello',
        reviewedBy: 'Dr. T. Adeyemi',
        releasedAt: '12 Mar 2026 · 13:05',
        panels: [
          {
            id: 'clinical-chemistry',
            title: 'Clinical chemistry',
            rows: [
              { analyte: 'Neutrophils', value: '4.2', range: '2.0–7.5', unit: '10⁹/L', flag: null },
              { analyte: 'Eosinophils', value: '0.9', range: '0.0–0.5', unit: '10⁹/L', flag: 'H' },
            ],
          },
        ],
      },
    ],
    imagingOrders: [
      {
        id: 'ro-3',
        reference: 'RO-0206',
        study: 'Chest X-Ray PA',
        code: 'CXR-PA',
        requestedAt: '12 Mar 2026 · 12:42',
        status: 'IN_PROGRESS',
        paid: true,
        radiologist: 'Dr. A. Aduma',
      },
    ],
    prescriptions: [
      { drug: 'Salbutamol', dose: '2 puffs', frequency: 'BD', duration: '7 days', route: 'INH', dispensed: true },
      { drug: 'Prednisolone', dose: '40 mg', frequency: 'OD', duration: '5 days', route: 'PO', dispensed: false },
    ],
  },
  {
    id: 'e-4',
    identifier: 'ENC-2026-0139',
    patientId: 'p-4',
    visitType: 'EMERGENCY',
    priority: 'EMERGENCY',
    visitStatus: 'PENDING_ADMISSION',
    openedAt: '12 Mar 2026 · 11:20',
    clinician: 'Dr. T. Adeyemi',
    department: 'Emergency',
    complaint: 'Three-day fever with vomiting',
    waitMins: 6,
    claimsStatus: 'PENDING',
    vitals: [
      { label: 'Blood Pressure (BP)', value: '102/68', unit: 'mmHg' },
      { label: 'Pulse Rate', value: '124', unit: 'bpm', flag: 'H' },
      { label: 'Temperature', value: '39.2', unit: '°C', flag: 'H' },
      { label: 'Respiratory Rate (RR)', value: '28', unit: 'breaths/min', flag: 'H' },
      { label: 'SpO₂', value: '96', unit: '%' },
      { label: 'Weight', value: '22.0', unit: 'kg' },
      { label: 'Height', value: '118.0', unit: 'cm' },
    ],
    bmi: { value: '15.80', band: 'Underweight' },
    notes: [
      {
        at: '12 Mar 2026 · 11:34',
        author: 'Dr. T. Adeyemi',
        role: 'Consultant Physician',
        kind: 'TRIAGE',
        text: 'Dehydrated child, drowsy but rousable. Warm to touch. Neck supple, no rash. Given oral rehydration, kept nil by mouth pending review.',
      },
    ],
    diagnoses: [
      { term: 'Fever, unspecified', code: 'R50.9', type: 'PRIMARY', note: 'Awaiting malaria result.' },
      { term: 'Dehydration', code: 'E86.0', type: 'SECONDARY', note: 'Mild to moderate.' },
    ],
    labOrders: [
      {
        id: 'lo-5',
        reportId: 'LAB-044851',
        testName: 'Malaria Parasite (M.P.)',
        testCode: 'MP',
        requestedBy: 'Dr. T. Adeyemi',
        requestedAt: '12 Mar 2026 · 11:40',
        status: 'IN_PROGRESS',
        paid: true,
        collectedBy: 'Nurse O. Bello',
      },
    ],
    imagingOrders: [],
    prescriptions: [
      { drug: 'Paracetamol', dose: '250 mg', frequency: 'TDS', duration: '3 days', route: 'PO', dispensed: true },
      { drug: 'ORS', dose: '200 ml', frequency: 'TDS', duration: '2 days', route: 'PO', dispensed: true },
    ],
  },
  {
    id: 'e-5',
    identifier: 'ENC-2026-0138',
    patientId: 'p-5',
    visitType: 'OUTPATIENT',
    priority: 'NORMAL',
    visitStatus: 'PENDING_DISCHARGE',
    openedAt: '12 Mar 2026 · 09:05',
    clinician: 'Dr. T. Adeyemi',
    department: 'General Outpatient',
    complaint: 'Diabetes quarterly clinic',
    waitMins: 0,
    claimsStatus: 'APPROVED',
    vitals: [
      { label: 'Blood Pressure (BP)', value: '132/84', unit: 'mmHg' },
      { label: 'Pulse Rate', value: '82', unit: 'bpm' },
      { label: 'Temperature', value: '36.6', unit: '°C' },
      { label: 'Respiratory Rate (RR)', value: '16', unit: 'breaths/min' },
      { label: 'SpO₂', value: '98', unit: '%' },
      { label: 'Weight', value: '78.0', unit: 'kg' },
      { label: 'Height', value: '162.0', unit: 'cm' },
    ],
    bmi: { value: '29.71', band: 'Overweight' },
    notes: [
      {
        at: '12 Mar 2026 · 09:40',
        author: 'Dr. T. Adeyemi',
        role: 'Consultant Physician',
        kind: 'CLINICAL_NOTE',
        text: 'Quarterly review. Reports good adherence. No hypoglycaemic episodes. Foot inspection intact, no ulcers. Metformin dose increased pending repeat HbA1c.',
      },
    ],
    diagnoses: [
      { term: 'Type 2 diabetes mellitus', code: 'E11.9', type: 'PRIMARY', note: 'Suboptimal control.' },
      { term: 'Overweight', code: 'E66.9', type: 'SECONDARY', note: 'BMI 29.7.' },
    ],
    labOrders: [
      {
        id: 'lo-6',
        reportId: 'LAB-044790',
        testName: 'HbA1c',
        testCode: 'HBA1C',
        requestedBy: 'Dr. T. Adeyemi',
        requestedAt: '12 Mar 2026 · 09:10',
        status: 'COMPLETED',
        paid: true,
        collectedBy: 'Nurse F. Bello',
        reviewedBy: 'Dr. T. Adeyemi',
        releasedAt: '12 Mar 2026 · 10:02',
        panels: [
          {
            id: 'clinical-chemistry',
            title: 'Clinical chemistry',
            rows: [
              { analyte: 'HbA1c', value: '8.4', range: '4.0–7.0', unit: '%', flag: 'H' },
              { analyte: 'Fasting glucose', value: '9.2', range: '3.9–6.1', unit: 'mmol/L', flag: 'H' },
              { analyte: 'Creatinine', value: '0.88', range: '0.60–1.20', unit: 'mg/dL', flag: null },
            ],
          },
        ],
      },
    ],
    imagingOrders: [
      {
        id: 'ro-5',
        reference: 'RO-0199',
        study: 'Abdominal Ultrasound',
        code: 'USS-ABD',
        requestedAt: '12 Mar 2026 · 09:12',
        status: 'COMPLETED',
        paid: true,
        radiologist: 'Dr. A. Adeyinka',
        completedAt: '12 Mar 2026 · 10:15',
        report:
          'Liver, gallbladder, biliary tree, pancreas, kidneys and spleen are unremarkable. No free intraperitoneal fluid. Impression: normal abdominal ultrasound.',
      },
    ],
    prescriptions: [
      { drug: 'Metformin', dose: '1 g', frequency: 'BD', duration: '90 days', route: 'PO', dispensed: true },
      { drug: 'Amlodipine', dose: '5 mg', frequency: 'OD', duration: '90 days', route: 'PO', dispensed: true },
    ],
  },
  {
    id: 'e-7',
    identifier: 'ENC-2026-0869',
    patientId: 'p-7',
    visitType: 'OUTPATIENT',
    priority: 'NORMAL',
    visitStatus: 'CLOSED',
    openedAt: '11 Jan 2026 · 10:00',
    clinician: 'Dr. A. Balogun',
    department: 'Haematology Clinic',
    complaint: 'Routine wellness blood check',
    waitMins: 0,
    claimsStatus: 'APPROVED',
    vitals: [
      { label: 'Blood Pressure (BP)', value: '116/74', unit: 'mmHg' },
      { label: 'Pulse Rate', value: '72', unit: 'bpm' },
      { label: 'Temperature', value: '36.6', unit: '°C' },
      { label: 'SpO₂', value: '99', unit: '%' },
      { label: 'Weight', value: '56.0', unit: 'kg' },
      { label: 'Height', value: '161.0', unit: 'cm' },
    ],
    bmi: { value: '21.60', band: 'Normal' },
    notes: [
      {
        at: '11 Jan 2026 · 10:10',
        author: 'Dr. A. Balogun',
        role: 'Consultant Physician',
        kind: 'CLINICAL_NOTE',
        text: 'Routine health checkup. Ordered Packed Cell Volume (PCV) baseline.',
      },
    ],
    diagnoses: [
      { term: 'General medical examination', code: 'Z00.0', type: 'PRIMARY', note: 'Normal check.' },
    ],
    labOrders: [
      {
        id: 'lo-pcv',
        reportId: 'LAB-0869',
        testName: 'Packed Cell Volume',
        testCode: 'PCV',
        requestedBy: 'Dr. A. Balogun',
        requestedAt: '11 Jan 2026 · 10:15',
        status: 'COMPLETED',
        paid: true,
        collectedBy: 'Nurse O. Bello',
        reviewedBy: 'Dr. A. Balogun',
        releasedAt: '11 Jan 2026 · 11:30',
        technician: 'K. Adeleke, MLS',
        technicianRole: 'LAB_TECH',
        verifiedAt: '11/1/2026',
        interpretation: 'PCV 38% is within normal reference limits for adult female (36-48%).',
        panels: [
          {
            id: 'haematology',
            title: 'Haematology',
            rows: [
              { analyte: 'PCV', value: '38', range: '36-48', unit: '%', flag: null },
            ],
          },
        ],
      },
    ],
    imagingOrders: [],
    prescriptions: [],
  },
]

export const encounterById: Record<string, Encounter> = encounters.reduce(
  (acc, encounter) => ({ ...acc, [encounter.id]: encounter }),
  {} as Record<string, Encounter>,
)

export const invoices: Invoice[] = [
  {
    id: 'INV-2026-3390',
    patientId: 'p-1',
    encounterId: 'e-1',
    payer: 'Zenith Health HMO',
    status: 'PARTIAL',
    claimStatus: 'SUBMITTED',
    items: [
      { label: 'Consultation', amount: 15000 },
      { label: 'Full Blood Count', amount: 8000 },
      { label: 'Liver Function Tests', amount: 12000 },
      { label: 'C-Reactive Protein', amount: 9500 },
      { label: 'Abdominal Ultrasound', amount: 18000 },
    ],
  },
  {
    id: 'INV-2026-3388',
    patientId: 'p-2',
    encounterId: 'e-2',
    payer: 'NHIS',
    status: 'PAID',
    claimStatus: 'APPROVED',
    items: [
      { label: 'Consultation', amount: 15000 },
      { label: 'Renal Function', amount: 11000 },
    ],
  },
  {
    id: 'INV-2026-3385',
    patientId: 'p-3',
    encounterId: 'e-3',
    payer: 'Leadway Health HMO',
    status: 'UNPAID',
    claimStatus: 'QUERY',
    items: [
      { label: 'Consultation', amount: 15000 },
      { label: 'Chest X-Ray PA', amount: 12000 },
      { label: 'Salbutamol inhaler', amount: 9500 },
    ],
  },
  {
    id: 'INV-2026-3381',
    patientId: 'p-4',
    encounterId: 'e-4',
    payer: 'Self-paying',
    status: 'UNPAID',
    claimStatus: 'NONE',
    items: [
      { label: 'Emergency consultation', amount: 20000 },
      { label: 'Malaria parasite test', amount: 4000 },
      { label: 'Paediatric observation', amount: 25000 },
    ],
  },
  {
    id: 'INV-2026-3374',
    patientId: 'p-5',
    encounterId: 'e-5',
    payer: 'Total Health HMO',
    status: 'PAID',
    claimStatus: 'APPROVED',
    items: [
      { label: 'Consultation', amount: 15000 },
      { label: 'HbA1c', amount: 14000 },
      { label: 'Fasting blood glucose', amount: 5000 },
    ],
  },
]

export const clinicalActivity = [
  { id: 'a-1', label: 'LAB RESULT', at: '14:02', patient: 'Amara Okonkwo', actor: 'Dr. T. Adeyemi', encounterId: 'e-1' },
  { id: 'a-2', label: 'LAB ORDER', at: '13:18', patient: 'Chinedu Okafor', actor: 'Nurse B. Okonkwo', encounterId: 'e-2' },
  { id: 'a-3', label: 'RADIOLOGY ORDER', at: '12:40', patient: 'Fatima Abdullahi', actor: 'Dr. T. Adeyemi', encounterId: 'e-3' },
  { id: 'a-4', label: 'CLINICAL NOTE', at: '11:55', patient: 'Amara Okonkwo', actor: 'Dr. T. Adeyemi', encounterId: 'e-1' },
  { id: 'a-5', label: 'VITAL SIGNS', at: '11:02', patient: 'Chinedu Okafor', actor: 'Nurse B. Okonkwo', encounterId: 'e-2' },
]

export const notifications: DemoNotification[] = [
  {
    id: 'n-1',
    module: 'Laboratory',
    title: 'LAB-044871 released',
    detail: '3 values flagged out of reference range on ENC-2026-0142.',
    at: '12 Mar 2026 · 14:02',
    unread: true,
    screen: 'encounter',
    encounterId: 'e-1',
  },
  {
    id: 'n-2',
    module: 'Claims',
    title: 'Query raised by Leadway Health HMO',
    detail: 'INV-2026-3385 needs a corrected encounter diagnosis code.',
    at: '12 Mar 2026 · 13:48',
    unread: true,
    screen: 'billing',
  },
  {
    id: 'n-3',
    module: 'Pharmacy',
    title: '2 items awaiting dispensing',
    detail: 'Salbutamol and prednisolone on ENC-2026-0140.',
    at: '12 Mar 2026 · 12:44',
    unread: true,
    screen: 'pharmacy',
  },
  {
    id: 'n-4',
    module: 'Radiology',
    title: 'Ultrasound request received',
    detail: 'Abdominal Ultrasound on ENC-2026-0142, booked for 14:30.',
    at: '12 Mar 2026 · 12:16',
    unread: false,
    screen: 'radiology',
  },
  {
    id: 'n-5',
    module: 'Billing',
    title: 'Admission pending settlement',
    detail: 'ENC-2026-0139 cannot be discharged until INV-2026-3381 clears.',
    at: '12 Mar 2026 · 11:58',
    unread: false,
    screen: 'billing',
  },
]

export const auditTrail = [
  { at: '12 Mar 2026 · 14:02', user: 'Dr. T. Adeyemi', action: 'RELEASE_RESULTS', subject: 'LAB-044871', ip: '10.40.2.18' },
  { at: '12 Mar 2026 · 13:58', user: 'Dr. T. Adeyemi', action: 'CREATE_LAB_ORDER', subject: 'LAB-044871', ip: '10.40.2.18' },
  { at: '12 Mar 2026 · 13:52', user: 'Dr. T. Adeyemi', action: 'UPDATE_ENCOUNTER', subject: 'ENC-2026-0142', ip: '10.40.2.18' },
  { at: '12 Mar 2026 · 13:48', user: 'claims-worker', action: 'SUBMIT_CLAIM', subject: 'INV-2026-3385', ip: '10.40.2.44' },
  { at: '12 Mar 2026 · 13:31', user: 'Nurse O. Bello', action: 'RECORD_VITALS', subject: 'ENC-2026-0142', ip: '10.40.3.9' },
  { at: '12 Mar 2026 · 13:18', user: 'Reception', action: 'OPEN_ENCOUNTER', subject: 'ENC-2026-0142', ip: '10.40.4.2' },
  { at: '12 Mar 2026 · 13:05', user: 'Dr. T. Adeyemi', action: 'RELEASE_RESULTS', subject: 'LAB-044855', ip: '10.40.2.18' },
  { at: '12 Mar 2026 · 12:40', user: 'Reception', action: 'VIEW_PATIENT', subject: 'MRN-447088', ip: '10.40.4.2' },
] as const

export const naira = (amount: number) =>
  `₦${amount.toLocaleString('en-NG', { maximumFractionDigits: 0 })}`





