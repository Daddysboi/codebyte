# Architecture

How the CodeByte site is organised and how it is intended to grow.

## Guiding principles

1. **A home page plus commercial and editorial routes.** `/` composes the
   marketing sections; `/emr`, `/pricing`, `/security`, `/contact` and `/blog`
   carry the commercial and editorial intent. Within a page, sections are the
   unit of composition.
2. **Presentation, content and integration are separated.** Sections are thin;
   content lives in `lib/data`; I/O will live in `lib/actions` when it exists.
3. **Server-first.** React Server Components are the default. Client components
   exist only where interactivity genuinely requires them.
4. **Utilities, not bespoke CSS.** The layout is Tailwind CSS utilities over a
   small set of design tokens. There is no custom class layer to maintain.
5. **Marketing site today; product surface tomorrow.** The folder layout
   reserves explicit space for future forms, a portal, and an API.

## Directory map

```
src/
  app/
    layout.tsx              # Root: html/body, metadata, viewport, analytics, site JSON-LD
    page.tsx                # The home page — composes every section in order
    globals.css             # Tailwind v4 import + @theme tokens + keyframes
    emr/page.tsx            # Commercial: EMR product page
    pricing/page.tsx        # Commercial: pricing structure + proposal CTA
    security/page.tsx       # Commercial/compliance: NDPA 2023 + controls
    contact/page.tsx        # Conversion: what to send, what happens next
    blog/page.tsx           # Editorial index
    blog/[slug]/page.tsx    # Editorial post, statically generated
    sitemap.ts              # Generated from routes + posts
    robots.ts
  components/
    brand/brand-mark.tsx    # Identity primitive (the wordmark)
    layout/                 # Site chrome: header (client) + footer + site-jsonld
    sections/               # Home page sections, plus blog + faq
    ui/                     # Reusable primitives (arrow, button-link, button, page-header)
  lib/
    data/content.ts         # Typed marketing content (nav, cards, links, …)
    data/blog.ts            # Typed editorial content (posts, blocks, lookups)
    data/faqs.ts            # Shared FAQ copy + FAQPage schema
    utils.ts                # cn() and small shared helpers
```

## Routing model

`/` is a composition, not an implementation. It renders sections in order:

```
Header → Hero → LogoStrip → Encounter → Intro → PricingTeaser → Hospital
       → Workflow → Teams → Products → EventBanner → Trust → Blog → Faq → Footer
```

Each section lives in `src/components/sections/<name>.tsx` and owns a stable
anchor (`#top`, `#solutions`, `#delivery`, `#faq`, …) where one is needed.

Everything else is a real route. **There are no placeholder anchors**: a link
in `navItems` or `footerColumns` must resolve to either an existing page or an
existing `id`. If a destination does not exist yet, do not link to it — either
build the page or drop the link. Dead anchors are a crawl-budget leak and a
trust signal, and on a commercial site they are the difference between a
prospect clicking and a prospect leaving.

## Layers

### Routes (`src/app`)

The root layout is deliberately minimal so a future `(portal)` or `(auth)` route
group can bring its own chrome without inheriting marketing UI. Marketing
chrome (`SiteHeader`, `SiteFooter`) is composed per page rather than inherited
from the layout, so an editorial or portal route can opt out of it.

### Content (`src/lib/data/`)

Plain, typed arrays and lookups (`navItems`, `featureCards`, `teamCards`,
`trustCards`, `footerColumns`, `posts`, `faqs`, …). Sections and pages map over
this data rather than defining content inline. When the site eventually reads
from a CMS or API, these modules become the query layer and their shape stays
stable.

### Structured data

JSON-LD is emitted from the data layer, never hand-written into markup:

- `components/layout/site-jsonld.tsx` — `Organization`, `WebSite`,
  `ProfessionalService` graph, mounted once in the root layout.
- `app/blog/[slug]/page.tsx` — `BlogPosting` + `BreadcrumbList`.
- `app/emr/page.tsx` — `SoftwareApplication`.
- `app/pricing/page.tsx` and `components/sections/faq-section.tsx` —
  `FAQPage`.

The canonical base URL comes from `NEXT_PUBLIC_SITE_URL`, defaulting to
`https://codebyte.com`. Set that env var before going to production so
canonicals, OG images and the sitemap all point at the real domain.

### Presentation (`src/components`)

- `ui/` — low-level primitives (`Arrow`, `ButtonLink`, `PageHeader`, plus the
  shadcn `Button`).
- `brand/` — the identity primitive (`BrandMark`).
- `layout/` — structural chrome (`SiteHeader`, `SiteFooter`, `SiteJsonLd`).
- `sections/` — presentational sections composed from data.

### Interaction

`SiteHeader` (header state), `Hero` (mount-triggered progress animation) and
`SectionReveals` (a null-rendering leaf observer) are the client components.
Everything else is a server component.

### Theme

The home page ships a single design — a near-black theme whose visual argument
is **the chart line**: the site is built to read like the clinical record the
product manages. A hospital experiences care as a ruled, timestamped document
with a spine, not as a marketing funnel, so the interface borrows that document's
grammar. Sections are stations on the spine; hairline rules separate them the way
ruled lines separate a chart, rather than muddy surface tints.

Three commitments hold the identity together, and a decision that violates one
is a mistake:

- **Amber marks the action, green marks the outcome, and the spectrum is real.**
  Amber (`--c-accent`) is the chart marker — the pen that highlights where
  CodeByte acts. It is always attached to meaning (an active step, a figure, a
  route forward), never a decorative wash. Green (`--c-green`) is the result
  colour and only the result colour: a claim approved, an order resolved, a
  connection healthy. The two secondary accents (`--c-accent-2`, a cool sky, and
  `--c-accent-3`, a teal) are genuinely different hues, not shades of the amber,
  so a numbered run (01/02/03/04) reads as a sequence rather than a shade ramp.
  `--c-danger` is reserved for form failures. Colour is a legend, not a palette.
- **Monospace is the record; sans is the reading.** Numerals, codes, IDs,
  timestamps and section ordinals are monospace and tabular (`tabular-nums`) so
  figures align in columns. Prose never gets mono. This is the single strongest
  reason a page reads as healthcare software rather than fintech.
- **Dark is a ward at night, not a trend.** The near-black canvas is the lit
  monitor in a low light; it is a reason, not a default.

There is no direction or mode switching, no `?d=` query parameter, and no
`data-direction` / `data-mode` attributes. Each section renders one structural
variant and reads its content from the data layer.

## Design system

Tailwind CSS v4 is configured CSS-first in `src/app/globals.css`:

- **Tokens** are declared in `@theme inline`, mapped to the palette's semantic
  variables: `--c-canvas`, `--c-surface`, `--c-surface-2`, `--c-ink`,
  `--c-muted`, `--c-faint`, `--c-line`, `--c-line-strong`, `--c-accent`,
  `--c-accent-ink`, `--c-accent-2`, `--c-accent-3`, `--c-accent-on-deep`,
  `--c-deep`, `--c-on-deep`, `--c-link`, `--c-life`, `--c-green`, `--c-danger`,
  plus structural vars (`--r-card`, `--r-btn`, `--sh-card`, `--sec-y`,
  `--sec-y-tight`) and the motion utilities. One palette block on `:root`
  defines the whole site; `color-scheme: dark` keeps native UI (scrollbars, form
  controls) in step. The surface ladder (`canvas #0d0d0d` → `surface #1c1c1c` →
  `surface-2 #2a2a2a`) is spaced so a card, a raised panel and a tint band are
  each visibly distinct from the canvas rather than three near-identical blacks.
- **The type scale is a second `@theme` block.** Six display steps
  (`--text-hero`, `--text-display`, `--text-title`, `--text-figure`,
  `--text-numeral`, `--text-watermark`), seven content steps
  (`--text-subtitle` … `--text-fine`) and three monospace steps (`--text-data`,
  `--text-label`, `--text-tag`). Display steps are fluid `clamp()` values with
  paired line-heights and letter-spacings, so a headline is the same size on
  every page. Components use the generated utilities (`text-hero`, `text-title`,
  `text-note`, …) rather than raw pixel sizes.
- **Section rhythm is fluid.** `.section-y` uses `--sec-y` and
  `.section-y-tight` uses `--sec-y-tight`, both `clamp()` values, so a section
  can sit close to the one it continues and open up when it starts a movement.
  The old single 128px block gave every section the same breath and so gave the
  page no emphasis.
- Components use token utilities (`bg-canvas`, `text-ink`, `text-muted`,
  `border-line`, `text-accent`, `bg-life`, `bg-deep`, `text-on-deep`,
  `rounded-card`, `shadow-card`). Arbitrary values remain only for precise
  non-typographic metrics — spacing, radii, tracking on a specific run of text.
- The design is responsive via Tailwind breakpoints (`max-[900px]`,
  `max-[650px]`, `max-[420px]`) that mirror the original breakpoints.
- Motion is CSS-driven and disabled under `prefers-reduced-motion` in the base
  layer. Home-page sections reveal once through `SectionReveals`: markup is
  visible by default and is only hidden after the leaf observer confirms the
  visitor can animate. Smooth scrolling is opted into by
  `[data-surface='marketing']`, so non-marketing surfaces keep native jumps.

## How the codebase grows

These are **reserved but not yet implemented**, listed so future work slots in
without disturbing the marketing pages.

| Concern              | Planned location                     | Notes |
| -------------------- | ------------------------------------ | ----- |
| Legal pages          | `src/app/<route>/page.tsx`           | Privacy, terms, DPA; footer links there today |
| Careers              | `src/app/careers/page.tsx`           | Only when there are roles to advertise |
| Authenticated portal | `src/app/(portal)/`                  | Own layout; no marketing chrome |
| Provider API         | `src/app/api/**/route.ts`            | Only when server actions are insufficient |
| Auth                 | `src/lib/auth/` or `src/server/auth` | Sessions + guards for `(portal)` |
| Data access / DB     | `src/server/`                        | Repositories/migrations; `lib/data` re-exports |
| Forms + validation   | `src/lib/actions` + `src/lib/schemas`| Server actions own all external I/O |
| Shared domain types  | `src/lib/types/`                     | Cross-cutting types |

### Growth rules

- New **public section** → `components/sections`, rendered from `src/app/page.tsx`.
- New **page** → add a route under `src/app`, then add it to `navItems`,
  `footerColumns` and `sitemap.ts` in the same change.
- New **link** → it must point at a route that exists or an `id` that exists.
- New **blog post** → add a `Post` to `lib/data/blog.ts`; the index, slug route
  and sitemap pick it up automatically.
- New **authenticated surface** → `(portal)` (create it when needed).
- New **endpoint** → prefer a server action; add `app/api` only for webhooks or
  non-React consumers.
- New **content** → extend `lib/data/content.ts` (or add a sibling module).
- New **integration** → server code only; never call external services directly
  from a component.

## Content integrity

This is a healthcare vendor, which makes the site's claims a regulated matter
rather than a copy preference. Two rules follow from that and are not
negotiable:

1. **No fabricated proof.** No invented testimonials, no stock photography
   presented as a named customer, no outcome metrics that were not measured.
   Health content is YMYL; unverifiable social proof is a ranking liability and
   a legal exposure, not a marketing asset. If a number cannot be substantiated,
   it does not go on the page.
2. **No third-party trademarks used as endorsement.** Vendor and infrastructure
   names may be referenced as plain text when they describe something true
   (standards adopted, technologies used), but never in a form that implies a
   client relationship, partnership or certification the company does not hold.
   Delete the claim rather than soften it.

Compliance language is Nigerian: the **Nigeria Data Protection Act 2023** and
its regulations. Citing HIPAA signals a misunderstanding of the applicable
regime and should not appear in copy.

## Rendering and performance

- Every route is statically prerendered; blog posts are built through
  `generateStaticParams`.
- Fonts are local (`next/font/local`), so there is no network fetch at build.
- `@vercel/analytics` is included in production builds only.
