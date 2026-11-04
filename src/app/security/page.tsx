import type { Metadata } from 'next'
import { Arrow } from '@/components/ui/arrow'
import { ButtonLink } from '@/components/ui/button-link'
import { PageHeader } from '@/components/ui/page-header'
import { MarketingShell } from '@/components/layout/marketing-shell'
import { ogImage } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Patient data security and NDPA 2023 compliance',
  description:
    'CAC registered, NDPC accredited. How CodeByte handles health data under the Nigeria Data Protection Act 2023: encryption, audit trails and retention.',
  alternates: { canonical: '/security' },
  openGraph: {
    title: 'Patient data security and NDPA 2023 compliance | CodeByte',
    description:
      'CAC registered, NDPC accredited. Encryption, audit trails and retention controls for health data under the Nigeria Data Protection Act 2023.',
    url: '/security',
    type: 'website',
    images: [ogImage],
  },
}

const controls = [
  {
    title: 'Encryption in transit and at rest',
    body: 'TLS for data in transit and encryption at rest for stored records, backups and exports. Keys are managed separately from the data they protect, so a database compromise alone does not yield readable patient records.',
  },
  {
    title: 'Least-privilege access',
    body: 'Access is granted by role and scoped to what that role requires. A clinician charting an encounter should not, by default, be able to export the full patient database, and a billing user should not be able to alter clinical notes.',
  },
  {
    title: 'Audit trails on every record',
    body: 'Every read and write of a patient record is logged with the user, timestamp and action. Logs are tamper-evident and retained independently of operational data, which is what makes them useful in a regulatory review or an internal investigation.',
  },
  {
    title: 'Session and credential controls',
    body: 'Strong credential policy, session expiry, and re-authentication for sensitive operations such as bulk export. Shared logins are actively discouraged, because they destroy the attribution that the audit trail depends on.',
  },
  {
    title: 'Retention and defensible deletion',
    body: 'Retention periods are set against legal and clinical requirements rather than left indefinite. When a retention period expires, records are deleted across primary storage, replicas and backups on a defined schedule, and the deletion is itself recorded.',
  },
  {
    title: 'Data subject rights support',
    body: 'Health data is sensitive personal data, which means access and deletion requests carry a higher bar. We provide the tooling and audit evidence to answer a data subject request within your regulatory deadline, without breaching the clinical record.',
  },
  {
    title: 'Processor terms and data location',
    body: 'We operate as a processor under your instruction, and the processing terms make that explicit: what we may access, for how long, and on what basis. Data residency and any cross-border transfer are disclosed rather than left to be discovered.',
  },
  {
    title: 'Vulnerability management',
    body: 'Dependency scanning, code review, and a defined process for disclosing and remediating a vulnerability. We will tell you what we found and what we did about it, because a vendor that has never found one is not looking.',
  },
]

const responsibilities = [
  {
    who: 'The hospital (data controller)',
    what: 'Decides why and how patient data is processed, establishes the lawful basis, issues the privacy notice, and manages the relationship with the patient.',
  },
  {
    who: 'CodeByte (data processor)',
    what: 'Processes that data only on the hospital’s documented instructions, and supplies the technical controls that make the hospital’s obligations achievable and auditable.',
  },
  {
    who: 'Shared',
    what: 'Retention decisions, breach response, staff training, and the data subject request workflow, because none of these sit cleanly with one party alone.',
  },
]

export default function SecurityPage() {
  return (
    <MarketingShell>
      <main>
        <PageHeader
          eyebrow="Security"
          title="Health data in Nigeria is sensitive data. We build like it."
          lede="The Nigeria Data Protection Act 2023 and the regulations made under it classify health data as sensitive personal data, which raises the bar for consent, purpose, retention and transfer. Compliance is a shared obligation between the hospital as controller and the software vendor as processor. This page sets out what we do, and what stays with you."
        />

        <section id="controls" className="section-y bg-canvas">
          <div className="container-page">
            <h2 className="text-[clamp(28px,3vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em] text-ink">
              Controls that are on by default
            </h2>
            <p className="mt-4 max-w-[640px] text-[17px] leading-[1.6] text-muted">
              These are not an enterprise add-on tier. They are the baseline
              configuration, because shipping a clinical system without them is
              not a defensible trade-off.
            </p>

            <div className="mt-12 grid grid-cols-2 gap-x-14 gap-y-10 max-[900px]:grid-cols-1">
              {controls.map((control, index) => (
                <article key={control.title}>
                  <span className="font-mono text-[12px] text-accent">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 text-[19px] leading-tight font-semibold tracking-[-0.02em] text-ink">
                    {control.title}
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.68] text-muted">
                    {control.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="responsibilities" className="section-y bg-surface-2/30">
          <div className="container-page">
            <h2 className="text-[clamp(28px,3vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em] text-ink">
              Who is responsible for what
            </h2>
            <p className="mt-4 max-w-[660px] text-[17px] leading-[1.6] text-muted">
              A vendor that says "we handle your NDPA compliance" is telling you
              something inaccurate. Compliance is split, and pretending otherwise
              is how hospitals end up exposed.
            </p>

            <div className="mt-12 grid grid-cols-3 gap-5 max-[900px]:grid-cols-1">
              {responsibilities.map((item) => (
                <article
                  key={item.who}
                  className="rounded-card border border-line bg-surface p-6"
                >
                  <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-accent">
                    {item.who}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-muted">
                    {item.what}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="processor" className="section-y bg-canvas">
          <div className="container-page">
            <div className="rounded-card border border-line bg-surface p-8">
              <h2 className="text-[22px] leading-tight font-semibold tracking-[-0.02em] text-ink">
                Ask us for the detail, not the badge
              </h2>
              <p className="mt-4 max-w-[680px] text-[16px] leading-[1.68] text-muted">
                Vendors will show you an ISO or SOC badge, and those have their
                place. For a hospital running a clinical record, the questions
                that matter are more concrete: where is the data physically
                stored, what does a read of a patient record look like in the
                audit log, how long is a record kept, what happens to my data if
                I leave, and who can see it while it is here. We will answer all
                five in writing before you sign anything.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href="/contact" size="lg">
                  Ask us directly <Arrow />
                </ButtonLink>
                <ButtonLink href="/blog/ndpa-2023-patient-records-compliance" variant="secondary" size="lg">
                  Read the NDPA guide
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>
      </main>
    </MarketingShell>
  )
}
