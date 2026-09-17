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
  `SiteHeader` is the only client component today.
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
  `text-faint`, `border-line`, `text-accent`, `bg-deep`, `text-on-deep`,
  `rounded-card`, `rounded-btn`, `shadow-card`, and `font-sans` instead of
  repeating the underlying hex values. The palette swaps per direction/mode, so
  hard-coded hex defeats the system. Arbitrary values (`text-[10px]`,
  `tracking-[-4.8px]`) are expected for the design's precise metrics.
- **Responsive breakpoints** mirror the source design: `max-[900px]`,
  `max-[650px]`, `max-[420px]`. Keep them consistent.
- **Conditional classes** go through `cn()` from `@/lib/utils`.
- **Motion** is CSS-only and must respect `prefers-reduced-motion` (handled in
  the base layer).

## Forms and integrations

_No forms ship yet._ When they do, follow this seam:

- Every form has a schema in `lib/schemas` and a server action in `lib/actions`;
  the schema is the single source of truth for validation.
- Server actions return discriminated state (`{ status, message, fieldErrors }`)
  the client can render directly. Never throw raw errors at the user.
- External calls happen only in server code. Read configuration and secrets from
  `process.env`, never hard-code them, and document new variables in
  `.env.example`.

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
