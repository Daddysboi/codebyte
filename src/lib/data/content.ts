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
  { label: 'Why Wrike', href: '#why-wrike', chevron: true },
  { label: 'Solutions', href: '#solutions', chevron: true },
  { label: 'Resources', href: '#resources', chevron: true },
  { label: 'Pricing', href: '#pricing', chevron: true },
  { label: 'Customers', href: '#customers' },
]

export const logos: Logo[] = [
  { name: 'SONY' },
  { name: 'Siemens', highlight: true },
  { name: 'ABB' },
  { name: 'nvidia' },
  { name: 'JLR' },
  { name: 'Omnicom' },
  { name: 'SIEMENS' },
  { name: 'm:mobile' },
  { name: 'AVEVA' },
]

export const heroTasks = [
  'Website redesign',
  'Campaign launch',
  'Customer research',
  'Q3 planning',
]

export const heroOwners = [
  'bg-[#f0c1a2]',
  'bg-[#d5b9f7]',
  'bg-[#b6ded4]',
  'bg-[#f2d182]',
]

export const heroProgress = [
  'w-[75%] bg-[#b7eed0]',
  'w-[52%] bg-[#d6c4fb]',
  'w-[84%] bg-[#a7d9ec]',
  'w-[40%] bg-[#f5d18e]',
]

export const featureCards: FeatureCard[] = [
  {
    title: 'AI agents',
    body: 'Automate routine work and unlock the next level of productivity with intelligent agents.',
    link: 'Explore AI agents',
    href: '#ai',
    image:
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=600&q=80',
    wide: true,
  },
  {
    title: 'Work Intelligence',
    body: 'Turn scattered information into insights that help your team move forward.',
    link: 'Discover Copilot',
    href: '#intelligence',
    image:
      'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=600&q=80',
    wide: true,
  },
  {
    title: 'Productivity features',
    body: 'Everything you need to plan, track, and deliver work.',
    link: 'Try them out',
    href: '#features',
    image:
      'https://images.unsplash.com/photo-1551836022-4c4c79ecde51?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'AI insights',
    body: 'See what matters most and make better decisions, faster.',
    link: 'Unlock insights',
    href: '#insights',
    image:
      'https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'MCP Server',
    body: 'Connect your work to the tools and agents you use every day.',
    link: 'Connect your AI',
    href: '#mcp',
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
  },
]

export const ganttRows = [
  'Research & discovery',
  'Creative concepts',
  'Content production',
  'Launch & learn',
]

export const ganttBars = [
  'w-[80%] bg-[#c9f4db]',
  'w-[58%] bg-[#d8cefa]',
  'w-[70%] bg-[#bde3f1]',
  'w-[40%] bg-[#f7d18e]',
]

export const teamCards: TeamCard[] = [
  {
    title: 'Product management',
    body: 'Plan roadmaps and deliver impactful products.',
    image:
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Marketing and creative',
    body: 'Launch campaigns that stand out and perform.',
    image:
      'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Professional services',
    body: 'Keep billable work moving and clients happy.',
    image:
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Project management',
    body: 'Coordinate every detail across your portfolio.',
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'IT and engineering',
    body: 'Build better systems with connected workflows.',
    image:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80',
  },
]

export const integrationNames = [
  'Slack',
  'Microsoft',
  'Google',
  'Adobe',
  'Salesforce',
  'Zoom',
  'Tableau',
  'MS Teams',
  'Salesloft',
  'Outlook',
  'HubSpot',
  'Jira',
  'NetSuite',
  'Microsoft Copilot',
  'Google Gemini',
  'Okta',
  'Claude',
]

export const trustCards: TrustCard[] = [
  {
    title: 'Templates reporting made easy',
    body: 'Standardize work and get powerful insights across your organization.',
    link: 'Explore templates',
    href: '#templates',
    image:
      'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Support that understands your needs',
    body: 'Get expert guidance from a team that knows work management.',
    link: 'Get support',
    href: '#support',
    image:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80',
  },
]

export const stories: Story[] = [
  { photo: 'photo-1500648767791-00dcc994a43e', quote: 'We have become far more efficient with Wrike.' },
  { photo: 'photo-1494790108377-be9c29b29330', quote: 'Our teams work smarter and collaborate better.' },
  { photo: 'photo-1506794778202-cad84cf45f1d', quote: 'The visibility has transformed our organization.' },
  { photo: 'photo-1507003211169-0a1dd7228f2d', quote: 'Wrike is an essential part of our toolkit.' },
  { photo: 'photo-1534528741775-53994a69daeb', quote: 'The results speak for themselves.' },
]

export const footerColumns: FooterColumn[] = [
  [
    {
      heading: 'Students',
      links: [
        { label: "Who's hiring", href: '#hiring' },
        { label: 'Career tips', href: '#tips' },
      ],
    },
    {
      heading: 'Handshake AI',
      links: [
        { label: 'Fellowship program', href: '#fellowship' },
        { label: 'Opportunities', href: '#opportunities' },
        { label: 'Legal', href: '#legal' },
        { label: 'Help center', href: '#help' },
      ],
    },
  ],
  [
    {
      heading: 'Employers',
      links: [
        { label: 'Pricing', href: '#pricing' },
        { label: 'Request demo', href: '#demo' },
      ],
    },
    {
      heading: 'Career centers',
      links: [
        { label: 'Marketing toolkit', href: '#marketing' },
        { label: 'Security', href: '#security' },
        { label: 'Request demo', href: '#request-demo' },
      ],
    },
  ],
  [
    {
      heading: 'Company',
      links: [
        { label: 'About', href: '#about' },
        { label: 'Join us', href: '#join' },
        { label: 'Press', href: '#press' },
        { label: 'Blog', href: '#blog' },
      ],
    },
    {
      heading: 'Support',
      links: [
        { label: 'Careers help center', href: '#careers-help' },
        { label: 'Contact', href: '#contact' },
        { label: 'Legal hub', href: '#privacy' },
        { label: 'Your Privacy Choices', href: '#choices' },
      ],
    },
  ],
]

export const footerLegal: FooterLink[] = [
  { label: 'Privacy policy', href: '#privacy' },
  { label: 'Accessibility', href: '#accessibility' },
  { label: 'Terms of service', href: '#terms' },
]

export const footerSocials: FooterLink[] = [
  { label: 'LinkedIn', href: '#linkedin' },
  { label: 'TikTok', href: '#tiktok' },
  { label: 'Instagram', href: '#instagram' },
]
