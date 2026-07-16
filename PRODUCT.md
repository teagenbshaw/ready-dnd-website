# Ready — Product Definition

## Target user

Ready is for people who know what they need to do but cannot reliably cross the gap between intending and beginning. They may be overwhelmed, low-energy, anxious, neurodivergent, returning after an interruption, or simply facing a day that feels too large.

## Core problem

Most task tools reward capture, planning, and volume. When activation energy is the problem, a long backlog and visible missed work can create more pressure. Ready narrows the day to at most three realistic tasks, makes the next action unmistakable, and offers a guilt-free way to restart after plans break.

## MVP workflow

1. A new user authenticates and completes a short onboarding that explains the three-task limit and asks for their preferred name.
2. On Today, the user adds or edits up to three tasks and assigns each an estimated duration.
3. The user presses **Ready?** to enter a distraction-free focus screen for the next available task.
4. From focus mode, the user completes, skips, or reschedules the task. Ready advances to the next available task when appropriate.
5. If the day was abandoned or plans no longer fit, **Second Wind** lets the user keep one task, choose something smaller, or call the day complete without presenting failure language.
6. A seven-day summary shows lightweight daily activity without streaks, rankings, or complex analytics.
7. Completing tasks grants XP, advances the user’s Wayfinder level and companion bond, and unlocks a curated collection of fantasy equipment. Rewards celebrate follow-through without penalizing missed days.

## Success criteria

- A user can create a valid plan of one to three tasks in under two minutes.
- A user can enter focus mode from Today in one clear action.
- Completion, skipping, and rescheduling are understandable and recoverable.
- A user can finish Second Wind in under one minute and leave with either one manageable task or an intentionally closed day.
- Core task lifecycle and Second Wind behavior are covered by automated tests.
- The interface is usable with keyboard-only navigation, screen readers, and common mobile and desktop viewports.
- User data is isolated with PostgreSQL row-level security.

## Non-goals for MVP

- Subscriptions or payments
- Social features, sharing, teams, or collaboration
- Native iOS or Android applications
- AI-generated plans or task suggestions
- Calendar integrations
- Streaks, leaderboards, competitive rankings, loot boxes, stores, or paid reward economies
- Complex analytics, productivity scoring, or time tracking
- Projects, tags, nested tasks, dependencies, or an unlimited backlog

## Future features

- Optional reminders and scheduled check-ins
- Calendar-aware availability, only after validating the core workflow
- Personal patterns such as preferred duration ranges and gentle weekly reflections
- Offline-first support and installable PWA behavior
- Data export and account deletion controls
- Additional accessibility preferences, including reduced visual density
