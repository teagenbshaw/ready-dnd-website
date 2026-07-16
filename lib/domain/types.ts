export type TaskStatus = "planned" | "in_progress" | "completed" | "skipped" | "rescheduled";
export type Duration = 5 | 10 | 15 | 25 | 45 | 60;

export type ReadyTask = {
  id: string;
  title: string;
  estimatedMinutes: Duration;
  scheduledFor: string;
  position: number;
  status: TaskStatus;
  startedAt?: string;
  completedAt?: string;
  skippedAt?: string;
  rescheduledFrom?: string;
};

export type SecondWindChoice = "keep_one" | "smaller_task" | "close_day";
export type ActivityDay = { date: string; completed: number; planned: number; closed: boolean };
