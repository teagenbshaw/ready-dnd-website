"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, ListRestart, Sprout } from "lucide-react";
import { toast } from "sonner";
import { useReady } from "@/components/ready/ready-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { SecondWindChoice } from "@/lib/domain/types";
import { DEMO_TODAY } from "@/lib/mock-data";

const choices = [
  { value: "keep_one" as const, label: "Keep one task", description: "Choose one thing already on your list.", icon: ListRestart },
  { value: "smaller_task" as const, label: "Choose something smaller", description: "Replace the plan with one gentle next step.", icon: Sprout },
  { value: "close_day" as const, label: "Call today complete", description: "End intentionally. Tomorrow can begin clean.", icon: CheckCircle2 },
];

export function SecondWind() {
  const router = useRouter();
  const { tasks, secondWind } = useReady();
  const available = tasks.filter((task) => task.scheduledFor === DEMO_TODAY && ["planned", "in_progress"].includes(task.status));
  const [choice, setChoice] = useState<SecondWindChoice>(available.length ? "keep_one" : "smaller_task");
  const [taskId, setTaskId] = useState(available[0]?.id ?? "");
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  function submit(event: React.FormEvent) { event.preventDefault(); if (choice === "keep_one" && !taskId) { setError("Choose one task to keep."); return; } if (choice === "smaller_task" && !title.trim()) { setError("Name one small thing."); return; } try { secondWind(DEMO_TODAY, choice, { taskId, title, duration: 10 }); toast.success(choice === "close_day" ? "Today is complete." : "A fresh start is ready."); router.push("/today"); } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not restart the day."); } }
  return <main className="mx-auto min-h-screen max-w-3xl px-5 py-8 sm:px-8"><Button variant="ghost" asChild><Link href="/today"><ArrowLeft data-icon="inline-start" />Back</Link></Button><form onSubmit={submit} className="mx-auto mt-10 max-w-xl"><div className="text-center"><Sprout className="mx-auto size-12 text-primary" aria-hidden="true" /><h1 className="mt-6 text-4xl font-medium tracking-tight sm:text-5xl">Let’s begin again.</h1><p className="mx-auto mt-4 max-w-md text-lg text-muted-foreground">Nothing to catch up on. Choose one small thing for the rest of today.</p></div><RadioGroup value={choice} onValueChange={(value) => { setChoice(value as SecondWindChoice); setError(""); }} className="mt-10">{choices.map(({ value, label, description, icon: Icon }) => <Label key={value} htmlFor={value} className="flex cursor-pointer items-center gap-4 rounded-lg border bg-card p-4 hover:bg-accent"><RadioGroupItem value={value} id={value} /><Icon className="text-primary" aria-hidden="true" /><span><span className="block text-base font-medium">{label}</span><span className="mt-1 block text-sm font-normal text-muted-foreground">{description}</span></span></Label>)}</RadioGroup><div className="mt-8 border-t pt-8">{choice === "keep_one" && <div className="flex flex-col gap-2"><Label htmlFor="kept-task">The one thing</Label><select id="kept-task" value={taskId} onChange={(event) => setTaskId(event.target.value)} className="h-11 rounded-md border bg-background px-3">{available.length ? available.map((task) => <option value={task.id} key={task.id}>{task.title}</option>) : <option value="">No tasks to keep</option>}</select></div>}{choice === "smaller_task" && <div className="flex flex-col gap-2"><Label htmlFor="small-task">Your one small thing</Label><Input id="small-task" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g., Reply to one email" maxLength={120} /></div>}{choice === "close_day" && <p className="text-center text-muted-foreground">Your unfinished tasks will leave Today. This is a choice, not a failure.</p>}{error && <p className="mt-3 text-sm text-destructive" role="alert">{error}</p>}<Button type="submit" size="lg" className="mt-8 h-14 w-full text-lg">Start fresh</Button></div></form></main>;
}
