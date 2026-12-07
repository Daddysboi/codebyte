import { faqs } from '@/lib/data/faqs'

export function FaqSection() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }

  return (
    <section id="faq" className="section-y bg-amber-50/20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="container-page grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-start gap-16 max-[900px]:grid-cols-1 max-[900px]:gap-12">
        <div className="max-w-[420px] max-[900px]:max-w-[720px] min-[900px]:sticky min-[900px]:top-24">
          <p
            data-reveal="pending"
            className="mb-4 font-mono text-label text-accent uppercase tracking-widest group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            Questions
          </p>
          <h2
            data-reveal="pending"
            style={{ animationDelay: '80ms' }}
            className="text-[clamp(32px,4vw,48px)] font-semibold leading-[1.1] tracking-tight text-ink group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            FAQs
          </h2>
          <p
            data-reveal="pending"
            style={{ animationDelay: '160ms' }}
            className="mt-4 text-[17px] leading-relaxed text-muted group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            Most vendors hide pricing and security detail behind a discovery form. Here is the substance first.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              data-reveal="pending"
              style={{ animationDelay: `${index * 100}ms` }}
              className="group rounded-2xl border border-line bg-surface/50 backdrop-blur-sm transition-all duration-300 hover:border-accent/30 hover:bg-surface/70 group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-card-rise"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-6 marker:hidden [&::-webkit-details-marker]:hidden">
                <div className="flex items-start gap-4">
                  <span className="mt-1 font-mono text-[13px] font-medium text-ink tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[17px] font-medium leading-relaxed text-ink transition-colors duration-300 group-hover:text-accent">
                    {faq.question}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-strong text-accent transition-all duration-300 group-hover:border-accent group-hover:bg-accent/10 group-open:rotate-45"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </span>
              </summary>
              <div className="px-6 pb-6 pt-0">
                <p className="max-w-[600px] text-[16px] leading-relaxed text-muted">
                  {faq.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
