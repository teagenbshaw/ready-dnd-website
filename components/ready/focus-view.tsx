"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { CalendarDays, LogOut, SkipForward } from "lucide-react";
import { toast } from "sonner";
import { useReady } from "@/components/ready/ready-provider";
import { Button } from "@/components/ui/button";
import { DEMO_TODAY } from "@/lib/mock-data";

export function FocusView({ taskId }: { taskId: string }) {
  const router = useRouter();
  const { tasks, hydrated, complete, skip, reschedule } = useReady();
  const task = tasks.find((item) => item.id === taskId);
  const sequence = tasks.filter((item) => item.scheduledFor === DEMO_TODAY).sort((a, b) => a.position - b.position);
  const position = Math.max(1, sequence.findIndex((item) => item.id === taskId) + 1);
  if (!hydrated) return <div className="min-h-screen bg-background" />;
  if (!task) return <main className="grid min-h-screen place-items-center px-6 text-center"><div><h1 className="text-3xl font-medium">That task isn’t here anymore.</h1><Button className="mt-6" asChild><Link href="/today">Return to today</Link></Button></div></main>;
  function finish() { complete(taskId); toast.success("Done. Let that count."); router.push("/today"); }
  function pass() { skip(taskId); toast("Skipped for today."); router.push("/today"); }
  function move() { const tomorrow = new Date(`${DEMO_TODAY}T12:00:00`); tomorrow.setDate(tomorrow.getDate() + 1); reschedule(taskId, tomorrow.toISOString().slice(0, 10)); toast.success("Moved to tomorrow."); router.push("/today"); }
  return <main className="relative flex min-h-screen flex-col items-center px-6 py-8"><Button variant="outline" className="self-end" asChild><Link href="/today"><LogOut data-icon="inline-start" />Leave focus</Link></Button><div className="flex w-full max-w-2xl flex-1 flex-col items-center justify-center py-12 text-center"><p className="text-sm font-medium text-primary">{position} of {sequence.length}</p><h1 className="mt-6 text-3xl font-medium tracking-tight sm:text-5xl">{task.title}</h1><div className="focus-circle mt-9 grid size-60 place-items-center sm:size-72"><p><span className="text-6xl font-medium sm:text-7xl">{task.estimatedMinutes}</span> <span className="text-2xl">min</span></p></div><Button size="lg" className="mt-10 h-14 w-full max-w-sm text-lg" onClick={finish}>Complete</Button><div className="mt-4 flex items-center gap-2"><Button variant="ghost" onClick={pass}>Skip <SkipForward data-icon="inline-end" /></Button><span className="h-6 border-l" aria-hidden="true" /><Button variant="ghost" onClick={move}><CalendarDays data-icon="inline-start" />Reschedule</Button></div></div></main>;
}
