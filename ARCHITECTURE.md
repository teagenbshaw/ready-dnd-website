# Ready — Architecture

## Frontend structure

Ready uses Next.js App Router, TypeScript, Tailwind CSS, and shadcn/ui. Routes are grouped by access level:

- `app/(marketing)`: sign-in and sign-up entry points
- `app/auth/callback`: Supabase email/OAuth callback
- `app/(app)/onboarding`: authenticated onboarding
- `app/(app)/today`: primary dashboard
- `app/(app)/focus/[taskId]`: focused task state
- `app/(app)/second-wind`: recovery flow
- `app/(app)/activity`: seven-day summary

Reusable primitives live in `components/ui`; product components live in `components/ready`; domain logic, validation, repositories, and Supabase clients live in `lib`. Route-level loading and error boundaries provide consistent fallback states.

The complete interface is built first against a typed in-memory repository. The Supabase repository implements the same interface, allowing visual and interaction review without credentials and minimizing UI churn when persistence is connected.

## Database design

### `profiles`

- `id uuid primary key references auth.users(id) on delete cascade`
- `display_name text not null`
- `onboarding_completed_at timestamptz`
- `timezone text not null default 'UTC'`
- `created_at`, `updated_at timestamptz`

### `tasks`

- `id uuid primary key`
- `user_id uuid not null references auth.users(id) on delete cascade`
- `title text not null` with a length constraint
- `estimated_minutes smallint not null` constrained to supported values
- `scheduled_for date not null`
- `position smallint not null` constrained to 1–3
- `status task_status not null` (`planned`, `in_progress`, `completed`, `skipped`, `rescheduled`)
- `started_at`, `completed_at`, `skipped_at timestamptz`
- `rescheduled_from date`
- `created_at`, `updated_at timestamptz`

A unique partial index prevents more than one active task from occupying a position for the same user and day. Indexes cover `(user_id, scheduled_for, position)` and activity queries on `(user_id, completed_at)`.

### `second_wind_sessions`

- `id uuid primary key`
- `user_id uuid not null references auth.users(id) on delete cascade`
- `session_date date not null`
- `choice second_wind_choice not null` (`keep_one`, `smaller_task`, `close_day`)
- `selected_task_id uuid references tasks(id) on delete set null`
- `created_task_id uuid references tasks(id) on delete set null`
- `created_at timestamptz`

The session record supports product learning without storing sensitive free-form reflections.

## Authentication flow

The production adapter uses Supabase Auth with email magic links by default. Browser clients use the publishable key. Server Components and Route Handlers create a cookie-aware server client through `@supabase/ssr`. Middleware refreshes expired sessions and redirects unauthenticated users away from app routes. Authorization always depends on the validated Supabase user and PostgreSQL RLS, never client-provided user IDs or editable user metadata.

When `NEXT_PUBLIC_READY_DATA_MODE=mock`, a deterministic demo identity and local mock repository make every interface state reviewable without a Supabase project. Production deployment must use `supabase` mode.

## Server/client boundaries

- Server Components load the authenticated user and initial route data.
- Server Actions validate mutations with Zod, derive `user_id` from the server session, call the active repository, and return typed results.
- Client Components are limited to interactive forms, dialogs, timer presentation, optimistic UI, and keyboard behavior.
- Domain transitions are implemented as pure functions and tested independently from rendering and persistence.
- No service-role key is used by the web application.

## Environment variables

- `NEXT_PUBLIC_READY_DATA_MODE`: `mock` for interface review, `supabase` for production
- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: browser-safe publishable key
- `NEXT_PUBLIC_SITE_URL`: canonical deployment URL used for auth redirects

`.env.example` documents safe placeholders. Secrets are never committed. Supabase URL and publishable key are safe for browser delivery only when RLS is correctly enabled; a service-role or secret key must never use a `NEXT_PUBLIC_` prefix.

## Security considerations

- RLS is enabled on every public table. Policies use `TO authenticated` plus `(select auth.uid()) = user_id` ownership predicates.
- Update policies include both `USING` and `WITH CHECK`; delete, select, and insert permissions are explicit.
- Foreign keys and columns used by RLS and common filters are indexed.
- Server Actions revalidate all input; database constraints enforce limits independently.
- The three-task daily limit is enforced transactionally by a database function, not only by the UI.
- Auth redirects use an allow-listed site URL. Session cookies are managed by `@supabase/ssr`.
- Errors shown to users omit database internals and personally identifiable data.
- Dependencies and lockfiles are pinned; automated tests and `next build` run before deployment.

## Deployment process

1. Create a Supabase project and apply migrations from `supabase/migrations` with the Supabase CLI.
2. Configure the production site URL and redirect URLs in Supabase Auth.
3. Import the repository into Vercel and set all documented environment variables for Preview and Production.
4. Set `NEXT_PUBLIC_READY_DATA_MODE=supabase` in Production.
5. Run lint, unit tests, integration tests, and `next build` in CI.
6. Deploy to Vercel, verify authentication callbacks, then smoke-test task creation, focus transitions, Second Wind, and RLS isolation.

