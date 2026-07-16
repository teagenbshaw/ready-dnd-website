import { describe, expect, it } from "vitest";
import { applySecondWind, completeTask, createTask, moveTask, rescheduleTask, skipTask, startTask } from "./tasks";
import type { ReadyTask } from "./types";

const today = "2026-07-15";
const base: ReadyTask[] = [{ id: "one", title: "One small thing", estimatedMinutes: 10, scheduledFor: today, position: 1, status: "planned" }];

describe("core task lifecycle", () => {
  it("creates, starts, and completes a task", () => { const created = createTask({ title: "  Reply once  ", estimatedMinutes: 5, scheduledFor: today }, [], "new"); expect(created[0].title).toBe("Reply once"); const started = startTask(created, "new", "start"); expect(started[0]).toMatchObject({ status: "in_progress", startedAt: "start" }); expect(completeTask(started, "new", "done")[0]).toMatchObject({ status: "completed", completedAt: "done" }); });
  it("enforces three active tasks", () => { const three = [1, 2, 3].reduce<ReadyTask[]>((tasks, index) => createTask({ title: `Task ${index}`, estimatedMinutes: 10, scheduledFor: today }, tasks, String(index)), []); expect(() => createTask({ title: "Too much", estimatedMinutes: 10, scheduledFor: today }, three)).toThrow("Three things is enough"); });
  it("skips and reschedules", () => { expect(skipTask(base, "one", "skip")[0]).toMatchObject({ status: "skipped", skippedAt: "skip" }); expect(rescheduleTask(base, "one", "2026-07-16")[0]).toMatchObject({ status: "rescheduled", scheduledFor: "2026-07-16", rescheduledFrom: today }); });
  it("moves a task and normalizes today’s positions", () => {
    const tasks = [
      ...base,
      { ...base[0], id: "two", title: "Second", position: 2 },
      { ...base[0], id: "three", title: "Third", position: 3 },
    ];
    const moved = moveTask(tasks, "three", "up");
    expect(moved.filter((task) => task.scheduledFor === today).sort((a, b) => a.position - b.position).map((task) => task.id)).toEqual(["one", "three", "two"]);
    expect(moveTask(moved, "three", "up").filter((task) => task.scheduledFor === today).sort((a, b) => a.position - b.position).map((task) => task.id)).toEqual(["three", "one", "two"]);
  });
});

describe("Second Wind", () => {
  const two = [...base, { ...base[0], id: "two", title: "Second", position: 2 }];
  it("keeps exactly one planned task", () => { const result = applySecondWind(two, today, "keep_one", { taskId: "two" }); expect(result.filter((task) => task.status === "planned")).toEqual([expect.objectContaining({ id: "two", position: 1 })]); });
  it("replaces the day with one smaller task", () => { const result = applySecondWind(two, today, "smaller_task", { title: "Open the document", duration: 5 }); expect(result.filter((task) => task.status === "planned")).toEqual([expect.objectContaining({ title: "Open the document", estimatedMinutes: 5 })]); });
  it("closes the day without active work", () => { const result = applySecondWind(two, today, "close_day"); expect(result.every((task) => task.status === "skipped")).toBe(true); });
});
