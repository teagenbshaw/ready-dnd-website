import Link from "next/link";
import { Lock, Shield, Sparkles, Swords } from "lucide-react";
import { Button } from "@/components/ui/button";
import { defaultAppearance, levelFromXp, progressWithinLevel, type PlayerProfile } from "@/lib/domain/progression";
import { CharacterAvatar } from "@/components/ready/character-avatar";

export function CharacterPanel({ player }: { player: PlayerProfile }) {
  const level = levelFromXp(player.xp);
  const progress = progressWithinLevel(player.xp);
  const appearance = player.appearance ?? defaultAppearance;
  const gender = appearance.gender === "unspecified" ? "Unspecified" : appearance.gender;

  return <aside className="brass-frame overflow-hidden rounded-lg bg-card">
    <div className="relative aspect-[4/4.8] overflow-hidden border-b">
      <CharacterAvatar appearance={appearance} name={player.name} />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-card via-card/80 to-transparent px-5 pb-5 pt-24">
        <h2 className="font-serif text-3xl">{player.name}</h2>
        <p className="mt-1 text-sm text-accent-foreground">Level {level} · {player.characterClass ?? "Unproven"}</p>
        <p className="mt-1 text-xs text-muted-foreground">Campaign · {player.campaignName}</p>
        <p className="mt-2 text-xs capitalize text-muted-foreground">{gender} · {appearance.build} build · {appearance.hairColor} {appearance.hairStyle} hair</p>
        <div className="xp-bar mt-4 h-2 overflow-hidden rounded-full"><div className="xp-fill h-full" style={{ width: `${progress.current}%` }} /></div>
        <p className="mt-2 text-right text-xs text-muted-foreground">{progress.current} / {progress.required} XP</p>
      </div>
    </div>
    <div className="grid grid-cols-2 gap-2 p-4">
      {[{ name: "Armor", icon: Shield }, { name: "Weapons", icon: Swords }, { name: "Appearances", icon: Sparkles }].map(({ name, icon: Icon }) => <div key={name} className="relative rounded-md border bg-background/60 p-4 text-center"><Icon className="mx-auto opacity-25" /><Lock className="absolute right-2 top-2 text-muted-foreground" /><p className="mt-2 text-xs text-muted-foreground">{name}</p></div>)}
      <div className="relative rounded-md border bg-background/60 p-4 text-center"><div className="mx-auto size-8 rounded-full bg-foreground/10" /><Lock className="absolute right-2 top-2 text-muted-foreground" /><p className="mt-2 text-xs text-muted-foreground">Companion · Level 10</p></div>
    </div>
    {!player.onboardingComplete ? <div className="border-t p-4"><Button className="w-full" asChild><Link href="/onboarding">Complete Session Zero</Link></Button></div> : null}
  </aside>;
}
