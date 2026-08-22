# Lahari — Portfolio

Personal portfolio for **Lahari** — AI/ML Engineer & Builder, B.Tech CSE (AI & ML), BVRIT.

A soft, pastel "girlish tech" single-page site: blush/lavender mesh gradients, glassmorphism cards,
a custom animated cursor, canvas sparkles, scroll-reveal animations, animated skill meters, and a
contact form that actually delivers email through a small Express API.

```
portfolio/
├── client/            React 18 + Vite + TypeScript + Tailwind + Framer Motion
│   ├── public/        favicon.svg, og.svg, resume.pdf
│   └── src/
│       ├── components/  Navbar, CustomCursor, Loader, SparkleField, Decor,
│       │                Reveal, SectionHeading, Button, SkillBar,
│       │                ProjectCard, FloatingField, ConfettiBurst, BackToTop
│       ├── sections/    Hero, About, Skills, Experience, Projects,
│       │                Achievements, Contact, Footer
│       ├── hooks/       useTypewriter, useScrollSpy, useTilt
│       ├── lib/         data.ts (all site content), motion.ts, api.ts
│       └── assets/
└── server/            Node.js + Express + TypeScript
    └── src/
        ├── routes/       index, contact, projects
        ├── controllers/  contactController, projectsController
        ├── middleware/   rateLimit, validate, errorHandler
        ├── lib/          mailer.ts (Nodemailer)
        ├── data/         projects.ts
        └── config.ts
```

## Quick start

```bash
npm run install:all
```

Copy the environment templates:

```bash
cp client/.env.example client/.env && cp server/.env.example server/.env
```

Run both apps together from the repo root:

```bash
npm run dev
```

- Frontend: http://localhost:5173
- API: http://localhost:4000 (Vite proxies `/api` to it, so no CORS issues locally)

Or run them separately:

```bash
npm run dev --prefix client
```

```bash
npm run dev --prefix server
```

## Environment variables

### `client/.env`

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_API_BASE_URL` | production only | Backend origin, e.g. `https://lahari-portfolio-api.onrender.com`. Leave empty locally — Vite proxies `/api`. |

### `server/.env`

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | no | Defaults to `4000`. |
| `NODE_ENV` | no | `development` / `production`. |
| `CORS_ORIGINS` | yes | Comma-separated allowed origins. Add the deployed Vercel URL in production. |
| `CONTACT_TO` | yes | Inbox that receives contact-form submissions. |
| `SMTP_HOST` | yes | e.g. `smtp.gmail.com`. |
| `SMTP_PORT` | yes | `465` (SSL) or `587` (STARTTLS). |
| `SMTP_SECURE` | yes | `true` for port 465, `false` for 587. |
| `SMTP_USER` | yes | SMTP account username. |
| `SMTP_PASS` | yes | SMTP password. For Gmail use an [App Password](https://myaccount.google.com/apppasswords), never the account password. |
| `MAIL_FROM` | no | `From` header. Most providers require it to match `SMTP_USER`. |
| `MAIL_DRY_RUN` | no | `true` logs messages to the console instead of sending — useful for local dev without credentials. |

Secrets live only in `.env`, which is git-ignored. Nothing is hard-coded.

## API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Liveness probe. |
| `GET` | `/api/projects` | Project list as JSON. `?featured=true` narrows it. |
| `POST` | `/api/contact` | `{ name, email, message }` → validates, rate-limits, emails `CONTACT_TO`. |

`POST /api/contact` is rate-limited to **5 requests per IP per 15 minutes**; everything else to
100 requests per minute. Input is validated with Zod on both sides, HTML-escaped before it enters
the email body, and a hidden honeypot field rejects the obvious bots. `helmet` sets the security
headers and CORS is restricted to `CORS_ORIGINS`.

## Tests

```bash
npm run build --prefix server && npm test --prefix server
```

Boots the built API in dry-run mode and asserts health, the project feed, validation rejection,
honeypot rejection, and the happy path.

## Editing content

All site copy — bio, skills, experience, projects, achievements, contact details — lives in
[`client/src/lib/data.ts`](client/src/lib/data.ts). Nothing else needs touching to update text.

Two things to fill in:

- `profile.linkedin` in `data.ts` is a placeholder URL.
- `client/public/resume.pdf` is a generated placeholder — replace it with the real CV.

## Deployment

### Frontend → Vercel

1. Import the repo, set **Root Directory** to `client`.
2. Framework preset: **Vite**. Build: `npm run build`. Output: `dist`.
3. Add the environment variable `VITE_API_BASE_URL` pointing at the deployed backend.

`client/vercel.json` already rewrites all paths to `index.html`.

### Backend → Render or Railway

1. New Web Service from this repo, **Root Directory** `server`.
2. Build command: `npm install && npm run build`. Start command: `npm start`.
3. Add every `server/.env` variable in the dashboard, and set `CORS_ORIGINS` to the Vercel URL.

The free tiers sleep when idle, so the first contact-form submission after a quiet spell can take a
few seconds to wake the service.

## Accessibility & performance

- Every animation respects `prefers-reduced-motion` — the canvas sparkle layer, custom cursor, and
  confetti burst are skipped entirely, and CSS animations are flattened.
- The custom cursor only replaces the native one on fine pointers; touch devices are untouched.
- Progress bars expose `role="progressbar"` with values; form errors use `role="alert"`.
- Decorative SVG and blob layers are `aria-hidden`.

## Stack

React 18 · Vite 6 · TypeScript · Tailwind CSS 3 · Framer Motion 11 · lucide-react ·
react-hook-form + Zod · Express 4 · Nodemailer · helmet · express-rate-limit
