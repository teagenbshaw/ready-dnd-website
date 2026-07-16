import { FocusView } from "@/components/ready/focus-view";
export default async function FocusPage({ params }: { params: Promise<{ taskId: string }> }) { const { taskId } = await params; return <FocusView taskId={taskId} />; }
