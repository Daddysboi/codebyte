import { ganttBars, ganttRows } from '@/lib/data/content'
import { cn } from '@/lib/utils'

export function WorkflowSection() {
  return (
    <section className="mx-auto grid max-w-[1260px] grid-cols-[0.8fr_1.2fr] items-center gap-16 px-5 pb-[112px] max-[900px]:grid-cols-1 max-[900px]:gap-10 max-[650px]:pb-[72px]">
      <div>
        <p className="mb-4 text-[13px] font-semibold tracking-[0.12em] text-muted uppercase">
          Powerful workflows
        </p>
        <h2 className="mb-5 text-[48px] font-semibold leading-[1.1] text-ink max-[650px]:text-[32px]">
          Your work needs more than a task manager
        </h2>
        <p className="text-[18px] leading-[1.4] text-muted">
          Manage complex projects with a single source of truth. Wrike gives every
          team the visibility and flexibility to do their best work.
        </p>
        <div className="mt-8 mb-8 flex gap-6 border-b border-line text-[16px] text-muted">
          <b className="border-b-2 border-brand pb-3 text-brand-dark">AI agents</b>
          <span>Projects</span>
          <span>Reports</span>
          <span>Automations</span>
        </div>
        <h3 className="mb-2 text-[24px] font-semibold leading-[1.2] text-ink">
          A powerful ideation hub for all teams
        </h3>
        <p className="text-[16px] leading-[1.5] text-muted">
          Collect ideas, prioritize opportunities, and turn plans into action with
          customizable workflows.
        </p>
        <ul className="mt-3 list-none p-0 text-[16px] leading-[1.8] text-muted">
          <li className="before:mr-2 before:text-brand-dark before:content-['✓']">
            Strategic planning
          </li>
          <li className="before:mr-2 before:text-brand-dark before:content-['✓']">
            Request forms
          </li>
          <li className="before:mr-2 before:text-brand-dark before:content-['✓']">
            Workflow automation
          </li>
        </ul>
      </div>

      <div className="rounded-lg border border-line bg-white p-6 shadow-[0_25px_70px_rgba(22,33,54,0.1)]">
        <div className="flex justify-between border-b border-line pb-5 text-[16px] font-semibold text-ink">
          Campaign launch
          <span className="text-muted">•••</span>
        </div>
        {ganttRows.map((row, index) => (
          <div
            key={row}
            className="grid h-[52px] grid-cols-[1.1fr_1.4fr] items-center border-b border-line text-[16px] text-muted last:border-b-0"
          >
            <span>{row}</span>
            <i className={cn('block h-[16px] rounded-[4px]', ganttBars[index])} />
          </div>
        ))}
      </div>
    </section>
  )
}
