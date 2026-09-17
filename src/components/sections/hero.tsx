import { Arrow } from '@/components/ui/arrow'
import { ButtonLink } from '@/components/ui/button-link'
import { heroOwners, heroProgress, heroTasks } from '@/lib/data/content'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto grid max-w-[1260px] grid-cols-[0.85fr_1.15fr] items-center gap-10 px-5 pt-[112px] pb-[112px] max-[900px]:grid-cols-1 max-[900px]:gap-12 max-[650px]:pt-[64px] max-[650px]:pb-[72px]"
    >
      <div>
        <p className="mb-4 text-[13px] font-semibold tracking-[0.12em] text-muted uppercase">
          Work management for every team
        </p>
        <h1 className="mb-6 text-[64px] font-semibold leading-[1.1] text-ink max-[900px]:text-[52px] max-[650px]:text-[40px]">
          Deliver work,
          <br />
          powered by
          <br />
          humans and agents
        </h1>
        <p className="mb-8 max-w-[600px] text-[18px] leading-[1.4] text-muted">
          Wrike&apos;s work management platform connects your teams, workflows, and
          AI agents so you can do your best work.
        </p>
        <div className="flex items-center gap-5 max-[650px]:flex-col max-[650px]:items-start max-[650px]:gap-3">
          <ButtonLink href="#trial">Try Wrike for free</ButtonLink>
          <a
            href="#demo"
            className="inline-flex items-center gap-2 text-[16px] font-semibold text-link"
          >
            Watch a 3-minute demo <Arrow />
          </a>
        </div>
      </div>

      <div className="relative h-[430px] max-[900px]:mx-auto max-[900px]:w-full max-[900px]:max-w-[600px] max-[650px]:h-[300px]">
        <div className="absolute top-1 right-[-20px] h-[390px] w-[600px] animate-breathe rounded-full bg-[radial-gradient(ellipse_at_center,#d6fbe4_0,#f1fdf6_45%,transparent_72%)] blur-[1px]" />
        <div className="absolute right-0 bottom-[25px] h-[150px] w-[160px] animate-breathe rounded-full bg-[radial-gradient(circle,#c9f7d9,transparent_70%)] blur-[1px] [animation-direction:reverse]" />

        <div className="absolute top-[60px] right-[44px] h-[320px] w-[560px] animate-float-card rounded-lg border border-line bg-white px-[17px] shadow-[0_26px_70px_rgba(22,33,54,0.12)] max-[650px]:right-[-32px] max-[650px]:w-[420px] max-[420px]:right-[-35px] max-[420px]:w-[370px]">
          <div className="flex h-[47px] items-center justify-between border-b border-line text-[13px] font-semibold text-ink">
            <b>Project overview</b>
            <span className="text-muted">•••</span>
          </div>
          <div className="flex gap-6 border-b border-line px-1 py-[14px] text-[13px] text-muted">
            <b className="border-b-2 border-brand pb-3 text-brand-dark">Timeline</b>
            <span>Board</span>
            <span>Table</span>
          </div>
          <div className="text-[13px]">
            <div className="grid grid-cols-[1.6fr_0.7fr_1.1fr] items-center gap-2 px-1.5 pt-[14px] pb-2 text-muted">
              <span>Task</span>
              <span>Owner</span>
              <span>Progress</span>
            </div>
            {heroTasks.map((task, index) => {
              const done = index === 1 || index === 3
              return (
                <div
                  key={task}
                  className="grid h-[37px] grid-cols-[1.6fr_0.7fr_1.1fr] items-center gap-2 border-t border-line text-ink"
                >
                  <span>
                    <i
                      className={cn(
                        'mr-[7px] inline-block h-[11px] w-[11px] -translate-y-0.5 rounded-[3px] border border-line align-[-2px] text-center text-[8px] leading-[10px] text-white',
                        done && 'border-brand bg-brand',
                      )}
                    >
                      {done ? '✓' : ''}
                    </i>
                    {task}
                  </span>
                  <span>
                    <i
                      className={cn(
                        'inline-block h-[18px] w-[18px] rounded-full',
                        heroOwners[index],
                      )}
                    />
                  </span>
                  <span>
                    <b className={cn('block h-2 rounded-[5px]', heroProgress[index])} />
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="absolute top-2 right-0 z-[2] w-[130px] animate-float-small rounded-lg border border-line bg-white px-[13px] py-[14px] shadow-[0_26px_70px_rgba(22,33,54,0.12)] max-[650px]:top-0 max-[650px]:right-[-3px]">
          <small className="block text-[11px] text-muted">AI suggested</small>
          <strong className="my-2 block text-[13px] text-ink">3 ways to save time</strong>
          <div className="text-right text-[30px] leading-[20px] text-brand-dark">↗</div>
        </div>

        <div className="absolute bottom-[28px] left-[22px] z-[2] flex animate-float-small items-center gap-[9px] rounded-lg border border-line bg-white px-[13px] py-[11px] shadow-[0_26px_70px_rgba(22,33,54,0.12)] [animation-direction:reverse] max-[650px]:bottom-[10px] max-[650px]:left-0">
          <span className="grid h-[22px] w-[22px] place-items-center rounded-[5px] bg-pale text-[12px] text-brand-dark">
            ✓
          </span>
          <div>
            <b className="mb-[3px] block text-[11px] text-ink">Campaign brief</b>
            <small className="block text-[11px] text-muted">Ready for review</small>
          </div>
        </div>
      </div>
    </section>
  )
}
