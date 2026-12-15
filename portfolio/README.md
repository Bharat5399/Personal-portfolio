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
| Hero | Photo, intro, resume download, links. Interactive 3D scene on desktop; static version on phones, tablets and for users who prefer reduced motion. |
| About | Written from the resume. |
| Skills | Grouped by area. A filter shows which skills each project actually uses. No proficiency bars. |
| Featured projects | Axovest and GyanSetu: problem, features, architecture, my contribution, screenshots, live and source links. |
| Journey | Education, IGNITE-2026 paper, Deloitte virtual job simulation, DSA course, each labelled for what it is. |
| Credentials | Education (10th, 12th, B.E.), certificates (click to enlarge), achievements. |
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
- **Photo:** `frontend/src/assets/photo/` (`bharat-portrait.webp` 760×930 and a 380 px version).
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
- The 3D chunk (three.js) is about 240 kB gzipped. It loads lazily, only on desktop, after the page is already visible.
- The GitHub API allows 60 anonymous requests per hour per visitor IP; the section falls back to a profile link when the limit is reached.
