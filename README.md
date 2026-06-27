# EKAM — AI Automation for Real Estate

A premium, conversion-focused marketing website for **EKAM**, an AI automation
agency that builds custom AI systems for real estate businesses (lead
qualification, instant follow-up, appointment booking, CRM automation, AI
voice/chat agents). The site's single goal is to **generate booked discovery
calls**.

Built with **Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer
Motion · Lucide**.

> **Note on Next.js version:** The brief specified Next.js 15. This project ships
> on **Next.js 16**, the current stable release and what `create-next-app`
> produces today. It is fully App-Router compatible and supersedes 15 — no code
> changes are needed to run it.

---

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev
# → http://localhost:3000

# 3. Production build
npm run build && npm start
```

Requires Node.js 18.18+ (Node 20+ recommended).

---

## Connect the contact form (capture real leads)

The booking form collects: **Name, Company, Email, Phone, Country, Monthly
Leads, CRM Used, Biggest Challenge**.

On submit it POSTs JSON to the URL in `NEXT_PUBLIC_LEAD_WEBHOOK_URL` and then
redirects to `/thank-you`.

```bash
cp .env.example .env.local
# then set:
NEXT_PUBLIC_LEAD_WEBHOOK_URL=https://your-n8n-or-make-or-ghl-webhook
```

The payload looks like:

```json
{
  "name": "Jane Doe",
  "company": "Doe Realty Group",
  "email": "jane@agency.com",
  "phone": "+1 555 000 0000",
  "country": "United States",
  "monthlyLeads": "150–500 / month",
  "crm": "GoHighLevel",
  "challenge": "Leads go cold before we follow up.",
  "source": "ekam.agency",
  "submittedAt": "2026-06-27T00:00:00.000Z"
}
```

If the variable is empty, the form simulates success in development so you can
demo the full flow before wiring a backend. **Wire a real webhook before going
live.**

---

## Before you launch — checklist

- [ ] **Replace the testimonials.** `src/lib/site.ts` ships clearly-labeled
      *sample* testimonials and a visible "Sample content" banner (controlled by
      `TESTIMONIALS_ARE_SAMPLES`). Swap in real, verifiable client quotes and set
      the flag to `false`. **Do not publish fabricated social proof.**
- [ ] **Set your scheduling link.** Update `SITE.calendarUrl` in
      `src/lib/site.ts` (currently a Calendly placeholder).
- [ ] **Wire the lead webhook** (see above).
- [ ] **Confirm contact details** — `SITE.email` and `SITE.url` in
      `src/lib/site.ts`.
- [ ] **Have the legal pages reviewed.** `/privacy` and `/terms` are general
      templates, not legal advice — review with an attorney.
- [ ] **Add a real OG/social share image** (see "Images" below).
- [ ] **Verify compliance copy** (TCPA / A2P 10DLC / CASL / GDPR) matches your
      actual practices per market.

---

## Editing content

Almost all copy and data lives in one file: **`src/lib/site.ts`**.
Sections, pain points, solutions, benefits, steps, industries, automation
examples, before/after rows, ROI defaults, FAQs, footer links, and form options
are all defined there — edit text in one place, no component digging required.

---

## Project structure

```
src/
  app/
    layout.tsx          # Root layout: fonts, SEO metadata, JSON-LD, global chrome
    page.tsx            # Homepage — composes all 15 sections
    globals.css         # Tailwind v4 @theme tokens, utilities, keyframes
    not-found.tsx       # 404
    thank-you/page.tsx  # Post-submit confirmation (noindex)
    privacy/page.tsx    # Privacy Policy (template)
    terms/page.tsx      # Terms of Service (template)
    sitemap.ts          # /sitemap.xml
    robots.ts           # /robots.txt
    icon.svg            # Brand favicon
  components/
    layout/             # navbar, footer, floating book button, mobile CTA bar, cookie banner
    sections/           # the 15 homepage sections (hero … contact)
    shared/             # reveal, glow, logo, section-heading, ops-console, legal-shell
    ui/                 # button (cva variants)
  lib/
    site.ts             # ← all content & config
    utils.ts            # cn() class helper
```

## The 15 sections

1. Hero (with a live "AI operations console" animation) · 2. Social proof
(integrations) · 3. Pain points · 4. AI solutions · 5. Benefits · 6. How it
works · 7. Why EKAM · 8. Industries · 9. Automation examples · 10. Before vs
after · 11. ROI calculator (interactive) · 12. Testimonials · 13. FAQ ·
14. Final CTA · 15. Footer — plus a booking form (`#book`) as the conversion
target.

---

## Design system

- **Dark, premium theme.** Ink `#07070b` surfaces, electric-blue `#4f7bff` →
  purple `#a855f7` gradients, glassmorphism, ambient glow, subtle background grid.
- **Typography:** Geist Sans (display + body) and Geist Mono (data/labels),
  self-hosted via the `geist` package (no external font fetch).
- **Motion:** Framer Motion — fade / lift / blur / stagger entrances, hover
  micro-interactions, animated gradients, marquee, button glow. Fully respects
  `prefers-reduced-motion`.
- **Accessibility:** semantic landmarks, labeled form fields, `aria` on
  interactive elements, visible focus rings, keyboard-friendly accordion/menu.
- Tokens are defined once in `globals.css` under `@theme`; change the palette
  there and it propagates everywhere.

---

## SEO

- Title, meta description, keywords, Open Graph + Twitter card, canonical, and
  `robots` directives are configured in `src/app/layout.tsx`.
- **JSON-LD** structured data (`Organization`, `WebSite`, `Service`) is injected
  in the layout.
- `sitemap.xml` and `robots.txt` generated automatically.
- Single semantic `<h1>` in the hero; section `<h2>`s with `aria` ids.

**Suggested meta (already set):**
- *Title:* EKAM — AI Automation for Real Estate | Qualify, Follow Up & Book 24/7
- *Description:* EKAM builds custom AI systems that qualify leads, follow up in
  seconds across SMS, email and WhatsApp, book appointments, and update your
  CRM — 24/7. Grow your real estate business without hiring more people.

---

## Images & illustrations

The site is intentionally illustration-light and uses a custom-built animated
hero console instead of stock imagery, so it ships with **no external image
dependencies**. If you want to add a social share image and richer visuals:

- **OG / social share image** (`1200×630`). Add `src/app/opengraph-image.png`
  (or `.jpg`) and Next.js will wire it automatically. Prompt idea: *"Dark, premium
  SaaS social card. Deep near-black background with a subtle dot grid. Electric-blue
  to purple gradient glow. Bold white headline 'The AI workforce for real estate.'
  Minimal, Linear/Vercel aesthetic, generous whitespace."*
- **Hero accent (optional)** — if you ever replace the console: *"Abstract 3D
  render of interconnected nodes and message bubbles flowing through a pipeline,
  electric-blue and purple, dark background, glassmorphism, soft volumetric glow,
  premium and minimal."*
- **Favicon** — already provided as `src/app/icon.svg` (brand mark). Replace if
  you have a finalized logo.

---

## Deploy

Optimized for **Vercel** (zero config): push to a Git repo, import in Vercel, set
`NEXT_PUBLIC_LEAD_WEBHOOK_URL`, deploy. Works on any Node host via
`npm run build && npm start`.

---

## Tech

Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion ·
lucide-react · class-variance-authority · clsx · tailwind-merge · geist.
