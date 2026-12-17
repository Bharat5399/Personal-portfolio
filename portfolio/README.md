# Bharat Rathod — Developer Portfolio

Personal portfolio of **Bharat Rathod**, an entry-level Full Stack Developer (MERN) and Electronics and Telecommunication graduate from Pune.

**Live:** https://bharat-portfolio-seven.vercel.app

```
portfolio/
├── frontend/   React 19 + TypeScript + Vite, Tailwind CSS v4, Three.js (React Three Fiber), Framer Motion
└── backend/    Express API for the contact form (MongoDB), with validation, rate limiting and tests
```

## What's in the site

| Section | Notes |
| --- | --- |
| 3D world | One fixed particle field (React Three Fiber + a custom shader) behind the whole page. As you scroll, about 9,000 particles morph between shapes for each section: a signal planet, the Buldhana → Pune pathway, a PCB chip, signal waves, a `</>` symbol, a double helix and a globe. The camera dollies per section and the particles react to the mouse. |
| Hero | Animated name, role, tagline, location, Explore My Work and Download Resume buttons, GitHub, LinkedIn and LeetCode links. |
| Journey | Portrait, story, and a scroll-drawn pathway: Buldhana → Deulgaon Raja → Pune → Engineering → Software Development. |
| Engineering | Electronics and Software Engineering side by side, joined by the Honours in Data Science badge. |
| Skills | A draggable 3D sphere of skill tags (CSS 3D, real text) plus filterable groups. No percentages or ratings. |
| Featured projects | GyanSetu, Axovest, Smart Helmet and Morya Photography as tilt cards, each with a case study dialog (problem, features, architecture, role, screenshots, links). |
| Experience | Scroll-filled vertical timeline: internships, IGNITE-2026, DD Robocon, Honours, education; then certifications (click to enlarge). |
| GitHub and LeetCode | Live data from GitHub's public REST API, cached for 30 minutes, with a fallback message if the API fails. LeetCode has no official API, so it shows the resume figure and a profile link. |
| Contact | Validated form that posts to the backend. If no backend URL is configured, or it fails, the visitor can send the message by email instead. |

All content lives in `frontend/src/data/`. Every fact comes from the resume (`frontend/public/resume.pdf`), a certificate image in `frontend/src/assets/certificates/`, or the project repositories.

## Run locally

Requires Node.js 20+.

```bash
# Frontend
cd frontend
npm install
cp .env.example .env      # optional: set VITE_API_URL to your backend
npm run dev               # http://localhost:5173
npm run build             # type-check + production build to dist/
npm run preview           # serve the production build
npm run lint

# Backend (only needed for the contact form)
cd backend
npm install
cp .env.example .env      # fill in MONGODB_URI and CLIENT_ORIGIN
npm run dev               # http://localhost:5000
npm test                  # 9 tests, no database needed
```

## Updating content

- **Resume:** replace `frontend/public/resume.pdf` (keep the file name).
- **Text, projects, skills, certificates:** edit the files in `frontend/src/data/`.
- **Photo:** `frontend/src/assets/photo/` (`bharat-headshot.webp` 760×950 and a 380 px version).
- **GitHub repositories shown:** `featuredRepos` in `frontend/src/data/profile.ts`.

## Deploy

### Frontend on Vercel

1. Import the repository in Vercel.
2. Root directory: `portfolio/frontend`. Framework preset: Vite. Build command `npm run build`, output `dist`.
3. Environment variable (optional): `VITE_API_URL` = your backend URL, e.g. `https://your-api.onrender.com`.
4. Deploy. `vercel.json` adds caching and security headers.

If the site moves to a new domain, update the canonical and Open Graph URLs in `frontend/index.html`, plus `public/robots.txt` and `public/sitemap.xml`.

### Backend on Render

1. New Web Service from this repository. Root directory `portfolio/backend`, build `npm install`, start `npm start`.
2. Environment variables:
   - `MONGODB_URI` — MongoDB Atlas connection string
   - `CLIENT_ORIGIN` — the frontend URL(s), comma separated
   - `TRUST_PROXY=1`
3. Copy the Render URL into `VITE_API_URL` on Vercel and redeploy the frontend.

Messages are stored in the `contacts` collection. There is deliberately no public endpoint to read them; view them in MongoDB Atlas.

## Security notes

- Never commit `.env` files (they are git-ignored).
- The contact API uses Helmet headers, strict CORS, a 20 kB body limit, string-only validation with length limits, a honeypot field and a rate limit of 5 messages per IP per 15 minutes.

## Known limitations

- The free Render instance sleeps when idle, so the first contact-form submission can take up to a minute.
- The 3D chunk (three.js) is about 250 kB gzipped. It loads lazily after the page is visible: on desktop when the browser is idle, on phones at the first touch or scroll (or after 6 seconds) with fewer particles. With reduced motion, no WebGL, Data Saver or a very low-end CPU, a static gradient is shown instead.
- React Three Fiber 9.8 logs a `THREE.Clock` deprecation warning (not an error) with three.js r187; it goes away when R3F updates.
- The GitHub API allows 60 anonymous requests per hour per visitor IP; the section falls back to a profile link when the limit is reached.
