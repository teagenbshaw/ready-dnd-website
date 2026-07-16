import type { ActivityDay, ReadyTask } from "@/lib/domain/types";

export const DEMO_TODAY = "2026-07-15";
export const initialTasks: ReadyTask[] = [
  { id: "outline", title: "Send the project outline", estimatedMinutes: 25, scheduledFor: DEMO_TODAY, position: 1, status: "planned" },
  { id: "walk", title: "Walk around the block", estimatedMinutes: 15, scheduledFor: DEMO_TODAY, position: 2, status: "planned" },
  { id: "counter", title: "Clear the kitchen counter", estimatedMinutes: 10, scheduledFor: DEMO_TODAY, position: 3, status: "planned" },
];
export const initialActivity: ActivityDay[] = [
  { date: "2026-07-09", completed: 2, planned: 2, closed: false },
  { date: "2026-07-10", completed: 1, planned: 1, closed: false },
  { date: "2026-07-11", completed: 3, planned: 3, closed: false },
  { date: "2026-07-12", completed: 0, planned: 1, closed: true },
  { date: "2026-07-13", completed: 1, planned: 2, closed: false },
  { date: "2026-07-14", completed: 0, planned: 0, closed: false },
  { date: DEMO_TODAY, completed: 0, planned: 3, closed: false },
];
