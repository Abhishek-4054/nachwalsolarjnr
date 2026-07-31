# Nachwal Solar Agency — Website

A production-ready, lead-generation website for **Nachwal Solar Agency** (Joginder Nagar, Mandi, Himachal Pradesh), built with Next.js 15, TypeScript and Tailwind CSS. No backend, no database, no login, no paid APIs — 100% free to run and deploy on Vercel.

Every "Get Free Quote" / "Enquire Now" / "WhatsApp Now" button opens **WhatsApp** with a pre-filled message. There is nothing to host, patch, or pay for beyond the free Vercel tier.

---

## 1. Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router, TypeScript) |
| Styling | Tailwind CSS (custom design tokens, dark mode) |
| Animation | Framer Motion |
| Icons | Lucide React |
| Content | Static TypeScript data files (no CMS, no database) |
| Fonts | Google Fonts via `next/font` (Space Grotesk, Inter, JetBrains Mono) |
| Images | Unsplash placeholders via `next/image` (swap for your own — see §6) |
| Hosting | Vercel (free tier) |

---

## 2. Project Structure

```
nachwal-solar/
├── app/                        # Routes (App Router)
│   ├── page.tsx                 # Home
│   ├── about/
│   ├── services/
│   ├── products/
│   ├── pm-surya-ghar-yojana/
│   ├── solar-calculator/
│   ├── projects/
│   ├── gallery/
│   ├── reviews/
│   ├── faqs/
│   ├── blog/
│   │   ├── page.tsx             # Blog listing
│   │   └── [slug]/page.tsx      # Blog post detail
│   ├── contact/
│   ├── privacy-policy/
│   ├── terms-and-conditions/
│   ├── sitemap.ts               # Auto-generates /sitemap.xml
│   ├── robots.ts                # Auto-generates /robots.txt
│   ├── opengraph-image.tsx      # Auto-generated OG share image
│   ├── icon.tsx                 # Auto-generated favicon
│   ├── layout.tsx               # Root layout, fonts, global SEO/schema
│   ├── globals.css              # Design tokens, base styles, utility classes
│   └── not-found.tsx            # Custom 404
│
├── components/                  # Reusable UI
│   ├── header.tsx, footer.tsx, floating-actions.tsx
│   ├── quote-form.tsx           # "Get Free Quote" → opens WhatsApp
│   ├── solar-calculator-widget.tsx
│   ├── testimonial-slider.tsx, faq-accordion.tsx
│   ├── product-card.tsx, service-card.tsx
│   ├── power-flow.tsx           # Animated hero SVG (signature visual)
│   ├── counter.tsx, reveal.tsx  # Animated stats / scroll reveals
│   └── ui/section.tsx           # Layout primitives
│
├── lib/
│   ├── data/                    # ← MOST CONTENT EDITS HAPPEN HERE
│   │   ├── services.ts
│   │   ├── products.ts
│   │   ├── faqs.ts
│   │   ├── blogs.ts
│   │   └── misc.ts              # reviews, projects, brands, calculator constants
│   ├── site-config.ts           # ← Business info: phone, address, nav, socials
│   ├── calculator.ts            # Solar savings calculation logic
│   ├── schema.ts                # JSON-LD structured data generators
│   ├── icon-map.tsx
│   └── utils.ts
│
├── tailwind.config.ts           # Color palette, fonts, animations
├── package.json
└── README.md                    # You are here
```

---

## 3. Running Locally

Requirements: **Node.js 18.18+** (Node 20 or 22 recommended) and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in browser
http://localhost:3000
```

To build and run a production build locally:

```bash
npm run build
npm run start
```

> **Note on fonts:** `npm run build` requires internet access to fetch Google Fonts (Space Grotesk, Inter, JetBrains Mono) at build time. This works automatically on Vercel. If you build in a fully offline/sandboxed environment, the font fetch will fail — that's expected and not a bug in the code.

---

## 4. How to Update Business Information

Open **`lib/site-config.ts`**. This single file controls the info shown across the entire site (header, footer, contact page, WhatsApp messages, JSON-LD schema):

```ts
export const siteConfig = {
  phone: "+91 98050 00000",       // ← Update with your real number
  whatsapp: "919805000000",       // ← WhatsApp number, country code + number, no + or spaces
  email: "info@nachwalsolar.in",
  address: { ... },               // ← Full office address
  officeHours: [ ... ],
  socials: { facebook: "...", justdial: "..." },
  stats: { happyCustomers, installations, yearsExperience, totalKwInstalled, googleRating, googleReviews },
  ...
};
```

**Important:** Update `phone` and `whatsapp` before going live — these are currently placeholder numbers.

The main navigation menu is also defined in this file (`NAV_LINKS`), so adding/removing a page from the nav happens here too.

---

## 5. How to Add or Edit Content

All content lives in plain TypeScript files under `lib/data/` — no CMS, no database, just arrays of objects. Edit, add, or remove an entry and the corresponding page updates automatically.

### Services (`lib/data/services.ts`)
Each entry has `slug`, `title`, `category` (`"install"` or `"care"`), `summary`, `points[]`, and an `icon` name. Icon names must exist in `lib/icon-map.tsx` — add new Lucide icons there if needed.

### Products (`lib/data/products.ts`)
Each entry has `name`, `category`, `description`, `features[]`, `warranty`, and an `image` URL. The "Enquire Now" button automatically builds a WhatsApp message using the product name — no extra wiring needed.

### FAQs (`lib/data/faqs.ts`)
Each entry has `question`, `answer`, and `category` (must be one of: `Solar`, `Subsidy`, `Installation`, `Warranty`, `Maintenance`, `Net Metering`). The FAQ page groups by category automatically, and FAQ schema (for Google rich results) is generated automatically from this file.

### Blog Posts (`lib/data/blogs.ts`)
Each post has a `slug` (used in the URL `/blog/your-slug`), `title`, `excerpt`, `date`, `readTime`, `category`, `image`, and a `content` array of `{ heading, body }` sections. Adding a new object to this array automatically creates a new page at build time — no routing changes needed.

### Reviews, Projects, Brands (`lib/data/misc.ts`)
- `reviews[]` — powers the testimonial slider and Reviews page.
- `projects[]` — powers "Recent Installations".
- `brands[]` — powers the brand-partner logo strip (currently text badges; swap for logo images if you have them).
- `whyChooseUs[]` — the "Why Choose Us" cards on the homepage.

---

## 6. Replacing Placeholder Images

All product, gallery and blog images currently use free Unsplash stock photos (via `next/image` + remote URL) so the site works immediately with zero setup. For a real launch, replace them with your own installation photos:

1. Add your images to the `public/images/` folder (create it if needed), e.g. `public/images/site-1.jpg`.
2. Reference them with a root-relative path in the data files, e.g.:
   ```ts
   image: "/images/site-1.jpg",
   ```
3. If you keep using Unsplash or any other remote host, make sure its domain is listed in `next.config.mjs` under `images.remotePatterns`, or `next/image` will block it.

The homepage hero uses a hand-drawn animated SVG (`components/power-flow.tsx`), not a photo — no image needed there.

The Open Graph share image (`app/opengraph-image.tsx`) and favicon (`app/icon.tsx`) are generated automatically as code, so they don't need image files either — edit the JSX inside those two files to restyle them, or replace them with static `opengraph-image.png` / `icon.png` files in `app/` if you'd rather use a designed logo.

---

## 7. The Solar Savings Calculator

Location: `lib/calculator.ts` (logic) + `components/solar-calculator-widget.tsx` (UI).

It's a pure front-end calculation — no API calls. The key assumptions live at the top of `lib/data/misc.ts` and can be tuned:

```ts
export const AVG_UNIT_RATE = 7.2;          // ₹ per unit (blended slab rate)
export const UNITS_PER_KW_PER_MONTH = 120; // avg monthly generation per kW
export const COST_PER_KW = 65000;          // approx turnkey cost per kW before subsidy
export const SUBSIDY_SLABS = [ ... ];      // PM Surya Ghar Yojana subsidy tiers
```

**Update `SUBSIDY_SLABS` and `COST_PER_KW` periodically** — government subsidy amounts and installation costs change over time, and the site already carries a disclaimer noting figures are estimates confirmed at the time of application.

---

## 8. How the WhatsApp Lead Flow Works (No Backend Needed)

Every quote/enquiry button calls `buildWhatsAppLink(message)` from `lib/site-config.ts`, which returns a `https://wa.me/<number>?text=<encoded message>` URL. Clicking it opens WhatsApp (app or web) with the message pre-filled, ready to send to your business number. Nothing is stored, logged, or sent to any server — this is why the site needs no backend, database, or login system.

The **Get Free Quote** form (`components/quote-form.tsx`) collects Name, Phone, City, Monthly Bill, Roof Type and Requirement, then formats them into the WhatsApp message on submit.

---

## 9. SEO

Already wired up out of the box:

- **`/sitemap.xml`** — auto-generated from `app/sitemap.ts`, includes every static page and every blog post.
- **`/robots.txt`** — auto-generated from `app/robots.ts`.
- **JSON-LD structured data** — `lib/schema.ts` generates `Organization`, `LocalBusiness` (with `AggregateRating`), `FAQPage`, `Product`, and `BreadcrumbList` schema, injected via `components/json-ld.tsx` on the relevant pages.
- **Per-page metadata** — every page exports its own `title`, `description`, and `canonical` URL.
- **OpenGraph / Twitter Card image** — auto-generated (see §6).

**Before launch:**
1. Update `siteConfig.url` in `lib/site-config.ts` to your real production domain.
2. Update `siteConfig.geo` (latitude/longitude) if your exact coordinates differ.
3. Submit `https://yourdomain.com/sitemap.xml` to Google Search Console.

---

## 10. Customizing Design

All design tokens are centralized in **`tailwind.config.ts`**:

- **Colors** — `forest` (deep green), `leaf` (primary green), `volt` (yellow accent), `paper` (background), `ink` (text/dark mode).
- **Fonts** — `font-display` (Space Grotesk, headings), `font-body` (Inter, body text), `font-mono` (JetBrains Mono, used for stats/numbers/meter-style readouts).
- **Reusable classes** — defined in `app/globals.css` under `@layer components`: `.btn-primary`, `.btn-secondary`, `.btn-volt`, `.card-surface`, `.eyebrow`, `.glass`, `.meter`.

Dark mode toggles via a `dark` class on `<html>`, controlled by the toggle button in the header (persisted to `localStorage`).

---

## 11. Deploying to Vercel (Free)

**Option A — via GitHub:**
1. Push this project to a new GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new), import the repository.
3. Framework preset: **Next.js** (auto-detected). No environment variables are required.
4. Click **Deploy**. Done — you'll get a free `*.vercel.app` URL, with the option to attach a custom domain later for free.

**Option B — via Vercel CLI:**
```bash
npm install -g vercel
vercel login
vercel        # preview deployment
vercel --prod # production deployment
```

No database, no environment variables, and no paid add-ons are required at any point.

---

## 12. Common Customization Recipes

| I want to... | Do this |
|---|---|
| Change the phone/WhatsApp number | Edit `phone` and `whatsapp` in `lib/site-config.ts` |
| Add a new service | Add an object to the `services` array in `lib/data/services.ts` |
| Add a new product | Add an object to the `products` array in `lib/data/products.ts` |
| Publish a new blog post | Add an object to `blogPosts` in `lib/data/blogs.ts` — a page is generated automatically at `/blog/<slug>` |
| Add a new FAQ | Add an object to `faqs` in `lib/data/faqs.ts` with a valid `category` |
| Change the primary green/yellow colors | Edit the `forest`, `leaf`, `volt` color scales in `tailwind.config.ts` |
| Add a page to the main menu | Add an entry to `NAV_LINKS` in `lib/site-config.ts`, and create the matching folder under `app/` |
| Update live stats (customers, installs, kW) | Edit `siteConfig.stats` in `lib/site-config.ts` |
| Replace stock photos with real project photos | See §6 above |

---

## 13. License & Image Credits

Placeholder photography is sourced from Unsplash (free-to-use license) purely so the site is visually complete out of the box. Replace with your own installation photography before public launch for authenticity and to avoid ongoing dependency on a third-party image host.
#   N a c h w a l _ s o l a r  
 #   N a c h w a l _ s o l a r  
 #   N a c h w a l _ s o l a r  
 #   n a c h w a l s o l a r j n r  
 