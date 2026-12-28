# Sketch Artist Website

A premium, mobile-first marketing website for a solo sketch artist.

## Tech Stack

- Next.js 16 (App Router, React 19)
- TypeScript
- Tailwind CSS v4
- ESLint
- Deploy target: Vercel

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

- `npm run dev` — start development server
- `npm run build` — production build
- `npm run start` — start production server
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript type checking
- `npm run generate:images` — regenerate placeholder SVG images

## Routes

- `/` — Home
- `/gallery` — Gallery with category filtering + lightbox
- `/pricing` — Pricing packages
- `/how-it-works` — Six-step process + photo guidance
- `/about` — About the artist
- `/order` — Order form (Tally embed)
- `/testimonials` — Customer reviews
- `/contact` — Contact information + form
- `/faq` — FAQ accordion
- `/blog` — Blog listing
- `/blog/[slug]` — Blog articles
- `/privacy-policy` — Privacy policy
- `/terms` — Terms & conditions

## Configuration

Copy `.env.example` to `.env.local` and fill in real values:

- `NEXT_PUBLIC_GA_ID` — Google Analytics Measurement ID
- `NEXT_PUBLIC_TALLY_ORDER_URL` — Tally order form URL

## Content

All business content lives in static TypeScript data files in `data/`:

- `data/site.ts` — brand, contact details, trust indicators, process steps
- `data/artworks.ts` — artwork items and categories
- `data/pricing.ts` — pricing plans, features, optional payment links
- `data/testimonials.ts` — customer reviews
- `data/faq.ts` — FAQ items
- `data/blog.ts` — blog articles

## Before Launch

- [ ] Replace all placeholder images in `public/images/` with the artist's real work
- [ ] Confirm artist name, WhatsApp number, email, Instagram and location in `data/site.ts`
- [ ] Confirm real pricing and delivery timelines in `data/pricing.ts`
- [ ] Collect and add genuine customer reviews to `data/testimonials.ts`
- [ ] Configure the Tally order form and set `NEXT_PUBLIC_TALLY_ORDER_URL`
- [ ] Create Razorpay payment links and add them to pricing plans
- [ ] Set `NEXT_PUBLIC_GA_ID` in `.env.local`

## Design System

Design tokens (colors, fonts, shadows) are defined in `app/globals.css` via Tailwind v4 `@theme`:

- Background: `#F8F5EF` (`bg-cream`)
- Primary text: `#171717` (`text-ink`)
- Secondary text: `#5E5A54` (`text-muted`)
- Border: `#DDD7CE` (`border-line`)
- Accent: `#8A6636` (`text-accent` / `bg-accent`)
- Accent on dark sections: `#B28A58` (`text-accent-bright`)
- Light accent: `#E9DFD0` (`bg-accent-light`)
- Dark section: `#171717` (`bg-dark`)

Fonts: Cormorant Garamond (display serif), Inter (body), Dancing Script (decorative accents).