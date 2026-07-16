# Ready — Implementation Plan

## Milestone 1: Product and system definition

Acceptance criteria:

- Product, architecture, and implementation documents are committed before application code.
- MVP scope and explicit non-goals match the brief.
- Data model, security model, and mock-first adapter are documented.

## Milestone 2: Project foundation and visual system

Acceptance criteria:

- Next.js App Router, TypeScript, Tailwind CSS, and shadcn/ui are configured.
- Matte paper, ink, sage, spacing, radius, typography, and focus-ring tokens are defined.
- Shared shell, buttons, inputs, dialogs, empty states, skeletons, and error presentation are responsive and keyboard accessible.
- The visual concept is reproduced at desktop and mobile widths.

## Milestone 3: Mock domain and authentication experience

Acceptance criteria:

- Typed task, profile, activity, and Second Wind models exist.
- A deterministic mock repository implements the same contract as Supabase.
- Sign-in, sign-up, sign-out, protected routing, and onboarding screens have complete loading, empty, validation, and error states.

## Milestone 4: Today planning workflow

Acceptance criteria:

- Users can create, edit, reorder, and remove tasks.
- Each task has a title and supported estimated duration.
- The UI and domain layer enforce a maximum of three active tasks for today.
- Ready is disabled with a clear explanation when no task can start.

## Milestone 5: Focus and task lifecycle

Acceptance criteria:

- Ready opens the first available task in a distraction-free focus view.
- Complete, skip, and reschedule transitions update state and navigate appropriately.
- Keyboard and screen-reader users can operate every action.
- Route-level pending and failure states preserve context and offer recovery.

## Milestone 6: Second Wind and activity

Acceptance criteria:

- Users can keep one task, replace plans with one smaller task, or intentionally close the day.
- Recovery copy contains no streak, failure, or guilt language.
- A seven-day summary accurately reflects daily completion, planned, and closed-day states.
- Empty weeks and partial activity are understandable.

## Milestone 7: Supabase connection

Acceptance criteria:

- Migrations create constrained tables, indexes, transaction-safe functions, triggers, and RLS policies.
- Supabase browser/server clients use the current SSR cookie pattern.
- Production repository behavior matches the mock repository contract.
- Two-user verification confirms that one user cannot read or mutate another user's data.

## Milestone 8: Tests, hardening, and deployment

Acceptance criteria:

- Automated tests cover create → focus → complete, skip, reschedule, the three-task limit, and all Second Wind choices.
- Lint, type-check, tests, and production build pass.
- Key views pass responsive and keyboard smoke tests.
- README contains local mock setup, Supabase setup, migrations, scripts, testing, and Vercel deployment instructions.
- No MVP non-goal is introduced.
