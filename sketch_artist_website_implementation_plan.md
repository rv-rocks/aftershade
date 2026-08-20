# Sketch Artist Website --- Complete Implementation Plan & AI Agent Task List

## 1. Project Goal

Build a premium, elegant, mobile-first website for a solo sketch artist.

The first release should be intentionally simple and inexpensive to
maintain.

### Recommended V1 Stack

-   Next.js
-   React
-   TypeScript
-   Tailwind CSS
-   ESLint
-   Vercel
-   Tally for order/contact forms
-   WhatsApp for direct customer communication
-   Razorpay Payment Links for payments
-   Google Analytics for basic analytics

### V1 does NOT need

-   Django
-   PostgreSQL
-   Supabase
-   Redis
-   Authentication
-   Admin dashboard
-   Custom CMS
-   Shopping cart
-   Custom payment backend
-   Complex API layer

The goal is:

> Premium design + simple architecture + fast launch + low maintenance.

------------------------------------------------------------------------

# 2. Architecture

``` text
                    Customer
                       |
                       v
              +------------------+
              |     Next.js      |
              | Premium Website  |
              +--------+---------+
                       |
          +------------+-------------+
          |            |             |
          v            v             v
       Tally        WhatsApp      Razorpay
      Forms          Orders       Payment Links
          |
          v
       Vercel
       Hosting
```

The website should be mostly static.

Business content should initially live in TypeScript data files rather
than a database.

------------------------------------------------------------------------

# 3. Website Pages

  \#   Page             URL
  ---- ---------------- -------------------
  1    Home             `/`
  2    Gallery          `/gallery`
  3    Pricing          `/pricing`
  4    How It Works     `/how-it-works`
  5    About Artist     `/about`
  6    Order            `/order`
  7    Testimonials     `/testimonials`
  8    Contact          `/contact`
  9    FAQ              `/faq`
  10   Blog             `/blog`
  11   Blog Article     `/blog/[slug]`
  12   Privacy Policy   `/privacy-policy`
  13   Terms            `/terms`

------------------------------------------------------------------------

# 4. Design Direction

The website should feel like:

-   Premium art studio
-   Editorial magazine
-   Minimal luxury
-   Handmade
-   Warm
-   Sophisticated
-   Artistic

It should NOT look like:

-   SaaS software
-   Generic ecommerce
-   Technology startup
-   Dashboard
-   Marketplace

The artwork must remain the visual focus.

------------------------------------------------------------------------

# 5. Design System

## Colors

``` text
Background:       #F8F5EF
White:            #FFFFFF
Primary Text:     #171717
Secondary Text:   #5E5A54
Border:           #DDD7CE
Warm Accent:      #B28A58
Light Accent:     #E9DFD0
Dark Section:     #171717
```

## Typography

Use:

-   Elegant serif font for major headings
-   Clean sans-serif for body and UI
-   Script/handwritten font only for small decorative accents

Do not overuse script typography.

## Visual Rules

-   Large whitespace
-   Thin borders
-   Editorial typography
-   Large artwork imagery
-   Subtle hover effects
-   Soft shadows
-   Minimal icons
-   Warm neutral background
-   Restrained rounded corners

------------------------------------------------------------------------

# 6. Recommended Project Structure

``` text
sketch-artist/
│
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   │
│   ├── gallery/
│   │   └── page.tsx
│   │
│   ├── pricing/
│   │   └── page.tsx
│   │
│   ├── how-it-works/
│   │   └── page.tsx
│   │
│   ├── about/
│   │   └── page.tsx
│   │
│   ├── order/
│   │   └── page.tsx
│   │
│   ├── testimonials/
│   │   └── page.tsx
│   │
│   ├── contact/
│   │   └── page.tsx
│   │
│   ├── faq/
│   │   └── page.tsx
│   │
│   ├── blog/
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       └── page.tsx
│   │
│   ├── privacy-policy/
│   │   └── page.tsx
│   │
│   └── terms/
│       └── page.tsx
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── MobileMenu.tsx
│   │   └── PageContainer.tsx
│   │
│   ├── common/
│   │   ├── SectionHeading.tsx
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   ├── Breadcrumb.tsx
│   │   └── Divider.tsx
│   │
│   ├── artwork/
│   │   ├── ArtworkCard.tsx
│   │   ├── ArtworkGrid.tsx
│   │   ├── ArtworkModal.tsx
│   │   └── CategoryFilter.tsx
│   │
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── FeaturedArtwork.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── HowItWorksPreview.tsx
│   │   ├── GiftBanner.tsx
│   │   └── TestimonialPreview.tsx
│   │
│   ├── pricing/
│   │   ├── PricingCard.tsx
│   │   └── PricingGrid.tsx
│   │
│   ├── testimonials/
│   │   └── TestimonialCard.tsx
│   │
│   ├── blog/
│   │   ├── BlogCard.tsx
│   │   └── BlogGrid.tsx
│   │
│   └── contact/
│       ├── ContactInfo.tsx
│       └── ContactForm.tsx
│
├── data/
│   ├── site.ts
│   ├── artworks.ts
│   ├── pricing.ts
│   ├── testimonials.ts
│   ├── faq.ts
│   └── blog.ts
│
├── public/
│   ├── images/
│   │   ├── hero/
│   │   ├── artworks/
│   │   │   ├── pencil/
│   │   │   ├── couple/
│   │   │   ├── family/
│   │   │   ├── pet/
│   │   │   └── celebrity/
│   │   ├── artist/
│   │   ├── testimonials/
│   │   └── blog/
│   ├── icons/
│   └── fonts/
│
├── lib/
│   ├── whatsapp.ts
│   └── utils.ts
│
├── types/
│   └── index.ts
│
├── AGENTS.md
├── README.md
├── package.json
├── next.config.ts
├── tsconfig.json
└── eslint.config.mjs
```

------------------------------------------------------------------------

# 7. Data Architecture

Do not hardcode business data inside components.

Use TypeScript data files.

## `data/site.ts`

Contains:

-   Artist/brand name
-   Tagline
-   WhatsApp number
-   Email
-   Instagram URL
-   Location
-   Social links
-   Site URL

## `data/artworks.ts`

Conceptual type:

``` ts
type Artwork = {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  featured: boolean;
};
```

## `data/pricing.ts`

Conceptual type:

``` ts
type PricingPlan = {
  id: string;
  title: string;
  size?: string;
  price: number;
  subjects: string;
  delivery: string;
  features: string[];
  paymentLink?: string;
};
```

## Other data

Create:

-   `testimonials.ts`
-   `faq.ts`
-   `blog.ts`

This makes V1 simple while leaving the door open for a CMS/database
later.

------------------------------------------------------------------------

# 8. Image Strategy

Artwork images are the most important assets on this website.

Use real artwork wherever possible.

Do not use AI-generated artwork as portfolio work unless it is genuinely
the artist's work and clearly represented.

Use:

-   Real sketches
-   Real artist photograph
-   Real customer images where permission exists
-   Real testimonials

Use Next.js image optimization.

Recommended image folders:

``` text
public/images/
├── hero/
├── artworks/
├── artist/
├── testimonials/
└── blog/
```

Use descriptive filenames and meaningful alt text.

------------------------------------------------------------------------

# 9. Home Page

Route:

`/`

Sections:

1.  Header
2.  Hero
3.  Trust indicators
4.  Featured artwork
5.  Gift CTA
6.  Why Choose Us
7.  How It Works preview
8.  Testimonials
9.  Final CTA
10. Footer

## Hero

Headline:

> Turn Your Memories Into Timeless Sketches

Supporting copy:

> Custom handmade sketches for your loved ones, beautiful memories and
> special occasions.

Primary CTA:

> Order Your Sketch

Secondary CTA:

> View Gallery

Trust indicators can include:

-   100% Handmade
-   Premium Quality
-   On-Time Delivery
-   Safe Packaging
-   Satisfaction Guaranteed

Only use claims that are actually true.

------------------------------------------------------------------------

# 10. Gallery Page

Route:

`/gallery`

Categories:

-   All
-   Pencil Portraits
-   Couple Sketches
-   Family Sketches
-   Pet Sketches
-   Celebrity Sketches
-   Color Sketches

Required components:

-   ArtworkCard
-   ArtworkGrid
-   CategoryFilter
-   ArtworkModal

Features:

-   Responsive grid
-   Category filtering
-   Hover effect
-   Fullscreen artwork preview
-   Keyboard-accessible modal

------------------------------------------------------------------------

# 11. Pricing Page

Route:

`/pricing`

Example packages:

-   A4 Pencil Portrait
-   A3 Pencil Portrait
-   A2 Pencil Portrait
-   Couple Sketch
-   Family Sketch
-   Pet Sketch

Each pricing card should show:

-   Package name
-   Price
-   Size
-   Number of subjects
-   Paper type
-   Delivery time
-   Features
-   Order CTA
-   Optional payment link

Pricing must come from `data/pricing.ts`.

Do not hardcode pricing inside JSX.

------------------------------------------------------------------------

# 12. How It Works Page

Route:

`/how-it-works`

Six-step process:

``` text
01 — Send Your Photo
02 — Choose Size
03 — Make Payment
04 — Sketch in Progress
05 — Preview & Approval
06 — Delivery
```

Add a section:

> What makes a good reference photo?

Explain:

-   Clear face
-   Good lighting
-   Good resolution
-   Avoid heavily blurred photos
-   Avoid faces hidden by objects

------------------------------------------------------------------------

# 13. About Page

Route:

`/about`

Sections:

-   Artist photograph
-   Artist story
-   Artistic philosophy
-   Experience
-   Statistics
-   Tools and materials
-   Final CTA

Potential statistics:

``` text
6+ Years Experience
1000+ Sketches Completed
500+ Happy Customers
100% Handmade
```

Only use real statistics. If unavailable, use placeholders until
confirmed.

------------------------------------------------------------------------

# 14. Order Page

Route:

`/order`

Use Tally for the initial order form.

Fields:

-   Full name
-   WhatsApp number
-   Email
-   Sketch type
-   Size
-   Number of subjects
-   Photo upload
-   Preferred delivery date
-   Additional instructions

The website should embed the Tally form.

Keep Tally-specific code isolated so it can be replaced later.

------------------------------------------------------------------------

# 15. WhatsApp Integration

Create:

`lib/whatsapp.ts`

It should generate WhatsApp URLs from messages.

Example prefilled message:

``` text
Hi, I would like to order a custom pencil sketch.

Sketch Type:
Size:
Number of Subjects:
```

Reusable CTA labels:

-   Order on WhatsApp
-   Chat With Artist
-   Ask About Custom Sketch
-   Ask a Question

The phone number must come from `data/site.ts` or configuration.

Never duplicate the number across components.

------------------------------------------------------------------------

# 16. Razorpay Payment Strategy

V1 should use Razorpay Payment Links.

Do NOT build a custom Razorpay checkout backend.

Flow:

``` text
Pricing
   ↓
Select Package
   ↓
Artist Confirms Order
   ↓
Razorpay Payment Link
   ↓
Customer Pays
```

Payment links can be stored with each pricing plan.

Never expose Razorpay secret keys in frontend code.

If API-based payment link creation is added later, it must be
server-side.

Test all payment links in test mode before production.

------------------------------------------------------------------------

# 17. Contact Page

Route:

`/contact`

Desktop layout:

``` text
+----------------------+----------------------+
| Contact Information  | Contact Form         |
|                      |                      |
| WhatsApp             | Name                 |
| Email                | Email                |
| Instagram            | Message              |
| Location             | [Send Message]       |
+----------------------+----------------------+
```

Include:

-   WhatsApp
-   Email
-   Instagram
-   Location if relevant
-   Tally/contact form

Add a map only if there is a physical studio/location worth showing.

------------------------------------------------------------------------

# 18. Testimonials Page

Route:

`/testimonials`

Display:

-   Customer name
-   Rating
-   Review
-   Artwork thumbnail
-   Optional customer image

Never invent testimonials.

Use only real reviews.

------------------------------------------------------------------------

# 19. FAQ Page

Route:

`/faq`

Recommended questions:

-   What photo should I send?
-   How long does a sketch take?
-   Do you ship outside the city?
-   Can I order a couple sketch?
-   Can I add multiple people?
-   Do you provide frames?
-   Can I request changes?
-   Is the original sketch delivered?
-   How does payment work?
-   Do you accept urgent orders?
-   What happens if I send a low-quality photo?
-   How will my artwork be packaged?

Use an accessible accordion.

------------------------------------------------------------------------

# 20. Blog

Routes:

-   `/blog`
-   `/blog/[slug]`

Initial articles:

1.  How to Choose the Perfect Photo for a Portrait Sketch
2.  5 Tips to Get the Best Pencil Sketch
3.  Pencil vs Color Portraits
4.  How a Portrait Sketch Is Made
5.  Best Gift Ideas for Birthdays and Anniversaries

Keep the blog static initially.

Introduce a CMS only when content volume justifies it.

------------------------------------------------------------------------

# 21. SEO

Every important page needs:

-   Unique title
-   Unique description
-   Canonical URL
-   Open Graph metadata
-   Social metadata
-   Proper H1
-   Correct H2 hierarchy
-   Image alt text
-   Sitemap
-   Robots file
-   Structured data where appropriate

Example homepage title:

``` text
Custom Pencil Portrait Sketches | Artist Name
```

Example description:

``` text
Handmade pencil portrait sketches created from your favorite memories.
Order custom portraits, couple sketches, family sketches and pet portraits.
```

Blog pages should generate metadata from article data.

------------------------------------------------------------------------

# 22. Performance

Targets:

``` text
Lighthouse Performance: 90+
Accessibility: 95+
Best Practices: 95+
SEO: 95+
```

Rules:

-   Use optimized images
-   Avoid huge JavaScript bundles
-   Avoid unnecessary dependencies
-   Use Server Components by default
-   Use Client Components only for interaction
-   Lazy-load appropriate content
-   Optimize fonts
-   Avoid autoplay video
-   Avoid unnecessary animation libraries
-   Use CSS transitions for simple effects

------------------------------------------------------------------------

# 23. Responsive Design

Design mobile-first.

Test:

-   360px
-   390px
-   430px
-   768px
-   1024px
-   1280px
-   1440px

There must be no:

-   Horizontal scrolling
-   Broken cards
-   Overflowing text
-   Cropped buttons
-   Navigation overflow

------------------------------------------------------------------------

# 24. Accessibility

Requirements:

-   Semantic HTML
-   Keyboard navigation
-   Visible focus states
-   Proper labels
-   Meaningful alt text
-   Accessible buttons
-   Accessible modal
-   Accessible mobile menu
-   Accessible accordion
-   Sufficient color contrast
-   Reduced-motion support

Use `<button>` for actions and links for navigation.

------------------------------------------------------------------------

# 25. Analytics

Use Google Analytics initially.

Track:

``` text
page_view
gallery_view
pricing_view
order_click
whatsapp_click
payment_click
contact_submit
```

Do not add a complex analytics platform unless needed.

------------------------------------------------------------------------

# 26. Development Phases

## Phase 1 --- Foundation

-   Create repository
-   Create Next.js application
-   Configure TypeScript
-   Configure Tailwind
-   Configure ESLint
-   Configure App Router
-   Configure fonts
-   Create design tokens
-   Create folder structure
-   Create `AGENTS.md`
-   Verify production build

## Phase 2 --- Design System

Build:

-   Header
-   Footer
-   Buttons
-   Typography
-   Cards
-   Containers
-   Section headings
-   Badges
-   Dividers
-   Mobile menu

## Phase 3 --- Content

Create:

-   Site data
-   Artwork data
-   Pricing data
-   Testimonials
-   FAQ
-   Blog data
-   Image assets

## Phase 4 --- Pages

Build in this order:

1.  Home
2.  Gallery
3.  Pricing
4.  How It Works
5.  About
6.  Testimonials
7.  FAQ
8.  Contact
9.  Order
10. Blog
11. Legal pages

## Phase 5 --- Integrations

-   Tally
-   WhatsApp
-   Razorpay Payment Links
-   Google Analytics

## Phase 6 --- SEO

-   Metadata
-   Sitemap
-   Robots
-   Open Graph
-   Structured data
-   Canonicals

## Phase 7 --- QA

-   TypeScript
-   ESLint
-   Production build
-   Desktop testing
-   Mobile testing
-   Accessibility
-   Performance
-   Broken links
-   Forms
-   Payment links
-   WhatsApp

## Phase 8 --- Deployment

``` text
GitHub
   ↓
Vercel
   ↓
Custom Domain
   ↓
Production
```

------------------------------------------------------------------------

# 27. AI Coding Agent Instructions

## Role

You are the lead frontend engineer responsible for implementing this
premium sketch artist website.

Your responsibility is to:

-   Build the website
-   Maintain the design system
-   Implement all pages
-   Keep code reusable
-   Optimize performance
-   Ensure accessibility
-   Ensure responsive behavior
-   Configure SEO
-   Integrate Tally, WhatsApp and Razorpay Payment Links
-   Test the application before completing tasks

Do not over-engineer the application.

------------------------------------------------------------------------

## Technology Constraints

Use:

-   Next.js
-   React
-   TypeScript
-   Tailwind CSS
-   ESLint
-   Vercel

Do not introduce:

-   Django
-   PostgreSQL
-   Supabase
-   Redis
-   GraphQL
-   Authentication
-   Custom CMS
-   Custom admin panel
-   Custom payment backend
-   Redux unless genuinely required
-   Large UI libraries unless genuinely necessary

Prefer native Next.js and React functionality.

------------------------------------------------------------------------

## Source of Truth

Before implementing Next.js functionality:

1.  Check the installed Next.js version.
2.  Read relevant documentation available for that version.
3.  Do not rely on potentially outdated framework knowledge.
4.  Follow current APIs for the installed version.
5.  Read `AGENTS.md` before coding.

------------------------------------------------------------------------

## Design Rules

The site must feel:

-   Elegant
-   Artistic
-   Minimal
-   Warm
-   Premium
-   Editorial
-   Handmade
-   Sophisticated

Artwork is the primary visual content.

Do not turn the site into a generic SaaS or ecommerce template.

------------------------------------------------------------------------

## Required Routes

Implement:

-   `/`
-   `/gallery`
-   `/pricing`
-   `/how-it-works`
-   `/about`
-   `/order`
-   `/testimonials`
-   `/contact`
-   `/faq`
-   `/blog`
-   `/blog/[slug]`
-   `/privacy-policy`
-   `/terms`

Every page should include:

-   Header
-   Footer
-   Responsive layout
-   Metadata
-   Correct heading hierarchy
-   Mobile navigation

------------------------------------------------------------------------

## Component Rules

Create reusable components before duplicating UI.

Required components include:

-   Header
-   Footer
-   MobileMenu
-   Button
-   SectionHeading
-   PageContainer
-   ArtworkCard
-   ArtworkGrid
-   ArtworkModal
-   CategoryFilter
-   PricingCard
-   TestimonialCard
-   BlogCard
-   FAQAccordion
-   ContactInfo

Use composition.

Avoid deeply nested, oversized components.

------------------------------------------------------------------------

## Server vs Client Components

Use Server Components by default.

Use `"use client"` only where needed for:

-   Gallery filtering
-   Modals
-   Mobile menu
-   Accordions
-   Other genuinely interactive UI

Do not convert complete pages to Client Components unnecessarily.

------------------------------------------------------------------------

## Images

Use Next.js image optimization.

Every image needs meaningful alt text.

Do not use:

-   Massive unoptimized images
-   Base64 images
-   Random external image URLs
-   AI-generated artwork as portfolio work

unless explicitly supplied/approved by the artist.

------------------------------------------------------------------------

## Content

Never invent:

-   Awards
-   Experience
-   Reviews
-   Customer names
-   Prices
-   Delivery promises
-   Locations
-   Business claims

If information is missing, use a clearly marked placeholder and document
what needs to be replaced.

------------------------------------------------------------------------

## Code Quality

-   Use strict TypeScript
-   Avoid `any`
-   Use meaningful names
-   Keep components focused
-   Reuse data
-   Avoid duplicate business information
-   Avoid unnecessary abstractions
-   Avoid premature optimization

------------------------------------------------------------------------

## Environment Variables

Use `.env.local` for secrets.

Provide `.env.example`.

Never commit secrets.

Never expose private secrets with `NEXT_PUBLIC_`.

------------------------------------------------------------------------

## Git

Use meaningful commits:

``` text
feat: create premium design system
feat: implement homepage
feat: add gallery
feat: add pricing page
feat: integrate order form
feat: add SEO metadata
fix: improve mobile gallery
```

------------------------------------------------------------------------

## Testing

Before completing every major task:

-   Run TypeScript checks
-   Run ESLint
-   Run production build
-   Check browser console
-   Test affected pages
-   Check responsive layout

For UI changes, visually inspect the result.

------------------------------------------------------------------------

## Definition of Done

A task is complete only when:

-   Code works
-   TypeScript passes
-   ESLint passes
-   Production build passes
-   Responsive behavior works
-   Accessibility is reasonable
-   SEO is implemented where relevant
-   No console errors exist
-   No broken links exist
-   No secrets are exposed
-   Existing pages are not broken

------------------------------------------------------------------------

## Agent Behavior

Do not ask unnecessary questions.

If information is missing:

1.  Identify the missing value.
2.  Use a clearly marked placeholder if implementation can continue.
3.  Document the replacement requirement.
4.  Continue with implementation.

Do not stop the entire project because an image, phone number or payment
link is missing.

------------------------------------------------------------------------

## Implementation Order

Follow exactly:

1.  Project initialization
2.  Design system
3.  Global layout
4.  Header/footer
5.  Static data
6.  Home
7.  Gallery
8.  Pricing
9.  How It Works
10. About
11. Testimonials
12. FAQ
13. Contact
14. Order
15. Blog
16. Legal pages
17. SEO
18. Analytics
19. Performance
20. Accessibility
21. QA
22. Deployment

------------------------------------------------------------------------

# 28. Master Task List

## Phase 0 --- Business Information

-   [ ] Confirm artist/brand name
-   [ ] Confirm domain
-   [ ] Confirm WhatsApp number
-   [ ] Confirm email
-   [ ] Confirm Instagram
-   [ ] Confirm location
-   [ ] Confirm actual pricing
-   [ ] Confirm delivery timelines
-   [ ] Confirm sketch categories
-   [ ] Collect artist photograph
-   [ ] Collect real artwork images
-   [ ] Collect real testimonials
-   [ ] Collect logo

## Phase 1 --- Setup

-   [ ] Create GitHub repository
-   [ ] Install supported Node.js version
-   [ ] Create Next.js project
-   [ ] Enable TypeScript
-   [ ] Enable ESLint
-   [ ] Configure Tailwind
-   [ ] Configure App Router
-   [ ] Configure fonts
-   [ ] Configure aliases
-   [ ] Create AGENTS.md
-   [ ] Create README
-   [ ] Run production build

## Phase 2 --- Design System

-   [ ] Configure colors
-   [ ] Configure typography
-   [ ] Configure spacing
-   [ ] Configure containers
-   [ ] Configure buttons
-   [ ] Configure cards
-   [ ] Configure borders
-   [ ] Configure focus states
-   [ ] Configure responsive behavior
-   [ ] Configure reduced motion

## Phase 3 --- Global Components

-   [ ] Header
-   [ ] Desktop navigation
-   [ ] Mobile navigation
-   [ ] Footer
-   [ ] Button
-   [ ] SectionHeading
-   [ ] PageContainer
-   [ ] Breadcrumb
-   [ ] Divider
-   [ ] CTA section

## Phase 4 --- Data

-   [ ] site.ts
-   [ ] artworks.ts
-   [ ] pricing.ts
-   [ ] testimonials.ts
-   [ ] faq.ts
-   [ ] blog.ts
-   [ ] TypeScript types
-   [ ] Placeholder data where required

## Phase 5 --- Images

-   [ ] Create image folders
-   [ ] Add hero image
-   [ ] Add artwork images
-   [ ] Add artist image
-   [ ] Add testimonial images
-   [ ] Add blog images
-   [ ] Optimize assets
-   [ ] Add alt text

## Phase 6 --- Home

-   [ ] Hero
-   [ ] CTAs
-   [ ] Trust indicators
-   [ ] Featured artwork
-   [ ] Gift banner
-   [ ] Why Choose Us
-   [ ] How It Works preview
-   [ ] Testimonials
-   [ ] Final CTA
-   [ ] Mobile QA
-   [ ] Desktop QA

## Phase 7 --- Gallery

-   [ ] Gallery page
-   [ ] Artwork card
-   [ ] Artwork grid
-   [ ] Category filter
-   [ ] Artwork modal
-   [ ] Keyboard support
-   [ ] Image optimization
-   [ ] Mobile QA
-   [ ] Desktop QA

## Phase 8 --- Pricing

-   [ ] Pricing page
-   [ ] Pricing card
-   [ ] A4 package
-   [ ] A3 package
-   [ ] A2 package
-   [ ] Couple package
-   [ ] Family package
-   [ ] Pet package
-   [ ] Payment links
-   [ ] WhatsApp CTA
-   [ ] Test buttons

## Phase 9 --- How It Works

-   [ ] Six-step process
-   [ ] Visual icons
-   [ ] Photo guidance
-   [ ] Quality examples
-   [ ] FAQ CTA
-   [ ] Order CTA

## Phase 10 --- About

-   [ ] Artist photo
-   [ ] Story
-   [ ] Philosophy
-   [ ] Experience
-   [ ] Statistics
-   [ ] Tools/materials
-   [ ] CTA

## Phase 11 --- Testimonials

-   [ ] Testimonial card
-   [ ] Real reviews
-   [ ] Ratings
-   [ ] Artwork references
-   [ ] Images
-   [ ] CTA

## Phase 12 --- FAQ

-   [ ] FAQ data
-   [ ] Accordion
-   [ ] Keyboard accessibility
-   [ ] Order CTA
-   [ ] WhatsApp CTA

## Phase 13 --- Contact

-   [ ] Contact layout
-   [ ] WhatsApp
-   [ ] Email
-   [ ] Instagram
-   [ ] Location
-   [ ] Contact form
-   [ ] Tally/contact integration
-   [ ] Map if required

## Phase 14 --- Order

-   [ ] Create Tally form
-   [ ] Customer fields
-   [ ] Sketch selection
-   [ ] Size selection
-   [ ] Subject count
-   [ ] Photo upload
-   [ ] Delivery information
-   [ ] Additional instructions
-   [ ] Notifications
-   [ ] Embed Tally
-   [ ] Mobile test
-   [ ] Desktop test

## Phase 15 --- Payments

-   [ ] Create Razorpay account
-   [ ] Complete required verification
-   [ ] Create payment links
-   [ ] Configure descriptions
-   [ ] Test payment links
-   [ ] Test UPI
-   [ ] Test success flow
-   [ ] Test failure flow
-   [ ] Add links to pricing cards

## Phase 16 --- Blog

-   [ ] Blog listing
-   [ ] Blog card
-   [ ] Blog article page
-   [ ] Add first article
-   [ ] Add second article
-   [ ] Add third article
-   [ ] Generate metadata
-   [ ] Add related articles
-   [ ] Add CTA

## Phase 17 --- Legal

-   [ ] Privacy Policy
-   [ ] Terms
-   [ ] Refund/cancellation policy if applicable
-   [ ] Shipping/delivery policy if applicable
-   [ ] Add footer links
-   [ ] Review content for actual business

## Phase 18 --- SEO

-   [ ] Homepage metadata
-   [ ] Gallery metadata
-   [ ] Pricing metadata
-   [ ] About metadata
-   [ ] Order metadata
-   [ ] Blog metadata
-   [ ] Sitemap
-   [ ] Robots
-   [ ] Canonicals
-   [ ] Open Graph
-   [ ] Social image
-   [ ] Structured data where appropriate
-   [ ] Verify H1/H2 structure
-   [ ] Verify image alt text

## Phase 19 --- Analytics

-   [ ] Create Google Analytics property
-   [ ] Add analytics
-   [ ] Track page views
-   [ ] Track gallery interactions
-   [ ] Track pricing interactions
-   [ ] Track WhatsApp clicks
-   [ ] Track order clicks
-   [ ] Track payment clicks
-   [ ] Track contact submissions

## Phase 20 --- Performance

-   [ ] Optimize images
-   [ ] Optimize fonts
-   [ ] Remove unused dependencies
-   [ ] Review Client Components
-   [ ] Review JavaScript bundle
-   [ ] Lazy-load appropriate content
-   [ ] Run Lighthouse
-   [ ] Fix performance issues
-   [ ] Verify Core Web Vitals

## Phase 21 --- Accessibility

-   [ ] Keyboard navigation
-   [ ] Focus states
-   [ ] Screen-reader labels
-   [ ] Alt text
-   [ ] Form labels
-   [ ] Modal accessibility
-   [ ] Mobile menu accessibility
-   [ ] Color contrast
-   [ ] Reduced-motion support

## Phase 22 --- Responsive QA

-   [ ] 360px
-   [ ] 390px
-   [ ] 430px
-   [ ] 768px
-   [ ] 1024px
-   [ ] 1280px
-   [ ] 1440px
-   [ ] Horizontal overflow check
-   [ ] Navigation check
-   [ ] Image check
-   [ ] Button check
-   [ ] Form check

## Phase 23 --- Functional QA

-   [ ] Navigation links
-   [ ] CTA buttons
-   [ ] WhatsApp
-   [ ] Tally
-   [ ] Payment links
-   [ ] Gallery filters
-   [ ] Artwork modal
-   [ ] FAQ accordion
-   [ ] Blog links
-   [ ] Contact form
-   [ ] 404 page
-   [ ] Browser console
-   [ ] Broken images
-   [ ] Broken links

## Phase 24 --- Production

-   [ ] Create Vercel project
-   [ ] Connect GitHub
-   [ ] Configure environment variables
-   [ ] Deploy preview
-   [ ] Test preview
-   [ ] Connect domain
-   [ ] Configure DNS
-   [ ] Deploy production
-   [ ] Verify HTTPS
-   [ ] Verify sitemap
-   [ ] Verify robots
-   [ ] Verify analytics
-   [ ] Verify payments
-   [ ] Verify WhatsApp
-   [ ] Final mobile test

## Phase 25 --- Launch

-   [ ] Final content review
-   [ ] Final pricing review
-   [ ] Final image review
-   [ ] Final legal review
-   [ ] Final SEO review
-   [ ] Final Lighthouse test
-   [ ] Final functional test
-   [ ] Repository backup
-   [ ] Document deployment
-   [ ] Document content updates
-   [ ] Launch

------------------------------------------------------------------------

# 29. Recommended AI-Agent Prompt Sequence

Do not tell an AI agent to build the entire website in one prompt.

Use milestones.

### Prompt 1 --- Foundation

> Initialize the project according to AGENTS.md. Do not build any pages
> yet. Set up Next.js, TypeScript, Tailwind, ESLint, folder structure,
> design tokens and global layout. Run the production build and fix all
> errors.

### Prompt 2 --- Design System

> Implement the global design system and reusable Header, MobileMenu,
> Footer, Button, SectionHeading and PageContainer components. Do not
> implement page-specific components yet.

### Prompt 3 --- Home

> Implement the Home page according to AGENTS.md. Use the existing
> design system and reusable components. Do not introduce new
> dependencies unless necessary.

### Prompt 4 --- Gallery

> Implement the Gallery page and reusable artwork components. Add
> category filtering and an accessible artwork modal. Follow the
> existing design system.

### Prompt 5 --- Pricing

> Implement the Pricing page using pricing data from data/pricing.ts.
> Add reusable pricing cards and configured payment/WhatsApp CTAs.

### Prompt 6 --- Supporting Pages

> Implement How It Works, About, Testimonials, FAQ and Contact using the
> existing design system and static data files.

### Prompt 7 --- Order

> Integrate the Tally order form into the Order page. Keep the
> integration isolated and responsive. Do not create a custom backend.

### Prompt 8 --- Payments

> Add configured Razorpay Payment Links to the pricing/order flow. Do
> not expose secrets or implement a custom payment backend.

### Prompt 9 --- Blog

> Implement the static Blog listing and dynamic blog article pages using
> data/blog.ts.

### Prompt 10 --- SEO

> Implement metadata, canonical URLs, sitemap, robots, Open Graph
> metadata and appropriate structured data.

### Prompt 11 --- QA

> Run TypeScript checks, ESLint, production build and inspect all pages
> at mobile and desktop widths. Fix all issues before reporting
> completion.

### Prompt 12 --- Production

> Prepare the project for Vercel deployment. Verify environment
> variables, production build, SEO files, analytics, external
> integrations and final responsive behavior.

------------------------------------------------------------------------

# 30. V1 vs V2

## V1 --- Launch

``` text
Next.js
Tailwind
Vercel
Tally
WhatsApp
Razorpay Payment Links
Google Analytics
```

Features:

-   Home
-   Gallery
-   Pricing
-   How It Works
-   About
-   Order
-   Testimonials
-   Contact
-   FAQ
-   Blog
-   SEO

## V2 --- After Business Validation

Only add these when order volume justifies them:

``` text
Customer accounts
Order tracking
Automated payments
Order database
Admin dashboard
Automatic emails
Cloud image storage
CRM
CMS
Automated notifications
```

Possible future architecture:

``` text
Next.js
   +
Backend/API
   +
PostgreSQL/Supabase
   +
Cloud Storage
   +
Razorpay API
   +
Email/WhatsApp automation
```

Do not build V2 infrastructure before the artist needs it.

------------------------------------------------------------------------

# 31. Final Principle

The most important rule for this project is:

> SIMPLE \> COMPLEX

Also:

> PREMIUM DESIGN \> TECHNICAL COMPLEXITY

> FAST LAUNCH \> OVER-ENGINEERING

> REAL ARTWORK \> DECORATIVE UI

> GOOD UX \> MORE FEATURES

> BUILD WHAT THE ARTIST NEEDS TODAY; ARCHITECT SO IT CAN GROW TOMORROW.
