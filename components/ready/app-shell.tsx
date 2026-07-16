"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const NAV_LINKS = [{ href: "/today", label: "Today" }, { href: "/activity", label: "Quest Log" }, { href: "/collection", label: "Collection" }, { href: "/settings", label: "Settings" }];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="mx-auto min-h-screen w-full max-w-5xl overflow-x-clip px-5 pb-16 sm:px-8">
      <header className="flex h-20 items-center justify-between border-b sm:h-24">
        <Link href="/today" className="flex items-center gap-3 font-serif text-2xl font-semibold tracking-tight text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring"><Compass className="text-accent-foreground" />Ready</Link>
        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-3">
          {NAV_LINKS.map((link) => <Button key={link.href} variant="ghost" size="sm" asChild><Link href={link.href} aria-current={pathname === link.href ? "page" : undefined} className={cn(pathname === link.href && "underline decoration-primary decoration-2 underline-offset-8")}>{link.label}</Link></Button>)}
          <Button variant="ghost" size="icon" className="hidden sm:inline-flex" asChild><Link href="/login" aria-label="Sign out"><LogOut /></Link></Button>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
}
