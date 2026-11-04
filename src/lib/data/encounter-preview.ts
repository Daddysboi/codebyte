/**
 * Fixture for the encounter screen rendered inside the marketing hero.
 *
 * Structure, labels, ordering and states mirror the CodeByte EMR encounter
 * detail route (DashboardSidebar, EncounterHeader, EncounterLifecycleTracker,
 * ClinicalTimeline, EncounterTabContent, VitalsTabularView) so the hero
 * depicts the shipped product instead of an idealised version of it.
 * Every VALUE is synthetic — no record from a real facility may appear in this
 * file (AGENTS.md rule 8, NDPA 2023).
 */

export type PreviewTone =
  | 'emerald'
  | 'amber'
  | 'blue'
  | 'violet'
  | 'indigo'
  | 'red'
  | 'rose'
  | 'slate'

export type PreviewNavChild = {
  label: string
  icon: string
  active?: boolean
  screen?: string
}

export type PreviewNavItem = {
  label: string
  icon: string
  active?: boolean
  open?: boolean
  screen?: string
  children?: PreviewNavChild[]
}

export type LifecycleStepState = 'done' | 'active' | 'todo'
export type LifecycleStep = { label: string; caption: string; state: LifecycleStepState }

export type StatusBadge = { label: string; tone: PreviewTone; pulse?: boolean }
export type ActionButton = { label: string; icon: string; tone: PreviewTone }

export type ActivityStatus = 'COMPLETED' | 'IN_PROGRESS' | 'PENDING'
export type Activity = {
  title: string
  detail: string
  time: string
  status: ActivityStatus
  icon: string
}
export type ActivityGroup = { label: string; items: Activity[] }

export type EncounterTab = {
  label: string
  icon: string
  active?: boolean
  locked?: boolean
  indicator?: 'in-progress' | 'pending' | 'completed'
  count?: number
}

export type VitalsReading = { at: string; by: string }

export type VitalsRow = {
  label: string
  kind: 'bp' | 'number'
  /** Newest reading first. The frame compares each entry with the one after it to colour the trend. */
  numbers: number[]
  /** Diastolic half, index-aligned with `numbers`. Only read when kind is 'bp'. */
  diastolic?: number[]
  decimals?: number
}

export type VitalsNote = { at: string; text: string }
export type VitalsSummaryStat = { label: string; value: string; tone: PreviewTone }

export const previewFacility = {
  name: 'Meridian General',
  sub: 'Ikeja, Lagos',
}

export const previewUser = {
  name: 'Dr. T. Adeyemi',
  role: 'Consultant Physician',
  initials: 'TA',
}

export const previewNav: PreviewNavItem[] = [
  { label: 'Hospital Dashboard', icon: 'LayoutDashboard', screen: 'dashboard' },
  {
    label: 'Patient Management',
    icon: 'UserPlus',
    open: true,
    children: [
      { label: 'Registration', icon: 'UserPlus', screen: 'registration' },
      { label: 'Appointments', icon: 'Calendar', screen: 'appointments' },
      { label: 'Encounters', icon: 'FileText', active: true, screen: 'encounters' },
    ],
  },
  {
    label: 'Clinical Services',
    icon: 'Package',
    open: true,
    children: [
      { label: 'Pharmacy', icon: 'Pill', screen: 'pharmacy' },
      { label: 'Laboratory', icon: 'TestTube', screen: 'laboratory' },
      { label: 'Radiology', icon: 'Activity', screen: 'radiology' },
    ],
  },
  {
    label: 'Supply Chain',
    icon: 'Truck',
    children: [
      { label: 'Inventory', icon: 'Package', screen: 'outside-preview' },
      { label: 'Store', icon: 'Warehouse', screen: 'outside-preview' },
      { label: 'Requisitions', icon: 'FileText', screen: 'outside-preview' },
      { label: 'Procurements', icon: 'Truck', screen: 'outside-preview' },
      { label: 'Suppliers', icon: 'Building2', screen: 'outside-preview' },
    ],
  },
  {
    label: 'Facility Management',
    icon: 'Building2',
    children: [
      { label: 'Wards', icon: 'Building2', screen: 'outside-preview' },
      { label: 'Beds', icon: 'Bed', screen: 'outside-preview' },
    ],
  },
  {
    label: 'Human Resources',
    icon: 'Users',
    children: [
      { label: 'Employees', icon: 'Users', screen: 'outside-preview' },
      { label: 'Leave Types', icon: 'Table', screen: 'outside-preview' },
      { label: 'Payroll', icon: 'Wallet', screen: 'outside-preview' },
      { label: 'Recruitment', icon: 'UserPlus', screen: 'outside-preview' },
    ],
  },
  {
    label: 'Finance',
    icon: 'FaNairaSign',
    children: [
      { label: 'Billing', icon: 'FaNairaSign', screen: 'billing' },
      { label: 'Accounting', icon: 'Wallet', screen: 'outside-preview' },
      { label: 'Service Fees', icon: 'CreditCard', screen: 'outside-preview' },
      { label: 'HMO Management', icon: 'Shield', screen: 'outside-preview' },
      { label: 'Care Plans', icon: 'FileText', screen: 'outside-preview' },
    ],
  },
  {
    label: 'Administration',
    icon: 'Shield',
    children: [
      { label: 'Settings', icon: 'Settings', screen: 'outside-preview' },
      { label: 'Approvals', icon: 'FileBadge', screen: 'outside-preview' },
      { label: 'Audit trail', icon: 'FileText', screen: 'audit' },
    ],
  },
  { label: 'My Profile', icon: 'User', screen: 'outside-preview' },
  { label: 'AI Agent', icon: 'Sparkles', screen: 'outside-preview' },
]

export const previewPatient = {
  name: 'Amara Okonkwo',
  mrn: 'MRN-447129',
  photo: '/amara.jpg',
  carePlan: 'Zenith Health HMO',
  carePlanTone: 'emerald' as PreviewTone,
  age: '34Y',
  gender: 'F',
  admission: 'Mar 12, 13:18',
}

export const previewLifecycle: LifecycleStep[] = [
  { label: 'Reception', caption: 'Patient Registered', state: 'done' },
  { label: 'Triage', caption: 'Vitals Recorded', state: 'done' },
  { label: 'Clinical', caption: 'Active Consultation', state: 'active' },
  { label: 'Ready', caption: 'Tasks Completed', state: 'todo' },
  { label: 'Closed', caption: 'Visit Finalized', state: 'todo' },
]

export const previewBadges: StatusBadge[] = [
  { label: 'Open', tone: 'emerald' },
  { label: 'Outpatient', tone: 'blue' },
  { label: 'Regular', tone: 'slate' },
  { label: 'Insurer Pending', tone: 'amber', pulse: true },
]

export const previewActions: ActionButton[] = [
  { label: 'Admit/Monitor', icon: 'BedDouble', tone: 'indigo' },
  { label: 'E-Consult', icon: 'Video', tone: 'violet' },
  { label: 'Close Visit', icon: 'LogOut', tone: 'blue' },
]

export const previewActivities: ActivityGroup[] = [
  {
    label: 'Today',
    items: [
      {
        title: 'Initial consultation recorded',
        detail: 'Right hypochondrial tenderness, Murphy sign equivocal',
        time: '1:05 pm',
        status: 'COMPLETED',
        icon: 'UserCheck',
      },
      {
        title: 'Abdominal ultrasound ordered',
        detail: 'Booked for 2:30 pm, radiology',
        time: '1:22 pm',
        status: 'IN_PROGRESS',
        icon: 'ScanLine',
      },
      {
        title: 'Full blood count sample collected',
        detail: 'LAB-044871 awaiting review',
        time: '1:24 pm',
        status: 'PENDING',
        icon: 'FlaskConical',
      },
      {
        title: 'Metronidazole 400 mg dispensed',
        detail: '5 days, oral, three times daily',
        time: '1:31 pm',
        status: 'COMPLETED',
        icon: 'Pill',
      },
      {
        title: 'Care authorization pending',
        detail: 'Awaiting Zenith Health HMO decision',
        time: '1:26 pm',
        status: 'PENDING',
        icon: 'ShieldCheck',
      },
    ],
  },
  {
    label: 'Yesterday',
    items: [
      {
        title: 'Appointment booked',
        detail: 'General outpatient, 20 minute slot',
        time: '4:12 pm',
        status: 'COMPLETED',
        icon: 'Calendar',
      },
      {
        title: 'HMO eligibility verified',
        detail: 'Zenith Health HMO, plan active',
        time: '4:14 pm',
        status: 'COMPLETED',
        icon: 'ShieldCheck',
      },
    ],
  },
]

export const previewActivitySummary = [
  { label: '1 active', tone: 'blue' as PreviewTone },
  { label: '2 pending', tone: 'slate' as PreviewTone },
  { label: '5 done', tone: 'emerald' as PreviewTone },
]

export const previewTabs: EncounterTab[] = [
  { label: 'Vitals', icon: 'Activity', active: true },
  { label: 'Notes', icon: 'FileText', indicator: 'completed', count: 2 },
  { label: 'Diagnosis', icon: 'Stethoscope', indicator: 'completed', count: 2 },
  { label: 'Labs', icon: 'TestTube', indicator: 'in-progress', count: 2 },
  { label: 'Radiology', icon: 'Camera', indicator: 'in-progress', count: 1 },
  { label: 'Optometry', icon: 'Eye' },
  { label: 'Medication', icon: 'Pill', indicator: 'completed', count: 3 },
  { label: 'Procedures', icon: 'Activity' },
  { label: 'Antenatal', icon: 'Baby', locked: true },
  { label: 'Delivery', icon: 'Activity' },
  { label: 'Death', icon: 'Skull' },
  { label: 'Certs', icon: 'FileBadge' },
  { label: 'Transport', icon: 'Truck' },
  { label: 'Docs', icon: 'Camera', count: 3 },
]

export const previewVitalsViews = [
  { label: 'Tabular', icon: 'Table', active: true },
  { label: 'Analysis', icon: 'BarChart3' },
  { label: 'Chronological', icon: 'LayoutGrid' },
]

export const previewVitalsSummary: VitalsSummaryStat[] = [
  { label: 'Records', value: '3', tone: 'blue' },
  { label: 'BP', value: '3', tone: 'rose' },
  { label: 'Temp', value: '3', tone: 'amber' },
  { label: 'Latest', value: '14:40', tone: 'emerald' },
]

export const previewVitalsReadings: VitalsReading[] = [
  { at: 'Mar 12, 14:40', by: 'Adeyemi' },
  { at: 'Mar 12, 13:31', by: 'Bello' },
  { at: 'Mar 12, 13:20', by: 'Reception' },
]

export const previewVitalsRows: VitalsRow[] = [
  {
    label: 'BP (mmHg)',
    kind: 'bp',
    numbers: [118, 128, 132],
    diastolic: [76, 84, 86],
  },
  { label: 'Heart Rate', kind: 'number', numbers: [88, 96, 92] },
  { label: 'Temperature', kind: 'number', numbers: [37.4, 38.6, 37.9], decimals: 1 },
  { label: 'SpO2', kind: 'number', numbers: [98, 97, 99] },
  { label: 'Resp Rate', kind: 'number', numbers: [16, 20, 18] },
  { label: 'Weight', kind: 'number', numbers: [68, 68, 68], decimals: 1 },
  { label: 'Height', kind: 'number', numbers: [165, 165, 165], decimals: 1 },
  { label: 'BMI', kind: 'number', numbers: [24.97, 25.14, 25.26], decimals: 2 },
]

export const previewVitalsNotes: VitalsNote[] = []
