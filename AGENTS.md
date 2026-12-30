<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Sketch Artist Website — Project Context

Premium sketch artist marketing site. See `sketch_artist_website_implementation_plan.md` in the repo root for the full plan (already moved to `sketch_artist_website_implementation_plan.md` at repo root).

## Tech

- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, ESLint
- No database, no auth, no CMS. Static TypeScript data files in `data/`.

## Structure

- `app/` — routes (App Router)
- `components/` — reusable components (layout, common, artwork, home, pricing, testimonials, blog, contact, order, faq)
- `data/` — all business content
- `lib/` — helpers (whatsapp, analytics, utils)
- `types/` — shared TypeScript types
- `public/images/` — artwork, hero, artist, blog images (placeholders for now)

## Conventions

- Server Components by default; `"use client"` only for interactive UI (menus, modals, filters, accordions, forms)
- All business data in `data/`, never hardcoded in components
- WhatsApp number, email, social links, prices, and testimonials are placeholders — replace before launch
- Payment links are optional per plan; never expose secret keys in frontend code
- Run `npm run typecheck` and `npm run lint` before considering a task complete

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
