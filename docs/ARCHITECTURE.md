# Architecture

How the CodeByte site is organised and how it is intended to grow.

## Guiding principles

1. **One page, many sections.** The marketing surface is a single composed home
   page. Navigation is in-page anchors; sections are the unit of composition.
2. **Presentation, content and integration are separated.** Sections are thin;
   content lives in `lib/data`; I/O will live in `lib/actions` when it exists.
3. **Server-first.** React Server Components are the default. Client components
   exist only where interactivity genuinely requires them.
4. **Utilities, not bespoke CSS.** The layout is Tailwind CSS utilities over a
   small set of design tokens. There is no custom class layer to maintain.
5. **The marketing site is today; the product surface is tomorrow.** The folder
   layout reserves explicit space for future pages, forms and an API.

## Directory map

```
src/
  app/
    layout.tsx              # Root: html/body, metadata, viewport, analytics
    page.tsx                # The home page — composes every section in order
    globals.css             # Tailwind v4 import + @theme tokens + keyframes
  components/
    brand/brand-mark.tsx    # Identity primitive (the wordmark)
    layout/                 # Site chrome: header (client) + footer
    sections/               # The home page sections
    theme/                  # DirectionSwitcher (client) — design/mode preview
    ui/                     # Reusable primitives (arrow, button-link, button)
  lib/
    data/content.ts         # Typed marketing content (nav, cards, links, …)
    design/directions.ts    # Design directions, modes, and their metadata
    utils.ts                # cn() and small shared helpers
```

## The single-page model

`src/app/page.tsx` is a composition, not an implementation. It renders sections
in order:

```
Header → Hero → LogoStrip → Intro → Workflow → Teams
       → EventBanner → Integrations → Trust → Stories → Footer
```

Each section lives in `src/components/sections/<name>.tsx` and owns a stable
anchor (`#top`, `#solutions`, …) where one is needed. Because this is a single
page, navigation uses plain anchors rather than `next/link` routes.

## Layers

### Routes (`src/app`)

The root layout is deliberately minimal so a future `(portal)` or `(auth)` route
group can bring its own chrome without inheriting marketing UI. The only route
today is `/`.

### Content (`src/lib/data/content.ts`)

Plain, typed arrays and lookups (`navItems`, `featureCards`, `teamCards`,
`integrationNames`, `trustCards`, `stories`, `footerColumns`, …). Sections map
over this data rather than defining content inline. When the site eventually
reads from a CMS or API, this module becomes the query layer and its shape stays
stable.

### Presentation (`src/components`)

- `ui/` — low-level primitives (`Arrow`, `ButtonLink`, plus the shadcn `Button`).
- `brand/` — the identity primitive (`BrandMark`).
- `layout/` — structural chrome (`SiteHeader`, `SiteFooter`).
- `sections/` — presentational home-page sections composed from data.
- `theme/` — the `DirectionSwitcher` for previewing design directions.

### Interaction (`src/components/layout/site-header.tsx`, `src/components/theme/direction-switcher.tsx`)

`SiteHeader` owns the mobile menu and the dismissible announcement banner.
`DirectionSwitcher` owns the direction/mode preview and writes it to the URL
(`?d=…&m=…`) and `localStorage`. They are the only client components; everything
else is a server component.

### Directions (`src/lib/design/directions.ts`)

The home page renders four interchangeable design directions — `signal`,
`editorial`, `bento`, `kinetic` — each with a light and dark palette.
`page.tsx` reads `?d` / `?m`, resolves them with `resolveDirection` /
`resolveMode`, and sets `data-direction` / `data-mode` on the page wrapper.
Sections receive `direction` and branch on `directionMeta(direction)` for their
structural variant.

## Design system

Tailwind CSS v4 is configured CSS-first in `src/app/globals.css`:

- **Tokens** are declared in `@theme inline`, mapped to the active palette's
  semantic variables: `--c-canvas`, `--c-surface`, `--c-ink`, `--c-muted`,
  `--c-faint`, `--c-line`, `--c-accent`, `--c-accent-ink`, `--c-accent-on-deep`,
  `--c-deep`, `--c-on-deep`, `--c-link`, plus structural vars (`--r-card`,
  `--r-btn`, `--sh-card`, `--sec-pad`) and the motion utilities. Eight palette
  blocks cover every direction × mode; each is selected by
  `[data-direction][data-mode]`.
- **The brand gradient stage** (`--c-grad-1/2/3`, `--c-stage`) is
  direction-independent: the footer uses it to render the woven-gradient wordmark
  and glow. `editorial` and `kinetic` share this stage.
- Components use token utilities (`bg-canvas`, `text-ink`, `text-muted`,
  `border-line`, `text-accent`, `bg-deep`, `text-on-deep`, `rounded-card`,
  `shadow-card`) and arbitrary values for precise micro-typography and spacing.
- The design is responsive via Tailwind breakpoints (`max-[900px]`,
  `max-[650px]`, `max-[420px]`) that mirror the original breakpoints.
- Motion is CSS-only and disabled under `prefers-reduced-motion` in the base
  layer.

## How the codebase grows

These are **reserved but not yet implemented**, listed so future work slots in
without disturbing the marketing page.

| Concern              | Planned location                     | Notes |
| -------------------- | ------------------------------------ | ----- |
| Additional pages     | `src/app/<route>/page.tsx`           | Legal, careers, etc. |
| Authenticated portal | `src/app/(portal)/`                  | Own layout; no marketing chrome |
| Provider API         | `src/app/api/**/route.ts`            | Only when server actions are insufficient |
| Auth                 | `src/lib/auth/` or `src/server/auth` | Sessions + guards for `(portal)` |
| Data access / DB     | `src/server/`                        | Repositories/migrations; `lib/data` re-exports |
| Forms + validation   | `src/lib/actions` + `src/lib/schemas`| Server actions own all external I/O |
| Shared domain types  | `src/lib/types/`                     | Cross-cutting types |

### Growth rules

- New **public section** → `components/sections`, rendered from `src/app/page.tsx`.
- New **page** → add a route under `src/app` and update `navItems`.
- New **authenticated surface** → `(portal)` (create it when needed).
- New **endpoint** → prefer a server action; add `app/api` only for webhooks or
  non-React consumers.
- New **content** → extend `lib/data/content.ts` (or add a sibling module).
- New **integration** → server code only; never call external services directly
  from a component.

## Rendering and performance

- The page is fully static; only the header ships client JavaScript.
- Fonts use a system stack (no network fetch at build).
- `@vercel/analytics` is included in production builds only.
