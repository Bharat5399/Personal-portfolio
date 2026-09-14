
# Bharat Rathod — Portfolio

Full-stack personal portfolio. React (Vite) frontend + Node/Express/MongoDB backend
for the contact form.

```
portfolio/
├── frontend/   React + Tailwind + Framer Motion site
└── backend/    Express API (contact form → MongoDB)
```

## Frontend

```bash
cd frontend
npm install
npm run dev        # local dev server
npm run build       # production build → dist/
```

Before deploying, set `VITE_API_URL` (copy `.env.example` to `.env`) to your deployed
backend URL, e.g. `https://your-backend.onrender.com`.

**Still to update in `src/data/profile.js`:**
- `resumeUrl` already points to `/resume.pdf` — replace `frontend/public/resume.pdf`
  any time you update your resume, filename must stay the same.
- LinkedIn URL is filled in — double check it's still current before deploying.

**Deploy:** push to GitHub, import into [Vercel](https://vercel.com), set the root
directory to `frontend`, add the `VITE_API_URL` environment variable in the Vercel
project settings, deploy.

## Backend

```bash
cd backend
npm install
cp .env.example .env    # then fill in MONGODB_URI and CLIENT_ORIGIN
npm start
```

**MongoDB Atlas setup** (free tier is enough):
1. Create a cluster at https://cloud.mongodb.com
2. Create a database user and password
3. Under Network Access, allow access from anywhere (`0.0.0.0/0`) so your hosting
   provider can connect
4. Copy the connection string into `MONGODB_URI` in `.env`

**Deploy:** push to GitHub, import into [Render](https://render.com) or
[Railway](https://railway.app) as a Node web service, root directory `backend`,
build command `npm install`, start command `npm start`. Add `MONGODB_URI` and
`CLIENT_ORIGIN` (your deployed frontend URL) as environment variables there.

Once both are deployed, update the frontend's `VITE_API_URL` to the live backend
URL and redeploy the frontend.

## Contact form data

Submissions are stored in the `contacts` collection in MongoDB. There's a basic
`GET /api/contact` endpoint to list the last 100 messages — it's unauthenticated,
so don't share that URL publicly as-is; add an auth check before relying on it.
