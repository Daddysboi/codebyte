import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Quicksand } from 'next/font/google'
import localFont from 'next/font/local'

const quicksand = Quicksand({
  subsets: ['latin'],
  variable: '--font-quicksand',
  display: 'swap',
})
import { SiteJsonLd } from '@/components/layout/site-jsonld'
import './globals.css'

const ttNormsPro = localFont({
  src: [
    {
      path: '../fonts/TTNormsProVariable.woff2',
      weight: '100 900',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-tt-norms-pro',
  fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'],
})

const ttNormsProMono = localFont({
  src: [
    {
      path: '../fonts/TTNormsProMonoVariable.woff2',
      weight: '100 900',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-tt-norms-pro-mono',
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.codebyte.ng'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    // Kept under ~60 characters so Google does not truncate it in the SERP.
    // This is the company, not one product. It used to read "Hospital EMR
    // Software for Nigeria", which described CareByte and made CodeByte sound
    // like a single EMR tool — the two are different things, and a tab that
    // says "EMR" is a tab every competitor's can also say.
    default: 'CodeByte — Hospital care technology, built in Nigeria',
    template: '%s | CodeByte',
  },
  description:
    'CodeByte builds care technology for hospitals: CareByte, the offline-first encounter EMR, and ClaimsByte for HMO claims. HL7 FHIR R4.',
  applicationName: 'CodeByte',
  keywords: [
    'care technology Nigeria',
    'hospital technology company Nigeria',
    'EMR software Nigeria',
    'CareByte EMR',
    'ClaimsByte',
    'hospital management system Nigeria',
    'electronic medical records Nigeria',
    'HMO claims software',
    'NHIA claims automation',
    'HL7 FHIR interoperability',
    'offline-first hospital software',
    'LIMS integration',
  ],
  authors: [{ name: 'CodeByte' }],
  creator: 'CodeByte',
  publisher: 'CodeByte',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'CodeByte',
    locale: 'en_NG',
    title: 'CodeByte — Hospital care technology, built in Nigeria',
    description:
      'CareByte, the offline-first encounter EMR, and ClaimsByte for HMO claims. Built in Nigeria.',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'CodeByte — hospital care technology, built in Nigeria',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CodeByte — Hospital care technology, built in Nigeria',
    description:
      'CareByte, the offline-first encounter EMR, and ClaimsByte for HMO claims. Built in Nigeria.',
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  category: 'technology',
  icons: {
    icon: [
      { url: '/favicon-codebyte.ico', sizes: 'any' },
      {
        url: '/icon-codebyte-light-32.png',
        sizes: '32x32',
        type: 'image/png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-codebyte-dark-32.png',
        sizes: '32x32',
        type: 'image/png',
        media: '(prefers-color-scheme: dark)',
      },
      { url: '/icon-codebyte.svg', type: 'image/svg+xml' },
      { url: '/icon-codebyte-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-icon-codebyte.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f7f6f3',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${quicksand.variable} ${ttNormsPro.variable} ${ttNormsProMono.variable}`}
    >
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen) inject
          attributes onto <body> before React hydrates. */}
      <body className="antialiased" suppressHydrationWarning>
        {children}
        <SiteJsonLd />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
