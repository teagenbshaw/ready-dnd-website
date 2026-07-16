"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Duration, ReadyTask } from "@/lib/domain/types";
import { DURATIONS } from "@/lib/domain/tasks";

export function TaskDialog({ open, onOpenChange, task, onSave, onDelete }: { open: boolean; onOpenChange: (open: boolean) => void; task?: ReadyTask; onSave: (title: string, duration: Duration) => void; onDelete?: () => void }) {
  const [title, setTitle] = useState(task?.title ?? "");
  const [duration, setDuration] = useState<Duration>(task?.estimatedMinutes ?? 15);
  const [error, setError] = useState("");
  useEffect(() => {
    const timer = window.setTimeout(() => { setTitle(task?.title ?? ""); setDuration(task?.estimatedMinutes ?? 15); setError(""); }, 0);
    return () => window.clearTimeout(timer);
  }, [task, open]);
  function submit(event: React.FormEvent) { event.preventDefault(); if (!title.trim()) { setError("Give the task a short name."); return; } onSave(title, duration); onOpenChange(false); }
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent><form onSubmit={submit} className="flex flex-col gap-5"><DialogHeader><DialogTitle>{task ? "Edit this task" : "Add something for today"}</DialogTitle><DialogDescription>Keep it concrete and kind. You can choose up to three things.</DialogDescription></DialogHeader><div className="flex flex-col gap-2"><Label htmlFor="task-title">Task</Label><Input id="task-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g., Reply to one email" maxLength={120} autoFocus aria-invalid={!!error} aria-describedby={error ? "task-error" : undefined} />{error && <p id="task-error" className="text-sm text-destructive">{error}</p>}</div><div className="flex flex-col gap-2"><Label htmlFor="duration">Estimated time</Label><select id="duration" value={duration} onChange={(event) => setDuration(Number(event.target.value) as Duration)} className="h-10 rounded-md border bg-background px-3 text-sm focus-visible:outline-2 focus-visible:outline-ring">{DURATIONS.map((value) => <option value={value} key={value}>{value} minutes</option>)}</select></div><DialogFooter>{onDelete && <Button type="button" variant="ghost" onClick={() => { onDelete(); onOpenChange(false); }}>Remove</Button>}<Button type="submit">{task ? "Save changes" : "Add task"}</Button></DialogFooter></form></DialogContent></Dialog>;
}
