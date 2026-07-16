import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function NotFound() { return <main className="grid min-h-screen place-items-center px-6 text-center"><div><p className="font-serif text-2xl">Ready.</p><h1 className="mt-6 text-4xl font-medium">Nothing to do here.</h1><Button className="mt-6" asChild><Link href="/today">Return to today</Link></Button></div></main>; }
