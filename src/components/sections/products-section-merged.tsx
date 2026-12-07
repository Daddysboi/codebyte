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
          <p
            data-reveal="pending"
            className="mb-5 font-mono text-label text-accent uppercase group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            Products
          </p>
          <h2
            data-reveal="pending"
            style={{ animationDelay: '80ms' }}
            className="text-section font-semibold text-balance text-ink group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            Two products. One record.
          </h2>
          <p
            data-reveal="pending"
            style={{ animationDelay: '160ms' }}
            className="mt-5 max-w-[460px] text-lead text-muted group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-section-rise"
          >
            Lab, pharmacy, radiology. And the claim that pays for it.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-5 max-[900px]:grid-cols-1">
          {products.map((product, index) => (
            <a
              key={product.name}
              href={product.href ?? '/contact'}
              data-reveal="pending"
              style={{ animationDelay: `${index * 100}ms` }}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-surface p-6 shadow-card transition-colors duration-300 hover:border-accent/25 group-data-[motion=ready]:data-[reveal=pending]:opacity-0 data-[reveal=done]:animate-card-rise"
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
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
