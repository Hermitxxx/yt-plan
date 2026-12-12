import IDeviceHelpTracker from "@/components/workspace/IDeviceHelpTracker";
import { requireSession } from "@/lib/session";
import { CHANNEL_URL, FEED_URL, getLatestReport, getUploads } from "@/lib/systemb/feed";

export const metadata = { title: "iDeviceHelp tracker | YT Plan" };
export const dynamic = "force-dynamic";

// System B: what iDeviceHelp publishes, turned into JOy Studio+ opportunities.
export default async function IDeviceHelpPage() {
  await requireSession("/idevicehelp");
  const [feed, report] = await Promise.all([
    getUploads().catch((e) => ({ uploads: [], source: "Unavailable", checkedAt: new Date().toISOString(), notes: [e.message] })),
    getLatestReport().catch(() => null),
  ]);
  return <IDeviceHelpTracker feed={feed} report={report} channelUrl={CHANNEL_URL} feedUrl={FEED_URL} />;
}
