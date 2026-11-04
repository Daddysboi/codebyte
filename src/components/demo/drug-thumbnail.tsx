import type { DosageForm } from '@/lib/data/demo-pharmacy'
import { cn } from '@/lib/utils'

const DRUG_IMAGE: Record<DosageForm, string> = {
  Tablet: '/demo/drugs/tablet.svg',
  Capsule: '/demo/drugs/capsule.svg',
  Syrup: '/demo/drugs/bottle.svg',
  Suspension: '/demo/drugs/bottle.svg',
  Liquid: '/demo/drugs/bottle.svg',
  Lotion: '/demo/drugs/bottle.svg',
  Injection: '/demo/drugs/vial.svg',
  Infusion: '/demo/drugs/vial.svg',
  Cream: '/demo/drugs/tube.svg',
  Gel: '/demo/drugs/tube.svg',
  Ointment: '/demo/drugs/tube.svg',
  'Eye Drop': '/demo/drugs/dropper.svg',
  Drop: '/demo/drugs/dropper.svg',
  Inhaler: '/demo/drugs/inhaler.svg',
  Powder: '/demo/drugs/sachet.svg',
  Suppository: '/demo/drugs/capsule.svg',
  Consumables: '/demo/drugs/box.svg',
}

/**
 * A synthetic pack shot for a stock row. These are generic illustrations, not
 * photographs of any real product, so the preview never implies a manufacturer
 * or a brand.
 */
export function DrugThumbnail({
  form,
  className,
}: {
  form: DosageForm
  className?: string
}) {
  return (
    <span
      className={cn(
        'flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-slate-50',
        className,
      )}
    >
      <img
        src={DRUG_IMAGE[form]}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
    </span>
  )
}
