import { Arrow } from '@/components/ui/arrow'
import { products } from '@/lib/data/products'

/**
 * Merged Products section combining "What we build" and "Products".
 * Shows two product cards (CareByte, ClaimsByte) with FHIR as a line under each.
 */
export function ProductsSectionMerged() {
  return (
    <section id="products" className="section-y">
      <div className="container-page">
        <div className="max-w-[640px]">
          <p className="mb-5 font-mono text-label text-accent uppercase">
            Products
          </p>
          <h2 className="text-section font-semibold text-balance text-ink">
            Two products. One record.
          </h2>
          <p className="mt-5 max-w-[460px] text-lead text-muted">
            Lab, pharmacy, radiology. And the claim that pays for it.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-5 max-[900px]:grid-cols-1">
          {products.map((product) => (
            <a
              key={product.name}
              href={product.href ?? '/contact'}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-surface p-6 shadow-card transition-colors duration-300 hover:border-accent/25"
            >
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="text-subtitle leading-snug font-semibold text-ink transition-colors duration-300 group-hover:text-accent">
                  {product.name}
                </h3>
                <span className="font-mono text-label tracking-[0.16em] text-accent uppercase">
                  {product.sector}
                </span>
              </div>
              <p className="mt-3 flex-1 text-note text-muted">{product.body}</p>
              <div className="mt-4 border-t border-line/60 pt-4">
                <p className="text-caption text-faint">
                  HL7 FHIR R4 interoperability
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-2 text-caption font-semibold text-ink transition-colors duration-300 group-hover:text-accent">
                {product.href === '/demo' ? 'Open the demo' : 'Join the waitlist'}
                <Arrow className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    'radial-gradient(closest-side, color-mix(in srgb, var(--c-amber) 22%, transparent), transparent)',
                }}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
