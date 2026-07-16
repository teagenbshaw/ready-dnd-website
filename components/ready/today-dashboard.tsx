"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Check, Clock3, Flame, Pencil, Plus, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { ActivityStrip } from "@/components/ready/activity-strip";
import { CharacterPanel } from "@/components/ready/character-panel";
import { TaskDialog } from "@/components/ready/task-dialog";
import { useReady } from "@/components/ready/ready-provider";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Duration, ReadyTask } from "@/lib/domain/types";
import { xpForTask } from "@/lib/domain/progression";
import { initialActivity, DEMO_TODAY } from "@/lib/mock-data";

export function TodayDashboard() {
  const router = useRouter();
  const { tasks, player, hydrated, addTask, updateTask, removeTask, start, complete, move } = useReady();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<ReadyTask>();
  const todayTasks = useMemo(
    () => tasks
      .filter((task) => task.scheduledFor === DEMO_TODAY && ["planned", "in_progress"].includes(task.status))
      .sort((a, b) => a.position - b.position),
    [tasks],
  );
  const level = Math.floor(player.xp / 100) + 1;
  const xpProgress = player.xp % 100;

  function begin() {
    const next = todayTasks[0];
    if (!next) return;
    start(next.id);
    router.push(`/focus/${next.id}`);
  }

  function save(title: string, duration: Duration) {
    try {
      if (editing) updateTask(editing.id, title, duration);
      else addTask(title, duration, DEMO_TODAY);
      toast.success(editing ? "Task updated" : "Task added");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save that task.");
    }
  }

  function checkOff(task: ReadyTask) {
    complete(task.id);
    toast.success(`${task.title} complete.`);
  }

  if (!hydrated) {
    return <div className="flex flex-col gap-4 py-12"><Skeleton className="h-12 w-2/3" /><Skeleton className="h-20 w-full" /><Skeleton className="h-20 w-full" /></div>;
  }

  return (
    <div className="mx-auto w-full min-w-0 py-8 sm:py-10">
      <div className="brass-frame mb-8 flex flex-col justify-between gap-4 rounded-lg bg-card/90 p-4 sm:flex-row sm:items-center sm:p-5">
        <div>
          <p className="font-serif text-xl">{player.name} · Level {level} {player.characterClass ?? "Unproven"}</p>
          <p className="mt-1 text-sm text-muted-foreground">Tuesday, July 15</p>
        </div>
        <div className="w-full max-w-sm"><div className="flex justify-between text-xs text-muted-foreground"><span>Level progress</span><span>{xpProgress} / 100 XP</span></div><div className="xp-bar mt-2 h-2 overflow-hidden rounded-full"><div className="xp-fill h-full rounded-full" style={{ width: `${xpProgress}%` }} /></div></div>
      </div>
      <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_360px]">
      <div className="min-w-0">
      <div className="flex items-end justify-between gap-4"><div><h1 className="font-serif text-4xl tracking-tight text-foreground sm:text-5xl">Today’s quests</h1><p className="mt-2 text-lg text-muted-foreground">Three quests stand between you and camp.</p></div>{todayTasks.length < 3 ? <Button variant="outline" onClick={() => { setEditing(undefined); setOpen(true); }}><Plus data-icon="inline-start" />Add quest</Button> : null}</div>
      <section aria-labelledby="today-tasks" className="mt-8 min-w-0">
        <h2 id="today-tasks" className="sr-only">Today’s tasks</h2>
        {todayTasks.length ? (
          <ul className="flex min-w-0 flex-col gap-3">
            {todayTasks.map((task, index) => (
              <li key={task.id} className="quest-paper paper-shadow group flex min-h-24 w-full min-w-0 items-center gap-2 overflow-hidden rounded-sm border px-3 sm:gap-3 sm:px-5">
                <Button variant="outline" size="icon-sm" onClick={() => checkOff(task)} aria-label={`Mark ${task.title} complete`}>
                  <Check />
                </Button>
                <span className="min-w-0 flex-1 truncate text-base sm:text-lg">{task.title}</span>
                <span className="hidden shrink-0 items-center gap-2 whitespace-nowrap text-sm sm:flex"><Clock3 aria-hidden="true" />{task.estimatedMinutes} min</span>
                <span className="shrink-0 text-sm font-semibold text-orange-800">+{xpForTask(task.estimatedMinutes)} XP</span>
                <div className="flex shrink-0 items-center">
                  <Button variant="ghost" size="icon-sm" onClick={() => move(task.id, "up")} disabled={index === 0} aria-label={`Move ${task.title} up`}><ArrowUp /></Button>
                  <Button variant="ghost" size="icon-sm" onClick={() => move(task.id, "down")} disabled={index === todayTasks.length - 1} aria-label={`Move ${task.title} down`}><ArrowDown /></Button>
                  <Button variant="ghost" size="icon-sm" onClick={() => { setEditing(task); setOpen(true); }} aria-label={`Edit ${task.title}`}><Pencil /></Button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-xl border border-dashed px-6 py-12 text-center">
            <h2 className="text-xl font-medium">A quiet start.</h2>
            <p className="mx-auto mt-2 max-w-sm text-muted-foreground">Add one small, concrete thing. You can always add another later.</p>
            <Button className="mt-6" onClick={() => setOpen(true)}><Plus data-icon="inline-start" />Add your first task</Button>
          </div>
        )}
      </section>

      <div className="mx-auto mt-8 flex w-full max-w-sm flex-col items-stretch gap-2">
        <div className="mb-2 rounded-md border bg-card p-3 text-center text-sm"><span className="text-muted-foreground">Next reward · </span><span className="text-accent-foreground">Level {level + 1} cosmetic choice</span></div>
        <Button size="lg" className="h-14 text-lg" disabled={!todayTasks.length} onClick={begin}><Sparkles data-icon="inline-start" />Begin quest</Button>
        <Button variant="outline" asChild><a href="/second-wind"><Flame data-icon="inline-start" />Take a second wind</a></Button>
      </div>
      <ActivityStrip days={initialActivity} />
      </div>
      <CharacterPanel player={player} />
      </div>
      <TaskDialog open={open} onOpenChange={setOpen} task={editing} onSave={save} onDelete={editing ? () => removeTask(editing.id) : undefined} />
    </div>
  );
}
