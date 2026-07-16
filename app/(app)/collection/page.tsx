"use client";

import { Gem, Lock, Shield, Shirt, Sparkles, Swords } from "lucide-react";
import { useReady } from "@/components/ready/ready-provider";
import { levelFromXp } from "@/lib/domain/progression";

const items = [
  { name: "Wayfarer’s Thread", description: "A first cosmetic for the road ahead.", icon: Shirt, level: 2 },
  { name: "Weathered Scabbard", description: "A practical appearance option.", icon: Swords, level: 3 },
  { name: "Moss-Dyed Mantle", description: "A forest-green cloak cosmetic.", icon: Shirt, level: 4 },
  { name: "Iron Compass Charm", description: "A reminder that direction matters more than speed.", icon: Gem, level: 5 },
  { name: "Ironbark Buckler", description: "Earned through dependable action.", icon: Shield, level: 7 },
  { name: "First Companion", description: "A major encounter and expedition system.", icon: Sparkles, level: 10 },
];

export default function CollectionPage() {
  const { player } = useReady();
  const currentLevel = levelFromXp(player.xp);
  return <div className="py-10 sm:py-14"><h1 className="font-serif text-4xl tracking-tight sm:text-5xl">The Collection</h1><p className="mt-3 max-w-xl text-lg text-muted-foreground">Every level leaves something tangible behind. Preview the road ahead without losing the mystery.</p><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map(({ name, description, icon: Icon, level }) => { const unlocked = currentLevel >= level; return <article key={name} className="brass-frame relative rounded-lg bg-card p-6"><Icon className={unlocked ? "text-accent-foreground" : "text-muted-foreground opacity-30"} />{!unlocked ? <Lock className="absolute right-5 top-5 text-muted-foreground" aria-label="Locked" /> : null}<p className="mt-8 text-xs uppercase tracking-[.18em] text-muted-foreground">Level {level}</p><h2 className="mt-2 font-serif text-2xl">{name}</h2><p className="mt-2 text-sm text-muted-foreground">{unlocked ? description : `Reach level ${level} to reveal this reward.`}</p></article>; })}</div></div>;
}
