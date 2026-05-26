# Rahul Kumar — Digital Universe Portfolio

An immersive, production-ready personal portfolio built as an explorable digital universe. Not a template — a handcrafted experience with 3D environments, physics-based skill galaxies, scroll-driven timelines, holographic project cards, and a fully functional terminal command center.

Live site: [https://rahul-kumar-universe.vercel.app](https://rahul-kumar-universe.vercel.app)

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion, GSAP |
| 3D | Three.js, React Three Fiber, Drei |
| Physics | Matter.js |
| Email | Resend API |
| Validation | Zod |

## Folder Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   ├── og-image.svg
│   └── rahul-kumar-resume.pdf
├── src/
│   ├── app/                    # App Router pages & API
│   │   ├── api/contact/        # Contact form endpoint
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── universe/           # 3D intro experience
│   │   ├── galaxy/             # Skill galaxy (Matter.js)
│   │   ├── timeline/           # GSAP scroll timeline
│   │   ├── projects/           # Holographic project cards
│   │   ├── terminal/           # Command center
│   │   ├── vault/              # Achievements & certs
│   │   ├── contact/            # Contact form UI
│   │   ├── layout/             # Nav, footer, sections
│   │   ├── providers/          # Theme context
│   │   └── ui/                 # Shared UI primitives
│   ├── data/                   # Profile, projects, skills, timeline
│   ├── hooks/                  # Theme, scroll, counter, inView
│   ├── lib/                    # SEO, terminal, validations, utils
│   └── types/                  # TypeScript definitions
├── .env.example
├── next.config.ts
└── package.json
```

## Installation

### Prerequisites

- Node.js 20+ and npm 10+
- A [Resend](https://resend.com) account (for contact form email delivery)

### Steps

```bash
# Clone or navigate to the project
cd portfolio

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Create `.env.local` from `.env.example`:

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Yes (prod) | Canonical site URL for SEO & sitemap |
| `RESEND_API_KEY` | Yes (prod) | Resend API key for contact emails |
| `CONTACT_FROM_EMAIL` | Yes (prod) | Verified sender domain in Resend |
| `CONTACT_TO_EMAIL` | Yes | Your inbox for form submissions |
| `NEXT_PUBLIC_RESUME_URL` | No | Path/URL to resume PDF (default: `/rahul-kumar-resume.pdf`) |

**Development:** Without `RESEND_API_KEY`, the contact API logs submissions to the console and returns success — useful for local testing.

### Resend Setup

1. Sign up at [resend.com](https://resend.com)
2. Verify your domain (or use `onboarding@resend.dev` for testing)
3. Create an API key and add it to `.env.local`
4. Set `CONTACT_FROM_EMAIL` to your verified sender
5. Set `CONTACT_TO_EMAIL` to your personal email

## Customization

All content lives in `src/data/`:

- `profile.ts` — Name, bio, social links, availability
- `skills.ts` — Skill planets (galaxy section)
- `projects.ts` — Projects with images, URLs, categories
- `timeline.ts` — Career timeline events
- `achievements.ts` — Stats, certificates, milestones

Replace `public/rahul-kumar-resume.pdf` with your actual resume.

## Features

1. **Interactive Landing** — WebGL star field, reactive 3D core, GSAP cinematic intro
2. **Skill Galaxy** — Matter.js physics planets; click to reveal expertise & projects
3. **Timeline Dimension** — GSAP ScrollTrigger horizontal career journey
4. **Project Constellation** — Filterable holographic cards with live demo & GitHub links
5. **Command Center** — Functional terminal (`help`, `about`, `skills`, `projects`, `contact`, `resume`, `nav`)
6. **Achievement Vault** — Animated counters, certificates, milestones
7. **Contact** — Validated form with Resend email integration
8. **Theme Toggle** — Dark/light mode with persistence
9. **SEO** — Metadata, JSON-LD, sitemap, robots.txt
10. **Performance** — Dynamic imports, code splitting, image optimization

## Deployment (Vercel)

1. Push the repository to GitHub
2. Import the project at [vercel.com/new](https://vercel.com/new)
3. Add environment variables in **Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` → `https://your-domain.vercel.app`
   - `RESEND_API_KEY`
   - `CONTACT_FROM_EMAIL`
   - `CONTACT_TO_EMAIL`
4. Deploy

Vercel auto-detects Next.js. No custom build config required.

```bash
# Or deploy via CLI
npm i -g vercel
vercel
```

### Post-Deploy Checklist

- [ ] Verify contact form sends email
- [ ] Update `NEXT_PUBLIC_SITE_URL` to production domain
- [ ] Replace resume PDF
- [ ] Customize `src/data/*` with your real information
- [ ] Add custom domain in Vercel dashboard
- [ ] Test Lighthouse scores (Performance, Accessibility, SEO)

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Accessibility & Performance

- Semantic HTML and ARIA labels on interactive sections
- `prefers-reduced-motion` respected in CSS
- Focus-visible styles on all interactive elements
- Lazy-loaded heavy sections (Three.js, Matter.js, GSAP)
- `next/image` for optimized project screenshots
- Scroll progress indicator and skip-friendly navigation

## License

Private portfolio project. All rights reserved — Rahul Kumar.
