'use client'

import { useActionState } from 'react'

import { submitLead, type LeadFormState } from '@/lib/actions/submit-lead'
import { deliveryDisclosure } from '@/lib/data/contact'
import { leadFields, type LeadField } from '@/lib/schemas/lead'

const initialState: LeadFormState = { status: 'idle' }

const inputClass =
  'w-full rounded-btn border border-line bg-surface px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-faint focus-visible:border-accent focus-visible:ring-3 focus-visible:ring-accent/20 aria-invalid:border-danger/60'

const labelClass = 'mb-2 block text-[14px] font-semibold text-ink'

const errorClass = 'mt-2 text-[13px] text-danger'

export function LeadForm() {
  const [state, formAction, pending] = useActionState(submitLead, initialState)

  const fieldErrors = state.status === 'error' ? state.fieldErrors : {}

  // React resets the form once the action resolves. Seeding every control from
  // the returned values is what makes "try again" mean anything.
  const kept = state.status === 'idle' ? null : state.values

  const errorFor = (field: LeadField) => {
    const message = fieldErrors[field]
    if (!message) return undefined
    return (
      <p className={errorClass} id={`${field}-error`}>
        {message}
      </p>
    )
  }

  // aria-invalid only after a failed submit, so a screen reader does not
  // announce a pristine form as a set of broken fields.
  const describedBy = (field: LeadField) =>
    fieldErrors[field] ? `${field}-error` : undefined

  const ariaInvalid = (field: LeadField) =>
    fieldErrors[field] ? true : undefined

  return (
    <form action={formAction} noValidate className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-5 max-[650px]:grid-cols-1">
        <div>
          <label htmlFor="name" className={labelClass}>
            {leadFields.name.label}
          </label>
          <input
            className={inputClass}
            id="name"
            defaultValue={kept?.name}
            name="name"
            type="text"
            autoComplete={leadFields.name.autocomplete}
            placeholder={leadFields.name.placeholder}
            aria-describedby={describedBy('name')}
            aria-invalid={ariaInvalid('name')}
          />
          {errorFor('name')}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            {leadFields.email.label}
          </label>
          <input
            className={inputClass}
            id="email"
            defaultValue={kept?.email}
            name="email"
            type="email"
            autoComplete={leadFields.email.autocomplete}
            placeholder={leadFields.email.placeholder}
            aria-describedby={describedBy('email')}
            aria-invalid={ariaInvalid('email')}
          />
          {errorFor('email')}
        </div>

        <div>
          <label htmlFor="facility" className={labelClass}>
            {leadFields.facility.label}
          </label>
          <input
            className={inputClass}
            id="facility"
            defaultValue={kept?.facility}
            name="facility"
            type="text"
            autoComplete={leadFields.facility.autocomplete}
            placeholder={leadFields.facility.placeholder}
            aria-describedby={describedBy('facility')}
            aria-invalid={ariaInvalid('facility')}
          />
          {errorFor('facility')}
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            {leadFields.phone.optional}
          </label>
          <input
            className={inputClass}
            id="phone"
            defaultValue={kept?.phone}
            name="phone"
            type="tel"
            autoComplete={leadFields.phone.autocomplete}
            placeholder={leadFields.phone.placeholder}
            aria-describedby={describedBy('phone')}
            aria-invalid={ariaInvalid('phone')}
          />
          {errorFor('phone')}
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          {leadFields.message.label}
        </label>
        <textarea
          className={inputClass}
          id="message"
          defaultValue={kept?.message}
          name="message"
          rows={6}
          placeholder={leadFields.message.placeholder}
          aria-describedby={describedBy('message')}
          aria-invalid={ariaInvalid('message')}
        />
        {errorFor('message')}
      </div>

      <div className="flex flex-col gap-4">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex w-fit items-center justify-center rounded-btn border border-transparent bg-life px-[28px] py-[13px] text-[15px] font-semibold text-accent-ink transition-[background-color,transform] duration-200 outline-none hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:translate-y-px disabled:pointer-events-none disabled:opacity-60"
        >
          {pending ? 'Sending…' : 'Send message'}
        </button>

        {/* Always in the DOM: a live region that appears together with its own
            text is announced unreliably, so the result and the standing promise
            that it will not lie share one region that is present from first paint. */}
        <div role="status" aria-live="polite" className="flex flex-col gap-2">
          {state.status !== 'idle' ? (
            <p
              className={
                state.status === 'success'
                  ? 'text-[14px] font-semibold text-ink'
                  : 'text-[14px] text-danger'
              }
            >
              {state.message}
            </p>
          ) : null}
          <p className="max-w-[520px] text-[13px] leading-[1.6] text-faint">
            {deliveryDisclosure}
          </p>
        </div>
      </div>
    </form>
  )
}
