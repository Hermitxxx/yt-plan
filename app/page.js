import Overview from "@/components/workspace/Overview";
import { loadWorkspaceSummary } from "@/lib/bases/summary";
import { requireSession } from "@/lib/session";

export const metadata = { title: "Overview | YT Plan" };

export default async function Home() {
  await requireSession("/");
  const channels = await loadWorkspaceSummary();
  return <Overview channels={channels} />;
}
