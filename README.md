# CodeByte Website

The marketing website for **CodeByte Technologies** — the company behind
**ClaimsByte** (healthcare claims middleware) and **CareByte** (an
encounter-centric mobile EMR), and the team that delivers client software
projects such as Southward Hospital and D-Ace Medical Academy.

The home page is built from a landing-page design and implemented entirely with
Tailwind CSS utilities. Built with Next.js 16 (App Router), React 19, Tailwind
CSS v4 and shadcn-style components on Base UI.

## Quick start

```bash
corepack pnpm install
corepack pnpm dev
```

Open http://localhost:3000.

## Scripts

| Script           | Purpose                    |
| ---------------- | -------------------------- |
| `pnpm dev`       | Start the dev server       |
| `pnpm build`     | Production build           |
| `pnpm start`     | Serve the production build |
| `pnpm typecheck` | TypeScript, no emit        |

> pnpm is pinned via `packageManager`, so `corepack pnpm …` always serves the
> project's exact version.

## Project structure

```
src/
  app/
    layout.tsx           # Root layout, metadata, viewport, analytics
    page.tsx             # The single home page — composes all sections
    globals.css          # Tailwind import + @theme tokens + keyframes
  components/
    brand/               # Wordmark and identity primitives
    layout/              # Site header (client) + footer
    sections/            # Home page sections
    ui/                  # Reusable primitives (arrow, button-link, button)
  lib/
    data/content.ts      # Typed marketing content (nav, cards, links)
    utils.ts             # cn() and shared helpers
```

## Documentation

- `AGENTS.md` — working agreements for humans and AI agents
- `docs/ARCHITECTURE.md` — how the codebase is organised and how it grows
- `docs/CODING_STANDARDS.md` — style and conventions

## Roadmap

The structure is intentionally prepared for the next step: additional pages and
a client/partner portal. See `docs/ARCHITECTURE.md` for the reserved route
groups and data-access seams.
