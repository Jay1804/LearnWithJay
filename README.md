# LearnWithJay

Educational platform for the LearnWithJay YouTube channel: courses, free resources, video hub, practice zone, interview prep, job-ready training and 1-on-1 booking.
Stack: Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 3.

## Run locally
```bash
npm install
cp .env.example .env.local   # then fill in your real URLs/email (all optional)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Configure your details (nothing is invented)
Set these in `.env.local`: `NEXT_PUBLIC_YOUTUBE_CHANNEL_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, social URLs, and
`NEXT_PUBLIC_BOOKING_URL` (Calendly/Cal.com link for 1-on-1 sessions; if empty, the request form is used).
Unset values simply hide the related links; the Subscribe button stays disabled until the channel URL is set.

## Admin panel (`/admin`)
Manage everything without touching code: courses, learning categories, YouTube videos, resources (with file upload), practice
exercises, interview questions, job-ready programs, projects, pricing, homepage featured flags, and student inquiries / enrollment / 1-on-1 requests.

1. Set in `.env.local` (admin stays **disabled** until both are set; there is no default password):
   ```
   ADMIN_PASSWORD=a-long-unique-password
   ADMIN_SESSION_SECRET=random-string-of-32-or-more-characters
   ```
2. Restart, open `http://localhost:3000/admin`, sign in.
3. Edits go live immediately. "Feature on homepage" checkboxes control the homepage.

How it's stored: the first save writes `.data/content/<collection>.json`; until then the starter content in `src/data/*.ts` is used.
Uploaded files go to `.data/uploads` and are served at `/files/<name>`. **Back up the `.data` folder.**
This file storage needs a persistent disk (VPS, Docker volume, EC2): it will not persist on serverless hosts like Vercel.
For those, swap `src/lib/store.ts` for PostgreSQL (see docs/ARCHITECTURE.md).

Security: signed httpOnly/SameSite=Strict session cookie (8h), same-origin check on every write, login throttling (5 tries / 15 min),
server-side validation that keeps only known fields, upload allow-list + 25 MB cap, noindex on admin pages. Use HTTPS in production.

## Starter content (`src/data`)
Initial content lives in `src/data/*.ts` (used until you edit via the admin). `about.ts`, `programs.ts` career steps and `testimonials.ts` are still edited in code.
Set `showSampleBadges: false` in `src/config/site.ts` once placeholder content is replaced.

## Contact / 1-on-1 requests
`POST /api/contact` validates input and appends to `.data/inquiries.jsonl` (also forwards to `CONTACT_WEBHOOK_URL` if set).
Local file storage does not persist on serverless hosts: use the webhook or Phase 2 backend there.

See `docs/ARCHITECTURE.md` for structure, admin panel plan, and phases.

