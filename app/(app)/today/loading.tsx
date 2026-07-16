import { Skeleton } from "@/components/ui/skeleton";
export default function Loading() { return <div className="flex flex-col gap-4 py-14"><Skeleton className="h-12 w-2/3" /><Skeleton className="h-20 w-full" /><Skeleton className="h-20 w-full" /><Skeleton className="h-14 w-1/2 self-center" /></div>; }
