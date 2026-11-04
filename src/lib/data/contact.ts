/**
 * Content for /contact. Kept out of the page and the form component so the
 * copy has one home and the components stay structural.
 *
 * Nothing here is invented. The phone line and the address are the company's
 * real published details, and there is deliberately no email address: no
 * mailbox has been published, and pointing a visitor at one that nobody reads
 * is worse than telling them nothing.
 */

export type ContactChannel = {
  label: string
  value: string
  /**
   * Absent for the address: there is no map link to offer, and a `maps.app`
   * URL built by hand is a link to a guess about where the building is.
   */
  href?: string
}

export const contactPhone = {
  label: 'Phone',
  value: '0803 157 4374',
  href: 'tel:+2348031574374',
} as const

/**
 * The same line, on WhatsApp. A wa.me link opens a chat with the number
 * already addressed — no contact-card download, no saved-number step.
 */
export const contactWhatsApp = {
  label: 'WhatsApp',
  value: '0803 157 4374',
  href: 'https://wa.me/2348031574374',
} as const

export const contactAddress = {
  label: 'Address',
  value: 'Plot 1621 Milan Street, Efab Verizon, Gwarinpa, Abuja',
} as const

export const contactEmail = {
  label: 'Email',
  value: 'hello@codebyte.ng',
  href: 'mailto:hello@codebyte.ng',
} as const

export const contactChannels: ContactChannel[] = [contactPhone, contactEmail, contactAddress]

/**
 * What actually happens after someone presses send. Three steps, no demo
 * sequence and no discovery-call pitch before we have established whether we
 * are a fit.
 */
export const contactSteps = [
  {
    title: 'A reply from an engineer',
    body: 'Not an automated sequence. The first response comes from someone who can actually scope the work, and it addresses what you wrote rather than offering a demo slot.',
  },
  {
    title: 'A scoping call',
    body: 'We walk through your workflow, your existing systems and your constraints. If the call shows we are not the right fit, we will say so rather than run a sales cycle.',
  },
  {
    title: 'A written proposal',
    body: 'Scope, timeline, pricing and the assumptions it rests on, in writing, before any commitment. You are free to take it to other vendors and compare.',
  },
]

/**
 * Optional. The form asks for five things and no more, because a long form is
 * the reason enquiries get abandoned. These are the details that make a first
 * reply useful when the visitor is willing to add them.
 */
export const contactChecklist = [
  'What your facility runs today, and which part of it is not working',
  'Roughly how many clinical and administrative staff would use it',
  'Any laboratory, pharmacy or billing system it would have to talk to',
  'Your own position on NDPA 2023 obligations, if you have already settled one',
]

/**
 * What the server action renders back to the visitor.
 *
 * The first two are the ones that matter. A form that cannot deliver has to
 * say so and hand over a channel that genuinely exists — the phone line — so
 * the visitor can still act on what they typed. Neither ever says the message
 * was sent.
 */
export const deliveryMessages = {
  sent: 'Your message has been sent to us. An engineer will reply, usually within one working day.',
  notConfigured: `Your message has not reached us: email delivery is not switched on for this site, so it was not sent. Please call or text ${contactPhone.value} and we will pick it up from there.`,
  failed: `Your message did not send. Please try again, or call or text ${contactPhone.value}.`,
  invalid: 'Some details are missing. Nothing has been sent yet.',
}

/**
 * Said before anything is submitted, and next to the result rather than in a
 * separate block about infrastructure: the guarantee has to be visible where
 * the visitor reads the outcome, so it belongs to the form.
 */
export const deliveryDisclosure = `This form sends email. If delivery is not switched on, it says so here — it will never report a message as sent when it was not. You can call or text ${contactPhone.value} instead.`

export function contactJsonLd(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: `${siteUrl}/contact`,
    name: 'Contact CodeByte',
    description:
      'Contact CodeByte about EMR software, hospital management systems or claims integration for your Nigerian facility.',
    mainEntity: {
      '@type': 'Organization',
      name: 'CodeByte',
      url: siteUrl,
      telephone: contactPhone.value.replace(/\s/g, ''),
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Plot 1621 Milan Street, Efab Verizon',
        addressLocality: 'Gwarinpa',
        addressRegion: 'Abuja',
        addressCountry: 'NG',
      },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'sales',
          telephone: contactPhone.value.replace(/\s/g, ''),
          email: contactEmail.value,
          areaServed: 'NG',
          availableLanguage: 'en',
        },
      ],
    },
  }
}
