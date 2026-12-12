import { after } from "next/server";
import IDeviceHelpTracker from "@/components/workspace/IDeviceHelpTracker";
import { requireSession } from "@/lib/session";
import { loadBaseTopics } from "@/lib/bases/data";
import { getTopicsCollection } from "@/lib/mongodb";
import { CHANNEL_URL, FEED_URL, getLatestReport, getUploads } from "@/lib/systemb/feed";

export const metadata = { title: "iDeviceHelp tracker | YT Plan" };
export const dynamic = "force-dynamic";

const SLUG = "joy-studio-plus";
const href = ({ device, item, app, topic }) =>
  `/${SLUG}?${new URLSearchParams({ tab: device, item, ...(app ? { app } : {}), ...(topic ? { topic } : {}) })}`;

/** Where each opportunity lives in the JOy Studio+ topic plan, for its "Go to topic" button. */
async function topicLinks(report) {
  if (!report?.opportunities?.length) return {};
  const base = (await loadBaseTopics(SLUG)) || [];
  const where = new Map();
  for (const d of base)
    for (const f of d.folders || [])
      for (const i of f.items || []) {
        const add = (p, app) => (p || []).forEach((g) => g[1].forEach((q) => where.set(typeof q === "string" ? q : q.t, { device: d.d, item: i.n, app })));
        add(i.p, null);
        (i.apps || []).forEach((a) => add(a.p, a.n));
      }
  const titles = report.opportunities.map((o) => o.topic);
  const custom = await (await getTopicsCollection())
    .find({ channel: SLUG, title: { $in: titles } }, { projection: { _id: 0, title: 1, device: 1, item: 1, app: 1 } })
    .toArray();
  for (const t of custom) if (t.device !== "Trending" || !where.has(t.title)) where.set(t.title, { device: t.device, item: t.item, app: t.app });

  const links = {};
  for (const o of report.opportunities) {
    const found = where.get(o.topic);
    const planned = /^Already planned: Trending > ([^(.]+)/.exec(o.inPlan || "")?.[1]?.trim();
    if (found) links[o.topic] = href({ ...found, topic: o.topic });
    else if (o.trend) links[o.topic] = href({ device: "Trending", item: o.trend, topic: o.topic });
    else if (planned) links[o.topic] = href({ device: "Trending", item: planned });
  }
  return links;
}

// System B: what iDeviceHelp publishes, turned into JOy Studio+ opportunities.
export default async function IDeviceHelpPage() {
  await requireSession("/idevicehelp");
  const [feed, report] = await Promise.all([
    getUploads({ after }).catch((e) => ({ uploads: [], source: "Unavailable", checkedAt: null, notes: [e.message] })),
    getLatestReport().catch(() => null),
  ]);
  const links = await topicLinks(report).catch(() => ({}));
  return <IDeviceHelpTracker feed={feed} report={report} links={links} channelUrl={CHANNEL_URL} feedUrl={FEED_URL} />;
}
