# Coding standards

Conventions used throughout this repository.

## Language and tooling

- **TypeScript, strict.** No `any`; prefer precise types and `readonly` data.
- **No `ignoreBuildErrors`.** `corepack pnpm typecheck` and `corepack pnpm build`
  must pass.
- **Path aliases.** Import from `@/…` (maps to `src/…`), never long relative
  chains like `../../../`.
- **Formatting.** 2-space indent, single quotes, no semicolons in `ts`/`tsx`
  unless required. Keep files focused and short.

## Components

- **Server components by default.** Add `'use client'` only when a component
  needs state, effects, browser APIs or event handlers — and push it to the leaf.
  `SiteHeader`, `Hero` and the leaf `SectionReveals` are the client components.
- **One component per concern.** Sections live in `components/sections`;
  structural chrome in `components/layout`; primitives in `components/ui`.
- **Props are explicit.** Use inline prop types for small components; export a
  named `interface` when it is reused.
- **Compose, don't duplicate.** Reach for the shared primitives (`ButtonLink`,
  `Arrow`) before writing new markup.
- **No comments unless they explain *why*.** Names should carry the *what*.

## Data and content

- Lists and repeated content come from `src/lib/data/content.ts`. If you are
  mapping over an array in a component, the array belongs in the data layer.
- Section headings, eyebrows and one-off marketing copy may stay inline in the
  section that owns them.
- Export typed shapes for data (`FeatureCard`, `TeamCard`, …) so the compiler
  catches drift.

## Styling

- **Tailwind utilities only.** Do not add bespoke CSS classes; `globals.css`
  holds the Tailwind import, the `@theme` tokens, the base layer and keyframes —
  nothing else.
- **Prefer tokens.** Use `bg-canvas`, `bg-surface`, `text-ink`, `text-muted`,
  `text-faint`, `border-line`, `text-accent`, `bg-life`, `bg-deep`,
  `text-on-deep`, `text-accent-ink`, `rounded-card`, `rounded-btn`,
  `shadow-card`, and `font-sans` instead of repeating the underlying hex values.
  The palette lives in one place on `:root`, so hard-coded hex defeats the
  system. Non-typographic arbitrary values (`tracking-[-4.8px]`, `p-[18px]`) are
  expected for the design's precise metrics.
- **Type comes from the ladder, never from a raw pixel value.** `globals.css`
  defines the site's type scale as `@theme` tokens, and every piece of text uses
  one of them: `text-hero`, `text-display`, `text-title`, `text-figure`,
  `text-numeral`, `text-watermark` (display); `text-subtitle`, `text-heading`,
  `text-lead`, `text-read`, `text-note`, `text-caption`, `text-fine` (content);
  `text-data`, `text-label`, `text-tag` (the record's monospace). Each token
  carries its own line-height and letter-spacing, so `leading-*` / `tracking-*`
  overrides are the exception, not the norm. **Do not write `text-[13px]`.** If
  no step fits, add a named step to the ladder rather than a one-off size; the
  whole point is that twenty-five near-identical sizes collapsed into one
  deliberate set.
- **The app mock is the one dense surface.** `components/demo` and
  `components/emr` render a screenshot of the product and keep their own compact
  8–12px ladder. They are exempt from the marketing ladder, but they still use
  integer sizes — no half-pixels.
- **Text on a coloured fill** uses the matching ink token (`text-accent-ink` on
  `bg-accent`/`bg-life`, `text-on-deep` on `bg-deep`) rather than a literal
  `text-white`, so contrast survives a palette change.
- **Responsive breakpoints** mirror the source design: `max-[900px]`,
  `max-[650px]`, `max-[420px]`. Keep them consistent.
- **Conditional classes** go through `cn()` from `@/lib/utils`.
- **Motion** is CSS-driven and must respect `prefers-reduced-motion` (handled in
  the base layer). Section reveals are armed by one leaf observer; no-JS,
  crawler and missing-`IntersectionObserver` renders stay fully visible.

## Forms and integrations

`/contact` is the reference implementation — `lib/schemas/lead.ts`,
`lib/actions/submit-lead.ts`, `components/forms/lead-form.tsx`. Follow it:

- Every form has a schema in `lib/schemas` and a server action in `lib/actions`;
  the schema is the single source of truth for validation.
- Server actions return discriminated state (`{ status, message, fieldErrors,
  values }`) the client can render directly. Never throw raw errors at the
  user.
- **The action returns the parsed input on every path, including failures.**
  React resets a form once its action resolves, so a state that omits the
  submitted values silently deletes everything the visitor typed — and any
  message inviting them to try again becomes a lie. Seed the controls from
  `values` with `defaultValue` / `defaultChecked`.
- **A missing integration must fail visibly.** If the delivery target is not
  configured, the action returns an error state; it never claims success and
  never points the visitor at a fallback channel that does not exist. Do not
  invent a contact address to paper over an unconfigured variable.
- `aria-invalid` is set from `fieldErrors`, not hard-coded — a pristine form
  must not be announced as invalid to a screen reader.
- A visually hidden control still needs its focus ring drawn on the wrapping
  label (`has-focus-visible:outline-*`); a `sr-only` input cannot show one.
- External calls happen only in server code. Read configuration and secrets from
  `process.env`, never hard-code them, and document new variables in
  `.env.example`.
- Never surface provider internals in an error message: a webhook URL is a
  credential, and provider error bodies can echo the payload back at the
  visitor.

## Accessibility

- One `<h1>` per page; headings descend in order.
- Interactive elements are real `<button>` / `<a>` elements with accessible
  names (`aria-label` where the label is not text).
- Decorative visuals are hidden from assistive tech (`aria-hidden` on the
  `Arrow` primitive).
- Colour is never the only signal; pair it with text or an icon.

## Git

- Small, focused commits with imperative subjects ("Port hero to Tailwind", not
  "added stuff").
- Never commit secrets, build output or `node_modules`.
- Run `corepack pnpm typecheck` and `corepack pnpm build` before committing.
