"use client";

import Link from "next/link";
import { Brain, Check, Database, ShieldCheck } from "lucide-react";
import { useReady } from "@/components/ready/ready-provider";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  const { player } = useReady();
  const remembered = [player.characterClass ? "Permanent class and character" : null, player.campaignName ? "Campaign name" : null, player.assessment.terrain.length ? "Current life terrain" : null, player.assessment.questStyle ? "Preferred quest style" : null].filter((item): item is string => Boolean(item));
  const percentage = 35 + remembered.length * 10;

  return <div className="mx-auto max-w-3xl py-10 sm:py-14">
    <h1 className="font-serif text-4xl sm:text-5xl">Settings</h1>
    <p className="mt-3 text-lg text-muted-foreground">Control what Ready remembers and how deeply it shapes your campaign.</p>
    <section className="brass-frame mt-10 rounded-lg bg-card p-6">
      <div className="flex items-start justify-between gap-4"><div><div className="flex items-center gap-3"><Brain className="text-accent-foreground" /><h2 className="font-serif text-2xl">Campaign Memory</h2></div><p className="mt-2 text-sm text-muted-foreground">Essential memory is included. Expanded memory will be part of Ready+.</p></div><span className="text-sm text-accent-foreground">{percentage}% known</span></div>
      <div className="xp-bar mt-5 h-2 overflow-hidden rounded-full"><div className="xp-fill h-full" style={{ width: `${percentage}%` }} /></div>
      <ul className="mt-6 flex flex-col gap-3">{remembered.map((item) => <li key={item} className="flex items-center gap-3 text-sm"><Check className="text-accent-foreground" />{item}</li>)}</ul>
      <div className="mt-6 flex flex-wrap gap-3"><Button variant="outline" asChild><Link href="/settings/story">Deepen my story</Link></Button><Button variant="ghost" disabled>Expanded memory · Ready+</Button></div>
    </section>
    <section className="mt-6 grid gap-4 sm:grid-cols-2"><div className="rounded-lg border bg-card p-5"><ShieldCheck className="text-accent-foreground" /><h2 className="mt-5 font-serif text-xl">Comfort controls</h2><p className="mt-2 text-sm text-muted-foreground">Sensitive questions always remain optional. You can update campaign memory without changing your permanent class.</p></div><div className="rounded-lg border bg-card p-5"><Database className="text-accent-foreground" /><h2 className="mt-5 font-serif text-xl">Your information</h2><p className="mt-2 text-sm text-muted-foreground">Export and deletion controls will accompany production account storage.</p></div></section>
  </div>;
}
