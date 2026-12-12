import { notFound } from "next/navigation";
import ChannelWorkspace from "@/components/workspace/ChannelWorkspace";
import { loadBaseTopics } from "@/lib/bases/data";
import { CHANNELS, getChannel } from "@/lib/channels";
import { requireSession } from "@/lib/session";
import { getLatestReport } from "@/lib/systemb/feed";
import { withTrackerTrends } from "@/lib/systemb/trends";

export function generateStaticParams() {
  return CHANNELS.map((c) => ({ channel: c.slug }));
}

export async function generateMetadata({ params }) {
  const { channel } = await params;
  const c = getChannel(channel);
  return { title: c ? `${c.name} | YT Plan` : "YT Plan" };
}

export default async function ChannelPage({ params, searchParams }) {
  const { channel } = await params;
  const { tab, item, app, topic } = (await searchParams) || {};
  await requireSession(`/${channel}${tab ? `?tab=${encodeURIComponent(tab)}` : ""}`);
  const c = getChannel(channel);
  if (!c) notFound();
  const base = await loadBaseTopics(c.slug);
  if (!base) notFound();
  // JOy Studio+ only: the Trending tab follows the iDeviceHelp tracker report (System B)
  const topics = c.slug === "joy-studio-plus" ? withTrackerTrends(base, await getLatestReport().catch(() => null)) : base;

  return <ChannelWorkspace key={`${c.slug}-${tab || ""}-${item || ""}-${topic || ""}`} slug={c.slug} lane={c.lane} topics={topics} initialTab={tab} initialTarget={item ? { item, app, topic } : null} />;
}
