import type { Duration, ReadyTask, SecondWindChoice } from "./types";

export const MAX_DAILY_TASKS = 3;
export const DURATIONS: Duration[] = [5, 10, 15, 25, 45, 60];

export function createTask(input: Pick<ReadyTask, "title" | "estimatedMinutes" | "scheduledFor">, existing: ReadyTask[], id = crypto.randomUUID()): ReadyTask[] {
  const active = existing.filter((task) => task.scheduledFor === input.scheduledFor && ["planned", "in_progress"].includes(task.status));
  if (!input.title.trim()) throw new Error("Give the task a short name.");
  if (active.length >= MAX_DAILY_TASKS) throw new Error("Three things is enough for today.");
  return [...existing, { ...input, title: input.title.trim(), id, position: active.length + 1, status: "planned" }];
}

export function startTask(tasks: ReadyTask[], id: string, now = new Date().toISOString()) {
  return tasks.map((task) => task.id === id ? { ...task, status: "in_progress" as const, startedAt: now } : task);
}

export function completeTask(tasks: ReadyTask[], id: string, now = new Date().toISOString()) {
  return tasks.map((task) => task.id === id ? { ...task, status: "completed" as const, completedAt: now } : task);
}

export function skipTask(tasks: ReadyTask[], id: string, now = new Date().toISOString()) {
  return tasks.map((task) => task.id === id ? { ...task, status: "skipped" as const, skippedAt: now } : task);
}

export function rescheduleTask(tasks: ReadyTask[], id: string, date: string) {
  return tasks.map((task) => task.id === id ? { ...task, status: "rescheduled" as const, rescheduledFrom: task.scheduledFor, scheduledFor: date } : task);
}

export function moveTask(tasks: ReadyTask[], id: string, direction: "up" | "down") {
  const target = tasks.find((task) => task.id === id);
  if (!target) return tasks;
  const dayTasks = tasks
    .filter((task) => task.scheduledFor === target.scheduledFor && ["planned", "in_progress"].includes(task.status))
    .sort((a, b) => a.position - b.position);
  const currentIndex = dayTasks.findIndex((task) => task.id === id);
  const nextIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
  if (currentIndex < 0 || nextIndex < 0 || nextIndex >= dayTasks.length) return tasks;
  [dayTasks[currentIndex], dayTasks[nextIndex]] = [dayTasks[nextIndex], dayTasks[currentIndex]];
  const positions = new Map(dayTasks.map((task, index) => [task.id, index + 1]));
  return tasks.map((task) => positions.has(task.id) ? { ...task, position: positions.get(task.id)! } : task);
}

export function applySecondWind(tasks: ReadyTask[], today: string, choice: SecondWindChoice, options: { taskId?: string; title?: string; duration?: Duration } = {}) {
  const retired = tasks.map((task) => task.scheduledFor === today && ["planned", "in_progress"].includes(task.status) ? { ...task, status: "skipped" as const } : task);
  if (choice === "close_day") return retired;
  if (choice === "keep_one" && options.taskId) return retired.map((task) => task.id === options.taskId ? { ...task, status: "planned" as const, position: 1 } : task);
  if (choice === "smaller_task" && options.title) return createTask({ title: options.title, estimatedMinutes: options.duration ?? 10, scheduledFor: today }, retired);
  throw new Error("Choose how you would like to begin again.");
}
