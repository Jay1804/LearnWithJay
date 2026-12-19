# Architecture & Roadmap

## Phase 1 (built): content-driven frontend
```
src/
  app/          routes: /, /categories[/slug], /courses[/slug], /videos, /resources, /practice,
                /interview-prep, /job-ready, /book-1on1, /about, /contact, /api/contact, sitemap, robots
  components/   reusable UI (ui.tsx, Cards.tsx, Filters.tsx, browsers for resources/videos/practice/interview, ContactForm)
  config/       site.ts: brand, nav, env-driven URLs
  data/         typed content files (the "CMS" for now)
  lib/types.ts  shared content types; mirror these as DB tables in Phase 2
public/         brand images, downloadable files
```
Pages are statically generated; SEO via metadata, sitemap, robots, JSON-LD on courses.

## Admin panel (built)
- Routes: /admin (dashboard), /admin/<collection> (schema-driven CRUD), /admin/inquiries; API under /api/admin/*.
- Schemas in src/lib/collections.ts drive both forms and server validation: add a field there to make it editable.
- Storage: src/lib/store.ts (JSON files in .data). Replace with PostgreSQL for multi-instance/serverless; the interface is readCollection/writeCollection.
- Auth: single admin password + HMAC-signed cookie. Phase 2 upgrade: named admin users, hashed passwords, 2FA, audit log.

## Phase 2: backend, accounts
- **API:** FastAPI service. **DB:** PostgreSQL. **Files:** S3 (presigned URLs; private bucket for paid material).
- **Tables (from `lib/types.ts`):** categories, courses, modules, lessons, videos, resources, practice_items,
  interview_questions, programs, featured_content, inquiries, users, enrollments, progress, certificates.
- **Migration path:** replace `src/data/*.ts` imports with fetches in server components (`fetch(API, { next: { revalidate: 60 } })`);
  types stay the same, so pages/components are unchanged.
- **Admin panel (`/admin`):** CRUD for courses, categories, videos, resources/files (upload to S3), practice sets,
  pricing, homepage featured flags, and inquiries/enrollment requests.
  Auth: email+password (argon2) or OAuth via a vetted library (e.g. Auth.js), httpOnly secure cookies/JWT,
  role = admin, CSRF protection, rate limiting, audit log. Admin routes never ship in the public bundle's data.
- **Student accounts:** register/login, enroll, dashboard, progress tracking.

## Phase 3: monetization
Payment gateway (Razorpay/Stripe) with webhook-verified enrollments, paid course gating, signed download URLs, certificates (PDF) on completion criteria.

## Phase 4: advanced
- **Practice evaluation:** `PracticeItem.evaluation` selects a grader. SQL: run learner query in a sandboxed read-only DB
  (per-item dataset), compare result sets. Python: run in an isolated container (no network, CPU/time limits) against test cases.
  Expose `POST /api/practice/{id}/submit` from FastAPI; the UI's textarea is already the submission surface.
- AI learning assistant (RAG over course material), interview simulator, personalised recommendations.

## Deployment
Vercel/AWS Amplify for Next.js; or Docker (`next build` standalone) on ECS/App Runner. FastAPI on ECS/Lambda; RDS PostgreSQL; S3 + CloudFront.

