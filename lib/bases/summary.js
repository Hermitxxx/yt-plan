// Server-side summary of every channel for the overview page:
// how many researched topics each has, which are already uploaded,
// and the status keys of the rest (the page adds the team's saved statuses).
import { CHANNELS } from "@/lib/channels";
import { BASE_CONFIGS } from "@/lib/bases/configs";
import { loadBaseTopics } from "@/lib/bases/data";
import { rowsOf } from "@/lib/bases/logic";

function summarize(channel, topics) {
  const config = BASE_CONFIGS[channel.slug];
  const trendTabs = new Set(config.trendTabs);
  let total = 0;
  let uploaded = 0;
  const openKeys = [];
  const devices = [];
  const trending = [];

  for (const device of topics) {
    if (device.d === "Trending" || trendTabs.has(device.d)) {
      if (device.d === "Trending") {
        device.folders[0]?.items.forEach((x) => {
          const rows = rowsOf(x.p || [], `${device.d}/${x.n}`);
          trending.push({
            name: x.n,
            why: x.why || "",
            heat: x.heat || 0,
            since: x.since || "",
            device: x.dev || "",
            isToday: Boolean(x.today),
            topicCount: rows.length,
          });
        });
      }
      continue;
    }
    let deviceTotal = 0;
    for (const folder of device.folders) {
      for (const item of folder.items) {
        [-1, ...(item.apps || []).map((_, a) => a)].forEach((a) => {
          const x = a >= 0 ? item.apps[a] : item;
          const base = `${device.d}/${item.n}${a >= 0 ? ">" + x.n : ""}`;
          rowsOf(x.p || [], base).forEach((r) => {
            deviceTotal++;
            if (r.up) uploaded++;
            else openKeys.push(r.key);
          });
        });
      }
    }
    total += deviceTotal;
    devices.push({ name: device.d, topics: deviceTotal });
  }

  return {
    slug: channel.slug,
    name: channel.name,
    lane: channel.lane,
    total,
    uploaded,
    openKeys,
    devices,
    trending,
  };
}

export async function loadWorkspaceSummary() {
  const out = [];
  for (const channel of CHANNELS) {
    out.push(summarize(channel, await loadBaseTopics(channel.slug)));
  }
  return out;
}

/** What the sidebar needs: each channel's tabs (devices, then trend tabs) and how many trends are marked for today. */
export async function loadNavTree() {
  const out = [];
  for (const channel of CHANNELS) {
    const topics = await loadBaseTopics(channel.slug);
    const trendTabs = new Set(BASE_CONFIGS[channel.slug].trendTabs);
    let today = 0;
    for (const device of topics) {
      if (device.d === "Trending") today += device.folders[0]?.items.filter((x) => x.today).length || 0;
    }
    out.push({
      slug: channel.slug,
      name: channel.name,
      today,
      // the Trending list shows inside each device (lib/bases/trends.js), not as a tab of its own
      tabs: topics.filter((d) => d.d !== "Trending").map((d) => ({ name: d.d, isTrend: trendTabs.has(d.d) })),
    });
  }
  return out;
}
