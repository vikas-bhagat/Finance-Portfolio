# Vikas Bhagat — 3D Portfolio

Premium, interactive, frontend-only portfolio for **Vikas Bhagat** —
*Finance × Data × Technology*.

Built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS + React Three Fiber + Framer Motion**, designed for one-click deployment on **Vercel**. No backend. No database. No auth.

---

## ✨ Features

| Section | Highlights |
|---|---|
| **Hero** | Full-screen 3D data-sphere (lazy-loaded), mouse-reactive parallax, glass-framed profile photo with conic ring, floating ₹/📊/💻 chips |
| **About** | Glassmorphism pillar cards (Finance / Data / Tech) with 3D tilt |
| **Journey** | Clickable alternating timeline — BCA → PGDM → Future |
| **Projects** | Large glass cards with dashboard mock previews, Problem/Solution/Features/Results + expandable Case Study |
| **Finance Lab** | Terminal-style market workspace: KPI cards w/ SVG sparklines, sector heatmap, company analysis table, ratio screens, insights (static demo data) |
| **Skill Universe** | Orbital CSS-3D skill system around a "VIKAS" core; hover tooltips + tap detail panel |
| **Experience / Education** | Expandable cards & premium education cards |
| **Resume** | Downloads from `/public/resume.pdf` + social links |
| **Easter Egg** | Hidden `?` button (bottom-right) |

Extras: floating glass navbar with active-section tracking + mobile hamburger, smooth scrolling, `prefers-reduced-motion` respected everywhere, JSON-LD person schema, sitemap & robots, low-power device fallbacks.

---

## 🚀 Quick Start

> **Prerequisites:** Node.js ≥ 18.17 ([nodejs.org](https://nodejs.org)) and Git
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

**Option A — GitHub (recommended)**

```bash
git init
git add .
git commit -m "feat: Vikas Bhagat 3D portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/portfolio.git
git push -u origin main
```

1. Go to [vercel.com/new](https://vercel.com/new) → import the repo.
2. Framework preset: **Next.js** (auto-detected) → **Deploy**. Done.

**Option B — Vercel CLI (no GitHub needed)**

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

## 🧑‍💼 Make it yours (3 minutes)

1. **Photo** — drop your picture at `public/profile.png` **or** `public/profile.jpg`
   (the site auto-detects either; until then a "VB" monogram shows).
2. **Résumé** — replace `public/resume.pdf`, or regenerate the placeholder with:
   ```bash
   npm run generate:resume
   ```
3. **Links & email** — edit `data/site.ts` (LinkedIn, GitHub, email are placeholders).
4. **Content** — everything lives in typed data files:

```
├── app/
│   ├── layout.tsx        # fonts, SEO metadata, theme
│   ├── page.tsx          # section assembly + JSON-LD
│   ├── globals.css       # design system (glass, glow, orbits)
│   ├── robots.ts / sitemap.ts / icon.svg
├── components/           # Navbar, Hero, Hero3D, About, JourneyTimeline,
│                         # ProjectCard(s), SkillUniverse, FinanceLab,
│                         # ExperienceTimeline, Education, Resume,
│                         # Contact, Footer, EasterEgg, TiltCard, Reveal…
├── data/                 # site, projects, skills, journey,
│                         # experience, education, market (mock)
├── lib/                  # Sparkline, utils
├── public/               # profile.png ← your photo, resume.pdf
└── scripts/              # generate-resume.mjs (zero-dependency PDF)
```

> Note: Finance Lab uses **static mock data by design** (frontend-only).
> To go live later, fetch from a public API client-side and swap the imports in
> `components/FinanceLab.tsx`.

---

## ⚡ Performance

- 3D scene is `next/dynamic` + `ssr:false` — three.js never blocks first paint
  (~148 kB First Load JS total).
- Pure-SVG sparklines instead of chart libraries.
- Reduced-motion users get a static experience; weak devices get lighter 3D.
- Static prerender (`○`) — perfect for Vercel's edge CDN.

## 📄 License

Personal portfolio template — free to adapt.
