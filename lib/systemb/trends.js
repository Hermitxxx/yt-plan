// Keeps the JOy Studio+ Trending tab in step with the iDeviceHelp tracker (System B).
// Both read the newest report in MongoDB `systemb_reports`, so a new report updates both.
const HEAT = { "Publish within 72 hours": 5, "This week": 4, Evergreen: 3 };
const TREND_TAB = "Trending";
const fmt = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

/** Report opportunities as trend cards, plus tracker badges for cards that already exist. */
export function reportTrends(report) {
  if (!report?.opportunities?.length) return { items: [], signals: {} };
  const signals = {};
  const cards = new Map();
  for (const o of report.opportunities) {
    const planned = /^Already planned: Trending > ([^(.]+)/.exec(o.inPlan || "")?.[1]?.trim();
    if (planned) {
      (signals[planned] ||= []).push(o.type);
      continue;
    }
    if (!o.trend) continue;
    const card =
      cards.get(o.trend) ||
      {
        n: o.trend,
        ic: o.ic || "spark",
        dev: o.device || "",
        heat: 0,
        today: false,
        why: o.why,
        since: `tracker, ${fmt(report.runAt)}`,
        tracker: [],
        rows: [],
      };
    card.heat = Math.max(card.heat, HEAT[o.urgency] || 3);
    card.today ||= o.urgency === "Publish within 72 hours";
    card.tracker.push(o.type);
    card.rows.push({ t: o.topic, u: [], v: `${o.type} · ${o.urgency}. ${o.hook}` });
    cards.set(o.trend, card);
  }
  const items = [...cards.values()].map(({ rows, tracker, ...c }) => ({
    ...c,
    tracker: [...new Set(tracker)],
    c: 0,
    ex: [],
    p: [["From the iDeviceHelp tracker", rows]],
  }));
  return { items, signals };
}

/** A copy of the channel data with tracker cards added to the Trending tab (hottest first). */
export function withTrackerTrends(topics, report) {
  const { items, signals } = reportTrends(report);
  if (!items.length && !Object.keys(signals).length) return topics;
  return topics.map((d) => {
    if (d.d !== TREND_TAB) return d;
    const [first, ...rest] = d.folders;
    const existing = first.items.map((x) => (signals[x.n] ? { ...x, tracker: [...new Set(signals[x.n])] } : x));
    const names = new Set(existing.map((x) => x.n));
    const added = items.filter((x) => !names.has(x.n));
    const merged = [...existing, ...added].sort((a, b) => (b.heat || 0) - (a.heat || 0) || +!!b.today - +!!a.today);
    return { ...d, folders: [{ ...first, items: merged }, ...rest] };
  });
}
