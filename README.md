# Vikas Bhagat â€” 3D Portfolio

Premium, interactive, frontend-only portfolio for **Vikas Bhagat** â€”
*Finance Â· Financial Analysis Â· Data Analytics*.

Built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS + React Three Fiber + Framer Motion**, designed for one-click deployment on **Vercel**. No backend. No database. No auth.

---

## âœ¨ Features

| Section | Highlights |
|---|---|
| **Hero** | Full-screen 3D data-sphere (lazy-loaded), mouse-reactive parallax, glass-framed profile photo with conic ring, floating â‚¹/ðŸ“ˆ/ðŸ“Š chips |
| **About** | Glassmorphism pillar cards (Finance / Financial Analysis / Data & Tools) with 3D tilt |
| **Journey** | Clickable alternating timeline â€” BCA â†’ internships â†’ PGDM â†’ finance projects |
| **Projects** | Two featured finance projects (Reliance valuation â€” ongoing; Eternal financial analysis) with conceptual model previews |
| **Finance Lab** | Terminal-style workspace with KPI cards, sector heatmap, company table, ratio screens and insights â€” clearly labelled illustrative demo data |
| **Skills** | Categorised finance-first skill cards covering domain knowledge, valuation, technical, data, investment and CRM skills |
| **Experience / Education** | Three expandable internship cards & premium education cards |
| **Resume** | Downloads the latest resume from `/public/Vikas-Bhagat-Resume-KMS (1).pdf` (DOCX also available) + contact links |
| **Easter Egg** | Hidden `?` button (bottom-right) |

Extras: floating glass navbar with active-section tracking + mobile hamburger, smooth scrolling, `prefers-reduced-motion` respected everywhere, JSON-LD person schema, sitemap & robots, low-power device fallbacks.

---

## ðŸš€ Quick Start

> **Prerequisites:** Node.js â‰¥ 18.17 ([nodejs.org](https://nodejs.org)) and Git
> ([git-scm.com](https://git-scm.com/downloads)) for the GitHub flow.

### 1. Install dependencies

```bash
npm install
```

### 2. Run locally

```bash
npm run dev
```

Open http://localhost:3000

### 3. Production build

```bash
npm run build && npm start
```

### 4. Deploy to Vercel

**Option A â€” GitHub (recommended)**

```bash
git init
git add .
git commit -m "feat: Vikas Bhagat 3D portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/portfolio.git
git push -u origin main
```

1. Go to [vercel.com/new](https://vercel.com/new) â†’ import the repo.
2. Framework preset: **Next.js** (auto-detected) â†’ **Deploy**. Done.

**Option B â€” Vercel CLI (no GitHub needed)**

```bash
npm i -g vercel
vercel            # first run: log in + link project
vercel --prod     # production deploy
```

Optional env var (for canonical URLs / sitemap):

```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

---

## ðŸ§‘â€ðŸ’¼ Make it yours (3 minutes)

1. **Photo** â€” drop your picture at `public/profile.png` **or** `public/profile.jpg`
   (the site auto-detects either; until then a "VB" monogram shows).
2. **RÃ©sumÃ©** â€” the latest resume lives at
   `public/Vikas-Bhagat-Resume-KMS (1).pdf` (and `.docx`). Replace both files to update.
3. **Links & email** â€” edit `data/site.ts` (LinkedIn, GitHub, email are placeholders).
4. **Content** â€” everything lives in typed data files:

```
â”œâ”€â”€ app/
â”‚   â”œâ”€â”€ layout.tsx        # fonts, SEO metadata, theme
â”‚   â”œâ”€â”€ page.tsx          # section assembly + JSON-LD
â”‚   â”œâ”€â”€ globals.css       # design system (glass, glow, orbits)
â”‚   â”œâ”€â”€ robots.ts / sitemap.ts / icon.svg
â”œâ”€â”€ components/           # Navbar, Hero, Hero3D, About, JourneyTimeline,
â”‚                         # ProjectCard(s), SkillUniverse, FinanceLab,
â”‚                         # ExperienceTimeline, Education, Resume,
â”‚                         # Contact, Footer, EasterEgg, TiltCard, Revealâ€¦
â”œâ”€â”€ data/                 # site, projects, skills, journey,
â”‚                         # experience, education, market (mock)
â”œâ”€â”€ lib/                  # Sparkline, utils
â”œâ”€â”€ public/               # profile.png â† your photo, Vikas-Bhagat-Resume-KMS (1).pdf/.docx
â””â”€â”€ scripts/              # browser-test.mjs
```

> Note: Finance Lab uses **static mock data by design** (frontend-only).
> To go live later, fetch from a public API client-side and swap the imports in
> `components/FinanceLab.tsx`.

---

## âš¡ Performance

- 3D scene is `next/dynamic` + `ssr:false` â€” three.js never blocks first paint
  (~148 kB First Load JS total).
- Pure-SVG sparklines instead of chart libraries.
- Reduced-motion users get a static experience; weak devices get lighter 3D.
- Static prerender (`â—‹`) â€” perfect for Vercel's edge CDN.

## ðŸ“„ License

Personal portfolio template â€” free to adapt.
