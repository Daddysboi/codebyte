const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.codebyte.ng'

export function SiteJsonLd() {
  const graph = [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'CodeByte',
      url: siteUrl,
      description:
        'CodeByte designs and builds encounter-centric EMR software, hospital management systems, and claims interoperability for healthcare providers.',
      areaServed: { '@type': 'Country', name: 'Nigeria' },
      knowsAbout: [
        'Electronic medical records',
        'Hospital management systems',
        'HMO claims adjudication',
        'HL7 FHIR R4',
        'Laboratory information systems',
        'Nigeria Data Protection Act 2023',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'CodeByte',
      publisher: { '@id': `${siteUrl}/#organization` },
      inLanguage: 'en-NG',
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${siteUrl}/#service`,
      name: 'CodeByte',
      url: siteUrl,
      parentOrganization: { '@id': `${siteUrl}/#organization` },
      description:
        'Encounter-centric EMR software, hospital management systems, and claims middleware built for Nigerian healthcare providers.',
      areaServed: { '@type': 'Country', name: 'Nigeria' },
      serviceType: [
        'EMR software development',
        'Hospital management systems',
        'Healthcare claims interoperability',
      ],
    },
  ]

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }}
    />
  )
}
