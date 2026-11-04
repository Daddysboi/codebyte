'use server'

import { deliveryMessages } from '@/lib/data/contact'
import { deliverLead, leadEmail } from '@/lib/email/deliver-lead'
import { hasErrors, parseLead, type LeadFieldErrors, type LeadInput } from '@/lib/schemas/lead'

export type LeadFormState =
  | { status: 'idle' }
  | {
      status: 'error'
      message: string
      fieldErrors: LeadFieldErrors
      // Returned so the form can be re-rendered with what the visitor typed.
      // React resets a form once its action resolves, so without this a failed
      // send silently deletes everything they wrote.
      values: LeadInput
    }
  | { status: 'success'; message: string; values: LeadInput }

export async function submitLead(
  _previous: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  const { input, errors } = parseLead(formData)

  if (hasErrors(errors)) {
    return {
      status: 'error',
      message: deliveryMessages.invalid,
      fieldErrors: errors,
      values: input,
    }
  }

  const { subject, text } = leadEmail(input)
  const result = await deliverLead({ replyTo: input.email, subject, text })

  if (result.delivered) {
    return {
      status: 'success',
      message: deliveryMessages.sent,
      values: input,
    }
  }

  if (result.reason === 'not-configured') {
    // The submission is real and it is not in anybody's inbox, so it goes to
    // the server log where it can be recovered. It is not discarded and it is
    // not reported as sent.
    console.error(
      '[contact] No delivery channel configured — submission logged, not sent. Set RESEND_API_KEY, CONTACT_EMAIL_TO and CONTACT_EMAIL_FROM (or LEAD_WEBHOOK_URL).',
      { receivedAt: new Date().toISOString(), ...input },
    )

    return {
      status: 'error',
      message: deliveryMessages.notConfigured,
      fieldErrors: {},
      values: input,
    }
  }

  return {
    status: 'error',
    message: deliveryMessages.failed,
    fieldErrors: {},
    values: input,
  }
}
