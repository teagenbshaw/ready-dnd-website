import Image from "next/image";
import { Gem, Lock, Shield, Shirt } from "lucide-react";

const loot = [
  { name: "Ironbark Buckler", icon: Shield },
  { name: "Wayfinder’s Cloak", icon: Shirt },
  { name: "Moonwell Charm", icon: Gem },
];

export function CompanionPanel({ completed }: { completed: number }) {
  const xp = 1240 + completed * 60;
  const progress = Math.min(100, (xp / 1500) * 100);
  const unlockedLoot = Math.min(3, 1 + completed);
  return (
    <aside className="brass-frame overflow-hidden rounded-lg bg-card">
      <div className="relative aspect-[4/4.4] overflow-hidden border-b">
        <Image src="/art/ember-ash-drake.png" alt="Ember, a young black ash dragon with copper eyes" fill sizes="(max-width: 1024px) 100vw, 360px" className="object-cover object-[50%_26%]" priority />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-card via-card/85 to-transparent px-6 pb-5 pt-20">
          <h2 className="font-serif text-3xl">Ember, Ash Drake</h2>
          <p className="mt-1 text-sm text-accent-foreground">Bond level 3</p>
          <div className="xp-bar mt-3 h-2 overflow-hidden rounded-full"><div className="xp-fill h-full rounded-full" style={{ width: `${progress}%` }} /></div>
          <p className="mt-3 text-sm text-muted-foreground">Ember grows bolder each time you finish what you started.</p>
        </div>
      </div>
      <div className="p-5">
        <p className="text-center font-serif text-lg">Next unlock <span className="text-accent-foreground">· {Math.max(0, 1500 - xp)} XP</span></p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {loot.map(({ name, icon: Icon }, index) => <div key={name} className="relative rounded-md border bg-background/60 p-3 text-center"><Icon className={index < unlockedLoot ? "mx-auto text-accent-foreground" : "mx-auto opacity-25"} /><p className="mt-2 text-xs leading-tight text-muted-foreground">{name}</p>{index >= unlockedLoot ? <span className="absolute right-1 top-1 rounded-full bg-background p-1" aria-label={`${name} locked`}><Lock /></span> : null}</div>)}
        </div>
      </div>
    </aside>
  );
}
