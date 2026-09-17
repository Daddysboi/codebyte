import { ButtonLink } from '@/components/ui/button-link'

export function EventBanner() {
  return (
    <section className="mx-auto my-16 flex max-w-[1236px] items-center justify-between gap-8 overflow-hidden rounded-lg bg-navy px-8 py-10 text-white max-[650px]:mx-5 max-[650px]:block max-[650px]:p-6">
      <div>
        <p className="mb-3 text-[13px] font-semibold tracking-[0.12em] text-brand uppercase">
          Wrike Collaborate 2026
        </p>
        <h2 className="mb-3 text-[32px] font-semibold leading-[1.15] max-[650px]:text-[24px]">
          Register now for <span className="text-brand">Collaborate 2026!</span>
        </h2>
        <p className="mb-6 max-w-[520px] text-[16px] leading-[1.5] text-[#c4ccda]">
          Join the brightest minds in work management for ideas, inspiration, and
          the future of work.
        </p>
        <ButtonLink href="#register" variant="light">
          Register now
        </ButtonLink>
      </div>
      <div className="grid h-[120px] w-[160px] shrink-0 place-items-center rounded-[33%_40%_27%_37%] bg-[#0878f6] text-[23px] text-[#a6ffe2] [transform:rotate(-10deg)] max-[650px]:mx-auto max-[650px]:mt-6">
        <span className="text-[23px]">✦</span>
        <strong className="text-[12px]">Collaborate</strong>
        <span className="text-[11px]">2026</span>
      </div>
    </section>
  )
}
