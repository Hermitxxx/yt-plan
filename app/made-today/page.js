import MadeToday from "@/components/workspace/MadeToday";
import { CHANNELS } from "@/lib/channels";

export const metadata = { title: "Made today | YT Plan" };

export default function MadeTodayPage() {
  return <MadeToday channels={CHANNELS.map((c) => ({ slug: c.slug, name: c.name }))} />;
}
