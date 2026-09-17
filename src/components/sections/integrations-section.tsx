import { integrationNames } from '@/lib/data/content'

export function IntegrationsSection() {
  return (
    <section className="bg-pale py-[112px] max-[650px]:py-[72px]">
      <div className="mx-auto max-w-[1260px] px-5 text-center">
        <p className="mb-4 text-[13px] font-semibold tracking-[0.12em] text-muted uppercase">
          Works with your favorite tools
        </p>
        <h2 className="mb-6 text-[48px] font-semibold leading-[1.1] text-ink max-[650px]:text-[32px]">
          Connect the tools you love with
          <br />
          400+ integrations
        </h2>
        <p className="mx-auto mb-12 max-w-[720px] text-[18px] leading-[1.4] text-muted">
          Keep your teams in sync with the apps they already use every day.
        </p>
        <div className="mx-auto flex max-w-[1000px] flex-wrap justify-center gap-3">
          {integrationNames.map((name) => (
            <span
              key={name}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2 text-[16px] font-semibold text-muted transition-colors duration-200 hover:border-ink hover:text-ink"
            >
              <i className="inline-block h-2 w-2 rounded-full bg-brand" />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
