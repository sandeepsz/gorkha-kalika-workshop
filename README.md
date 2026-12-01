# Gorkha Kalika Workshop and Recondition House — website

Fast, bilingual (English / नेपाली) static website for a motorcycle & scooter workshop in Nayabazar, Pokhara.
Built with **Astro (SSG) · View Transitions · React Three Fiber islands · Tailwind CSS v4 · TypeScript**, deployed to **Cloudflare Pages**.

| Lighthouse (mobile, simulated 4G) | Perf | A11y | Best practices | SEO | LCP |
| --- | --- | --- | --- | --- | --- |
| `/en/` home (3D hero) | 100 | 100 | 100 | 100 | 1.7 s |
| `/ne/` home (3D hero) | 99 | 100 | 100 | 100 | 1.8 s |
| inner pages, both languages (services, bikes, bike detail, sell, gallery, about, contact, FAQ) | 99–100 | 100 | 100 | 100 | 1.5–1.9 s |

CLS ≤ 0.01 everywhere, TBT ≤ 20 ms. Initial JS on the home page is **77 KB gzipped** (React + island + router); the three.js chunk (~263 KB gz) loads only after the page is idle and the 3D stage is on screen.

---

## 1. Run locally

Requires **Node 22.12+** (see `.nvmrc`).

```bash
npm install
npm run dev          # http://localhost:4321  (redirects to /en/)
npm run build        # static site → dist/
npm run preview      # serve dist/ locally
npm run build:check  # type-check + build + SEO audit of every page
```

`npm run audit` (after a build) checks every page for: title ≤ 60 chars, description ≤ 155 chars, exactly one `<h1>`, alt text on every image, canonical + hreflang tags, valid JSON-LD, no duplicate titles.

### Before going live — owner checklist

Business details live in **`src/config/site.ts`** (name, address, hours, coordinates, social links). Phone, WhatsApp and Viber numbers are edited in the CMS → *Contact numbers*. Change it once and the header, footer, JSON-LD, `llms.txt` and contact page all update.

- [ ] `foundedYear` — the real year the workshop opened (drives "X+ years" everywhere)
- [ ] `hours` — confirm Sun–Fri 7:00–19:00, Saturday closed (also edit `hoursText` in `src/i18n/ui.ts`)
- [ ] `social.facebook`, `social.tiktok` — paste the real page URLs (empty = hidden)
- [ ] In the CMS (§2): replace the **sample** stats and reviews with real ones (copy reviews from Google with the customer's permission), then untick "Show sample data badge"
- [ ] In the CMS: the other mechanics' real names / roles (the proprietor, Arjun, is already real)
- [ ] In the CMS: replace the sample bikes and gallery renders with real photos
- [ ] Set your real domain (see Deploy → `SITE_URL`)

---

## 2. Edit content with the CMS (no coding)

The site uses **[Pages CMS](https://pagescms.org)**, a free editor that works on top of GitHub. Forms are defined in `.pages.yml`. Every **Save** becomes a commit, and Cloudflare Pages rebuilds the live site in about 1–2 minutes.

### One-time setup
1. Put this project in a **GitHub repository** and connect that repo to Cloudflare Pages (§4, option A).
2. Go to **<https://app.pagescms.org>** → *Sign in with GitHub* → install the Pages CMS GitHub App on the account that owns the repo → open the repository.
3. To give the owner access, add their GitHub account as a collaborator on the repo (Settings → Collaborators). They then log in the same way. It works on a phone browser too.

### What you can edit
| In the CMS menu | What it changes | File |
| --- | --- | --- |
| **Contact numbers** | Phone, WhatsApp and Viber numbers, used by every Call/WhatsApp button, the footer, contact page, FAQ answers, Google data and `llms.txt`. Type them as you normally would (`9821567447`, `061-531234`); invalid numbers are rejected | `src/data/cms/contact.json` |
| **Recondition bikes** | Each listing: photos, price, year, km, engine cc, colour, papers, status (Available / Reserved / Sold), English + Nepali text | `src/content/bikes/*.md` |
| **Home: stats** | The numbers strip (`16+ years`, `15,000+ bikes serviced`, …) and their English/Nepali labels. `{years}+` = auto-calculated from the opening year | `src/data/cms/stats.json` |
| **Home: customer reviews** | Review cards | `src/data/cms/reviews.json` |
| **About: proprietor & mechanics** | Team list. The person marked *proprietor* is named in the About story and `llms.txt` | `src/data/cms/team.json` |
| **Gallery** | Gallery photos + captions | `src/data/cms/gallery.json` |

### Add or update a bike
1. **Recondition bikes → Add entry** (or open an existing bike).
2. Fill in the fields. Type numbers **without commas** (price `215000` shows as **NPR 2,15,000**; Nepali digits are added automatically on the Nepali site).
3. **Main photo** → upload from the phone. Any size is fine; the site makes small AVIF/WebP versions automatically. Fill in **Photo description** (helps Google and blind visitors).
4. Untick **Sample photo?** when the photo is real.
5. **Save.** The bike appears on both language pages with its own page, structured data for Google, an "Ask on WhatsApp" button, and an entry in the sitemap.

When a bike sells, just change **Status → Sold**. It stays on the listing page (greyed out), which helps SEO, and drops off the home page.

> The title of a **new** bike becomes its web address (e.g. `/en/recondition-bikes/tvs-apache-160-2020/`). Renaming later doesn't change the address, so links you've already shared keep working.

### If a save "breaks" the build
The build checks every field. A wrong value (e.g. letters in *Price*, or a photo that wasn't uploaded) stops the build with a message naming the file and field, and **the previous version of the site stays live**. Open the entry, fix it and save again. You can see the message in Cloudflare → your Pages project → the failed deployment → *Build log*.

### Editing by hand (developers)
The same files can be edited directly. Bike images live in `src/assets/bikes/` and are referenced as `photo: /bikes/name.jpg`; gallery images in `src/assets/gallery/` as `/gallery/name.jpg`. `src/lib/images.ts` maps these paths to optimised images.

```markdown
---
title: TVS Apache RTR 160 (2020)
titleNe: टिभिएस अपाचे आरटीआर १६० (२०२०)
brand: TVS
type: motorcycle          # motorcycle | scooter
year: 2020
km: 22000                 # numbers only
price: 245000             # NPR, numbers only
cc: 160
color: Matte Black
papers: 1st owner, bluebook clear, tax paid
status: available         # available | reserved | sold
photo: /bikes/apache-160.jpg
photoAlt: Black TVS Apache RTR 160 for sale at Gorkha Kalika Workshop, Pokhara
gallery:
  - /bikes/apache-160-side.jpg
descriptionNe: नयाँ टायर, फुल सर्भिसिङ गरिएको।
placeholder: false
listed: 2026-12-01
---

English description goes here.
```

`npm run images` re-renders the 3D posters (`npm run images -- --og-only` only rebuilds the social-share card). For the sample bike/gallery photos it only creates files that are **missing**, so it never overwrites real uploads.

---

## 3. The 3D scenes and how to swap models

The motorcycle and scooter are **built procedurally in code from low-poly primitives** (`src/components/three/models/`). That means no licence issues, nothing to download, and they compress into the JS chunk. See `CREDITS.md`.

```
src/components/three/
  ThreeStage.tsx          island: hero + "how we repair" stage, and the bike⇄scooter ModelSwitcher
  runtime.ts              decides IF/WHEN to load 3D (visibility, idle, reduced-motion, low-end devices)
  scenes/HeroScene.tsx    rotating bike, drag to orbit, wrench cursor + sparks on hover, reflective floor
  scenes/SwitcherScene.tsx motorcycle ⇄ scooter turntable
  scenes/StepsScene.tsx   scroll-driven: diagnose (scanner) → repair (exploded view) → test ride → delivery
  scenes/common.tsx       studio lighting, reflector floor, drag-rotate, sparks
  models/                 procedural Motorcycle / Scooter
src/directives/visible-idle.ts   `client:visible-idle` = client:visible + wait for load, first interaction (or 1.5 s) & idle
```

**Performance rules built in:** a static AVIF/WebP poster renders first (it is the LCP element, never the canvas); 3D loads only when the stage is visible **and** after `load` + idle; DPR is capped at 1.5; rendering stops off-screen (`frameloop="never"`); scenes use `frameloop="demand"` except while the hero rotates; `prefers-reduced-motion`, Save-Data, 2G, <3 GB RAM or <4 CPU cores → no auto-load, a "View in 3D" button instead; no WebGL → poster only.

### Swapping in a real GLB model

1. Get a **CC0 / properly licensed** model (e.g. Poly Pizza, Sketchfab "CC0" filter, Quaternius). Add its author + licence to `CREDITS.md` and `src/pages/[lang]/credits.astro`.
2. Compress it (keep each file **under 1.5 MB**):
   ```bash
   npx @gltf-transform/cli optimize input.glb public/models/motorcycle.glb --compress meshopt --texture-compress webp --texture-size 1024
   ```
3. Create a component, e.g. `src/components/three/models/MotorcycleGLB.tsx`:
   ```tsx
   import { forwardRef } from 'react';
   import { useGLTF } from '@react-three/drei';
   import type * as THREE from 'three';

   export const Motorcycle = forwardRef<THREE.Group, { color?: string }>(function Motorcycle(_props, ref) {
     // useGLTF(path, draco?, meshopt?) — meshopt decoder is bundled, no CDN needed
     const { scene } = useGLTF('/models/motorcycle.glb', false, true);
     return <group ref={ref}><primitive object={scene} scale={1} position={[0, 0, 0]} /></group>;
   });
   useGLTF.preload('/models/motorcycle.glb', false, true);
   ```
   Scale/position it so the wheels sit on `y = 0` and the bike is ~2 units long, facing +X.
4. Change the import in `scenes/HeroScene.tsx`, `SwitcherScene.tsx`, `StepsScene.tsx` (and `scripts/render/main.tsx`) from `../models/Motorcycle` to `../models/MotorcycleGLB`. Wrap the `<Canvas>` contents in `<Suspense fallback={null}>`.
5. The exploded view moves **direct child groups that have `userData.offset`** and spins groups with `userData.spin`. For a GLB you can set these in Blender (Custom Properties → exported as `extras`), or leave them out and the steps scene simply won't explode.
6. Re-render the posters: `npm run images` (needs Google Chrome/Chromium installed; set `CHROME_PATH` if it is not found). Commit the updated files in `src/assets/generated/`.

---

## 4. Deploy to Cloudflare Pages

**Option A: Git (recommended, rebuilds on every push)**

1. Push this folder to a GitHub/GitLab repo.
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git** → pick the repo.
3. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variables: `NODE_VERSION = 22` and **`SITE_URL = https://your-domain.com`** (used for canonical URLs, hreflang, sitemap, OG tags, JSON-LD)
4. Save and deploy. Then **Custom domains → Set up a domain** to attach your domain.

**Option B: direct upload**

```bash
SITE_URL=https://your-domain.com npm run build
npx wrangler pages deploy dist --project-name gorkha-kalika-workshop
```

`public/_redirects` sends `/` → `/en/` with a 301, and `public/_headers` adds security headers and caches the hashed `/_astro/*` assets for a year. Cloudflare serves HTML with Brotli automatically.

---

## 5. Verify in Google Search Console

1. Go to <https://search.google.com/search-console> → **Add property** → **Domain** → enter `your-domain.com`.
2. Google shows a `google-site-verification=…` TXT record. In Cloudflare → your domain → **DNS → Add record** → Type `TXT`, Name `@`, Content = that value. Click **Verify** (usually works within minutes).
3. **Sitemaps** → submit `sitemap-index.xml`.
4. **URL Inspection** → test `https://your-domain.com/en/` and `/ne/` → **Request indexing**.
5. Check **Enhancements**: you should see *Breadcrumbs*, *FAQ*, *Products / Merchant listings* and *Local business* detected. Test any page with <https://search.google.com/test/rich-results>.
6. In your **Google Business Profile**, set the website to `https://your-domain.com/en/`, use exactly the same name, address and phone as the site footer, and pick the categories *Motorcycle repair shop* + *Used motorcycle dealer*.
7. Optional: Bing Webmaster Tools → *Import from Google Search Console* (Bing powers ChatGPT search, Copilot and more).

---

## 6. SEO features (what's already done)

- `/en/…` and `/ne/…` versions of every page with `hreflang` (`en`, `ne-NP`, `x-default`), canonical URLs, per-page titles and descriptions
- JSON-LD: `MotorcycleRepair` + `MotorcycleDealer` (address, geo, hours, phone, area served, brands, `sameAs`) on every page; `Service` on service pages; `Product`/`Motorcycle` + `Offer` on each bike; `FAQPage` on `/faq`; `BreadcrumbList` on inner pages; `ItemList` on listings
- Identical NAP (name, address, phone) in every footer, fed from `src/config/site.ts`
- `sitemap-index.xml` with language alternates, `robots.txt`, `/llms.txt` (business summary for AI assistants), OG/Twitter cards (`public/og-image.jpg`)
- FAQ written as plain visible question → answer pairs that AI Overviews / Gemini can quote

## 7. Performance notes

- **CSS is inlined** (~9 KB gz) so first paint needs no extra request.
- **Fonts** are self-hosted woff2 with `font-display: swap` and `unicode-range`, so English pages never download Devanagari files. Headings use Teko (Latin 8 KB + Devanagari 33 KB); Teko draws Nepali digits (०–९) identical to 0–9, so those are excluded from it and shown in the device font. Body text uses Mukta Latin; Devanagari body text uses the phone's built-in Devanagari font (Noto Sans Devanagari on Android), because Mukta's Devanagari files are ~100 KB per weight. In testing, loading them pushed LCP on Nepali pages from 1.7 s to 2.9 s on simulated 4G.
- **Google Map** is a facade: the ~600 KB iframe only loads when the visitor taps "Show Google Map".
- Booking dialog, sell form, menu and map use tiny inline scripts — no React needed for them.

## Project structure

```

.pages.yml              CMS forms (Pages CMS)
public/                 favicon, OG image, _headers, _redirects
scripts/
  generate-images.mjs   renders posters, placeholder photos + OG card from the 3D models (headless Chrome)
  render/               poster renderer page (not shipped)
  audit-seo.mjs         post-build SEO checks
src/
  assets/bikes/         ★ bike photos (CMS uploads)
  assets/gallery/       ★ gallery photos (CMS uploads)
  assets/generated/     rendered 3D posters
  components/           Header, Footer, MobileBar, BookingDialog, cards, icons, Skyline (Machhapuchhre/Phewa)
  components/three/     3D islands (see §3)
  config/site.ts        ★ business details (NAP, hours, links)
  content/bikes/        ★ recondition listings (Markdown)
  content.config.ts     listing schema
  lib/images.ts         maps CMS image paths → optimised images
  data/cms/*.json       ★ CMS-edited stats, reviews, team, gallery (validated in data/cms.ts)
  data/                 services, FAQ
  directives/           client:visible-idle
  i18n/                 UI strings (en/ne) and helpers
  layouts/Base.astro    <head>: SEO, hreflang, JSON-LD, View Transitions
  lib/seo.ts            JSON-LD builders
  pages/[lang]/…        every page, generated for en + ne
  pages/llms.txt.ts, robots.txt.ts, 404.astro
  styles/               Tailwind v4 theme tokens + fonts
```
