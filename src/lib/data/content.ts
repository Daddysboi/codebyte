export type NavItem = {
  label: string
  href: string
  chevron?: boolean
}

export type Logo = {
  name: string
  highlight?: boolean
}

export type FeatureCard = {
  title: string
  body: string
  link: string
  href: string
  image: string
  wide?: boolean
}

export type TeamCard = {
  title: string
  body: string
  image: string
}

export type TrustCard = {
  title: string
  body: string
  link: string
  href: string
  image: string
}

export type Story = {
  photo: string
  quote: string
}

export type FooterLink = {
  label: string
  href: string
}

export type FooterGroup = {
  heading: string
  links: FooterLink[]
}

export type FooterColumn = FooterGroup[]

export const navItems: NavItem[] = [
  { label: 'Platform', href: '#platform', chevron: true },
  { label: 'Products', href: '#products', chevron: true },
  { label: 'Solutions', href: '#solutions', chevron: true },
  { label: 'Resources', href: '#resources', chevron: true },
  { label: 'Company', href: '#company' },
]

export const logos: Logo[] = [
  { name: 'HL7 FHIR' },
  { name: 'Microsoft Azure', highlight: true },
  { name: 'PostgreSQL' },
  { name: 'Kubernetes' },
  { name: 'TypeScript' },
  { name: 'Amazon Web Services' },
  { name: 'Docker' },
  { name: 'Redis' },
]

export const heroTasks = [
  'Patient intake',
  'Eligibility check',
  'Claims adjudication',
  'Settlement batch',
]

export const heroOwners = [
  'bg-accent/70',
  'bg-accent-2/60',
  'bg-accent-3/70',
  'bg-accent/40',
]

export const heroProgress = [
  'w-[75%] bg-accent/60',
  'w-[52%] bg-accent-2/50',
  'w-[84%] bg-accent/45',
  'w-[40%] bg-accent-3/60',
]

export const featureCards: FeatureCard[] = [
  {
    title: 'Encounter-centric EMR',
    body: 'A clinical workspace organised around the encounter, so charting follows care instead of interrupting it.',
    link: 'Explore the EMR',
    href: '#emr',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    wide: true,
  },
  {
    title: 'Claims middleware',
    body: 'Validate, route, and reconcile claims across payer and provider systems through an auditable pipeline.',
    link: 'See the claims engine',
    href: '#claims',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80',
    wide: true,
  },
  {
    title: 'Interoperability',
    body: 'HL7 FHIR R4 APIs and event streams that connect the systems you already run.',
    link: 'Read the API docs',
    href: '#fhir',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Analytics & reporting',
    body: 'Turn clinical and operational data into decisions your teams can act on.',
    link: 'Explore analytics',
    href: '#analytics',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Security by design',
    body: 'HIPAA-aligned architecture, least-privilege access, and audit trails on by default.',
    link: 'Security overview',
    href: '#security',
    image:
      'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80',
  },
]

export const ganttRows = [
  'Discovery & architecture',
  'Platform build',
  'Integration & QA',
  'Launch & support',
]

export const ganttBars = [
  'w-[80%] bg-accent/55',
  'w-[58%] bg-accent-2/45',
  'w-[70%] bg-accent/40',
  'w-[40%] bg-accent-3/50',
]

export const teamCards: TeamCard[] = [
  {
    title: 'Health systems',
    body: 'Unify encounters, orders, and billing across every site.',
    image:
      'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Clinics & practices',
    body: 'Cut admin load and keep clinicians in the room.',
    image:
      'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Payers & plans',
    body: 'Adjudicate faster with fewer manual touchpoints.',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Education',
    body: 'Student records and learning platforms built to last.',
    image:
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Product teams',
    body: 'Embed clinical capability into your own product.',
    image:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80',
  },
]

export const integrationNames = [
  'Epic',
  'Cerner',
  'HL7 FHIR',
  'Microsoft',
  'Amazon Web Services',
  'Salesforce',
  'Okta',
  'Slack',
  'Twilio',
  'Stripe',
  'PostgreSQL',
  'Redis',
  'Docker',
  'Kubernetes',
  'Jira',
  'Zoom',
]

export const trustCards: TrustCard[] = [
  {
    title: 'Audit-ready by default',
    body: 'Least-privilege access, immutable audit logs, and controls that hold up in review.',
    link: 'Security overview',
    href: '#security',
    image:
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Implementation that ships',
    body: 'Senior engineers embedded with your team, from architecture through handover.',
    link: 'How we work',
    href: '#delivery',
    image:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
  },
]

export const stories: Story[] = [
  { photo: 'photo-1500648767791-00dcc994a43e', quote: 'Adjudication fell from 8 hours to 12 minutes.' },
  { photo: 'photo-1494790108377-be9c29b29330', quote: 'Charting time down 41% across 60 clinics.' },
  { photo: 'photo-1506794778202-cad84cf45f1d', quote: '99.98% uptime through a multi-region rollout.' },
  { photo: 'photo-1507003211169-0a1dd7228f2d', quote: '4,000 clinicians onboarded in one quarter.' },
  { photo: 'photo-1534528741775-53994a69daeb', quote: 'Claim denials down 27% in six months.' },
]

export const footerColumns: FooterColumn[] = [
  [
    {
      heading: 'Products',
      links: [
        { label: 'Encounter-centric EMR', href: '#emr' },
        { label: 'Claims middleware', href: '#claims' },
        { label: 'Interoperability', href: '#fhir' },
        { label: 'Analytics & reporting', href: '#analytics' },
      ],
    },
    {
      heading: 'Platform',
      links: [
        { label: 'Architecture', href: '#architecture' },
        { label: 'Security', href: '#security' },
        { label: 'Integrations', href: '#integrations' },
        { label: 'API reference', href: '#api' },
      ],
    },
  ],
  [
    {
      heading: 'Solutions',
      links: [
        { label: 'Health systems', href: '#health-systems' },
        { label: 'Clinics & practices', href: '#clinics' },
        { label: 'Payers & plans', href: '#payers' },
        { label: 'Education', href: '#education' },
      ],
    },
    {
      heading: 'Company',
      links: [
        { label: 'About', href: '#about' },
        { label: 'Careers', href: '#careers' },
        { label: 'Blog', href: '#blog' },
        { label: 'Contact', href: '#contact' },
      ],
    },
  ],
  [
    {
      heading: 'Resources',
      links: [
        { label: 'Documentation', href: '#docs' },
        { label: 'Changelog', href: '#changelog' },
        { label: 'System status', href: '#status' },
        { label: 'Support', href: '#support' },
      ],
    },
    {
      heading: 'Legal',
      links: [
        { label: 'Privacy', href: '#privacy' },
        { label: 'Terms', href: '#terms' },
        { label: 'Data processing', href: '#dpa' },
        { label: 'Accessibility', href: '#accessibility' },
      ],
    },
  ],
]

export const footerLegal: FooterLink[] = [
  { label: 'Privacy policy', href: '#privacy' },
  { label: 'Terms of service', href: '#terms' },
  { label: 'Accessibility', href: '#accessibility' },
  { label: 'Security', href: '#security' },
]

export const footerSocials: FooterLink[] = [
  { label: 'LinkedIn', href: '#linkedin' },
  { label: 'GitHub', href: '#github' },
  { label: 'X', href: '#x' },
]
