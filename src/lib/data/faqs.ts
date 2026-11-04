export type Faq = {
  question: string
  answer: string
}

export const faqs: Faq[] = [
  {
    question: 'Do you work with hospitals outside Lagos and Abuja?',
    answer:
      'Yes. Delivery and support are remote-first, which suits facilities anywhere in Nigeria, and we schedule on-site work around your clinical rota rather than around ours. If you tell us your state and facility size we can be specific about the implementation and support model, rather than giving you a generic answer.',
  },
  {
    question: 'How does EMR software handle HMO and NHIA claims?',
    answer:
      'A mature claims workflow checks eligibility and benefit limits before the patient is treated, captures the encounter coding needed for adjudication, submits the claim to the payer, tracks its state through approval or query or rejection, and reconciles the settled amount against the original bill. The parts that matter operationally are the query loop — getting a reason-for-rejection back to the clinician who can fix it — and the reconciliation report at month end. Without that loop, automation only moves the backlog somewhere else.',
  },
  {
    question: 'What happens to our data if we leave?',
    answer:
      'You own your data. On contract termination, we export the complete record in a standard format and return it to you. Data portability is the only real leverage you will have at renewal, so we make it explicit rather than burying it in fine print.',
  },
  {
    question: 'How long does implementation take?',
    answer:
      'A focused single-facility clinical rollout typically runs eight to sixteen weeks from kickoff to go-live with a single vendor responsible for the build. Multi-facility deployments, heavy legacy integration, or regulatory and payer onboarding add time. The honest constraint is usually data migration and training rather than software configuration.',
  },
]
