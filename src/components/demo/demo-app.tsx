'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Activity,
  ArrowLeft,
  Bell,
  Calendar,
  ChevronDown,
  CreditCard,
  DollarSign,
  Eye,
  ExternalLink,
  FileText,
  LayoutDashboard,
  Menu,
  Pill,
  Shield,
  Stethoscope,
  TestTube,
  UserPlus,
  X,
  type LucideIcon,
} from 'lucide-react'
import {
  encounters,
  facility,
  notifications,
  patientById,
  patients,
  type ScreenId,
} from '@/lib/data/demo'
import { AppSidebar } from '@/components/emr/app-sidebar'
import { MessagingFab } from '@/components/encounter-frame'
import { MessagingChatbox } from '@/components/demo/screens/messaging-chatbox'
import { messagingUnread } from '@/lib/data/demo-messaging'
import { prod } from '@/components/demo/ui'
import {
  DashboardScreen,
  EncounterScreen,
  EncountersScreen,
  PatientScreen,
} from '@/components/demo/screens/clinical'
import { PatientsScreen } from '@/components/demo/screens/patients'
import { AppointmentsScreen } from '@/components/demo/screens/appointments'
import { PharmacyScreen } from '@/components/demo/screens/pharmacy'
import { InventoryScreen } from '@/components/demo/screens/inventory'
import { StoreScreen } from '@/components/demo/screens/store'
import { StoreDetailScreen } from '@/components/demo/screens/store-detail'
import { RequisitionsScreen } from '@/components/demo/screens/requisitions'
import { RequisitionCreateScreen } from '@/components/demo/screens/requisition-create'
import { ProcurementsScreen } from '@/components/demo/screens/procurements'
import { ProcurementDetailScreen } from '@/components/demo/screens/procurement-detail'
import { ProcurementCreateScreen } from '@/components/demo/screens/procurement-create'
import { SuppliersScreen } from '@/components/demo/screens/suppliers'
import { WardsScreen } from '@/components/demo/screens/wards'
import { BedsScreen } from '@/components/demo/screens/beds'
import { EmployeesScreen } from '@/components/demo/screens/employees'
import { EmployeeDetailScreen } from '@/components/demo/screens/employee-detail'
import { LeaveTypesScreen } from '@/components/demo/screens/leave-types'
import { PayrollScreen } from '@/components/demo/screens/payroll'
import { PayrollRunScreen } from '@/components/demo/screens/payroll-run'
import { RecruitmentScreen } from '@/components/demo/screens/recruitment'
import { BillingScreen } from '@/components/demo/screens/billing'
import { BillDetailScreen } from '@/components/demo/screens/bill-detail'
import { AccountingScreen } from '@/components/demo/screens/accounting'
import { ServiceFeesScreen } from '@/components/demo/screens/service-fees'
import { HmoManagementScreen } from '@/components/demo/screens/hmo-management'
import { CarePlansScreen } from '@/components/demo/screens/care-plans'
import { SettingsScreen } from '@/components/demo/screens/settings'
import { ApprovalsScreen } from '@/components/demo/screens/approvals'
import { AuditTrailScreen } from '@/components/demo/screens/audit-trail'
import { MyProfileScreen } from '@/components/demo/screens/my-profile'
import { AiAgentScreen } from '@/components/demo/screens/ai-agent'
import { payrollRuns } from '@/lib/data/demo-payroll'
import { storeItems } from '@/lib/data/demo-store'
import { LaboratoryScreen, RadiologyScreen } from '@/components/demo/screens/orders'
import { LabResultScreen } from '@/components/demo/screens/lab-result'
import {
  OutsidePreviewScreen,
  RegistrationScreen,
} from '@/components/demo/screens/modules'

type Route = { screen: ScreenId; id?: string; label?: string }

const TITLES: Record<ScreenId, string> = {
  dashboard: 'Hospital Dashboard',
  encounters: 'Encounters Management',
  encounter: 'Encounter',
  patients: 'Patients',
  patient: 'Patient',
  appointments: 'Appointments',
  laboratory: 'Laboratory Management',
  pharmacy: 'Pharmacy Management',
  inventory: 'Inventory Management',
  store: 'Store/Inventory Management',
  'store-detail': 'Store Item Details',
  requisitions: 'Requisitions',
  'requisition-create': 'Create Requisition',
  procurements: 'Procurement Management',
  'procurement-detail': 'Procurement Details',
  'procurement-create': 'Create New Procurement',
  suppliers: 'Supplier & Supply Management',
  wards: 'Ward Management',
  beds: 'Bed Management',
  radiology: 'Radiology Management',
  billing: 'Billing Management',
  accounting: 'Accounting Dashboard',
  'bill-detail': 'Bill Details',
  registration: 'Patient Management',
  employees: 'Employee Management',
  employee: 'Employee Details',
  'leave-types': 'Leave Type Management',
  payroll: 'Payroll Management',
  'payroll-run': 'Payroll Run Details',
  recruitment: 'Job Listing Management',
  audit: 'Audit Trail',
  'lab-result': 'Laboratory Report',
  'service-fees': 'Service Fee Management',
  'hmo-management': 'Claims & Revenue Hub',
  'care-plans': 'Payer & Insurance Setup',
  settings: 'Hospital Settings',
  approvals: 'Approval Workflow',
  'my-profile': 'My Profile',
  'ai-agent': 'AI Agent',
  'outside-preview': 'Module',
}

const SUBTITLES: Partial<Record<ScreenId, string>> = {
  dashboard: "Welcome back! Here's what's happening today.",
  registration: "Manage patient records",
  appointments: 'Manage patient schedules and appointment requests.',
  encounters: 'Manage patient encounters and clinical workflows.',
  laboratory: 'Monitor live orders and perform diagnostic tests.',
  'lab-result': 'Official verified diagnostic report and clinical parameters.',
  radiology: 'Track radiology orders, perform scans, and write clinical reports.',
  pharmacy:
    'Manage dispensing queue for prescriptions and hospital procedure materials.',
  inventory: 'Track central stock by batch and move it to the pharmacy.',
  store: 'Manage store items and track stock levels',
  'store-detail': 'Item record and transaction history',
  requisitions: 'Manage internal requests for hospital supplies.',
  'requisition-create': 'Initiate a new request for hospital supplies.',
  procurements: 'Manage the procurement process for drugs and supplies.',
  'procurement-detail': 'View procurement details and manage fulfillment status.',
  'procurement-create': 'Initiate a new procurement request for hospital supplies.',
  suppliers: 'Manage suppliers and supply records',
  wards: 'Manage hospital wards and bed assignments.',
  beds: 'Manage hospital beds and their assignments.',
  employees: 'Manage employee details, statuses, and actions.',
  employee: 'View employee profile and leave history',
  payroll: 'Process monthly staff salaries and benefits.',
  recruitment: 'Manage job openings, deadlines, and applications.',
  billing: 'View and manage all patient bills.',
  accounting: 'Financial overview and controls',
  'bill-detail': 'Manage payments for this bill.',
  'service-fees': 'Manage pricing and payer rules for all services.',
  'hmo-management':
    'Process insurance claims, track outstanding debt, and reconcile payments.',
  'care-plans':
    'Configure payer pricing rules, HMO providers, NHIS, and hospital discount policies.',
  settings: 'Manage hospital-wide configurations and executive operations.',
  approvals: 'Manage system-wide approval requests and audit trails.',
  audit: 'Monitor and review system activity across all modules.',
  'my-profile': 'View and update your professional profile and personal preferences.',
}

/* The shipped EMR's mobile dock, reduced to the screens /demo can actually show.
   `screens` is the group a dock item stands for rather than one route, so
   Appointments, which the rail files under Patient Management, not Encounters —
   still lights the Patients item instead of leaving the dock with nothing lit.
   Menu is last because it is not a destination: it opens the full drawer. */
const DOCK: {
  label: string
  target?: ScreenId
  screens: ScreenId[]
  icon: LucideIcon
}[] = [
  { label: 'Home', target: 'dashboard', screens: ['dashboard'], icon: LayoutDashboard },
  {
    label: 'Patients',
    target: 'registration',
    screens: ['registration', 'appointments'],
    icon: UserPlus,
  },
  {
    label: 'Encounters',
    target: 'encounters',
    screens: ['encounters', 'encounter'],
    icon: Stethoscope,
  },
  { label: 'Menu', screens: [], icon: Menu },
]

/* The preview is a fixture-backed state machine: every control below either
   changes what is on screen or says plainly that it is outside the preview.
   Nothing here writes anywhere, which is the honest claim for a static build. */

export default function DemoApp() {
  const [route, setRoute] = useState<Route>({ screen: 'dashboard' })
  const selectedPayrollRun = payrollRuns.find((entry) => entry.id === route.id) ?? payrollRuns[0]
  const screenTitle =
    route.screen === 'requisition-create' && route.id
      ? 'Clone Requisition'
      : route.screen === 'payroll-run'
        ? selectedPayrollRun.runTitle
        : TITLES[route.screen]
  const screenSubtitle =
    route.screen === 'requisition-create' && route.id
      ? 'Create a new requisition based on an existing one.'
      : route.screen === 'payroll-run'
        ? `Run status: ${selectedPayrollRun.status} · ${selectedPayrollRun.items.length} staff`
        : SUBTITLES[route.screen]
  const [readIds, setReadIds] = useState<string[]>(
    notifications.filter((item) => !item.unread).map((item) => item.id),
  )
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [navOpen, setNavOpen] = useState<string[]>([])
  const [bellOpen, setBellOpen] = useState(false)
  const [billingReconciliationOpen, setBillingReconciliationOpen] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [chatReadRooms, setChatReadRooms] = useState<string[]>([])
  const bellRef = useRef<HTMLDivElement>(null)
  const chatUnread = messagingUnread(chatReadRooms)

  const unread = notifications.filter((item) => !readIds.includes(item.id))

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (bellRef.current && !bellRef.current.contains(event.target as Node)) {
        setBellOpen(false)
      }
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setSidebarOpen(false)
      setBellOpen(false)
      setChatOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const nav = (screen: string, id?: string, label?: string) => {
    const target = screen as ScreenId
    setRoute({ screen: target, id, label })
    setSidebarOpen(false)
    setBellOpen(false)
    setBillingReconciliationOpen(false)
  }

  const screen = () => {
    switch (route.screen) {
      case 'dashboard':
        return <DashboardScreen nav={nav} />
      case 'encounters':
        return <EncountersScreen nav={nav} />
      case 'encounter': {
        const encounter = encounters.find((entry) => entry.id === route.id)
        return encounter ? (
          <EncounterScreen encounter={encounter} nav={nav} />
        ) : (
          <EncounterScreen encounter={encounters[0]} nav={nav} />
        )
      }
      case 'patients':
        return <PatientsScreen />
      case 'patient': {
        const patient = patientById[route.id ?? '']
        return patient ? (
          <PatientScreen patient={patient} nav={nav} />
        ) : (
          <PatientsScreen />
        )
      }
      case 'laboratory':
        return <LaboratoryScreen nav={nav} />
      case 'lab-result':
        return <LabResultScreen orderId={route.id} nav={nav} />
      case 'pharmacy':
        return <PharmacyScreen />
      case 'inventory':
        return <InventoryScreen />
      case 'store':
        return <StoreScreen nav={nav} />
      case 'store-detail': {
        const item = storeItems.find((entry) => entry.id === route.id)
        return item ? (
          <StoreDetailScreen item={item} nav={nav} />
        ) : (
          <StoreScreen nav={nav} />
        )
      }
      case 'requisitions':
        return <RequisitionsScreen nav={nav} />
      case 'requisition-create':
        return <RequisitionCreateScreen cloneId={route.id} nav={nav} />
      case 'procurements':
        return <ProcurementsScreen nav={nav} />
      case 'procurement-detail':
        return <ProcurementDetailScreen id={route.id} nav={nav} />
      case 'procurement-create':
        return <ProcurementCreateScreen nav={nav} />
      case 'suppliers':
        return <SuppliersScreen />
      case 'wards':
        return <WardsScreen />
      case 'beds':
        return <BedsScreen />
      case 'radiology':
        return <RadiologyScreen nav={nav} />
      case 'billing':
        return (
          <BillingScreen
            nav={nav}
            reconciliationOpen={billingReconciliationOpen}
            onReconciliationClose={() => setBillingReconciliationOpen(false)}
          />
        )
      case 'bill-detail':
        return <BillDetailScreen id={route.id} nav={nav} />
      case 'accounting':
        return <AccountingScreen />
      case 'service-fees':
        return <ServiceFeesScreen />
      case 'hmo-management':
        return <HmoManagementScreen />
      case 'care-plans':
        return <CarePlansScreen />
      case 'settings':
        return <SettingsScreen />
      case 'approvals':
        return <ApprovalsScreen />
      case 'my-profile':
        return <MyProfileScreen />
      case 'ai-agent':
        return <AiAgentScreen />
      case 'registration':
        return <RegistrationScreen />
      case 'employees':
        return <EmployeesScreen nav={nav} />
      case 'employee':
        return <EmployeeDetailScreen id={route.id} nav={nav} />
      case 'leave-types':
        return <LeaveTypesScreen />
      case 'payroll':
        return <PayrollScreen nav={nav} />
      case 'payroll-run':
        return <PayrollRunScreen id={route.id} nav={nav} />
      case 'recruitment':
        return <RecruitmentScreen />
      case 'appointments':
        return <AppointmentsScreen />
      case 'audit':
        return <AuditTrailScreen />
      default:
        return <OutsidePreviewScreen label={route.label ?? 'Module'} nav={nav} />
    }
  }

  return (
    <div className={`flex min-h-screen bg-gray-50 font-quicksand ${prod.font}`}>
      {/* The app chrome below used to carry the h1, but its text changes with
          every nav click, so the page's own heading mutated client-side. This is
          the static one; the chrome titles are plain text. */}
      <h1 className="sr-only">Click through CareByte by CodeByte</h1>

      <AppSidebar
        activeScreen={route.screen}
        openLabels={navOpen}
        persistentFrom="md"
        onNavigate={(screen) => nav(screen as ScreenId)}
        onToggle={(label) =>
          setNavOpen((prev) =>
            prev.includes(label)
              ? prev.filter((l) => l !== label)
              : [...prev, label],
          )
        }
      />

      {/* Mobile rail. The dock's Menu item is the only thing that opens it: the
          header has no hamburger, so a phone has one navigation mechanism. */}
      {sidebarOpen ? (
        <div className="fixed inset-0 z-[60] md:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setSidebarOpen(false)}
            className="absolute inset-0 bg-[#0f172a]/50"
          />
          
          <AppSidebar
            className="relative flex h-full w-[264px] shrink-0 flex-col"
            activeScreen={route.screen}
            openLabels={navOpen}
            onClose={() => setSidebarOpen(false)}
            onNavigate={(screen) => {
              setSidebarOpen(false)
              nav(screen as ScreenId)
            }}
            onToggle={(label) =>
              setNavOpen((prev) =>
                prev.includes(label)
                  ? prev.filter((l) => l !== label)
                  : [...prev, label],
              )
            }
          />
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex min-h-[56px] items-center justify-between gap-1 border-b border-gray-200 bg-white px-2 py-1 lg:h-[64px] lg:px-4 lg:py-2">
          <div className="flex w-full items-center gap-3">
            {/* pb-16 hands the fixed dock its own space, so the footer is never
                parked underneath it. */}
            <div className="flex min-w-0 flex-1 flex-col pb-16 md:pb-0">
              <p className="truncate text-[15px] font-bold text-slate-800 lg:text-base">
                {screenTitle}
                {route.screen === 'outside-preview' && route.label
                  ? ` · ${route.label}`
                  : null}
              </p>
              {screenSubtitle ? (
                <p className="hidden truncate text-[11px] font-normal text-slate-500 sm:block">
                  {screenSubtitle}
                </p>
              ) : null}
            </div>

            <div className="ml-auto flex items-center gap-2">
              {route.screen === 'billing' ? (
                <button
                  type="button"
                  onClick={() => setBillingReconciliationOpen(true)}
                  aria-label="Bill Reconciliation"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-blue-100 bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-600 transition-all hover:bg-blue-100"
                >
                  <DollarSign className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  <span className="hidden sm:inline">Bill Reconciliation</span>
                  <span className="sm:hidden">Reconcile</span>
                </button>
              ) : null}

              {route.screen === 'care-plans' ? (
                <button
                  type="button"
                  onClick={() => nav('hmo-management')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-100/80 bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-indigo-600 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all hover:bg-indigo-100"
                >
                  <ExternalLink className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  Go to Claims Hub
                </button>
              ) : null}

              {route.screen === 'hmo-management' ? (
                <button
                  type="button"
                  onClick={() => nav('billing')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-100/80 bg-gray-50 px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-gray-600 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-colors hover:bg-gray-100"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  Back to Billing
                </button>
              ) : null}

              <div className="hidden items-center gap-2 px-4 py-2 sm:flex">
                <Calendar className="h-4 w-4 text-blue-600" strokeWidth={2} aria-hidden="true" />
                <span className="text-sm font-medium text-slate-700">Wednesday 12 March 2026</span>
              </div>

              <div className="relative" ref={bellRef}>
                <button
                  type="button"
                  aria-label={`Notifications, ${unread.length} unread`}
                  onClick={() => setBellOpen((open) => !open)}
                  className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 shadow-sm transition hover:bg-slate-100"
                >
                  <Bell className="h-3.5 w-3.5 text-slate-600" strokeWidth={2} aria-hidden="true" />
                  {unread.length > 0 ? (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4 animate-pulse items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white shadow-sm ring-2 ring-white">
                      {unread.length}
                    </span>
                  ) : null}
                </button>
                {bellOpen ? (
                  <div className="absolute right-0 z-40 mt-1.5 w-[340px] overflow-hidden rounded-xl border border-[#e2e8f0] bg-white shadow-lg">
                    <div className="flex items-center justify-between border-b border-[#e2e8f0] px-3.5 py-2.5">
                      <span className={`text-[12px] font-semibold ${prod.ink}`}>Notifications</span>
                      <button
                        type="button"
                        onClick={() =>
                          setReadIds(notifications.map((item) => item.id))
                        }
                        className={`text-[11px] font-semibold hover:text-[#243062] ${prod.navy}`}
                      >
                        Mark all read
                      </button>
                    </div>
                    <ul className="max-h-[360px] divide-y divide-gray-100 overflow-y-auto">
                      {notifications.map((item) => {
                        const isRead = readIds.includes(item.id)
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => {
                                setReadIds((prev) => [...prev, item.id])
                                nav(item.screen, item.encounterId)
                              }}
                              className="flex w-full items-start gap-3 px-3.5 py-3 text-left transition-colors hover:bg-[#f8fafc]"
                            >
                              <span
                                className={`mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full ${
                                  isRead ? 'bg-[#e2e8f0]' : 'bg-[#243062]'
                                }`}
                              />
                              <span className="min-w-0 flex-1">
                                <span
                                  className={`block text-[12px] font-semibold ${prod.ink}`}
                                >
                                  {item.title}
                                </span>
                                <span className={`mt-0.5 block text-[11px] ${prod.body}`}>
                                  {item.detail}
                                </span>
                                <span className={`mt-1 block text-[10px] ${prod.faint}`}>
                                  {item.module} · {item.at}
                                </span>
                              </span>
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                ) : null}
              </div>

            </div>
          </div>
        </header>

<main className="w-full flex-1 bg-white px-4 py-6 max-[900px]:px-3">
          {screen()}
        </main>

        <footer
          className={`border-t border-[#e2e8f0] px-4 py-3 text-[11px] leading-[1.6] ${prod.faint}`}
        >
          Synthetic records on a fixed fixture. No facility data, and nothing here
          is written anywhere.
        </footer>
      </div>

      {/* The chat control floats on every screen, so it is mounted here rather
          than inside one: the product pins it to the viewport, and a screen that
          happened not to render it would make the preview look like a build
          without messaging at all. */}
      {chatOpen ? (
        <MessagingChatbox
          readRooms={chatReadRooms}
          onReadRoom={(roomId) => setChatReadRooms((current) => (
            current.includes(roomId) ? current : [...current, roomId]
          ))}
          onClose={() => setChatOpen(false)}
        />
      ) : (
        <MessagingFab unread={chatUnread} onOpen={() => setChatOpen(true)} />
      )}

      {/* MOBILE: persistent bottom navigation dock. Same markup, breakpoints and
          safe-area padding as the shipped EMR's, so the phone experience is the
          one the product description promises. `md:hidden` hands over to the
          persistent rail at exactly the width it appears. */}
      <nav
        aria-label="Primary"
        data-testid="bottom-nav"
        className="fixed right-0 bottom-0 left-0 z-50 border-t border-slate-200 bg-white px-2 pt-0.5 pb-[max(env(safe-area-inset-bottom,0px),4px)] shadow-[0_-6px_20px_-10px_rgba(15,23,42,0.2)] md:hidden"
      >
        <div className="flex items-center justify-around">
          {DOCK.map((item) => {
            const Icon = item.icon
            const active = item.screens.includes(route.screen)
            return (
              <button
                key={item.label}
                type="button"
                data-testid={`dock-item-${item.label.toLowerCase()}`}
                onClick={() =>
                  item.target ? nav(item.target) : setSidebarOpen(true)
                }
                aria-current={active ? 'page' : undefined}
                className="flex h-11 min-w-[44px] flex-col items-center justify-center gap-0.5 transition-transform select-none active:scale-[0.98]"
              >
                <Icon
                  className={`h-4 w-4 ${active ? 'text-slate-900' : 'text-slate-600'}`}
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span
                  className={`text-[9px] leading-none ${active ? 'font-bold text-slate-900' : 'font-medium text-slate-600'}`}
                >
                  {item.label}
                </span>
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
