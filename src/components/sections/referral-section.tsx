/**
 * Referral program section.
 */
export function ReferralSection() {
  return (
    <section className="section-y bg-amber-50/20">
      <div className="container-page text-center">
        <div className="max-w-[640px] mx-auto">
          <p
            data-reveal="pending"
            className="mb-4 font-mono text-label text-accent uppercase tracking-widest group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            Refer a hospital
          </p>
          <h2
            data-reveal="pending"
            style={{ animationDelay: '80ms' }}
            className="text-[clamp(32px,4vw,48px)] font-semibold leading-[1.1] tracking-tight text-ink group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            Earn up to ₦500,000 for every referral.
          </h2>
          <p
            data-reveal="pending"
            style={{ animationDelay: '160ms' }}
            className="mt-4 text-[17px] leading-relaxed text-muted group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            Paid in writing when they sign. Help Nigerian hospitals get better software, and get rewarded for it.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-[14px] font-medium text-ink transition-all duration-300 hover:border-accent hover:bg-surface"
          >
            Start referring
          </a>
        </div>
      </div>
    </section>
  )
}
