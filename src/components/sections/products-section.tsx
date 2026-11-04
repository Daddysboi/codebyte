import { Arrow } from '@/components/ui/arrow'
import { products } from '@/lib/data/products'

/**
 * The two products, named. CodeByte sells two things and the page has to say so
 * plainly: CareByte, the clinical record, and ClaimsByte, the claims pipeline
 * that can run standalone or behind it.
 *
 * Two items, so not a grid of cards — a ruled pair of columns. The rule and the
 * smaller type keep the names reading as one company's products rather than two
 * more feature tiles.
 */
export function ProductsSection() {
  return (
    <section id="products" className="section-y bg-surface">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-5 font-mono text-label text-accent uppercase">
              Products
            </p>
            <h2 className="max-w-[560px] text-section font-semibold text-balance text-ink">
              Two products. One record.
            </h2>
          </div>
          <p className="max-w-[360px] text-lead text-muted">
            Buy the claims pipeline on its own, or both.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-16 max-[760px]:grid-cols-1 max-[760px]:gap-x-0">
          {products.map((product) => (
            <a
              key={product.name}
              href={product.href ?? '/contact'}
              className="group border-t border-line py-6"
            >
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="text-subtitle font-semibold text-ink transition-colors duration-300 group-hover:text-accent">
                  {product.name}
                </h3>
                <span className="font-mono text-label tracking-[0.16em] text-accent uppercase">
                  {product.sector}
                </span>
              </div>
              <p className="mt-3 max-w-[440px] text-note text-muted">
                {product.body}
              </p>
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
