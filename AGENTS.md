# AGENTS.md

Working agreements for anyone (human or AI) changing this repository.

## What this project is

The CodeByte marketing site: a home page composed of landing-page sections,
plus the commercial (`/emr`, `/pricing`, `/security`, `/contact`) and editorial
(`/blog`) routes those pages depend on. It is implemented entirely with
Tailwind CSS utilities. It is the company's public surface and is structured to
grow — the folder layout keeps clear seams for future pages, forms, and
backend integrations.

## Commands

```bash
corepack pnpm install     # install deps (pnpm is pinned via packageManager)
corepack pnpm dev         # dev server
corepack pnpm typecheck   # must pass before you are done
corepack pnpm build       # must pass before you are done
```

Do not leave the tree with typecheck or build failures.

## Rules of the road

1. **Read the docs first.** `docs/ARCHITECTURE.md` explains where code belongs;
   `docs/CODING_STANDARDS.md` explains how it should look.
2. **Content lives in `src/lib/data/`.** `content.ts` holds marketing content
   (nav, cards, links, …), `blog.ts` holds editorial posts, `faqs.ts` holds
   shared FAQ copy. They are typed data. Don't bury arrays of content inside
   components — section headings and one-off copy may stay inline.
3. **Styling is Tailwind utilities only.** No bespoke CSS classes. The design
   tokens live in `src/app/globals.css` under `@theme` (`bg-canvas`,
   `bg-surface`, `text-ink`, `text-muted`, `text-faint`, `border-line`,
   `text-accent`, `bg-life`, `bg-deep`, `text-on-deep`, `font-sans`, motion).
   The palette is a single near-black theme — `#0d0d0d` canvas with amber
   `#ffa200` as the identity — declared once on `:root`. The identity is **the
   chart line**: amber marks the action, green (`text-green`) marks the outcome,
   `accent-2` (sky) and `accent-3` (teal) are the distinct secondary hues, and
   `danger` is reserved for form failures. Monospace is the record and sans is
   the reading. There is no light/dark or direction switching.
   **Type comes from the ladder, not from raw pixels.** `text-hero`,
   `text-display`, `text-title`, `text-figure`, `text-numeral`,
   `text-watermark`, `text-subtitle`, `text-heading`, `text-lead`, `text-read`,
   `text-note`, `text-caption`, `text-fine`, `text-data`, `text-label`,
   `text-tag`. Do not write `text-[13px]`; add a named step if none fits.
   Arbitrary values remain fine for spacing, radii and tracking. Section rhythm
   is `.section-y` / `.section-y-tight`.
4. **Server components by default.** `SiteHeader` (mobile menu) and `Hero`
   (mount-triggered progress animation) are the client components. Keep new
   client boundaries at the leaf.
5. **Sections are self-contained and stateless.** A section renders one
   structural variant and reads its content from the data layer. Section order
   is the home page's contract — see `src/app/page.tsx`.
6. **No comments unless they explain *why*.** Code should read itself.
7. **Every link resolves.** No placeholder `#` anchors and no dead routes. A
   link must point at a page that exists or an `id` that exists. If a
   destination does not exist, build it or drop the link.
8. **No unverified claims.** This is a healthcare vendor. Do not add invented
   testimonials, outcome metrics, customer counts, uptime figures, or
   certifications. Do not use third-party trademarks in a way that implies
   endorsement, partnership or client status. Compliance language is Nigerian
   (NDPA 2023), not HIPAA. See "Content integrity" in `docs/ARCHITECTURE.md`.

## Adding things

- New section → `src/components/sections/<name>.tsx`, render it from
  `src/app/page.tsx`, and add an entry to `navItems` in `content.ts`.
- New page → `src/app/<route>/page.tsx` with its own `metadata`, then add it to
  `navItems`, `footerColumns` and `src/app/sitemap.ts` in the same change.
- New blog post → add a `Post` to `src/lib/data/blog.ts`. The index, the slug
  route and the sitemap pick it up automatically.
- New content → add a typed export to the relevant `src/lib/data/*.ts` module
  and map over it.
- New UI primitive → `src/components/ui`.
- New interactive widget → a leaf `'use client'` component, kept as small as
  possible.

## Before finishing

- `corepack pnpm typecheck` and `corepack pnpm build` pass.
- Content is data-driven, not hard-coded.
- Styling uses Tailwind utilities and the `@theme` tokens — no new CSS classes.
- Every link resolves to a real route or a real `id`.
- Structured data (JSON-LD) is emitted from the data layer on new pages.
- No unverified claims, testimonials, metrics or third-party trademarks.
- Anchor `id`s still resolve; every page renders with no horizontal overflow.
