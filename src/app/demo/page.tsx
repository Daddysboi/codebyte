import type { Metadata } from 'next'
import DemoApp from '@/components/demo/demo-app'
import { demoPreview } from '@/lib/data/demo-preview'
import { ogImage } from '@/lib/seo'

// No "| CodeByte" here: the root layout appends it via its title template.
export const metadata: Metadata = {
  title: 'Interactive EMR preview',
  description: demoPreview.seoDescription,
  alternates: { canonical: '/demo' },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Click through CareByte by CodeByte',
    description: demoPreview.seoDescription,
    url: '/demo',
    type: 'website',
    images: [ogImage],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'CareByte by CodeByte',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  inLanguage: 'en-NG',
  description: demoPreview.seoDescription,
  featureList: demoPreview.featureList,
  areaServed: { '@type': 'Country', name: 'Nigeria' },
}

export default function DemoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <DemoApp />
    </>
  )
}
