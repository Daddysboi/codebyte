export function HospitalSection() {
  return (
    <section
      id="in-practice"
      data-chapter="dark"
      className="relative isolate overflow-hidden bg-black text-on-deep"
    >
      {/* Background image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/geralt-abstract-140898_1920.jpg)',
        }}
      />
      {/* Dark overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-black/35 md:bg-gradient-to-r md:from-black/60 md:via-black/40 md:to-black/15"
      />
      <div className="container-page section-y">
        <div className="max-w-[760px]">
          <p
            data-reveal="pending"
            className="mb-5 font-mono text-label text-accent-on-deep uppercase group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            In practice
          </p>
          <h2
            data-reveal="pending"
            style={{ animationDelay: '80ms' }}
            className="text-section font-semibold text-balance text-on-deep group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            Power cuts don&apos;t stop the ward round.
          </h2>
          <p
            data-reveal="pending"
            style={{ animationDelay: '160ms' }}
            className="mt-6 max-w-[560px] text-lead text-pretty group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            Notes save on the device and sync when power returns. Most EMRs lock
            you out until the server is back. This one keeps charting.
          </p>
        </div>
      </div>
    </section>
  )
}
