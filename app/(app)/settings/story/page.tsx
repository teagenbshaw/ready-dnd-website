"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { useReady } from "@/components/ready/ready-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { AssessmentAnswers, PlayerProfile } from "@/lib/domain/progression";
import { cn } from "@/lib/utils";

const groups = [
  { field: "terrain", title: "Current terrain", limit: 2, options: [["study", "Work or study"], ["health", "Health and energy"], ["responsibilities", "Home and responsibilities"], ["relationships", "Relationships"], ["creativity", "Creativity"], ["recovery", "Recovery"]] },
  { field: "resistance", title: "Current resistance", limit: 2, options: [["starting", "Beginning feels heavy"], ["deep-focus", "Staying focused"], ["energy", "Low energy"], ["uncertainty", "Not knowing the next step"], ["responsibilities", "Too many responsibilities"], ["support", "Carrying things alone"]] },
  { field: "strengths", title: "Strengths you can draw on", limit: 3, options: [["curiosity", "Curiosity"], ["discipline", "Discipline"], ["compassion", "Compassion"], ["resourcefulness", "Resourcefulness"], ["adaptability", "Adaptability"], ["commitment", "Commitment"]] },
] as const;
const styles = [["quick-wins", "Quick victories"], ["consistency", "Planned routines"], ["deep-focus", "Deep missions"], ["flexible", "Flexible exploration"]] as const;

export default function StorySettingsPage() {
  const { player, hydrated, updatePlayer } = useReady();
  if (!hydrated) return <div className="mx-auto max-w-4xl py-14 text-muted-foreground">Loading campaign memory…</div>;
  return <StoryEditor player={player} updatePlayer={updatePlayer} />;
}

function StoryEditor({ player, updatePlayer }: { player: PlayerProfile; updatePlayer: (updates: Partial<PlayerProfile>) => void }) {
  const router = useRouter();
  const [answers, setAnswers] = useState<AssessmentAnswers>(player.assessment);
  const [name, setName] = useState(player.name);
  const [campaignName, setCampaignName] = useState(player.campaignName);

  function toggle(field: "terrain" | "resistance" | "strengths", value: string, limit: number) {
    setAnswers((current) => {
      const selected = current[field];
      return { ...current, [field]: selected.includes(value) ? selected.filter((item) => item !== value) : selected.length < limit ? [...selected, value] : selected };
    });
  }

  function save() {
    updatePlayer({ name: name.trim() || "Wayfarer", campaignName: campaignName.trim() || "The Road I Choose", assessment: answers });
    router.push("/settings");
  }

  return <div className="mx-auto max-w-4xl py-10 sm:py-14">
    <Button variant="ghost" onClick={() => router.push("/settings")}><ArrowLeft data-icon="inline-start" />Settings</Button>
    <div className="mt-7 flex flex-col gap-3 border-b pb-8"><p className="text-sm uppercase tracking-[.18em] text-accent-foreground">Campaign memory</p><h1 className="font-serif text-4xl sm:text-5xl">Deepen your story.</h1><p className="max-w-2xl text-muted-foreground">Update what Ready remembers as your life changes. Your permanent class remains {player.characterClass ?? "unchanged"}; this page cannot alter it.</p></div>
    <section className="grid gap-5 py-8 sm:grid-cols-2"><div className="flex flex-col gap-2"><Label htmlFor="story-name">Character name</Label><Input id="story-name" value={name} onChange={(event) => setName(event.target.value)} maxLength={40} /></div><div className="flex flex-col gap-2"><Label htmlFor="story-campaign">Campaign name</Label><Input id="story-campaign" value={campaignName} onChange={(event) => setCampaignName(event.target.value)} maxLength={80} /></div></section>
    <div className="flex flex-col gap-8">
      {groups.map((group) => <fieldset key={group.field} className="rounded-lg border bg-card p-5 sm:p-6"><legend className="px-2 font-serif text-2xl">{group.title}</legend><p className="mb-5 text-sm text-muted-foreground">Choose up to {group.limit}, or leave this unanswered.</p><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{group.options.map(([value, label]) => { const selected = answers[group.field].includes(value); return <button key={value} type="button" aria-pressed={selected} onClick={() => toggle(group.field, value, group.limit)} className={cn("flex min-h-16 items-center justify-between rounded-md border p-4 text-left hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring", selected && "bg-accent text-accent-foreground")}><span>{label}</span>{selected ? <Check aria-hidden="true" /> : null}</button>; })}</div></fieldset>)}
      <fieldset className="rounded-lg border bg-card p-5 sm:p-6"><legend className="px-2 font-serif text-2xl">Preferred quest style</legend><div className="mt-3 grid gap-3 sm:grid-cols-2">{styles.map(([value, label]) => { const selected = answers.questStyle === value; return <button key={value} type="button" aria-pressed={selected} onClick={() => setAnswers((current) => ({ ...current, questStyle: selected ? "" : value }))} className={cn("flex min-h-16 items-center justify-between rounded-md border p-4 text-left hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring", selected && "bg-accent text-accent-foreground")}><span>{label}</span>{selected ? <Check aria-hidden="true" /> : null}</button>; })}</div></fieldset>
    </div>
    <div className="mt-8 flex justify-end gap-3 border-t pt-6"><Button variant="outline" onClick={() => router.push("/settings")}>Cancel</Button><Button onClick={save}>Save story</Button></div>
  </div>;
}
