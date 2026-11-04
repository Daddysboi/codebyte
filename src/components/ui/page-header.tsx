export function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string
  title: string
  lede: string
}) {
  return (
    <header className="border-b border-line bg-canvas">
      <div className="container-page pt-16 pb-14 max-[900px]:pt-12 max-[900px]:pb-10">
        <p className="mb-5 font-mono text-label text-faint uppercase">
          {eyebrow}
        </p>
        <h1 className="max-w-[820px] text-title font-semibold text-ink">
          {title}
        </h1>
        <p className="mt-6 max-w-[680px] text-lead text-muted">
          {lede}
        </p>
      </div>
    </header>
  )
}
