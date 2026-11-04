/**
 * Where a contact submission goes.
 *
 * Primary channel is email to the CodeByte mailbox. Transport is Resend's
 * HTTPS API called with `fetch` rather than their SDK: this repository carries
 * no mail dependency, and adding one is a separate decision with its own
 * review. Nothing here is a credential — key, sender and destination all come
 * from the environment, so the same build behaves identically in preview and
 * production.
 *
 * The webhook is kept as a secondary channel because it was already wired and
 * a deployment with only `LEAD_WEBHOOK_URL` set would otherwise start losing
 * enquiries.
 *
 * The invariant this module exists to hold: it reports `delivered: true` only
 * when a provider has accepted the message. A caller that renders "we'll be in
 * touch" on any other outcome is lying to the visitor.
 */

export type EmailMessage = {
  /** Where the reply should go, and who to reply to. */
  replyTo: string
  subject: string
  text: string
}

export type DeliveryFailure = 'not-configured' | 'rejected'

export type DeliveryResult =
  | { delivered: true; channel: 'email' | 'webhook' }
  | { delivered: false; channel: null; reason: DeliveryFailure }

export const emailEnvVars = {
  apiKey: 'RESEND_API_KEY',
  to: 'CONTACT_EMAIL_TO',
  from: 'CONTACT_EMAIL_FROM',
} as const

const apiKey = process.env[emailEnvVars.apiKey]?.trim()
const mailbox = process.env[emailEnvVars.to]?.trim()
const sender = process.env[emailEnvVars.from]?.trim()
const webhookUrl = process.env.LEAD_WEBHOOK_URL?.trim()

const RESEND_ENDPOINT = 'https://api.resend.com/emails'
const TIMEOUT_MS = 10_000

/**
 * A mailbox nobody owns is worse than no configuration at all: the message
 * leaves the site, is accepted, and is read by no one. So a missing
 * destination is treated as missing configuration, not as a successful send.
 */
export function isEmailConfigured(): boolean {
  return Boolean(apiKey && mailbox && sender)
}

export function isWebhookConfigured(): boolean {
  return Boolean(webhookUrl)
}

export async function deliverLead(message: EmailMessage): Promise<DeliveryResult> {
  if (isEmailConfigured()) {
    return sendEmail(message)
  }

  if (webhookUrl) {
    return sendWebhook(webhookUrl, message)
  }

  return { delivered: false, channel: null, reason: 'not-configured' }
}

async function sendEmail(message: EmailMessage): Promise<DeliveryResult> {
  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: sender,
        to: [mailbox],
        reply_to: message.replyTo,
        subject: message.subject,
        text: message.text,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: 'no-store',
    })

    if (!response.ok) {
      throw new Error(`email provider responded ${response.status}`)
    }

    return { delivered: true, channel: 'email' }
  } catch {
    // Never surface provider internals to the visitor: a provider error body
    // echoes the payload back, and the failure mode is ours to handle.
    return { delivered: false, channel: null, reason: 'rejected' }
  }
}

async function sendWebhook(
  url: string,
  message: EmailMessage,
): Promise<DeliveryResult> {
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: 'codebyte.co/contact',
        receivedAt: new Date().toISOString(),
        replyTo: message.replyTo,
        subject: message.subject,
        message: message.text,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: 'no-store',
    })

    if (!response.ok) {
      throw new Error(`webhook responded ${response.status}`)
    }

    return { delivered: true, channel: 'webhook' }
  } catch {
    return { delivered: false, channel: null, reason: 'rejected' }
  }
}

/**
 * The submission as an engineer receives it. Plain text, because a lead that
 * arrives as HTML is one more client to maintain, and it is a message, not a
 * document.
 */
export function leadEmail(input: {
  name: string
  email: string
  facility: string
  phone: string
  message: string
}): { subject: string; text: string } {
  const phone = input.phone || 'Not given'

  return {
    subject: `Contact form — ${input.facility} (${input.name})`,
    text: [
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      `Organisation / facility: ${input.facility}`,
      `Phone: ${phone}`,
      '',
      'Message:',
      input.message,
      '',
      'Sent from the contact form at www.codebyte.ng/contact.',
    ].join('\n'),
  }
}
