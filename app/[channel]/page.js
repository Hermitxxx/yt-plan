import { notFound } from "next/navigation";
import ChannelWorkspace from "@/components/workspace/ChannelWorkspace";
import { loadBaseTopics } from "@/lib/bases/data";
import { CHANNELS, getChannel } from "@/lib/channels";
import { requireSession } from "@/lib/session";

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
  const { tab } = (await searchParams) || {};
  await requireSession(`/${channel}${tab ? `?tab=${encodeURIComponent(tab)}` : ""}`);
  const c = getChannel(channel);
  if (!c) notFound();
  const topics = await loadBaseTopics(c.slug);
  if (!topics) notFound();

  return <ChannelWorkspace key={`${c.slug}-${tab || ""}`} slug={c.slug} lane={c.lane} topics={topics} initialTab={tab} />;
}
