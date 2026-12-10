import MadeToday from "@/components/workspace/MadeToday";
import { CHANNELS } from "@/lib/channels";
import { requireSession } from "@/lib/session";

export const metadata = { title: "Made today | YT Plan" };

export default async function MadeTodayPage() {
  await requireSession("/made-today");
  return <MadeToday channels={CHANNELS.map((c) => ({ slug: c.slug, name: c.name }))} />;
}
