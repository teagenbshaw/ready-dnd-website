# Ready

Ready is a fantasy task-adventure for people who need help beginning. Users choose up to three daily quests, earn XP, strengthen a companion bond, and unlock grounded fantasy equipment. It is built with Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, Supabase Auth/Postgres, and is prepared for Vercel.

## Requirements

- Node.js 20 or newer
- npm
- A Supabase project for production mode (optional for interface review)

## Local interface review (mock mode)

```bash
npm install
copy .env.example .env.local
npm run dev
```

Leave `NEXT_PUBLIC_READY_DATA_MODE=mock`. Open `http://localhost:3000`; the interface uses deterministic demo data persisted in `localStorage`. Use **Reset demo data** on Activity to restore it. No Supabase credentials are required.

## Supabase setup

1. Create a Supabase project.
2. Install the Supabase CLI and authenticate it.
3. Link the repository: `supabase link --project-ref YOUR_PROJECT_REF`.
4. Apply the migration: `supabase db push`.
5. In Supabase Auth URL Configuration, set the Site URL and add `http://localhost:3000/auth/callback` plus the Vercel callback URLs.
6. Copy `.env.example` to `.env.local`, set `NEXT_PUBLIC_READY_DATA_MODE=supabase`, and provide the project URL and publishable key from the Supabase Connect dialog.

Never place a Supabase secret or service-role key in a `NEXT_PUBLIC_` variable. The app relies on RLS and the signed-in user; it does not need a server bypass key.

The migration creates `profiles`, `tasks`, and `second_wind_sessions`, constraints the supported duration and task states, transactionally enforces three active tasks per user/day, indexes user/date access paths, and enables ownership-based RLS on every public table.

## Scripts

- `npm run dev` — start the development server
- `npm run lint` — run ESLint
- `npm run typecheck` — run TypeScript without emitting files
- `npm test` — run lifecycle and Second Wind tests
- `npm run build` — create the production build
- `npm start` — run the production build locally

## Vercel deployment

1. Push the repository to GitHub, GitLab, or Bitbucket and import it into Vercel.
2. Set the root directory to this folder if Ready lives in a monorepo.
3. Add `NEXT_PUBLIC_READY_DATA_MODE=supabase`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `NEXT_PUBLIC_SITE_URL` for Preview and Production.
4. Add each Vercel deployment callback URL to Supabase Auth redirects. Use the production domain for `NEXT_PUBLIC_SITE_URL` in Production.
5. Keep the default Next.js build command (`npm run build`) and deploy.
6. Smoke-test magic-link authentication, task creation, focus completion, rescheduling, Second Wind, mobile layout, and a second account to verify RLS isolation.

## Project notes

- `PRODUCT.md` defines scope and success.
- `ARCHITECTURE.md` documents boundaries, data, security, and deployment.
- `IMPLEMENTATION_PLAN.md` contains testable milestones.
- `lib/domain` contains pure task transitions and their tests.
- `components/ready` contains product components; `components/ui` contains shadcn primitives.
- `lib/supabase` contains browser/server clients and generated-style database types.
- `supabase/migrations` is the source of truth for database changes.

Mock mode is intentionally complete for interface review. The production Supabase client and schema are prepared; when extending persistence, keep mutations in authenticated Server Actions and preserve the domain transition tests as the behavioral contract.
