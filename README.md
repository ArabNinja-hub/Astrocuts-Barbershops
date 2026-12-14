# AstroCutts Barbershop — Premium Website Demo

A complete, commercially presentable website demo for **AstroCutts Barbershop** — a
dark, luxurious, gold-accented barbershop experience built to convert visitors into
bookings.

> **⚠️ Demonstration website.** The shop's address, phone number, WhatsApp number,
> opening hours, prices, social profiles and business history are **editable
> placeholders**, clearly marked throughout the site. Nothing here is real AstroCutts
> business data.

---

## Tech stack

| Layer      | Choice                                   |
| ---------- | ---------------------------------------- |
| Framework  | React 19 + TypeScript (strict)           |
| Build      | Vite 7                                   |
| Styling    | Tailwind CSS v4 (custom design tokens)   |
| Typography | Syne (display) + Manrope (body), self-hosted via Fontsource |
| Animation  | CSS transitions + IntersectionObserver   |
| Booking    | WhatsApp deep-link integration (no backend needed) |

## Getting started

```bash
npm install
npm run dev        # start the dev server
npm run build      # typecheck + production build (outputs to dist/)
npm run preview    # preview the production build
npm run typecheck  # TypeScript only
```

## Deployment (GitHub Pages)

The site deploys automatically to **GitHub Pages** on every push to `main` via the
workflow in `.github/workflows/deploy-pages.yml`:

1. `npm ci` + `npm run build` with `BASE_PATH=/Astrocuts-Barbershops/`
2. The built `dist/` folder is published with `actions/deploy-pages`
3. Live URL: **https://arabninja-hub.github.io/Astrocuts-Barbershops/**

Image paths go through `assetUrl()` (`src/config/site.ts`), which prefixes
Vite's `BASE_URL` — so assets work both in local dev (`/`) and on GitHub Pages
(`/<repo>/`). If you rename the repository, update `BASE_PATH` in the workflow.

## Project structure

```
src/
├── config/
│   └── site.ts               # ⭐ ALL editable placeholders live here
├── components/
│   ├── Navbar.tsx            # Sticky nav + mobile overlay menu
│   ├── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx          # Cinematic hero + CTAs + scroll indicator
│   │   ├── Marquee.tsx       # Editorial marquee strip
│   │   ├── About.tsx         # Brand story + editorial photography
│   │   ├── Services.tsx      # 6 service cards with demo prices
│   │   ├── Gallery.tsx       # Filterable hover gallery
│   │   ├── Booking.tsx       # Appointment enquiry → WhatsApp
│   │   └── Contact.tsx       # Map placeholder, hours, socials
│   └── ui/                   # Reusable primitives (Button, Reveal, SmartImage…)
└── index.css                 # Design tokens, animations, base styles
public/images/                # Generated demo photography
```

## Editing the placeholders

Everything editable is centralised in **`src/config/site.ts`**:

| What                    | Where                                   |
| ----------------------- | --------------------------------------- |
| Phone number            | `site.phone.display` / `site.phone.tel` |
| WhatsApp number         | `site.whatsappNumber` (digits only, no `+`) |
| Email                   | `site.email`                            |
| Address                 | `site.address`                          |
| Opening hours           | `site.hours`                            |
| Booking time slots      | `site.timeSlots`                        |
| Social media links      | `site.socials`                          |
| Service names & prices  | `services` (prices are **indicative demo values**) |
| Gallery images & captions | `gallery`                           |

### WhatsApp booking integration

The booking form validates the enquiry, then generates a `wa.me` deep link with all
details pre-filled (name, phone, service, date, time). It **never pretends an
appointment is confirmed** — the copy makes clear the shop must reply to confirm.

To go live: set `site.whatsappNumber` to the shop's real WhatsApp business number in
international format (digits only). The demo number `12025550100` sits in the
officially reserved fictional range, so it can't reach a real person.

### Google Maps embed

The map block in the **Contact** section is a styled placeholder. Replace the
`MapPlaceholder` component (in `src/components/sections/Contact.tsx`) with the shop's
Google Maps embed `iframe`, e.g.:

```tsx
<iframe
  src="https://www.google.com/maps/embed?pb=..."
  className="aspect-[4/3] w-full rounded-3xl border-0"
  loading="lazy"
  title="AstroCutts Barbershop location"
/>
```

### Demo photography

Images in `public/images/` are AI-generated demo assets shot to a single art
direction (deep black, charcoal, warm gold light). Replace them with the shop's own
photography before launch — keep the same file names to avoid touching code.

## Accessibility & performance

- Semantic landmarks, skip-to-content link, visible focus states, labelled form
  fields with `aria-invalid` / `aria-describedby` error messaging.
- `prefers-reduced-motion` respected (all animation disabled gracefully).
- Self-hosted fonts (no third-party font requests), lazy-loaded below-fold imagery,
  loading fade-ins, and ~85 KB gzipped JS with zero runtime dependencies beyond
  React.
