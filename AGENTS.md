# AGENTS.md

Working agreements for anyone (human or AI) changing this repository.

## What this project is

The CodeByte marketing site: a single, self-contained home page built from a
landing-page design and implemented entirely with Tailwind CSS utilities. It is
the company's public surface and is structured to grow — the folder layout keeps
clear seams for future pages, forms, and backend integrations.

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
2. **Content lives in `src/lib/data/content.ts`.** Lists (team cards,
   integrations, footer columns, nav, …) are typed data. Don't bury arrays of
   content inside components — section headings and one-off copy may stay inline.
3. **Styling is Tailwind utilities only.** No bespoke CSS classes. The design
   tokens live in `src/app/globals.css` under `@theme` (`bg-canvas`,
   `bg-surface`, `text-ink`, `text-muted`, `text-faint`, `border-line`,
   `text-accent`, `bg-deep`, `text-on-deep`, `font-sans`, motion). The palette
   is resolved per **direction** (`signal`, `editorial`, `bento`, `kinetic`) and
   **mode** (`light`, `dark`) from `data-direction` / `data-mode` on the page
   wrapper. Reach for a token when one exists; arbitrary values are fine for the
   design's precise typography and spacing.
4. **Server components by default.** `SiteHeader` and `DirectionSwitcher` are
   the client components (menu, banner, design switcher). Keep new client
   boundaries at the leaf.
5. **Sections take a `direction` prop.** A section component receives the
   resolved direction and branches on `directionMeta(direction)` for its
   structural variant; it reads content from the data layer. Section order is
   the page's contract — see `src/app/page.tsx`.
6. **No comments unless they explain *why*.** Code should read itself.
7. **This is a one-page site.** Navigation uses in-page anchors (`#solutions`,
   `#pricing`, …). Keep the `navItems` hrefs and the section anchors in sync.

## Adding things

- New section → `src/components/sections/<name>.tsx`, render it from
  `src/app/page.tsx`, and add an entry to `navItems` in `content.ts`.
- New content → add a typed export to `src/lib/data/content.ts` and map over it.
- New UI primitive → `src/components/ui`.
- New interactive widget → a leaf `'use client'` component, kept as small as
  possible.

## Before finishing

- `corepack pnpm typecheck` and `corepack pnpm build` pass.
- Content is data-driven, not hard-coded.
- Styling uses Tailwind utilities and the `@theme` tokens — no new CSS classes.
- Anchor `id`s still resolve; the page renders with no horizontal overflow.
