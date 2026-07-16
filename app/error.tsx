"use client";
import { Button } from "@/components/ui/button";
export default function ErrorBoundary({ reset }: { error: Error & { digest?: string }; reset: () => void }) { return <main className="grid min-h-[70vh] place-items-center px-6 text-center"><div><h1 className="text-3xl font-medium">Something got tangled.</h1><p className="mt-3 text-muted-foreground">Your plan is still yours. Try this page again.</p><Button className="mt-6" onClick={reset}>Try again</Button></div></main>; }
