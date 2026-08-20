# Sketch Artist Website

A premium, mobile-first website for a solo sketch artist. Built with
Next.js (App Router), React, TypeScript, Tailwind CSS v4 and ESLint.
Mostly static: business content lives in TypeScript data files, not a
database.

The full implementation plan is in
[`sketch_artist_website_implementation_plan.md`](sketch_artist_website_implementation_plan.md).
Agent instructions are in [`AGENTS.md`](AGENTS.md).

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

## Pages

| Page           | Route            |
| -------------- | ---------------- |
| Home           | `/`              |
| Gallery        | `/gallery`       |
| Pricing        | `/pricing`       |
| How It Works   | `/how-it-works`  |
| About          | `/about`         |
| Order          | `/order`         |
| Testimonials   | `/testimonials`  |
| Contact        | `/contact`       |
| FAQ            | `/faq`           |
| Blog           | `/blog`          |
| Blog article   | `/blog/[slug]`   |
| Privacy Policy | `/privacy-policy`|
| Terms          | `/terms`         |

## Environment variables

See `.env.example`. The only variable is:

- `NEXT_PUBLIC_GA_ID` — Google Analytics 4 measurement ID. Leave empty to
  disable analytics.

All other business values (phone, email, Tally forms, site URL) live in
`data/site.ts` so there is a single source of truth.

## Integrations

- **Tally** — order and contact forms are embedded via
  `components/tally/TallyEmbed.tsx`. Set the real form URLs in
  `data/site.ts` (`tallyOrderFormUrl`, `tallyContactFormUrl`).
- **WhatsApp** — `lib/whatsapp.ts` builds `wa.me` links from the number in
  `data/site.ts`. Never duplicate the number in components.
- **Razorpay** — V1 uses Payment Links only. Add links to
  `paymentLink` in `data/pricing.ts`. No secrets in frontend code.

## Content checklist (replace before launch)

Everything marked `PLACEHOLDER` in the code must be replaced:

- [ ] Brand/artist name, domain, WhatsApp number, email, Instagram,
      location — `data/site.ts`
- [ ] Real artwork images — `public/images/artworks/**` (regenerate
      placeholders with `node scripts/generate-placeholders.mjs` only if
      you need to reset them)
- [ ] Real hero, artist and blog images — `public/images/**`
- [ ] Image alt text — `data/artworks.ts`, `data/blog.ts`
- [ ] Actual prices and delivery times — `data/pricing.ts`
- [ ] Razorpay payment links (test mode first) — `data/pricing.ts`
- [ ] Real testimonials only — `data/testimonials.ts`
- [ ] Tally form URLs — `data/site.ts`
- [ ] Real statistics — `app/about/page.tsx`
- [ ] Legal review of privacy policy and terms —
      `app/privacy-policy/page.tsx`, `app/terms/page.tsx`
- [ ] Google Analytics ID — `.env.local`

## Deployment (Vercel)

1. Push the repository to GitHub.
2. Import the project in Vercel (framework preset: Next.js).
3. Set `NEXT_PUBLIC_GA_ID` in the Vercel environment variables.
4. Connect the custom domain and verify DNS.
5. Verify in production: sitemap (`/sitemap.xml`), robots
   (`/robots.txt`), analytics, WhatsApp links, Tally forms and payment
   links.