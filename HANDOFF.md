# LOCA NAILS — Project Handoff Document

## Overview
Loca Nails website — a premium nail salon marketing site for Pune's most trusted nail brand (Kalyani Nagar & Magarpatta branches). Built as a **frontend-only React application** with FastAPI backend scaffolded but not yet wired for forms.

**Founder:** Meetu Dubey
**Established:** 2018 (8+ years in business)
**Locations:** Kalyani Nagar (9145316111) · Magarpatta (7030334411)
**Email:** info@locanails.in
**Franchise WhatsApp:** 9823622551

---

## Tech Stack

### Frontend
- **React 19** (bootstrapped with CRA + CRACO)
- **React Router v6** for routing
- **Tailwind CSS 3** + custom CSS variables for earthy palette (browns, beige, white)
- **shadcn/ui** components (in `frontend/src/components/ui/`)
- **lucide-react** for icons
- **Custom fonts**: TrajanPro (headings), Montserrat (body), Cormorant Garamond (accent)

### Backend (scaffolded, not yet wired)
- **FastAPI** (`backend/server.py`)
- **MongoDB** via `MONGO_URL` env var (currently unused)
- Uvicorn on `0.0.0.0:8001` via supervisor

### Runtime
- `yarn` (NOT npm) for frontend dependencies
- `pip` for backend Python packages
- Supervisor manages both processes (frontend on `:3000`, backend on `:8001`)

---

## Directory Structure

```
/app
├── backend/
│   ├── server.py                  # FastAPI app (has /api/status GET, POST stub; no form endpoints yet)
│   ├── requirements.txt
│   └── .env                       # MONGO_URL, DB_NAME
├── frontend/
│   ├── .env                       # REACT_APP_BACKEND_URL (production ingress URL)
│   ├── package.json
│   ├── tailwind.config.js
│   ├── craco.config.js
│   ├── postcss.config.js
│   ├── public/
│   │   ├── images/gallery/        # Salon interior, service photos
│   │   └── videos/                # Client work MOV files
│   └── src/
│       ├── App.js                 # Router + Navbar + Footer wrapper
│       ├── App.css, index.css     # Global styles + earthy palette CSS vars
│       ├── fonts/                 # TrajanPro Regular/Bold, Nevis
│       ├── components/
│       │   ├── Navbar.jsx         # Floating pill-shaped nav
│       │   ├── Footer.jsx
│       │   └── ui/                # shadcn components (button, card, input, etc.)
│       └── pages/
│           ├── Home.jsx           # Hero, about summary, top-5 services, testimonials, features, why choose us, become a nail tech, journey, our work gallery, CTA
│           ├── About.jsx          # Hero, nail art gallery, founder photo (Meetu), full story, stats (8+ years, 100+ styles), values
│           ├── Services.jsx       # Hero, Mani/Pedi (8 services), Gel Nails (12), Nail Art (15), CTA
│           ├── Products.jsx       # Nail Products + LOCA Academy (renamed from just "Products")
│           ├── OwnYourSalon.jsx   # Turnkey nail salon setup
│           ├── Franchise.jsx      # Franchise story, why choose (6 cards), investment (₹4.5L), why partner, contact form
│           └── Contact.jsx        # 8 FAQs, both KLN + MP location cards, embedded map
└── uploads/                       # Raw source materials from client (photos, videos, iCloud dumps)
```

---

## Navigation Structure

```
Home  |  About  |  Services  |  Products & Academy  |  Open Your Own Nail Salon  |  Franchise  |  Contact
```

---

## Key Assets (all served from Emergent asset CDN)

### Founder & Team Photos
- **Founder (Meetu Dubey)**: `https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/rysl8os1_IMG-20260629-WA0040.jpg`
- **Franchise team**: `https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/nn9rfyk0_IMG-20260629-WA0044.jpg`

### Products & Academy Cover Images
- **Nail Products (OOH! bottles)**: `https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/dhdoihgu_WhatsApp%20Image%202026-07-06%20at%201.37.21%20AM.jpeg`
- **LOCA Academy training**: `https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/cwfw2fsw_WhatsApp%20Image%202026-07-06%20at%201.37.21%20AM%20%281%29.jpeg`

### Home Hero
- `https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/uh6bse0h_WhatsApp%20Image%202026-06-25%20at%204.24.52%20PM.jpeg`

### Top 5 Service Cards (Home)
- Nail Extensions: `ozfzpzzr_WhatsApp%20Image%202026-06-25%20at%204.24.52%20PM%20%281%29.jpeg`
- Gel Overlays: `p45fctc0_...%20%283%29.jpeg`
- Shellac / Gel Polish: `1u77egcr_...%20%282%29.jpeg`
- Bridal Nails: `f1xfsbw2_...%20%285%29.jpeg`
- Manicure & Pedicure: `wi84e012_...%20%286%29.jpeg`

### Service Category Icons (Services page)
- Mani/Pedi: `wi84e012_...%20%286%29.jpeg`
- Gel Nails: `3gy3mm7c_IMG_0473.JPG`
- Nail Art: `czv9sncz_IMG_0475.JPG`

### Our Work / Nail Art Gallery (6 images used on Home and About)
- `4yfe3dfr_...%20%281%29.jpeg` — Pink ombre
- `fkkvfq0y_...%20%282%29.jpeg` — 3D floral gold
- `2hlc747q_...%20%283%29.jpeg` — Bridal + mehendi
- `saelvyps_...%20%284%29.jpeg` — Rhinestone art
- `9sihrzqi_...%20%285%29.jpeg` — Leopard + floral
- `c17n88kn_...%20at%204.41.08%20PM.jpeg` — Pink burgundy leopard

### Client Work Videos (currently referenced in Home gallery media array)
- `job_beauty-spot-copy` bucket: `IMG_5609.MOV`, `IMG_5612.MOV`, `IMG_5613.MOV`, `IMG_5614.MOV`, `IMG_5616.HEIC`

---

## Environment Variables (do NOT commit .env values)

### `backend/.env`
```
MONGO_URL=mongodb://localhost:27017/
DB_NAME=locanails
```

### `frontend/.env`
```
REACT_APP_BACKEND_URL=<production ingress URL>
```

**Rules:**
- Frontend MUST call `${REACT_APP_BACKEND_URL}/api/...` for all backend calls
- Backend routes MUST be prefixed with `/api` for k8s ingress
- Backend binds `0.0.0.0:8001`, DO NOT change

---

## Design System (see `src/index.css` + `src/App.css`)

### Palette (earthy)
- Primary: `#8b6f47` (warm brown)
- Accent: `#a8956e`, `#b8a07a`
- Dark surface: `#584938`, `#50402e`, `#573c28`, `#47331d`, `#695444`
- Background: `#fff8ef` (warm off-white)
- Text: `stone-700` / `stone-800`

### Typography Hierarchy
- **H1**: `text-3xl sm:text-4xl md:text-6xl font-bold` (TrajanPro)
- **H2**: `text-3xl sm:text-4xl md:text-5xl font-bold` (TrajanPro)
- **H3**: `text-xl sm:text-2xl font-bold` (TrajanPro)
- **Body**: `text-sm sm:text-base` (Montserrat)
- **Accent**: Cormorant Garamond (footer, logo)

### Shape Language
- Pill-shaped floating navbar (top: 24px, white/90 backdrop-blur, rounded-full)
- Arch/window frames for service images (`borderRadius: '200px 200px 200px 200px'`)
- Perfect circle frames for founder, team, gallery items (`rounded-full aspect-square`)
- Rounded-2xl / 3xl cards throughout

### Mobile Breakpoints Convention
- `sm:` = 640px+
- `md:` = 768px+
- `lg:` = 1024px+
- Mobile-first: base classes target smallest screens

---

## Recent Feature History (chronological)

1. **Initial build**: React skeleton with 7 pages, earthy palette, floating pill nav
2. **Content**: Ported all copy from client-provided Word document (`website flow.docx`)
3. **Font migration**: Added TrajanPro (custom .otf files in `src/fonts/`)
4. **Real image integration**: Replaced Unsplash stock with actual salon photos (founder, team, service cards, gallery)
5. **Circular image fixes**: Applied `objectPosition: '50% 20%'` and `50% 25%` for founder/team faces
6. **Mobile responsive overhaul**: All hero text scales `text-3xl sm:text-4xl md:text-6xl`; removed hardcoded `mx-40`, `mx-50`, `mb-50`; features grid changed from broken `grid-cols-2 grid-rows-4` to `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`
7. **Content overhaul (Dec 2025)**:
   - New hero copy (long paragraph about 8+ years, franchise mention, Russian manicures)
   - Phone icons replacing 📞 emoji in hero CTAs
   - Testimonials rewritten with 8+ year focus (Priya Mehta KLN, Ananya Sharma MP, Sneha Kulkarni)
   - Loyalty feature → LOCA Gold
   - "Extensive Options" copy updated
   - Process step 02 (nail techs) + step 04 (Russian manicure) updated
   - "Become a Certified Nail Technician" heading enlarged
   - "See Full List of Services" button added below top-5
   - "Book Your Appointment — Call Now 9145316111" button in Journey section
   - About stats: 8+ Years, 100+ Nail Art Styles
   - About: New "Our Nail Art Gallery" section (6 photos)
   - Services CTA: single call button (removed MP)
   - OwnYourSalon CTA: single call button (removed MP)
   - **Products renamed to Nail Products & Academy** — new page structure with OOH! products cover image + LOCA Academy training cover image
   - **Franchise page rewritten**: "Franchise" hero (removed "& Academy"), new Meetu Dubey story, 6-card Why Choose grid, ₹4.5L franchise fee, 15-item What's Included, WhatsApp CTA 9823622551
   - Contact FAQ #2: Added Sopan Baug + BT Kawade Road
   - Contact: Both KLN & MP location cards side-by-side
   - Footer: Nail-focused services (removed Hair Styling, Makeup, Spa), clickable phone/email, correct address

---

## Testing Status

- **Screenshot verified**: Mobile (375px, 390px) + Desktop (1280px, 1440px, 1920px) across all pages
- **Lint**: 30 remaining warnings — all are `no-unescaped-entities` (apostrophes in JSX text); non-blocking, pre-existing coding style
- **Backend testing subagent**: NOT invoked yet (backend still mocked)
- **Frontend testing subagent**: NOT invoked yet (would recommend for form validation once wired)

---

## Known Issues / Pending Work

### ⚠️ P1 — Backend integration (mock → real)
- Franchise application form (`Franchise.jsx`) submits nowhere
- Contact page has no form (only FAQs + location cards)
- Needs FastAPI POST endpoints:
  - `POST /api/franchise-inquiry` — persist to MongoDB
  - Optional: `POST /api/contact-inquiry`
- Consider Emergent-managed integration for email notifications (Resend / SendGrid via `integration_playbook_expert_v2`)

### 🟡 P2 — Nice-to-haves requested by client
- **Real Google Reviews widget** — currently using realistic sample testimonials. Options:
  - Google Places API (needs API key + place_id)
  - Embed via third-party (Elfsight, Trustmary) — free tier available
- **Services page slideshow** — client asked for rotating cover photos; currently static hero. Would need a carousel (embla-carousel-react already available in shadcn/ui deps)
- **More nail photos** — client offered to send more; expand About + Home galleries

### 🟢 P3 — Code hygiene
- `Home.jsx` is ~470 lines — could split into `<Hero />`, `<TopServices />`, `<Testimonials />`, `<Features />`, `<Journey />`, `<Gallery />` components
- 30 lint warnings for unescaped `'` — fix with `&apos;` if strict lint required
- Duplicate "Our Work" section on Home (appears twice — client noted this but didn't ask to remove)

---

## Quick Start for New Agent / Developer

```bash
# Backend
cd /app/backend
pip install -r requirements.txt
# Backend auto-starts via supervisor on :8001

# Frontend
cd /app/frontend
yarn install          # NEVER use npm
# Frontend auto-starts via supervisor on :3000

# Restart services if needed
sudo supervisorctl restart frontend
sudo supervisorctl restart backend

# Test URLs
# Frontend: http://localhost:3000 (or REACT_APP_BACKEND_URL for production ingress)
# Backend:  http://localhost:8001/api/... (or {REACT_APP_BACKEND_URL}/api/...)
```

### To fix a page
- Edit files in `/app/frontend/src/pages/` — hot-reload picks up changes
- For global styles: `/app/frontend/src/index.css` or `/app/frontend/src/App.css`
- To add nav item: `/app/frontend/src/components/Navbar.jsx` (also update Footer quick links)

### To add a new asset
- Upload via Emergent asset system → get a `customer-assets.emergentagent.com` URL
- Reference the URL directly in JSX (no local copy needed)

---

## Contact Points on Site

| Where | Phone/Contact | Purpose |
|---|---|---|
| Home hero (2 buttons) | 9145316111 (KLN) + 7030334411 (MP) | Booking |
| Home Journey CTA | 9145316111 | Booking |
| Services CTA | 9145316111 | Booking |
| OwnYourSalon CTA | 9145316111 | Sales |
| Products & Academy CTA | 9145316111 + info@locanails.in | Product inquiry / Academy enrollment |
| Franchise contact | 9145316111 + WhatsApp 9823622551 | Franchise inquiry |
| Contact page | 9145316111 (KLN card) + 7030334411 (MP card) | Both locations |
| Footer | +91 9145316111 + info@locanails.in | General |

---

## Third-Party Integrations
**Currently: NONE** — frontend-only static site with mock forms.

Potential future integrations:
- **Resend / SendGrid** — email franchise inquiries to hello@loca.com
- **Google Maps** — currently uses embed iframe with generic pin (needs real business Place ID)
- **Instagram** — client mentioned "insert insta link of MP" for Magarpatta reel (not yet added)
- **Google Reviews API** — for live review carousel
- **Emergent-managed auth** — if a Loca Gold member portal is built later

---

## Client-Provided Materials (in `/app/uploads/`)
- `iCloud Photos from Meetu Khanwani/` — client's raw photo/video dump
- `iCloud Photos from Meetu Khanwani (2)/` — nail work MOV files
- `website flow.docx` + `website flow (1).docx` — original content briefs
- `Loca Logo - Gold colour.pdf` — official brand logo
- `TrajanPro-Regular.otf` + `TrajanPro-Bold.otf` — brand fonts (now installed in `src/fonts/`)
- `nevis.ttf` — secondary font (installed but unused)

---

**Handoff prepared:** December 2025
**Repository state:** Full content overhaul complete; backend integration pending.
