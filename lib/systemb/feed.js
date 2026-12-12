// System B: iDeviceHelp Tracker (JOy Studio+ only).
// Pulls iDeviceHelp's latest uploads (RSS first, the channel's Videos tab when the feed fails),
// classifies each one, keeps an append-only log in MongoDB and reads the latest opportunity report.
import { ensureMongo } from "@/lib/mongodb";

export const CHANNEL_ID = "UCgHj7p79mwLmlg01mgAGzVg";
export const CHANNEL_URL = `https://www.youtube.com/channel/${CHANNEL_ID}`;
export const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
const VIDEOS_URL = `${CHANNEL_URL}/videos`;
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36";
const CACHE_MS = 30 * 60 * 1000;
const DB_NAME = process.env.MONGODB_DB || "yt-plan";

async function db() {
  const client = await ensureMongo();
  return client.db(DB_NAME);
}

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/￼/g, "")
    .trim();

/** "113K" -> 113000; "1.2M" -> 1200000. */
function parseCount(text) {
  const m = String(text || "").replace(/,/g, "").match(/([\d.]+)\s*([KMB])?/i);
  if (!m) return null;
  const mult = { K: 1e3, M: 1e6, B: 1e9 }[(m[2] || "").toUpperCase()] || 1;
  return Math.round(parseFloat(m[1]) * mult);
}

async function get(url) {
  const res = await fetch(url, { cache: "no-store", headers: { "User-Agent": UA, "Accept-Language": "en-US,en;q=0.9", Cookie: "CONSENT=YES+1; SOCS=CAI" } });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return res.text();
}

/** The RSS feed: exact publish times and view counts. */
async function fromRss() {
  const xml = await get(FEED_URL);
  if (!xml.includes("<feed")) throw new Error("RSS feed did not return a feed");
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
    id: e.match(/<yt:videoId>([^<]+)/)?.[1],
    title: decode(e.match(/<title>([^<]*)<\/title>/)?.[1] || ""),
    published: e.match(/<published>([^<]+)/)?.[1] || null,
    views: Number(e.match(/views="(\d+)"/)?.[1] ?? NaN),
    viewsExact: true,
  }));
}

/** One watch page: exact upload time and views. */
async function watchDetails(id) {
  const html = await get(`https://www.youtube.com/watch?v=${id}`);
  return {
    published: html.match(/itemprop="datePublished" content="([^"]+)"/)?.[1] || null,
    views: Number(html.match(/"viewCount":"(\d+)"/)?.[1] ?? NaN),
  };
}

/** The Videos tab (fallback): titles and rounded views, then exact dates from watch pages. */
async function fromVideosTab(known) {
  const html = await get(VIDEOS_URL);
  const m = html.match(/var ytInitialData = (\{.*?\});<\/script>/s);
  if (!m) throw new Error("Videos tab had no data");
  const out = [];
  (function walk(o) {
    if (!o || typeof o !== "object") return;
    if (o.lockupViewModel) {
      const v = o.lockupViewModel;
      const md = v.metadata?.lockupMetadataViewModel;
      const parts = (md?.metadata?.contentMetadataViewModel?.metadataRows || []).flatMap((r) =>
        (r.metadataParts || []).map((p) => p.text?.content)
      );
      if (v.contentId && md?.title?.content) {
        out.push({ id: v.contentId, title: decode(md.title.content), views: parseCount(parts[0]), viewsExact: false });
      }
      return;
    }
    if (o.videoRenderer) {
      const v = o.videoRenderer;
      out.push({ id: v.videoId, title: decode(v.title?.runs?.[0]?.text || ""), views: parseCount(v.viewCountText?.simpleText), viewsExact: false });
      return;
    }
    for (const k in o) walk(o[k]);
  })(JSON.parse(m[1]));
  // exact dates (and views) for uploads the log has not seen yet, a few at a time
  // Watch pages give exact dates and views: every upload the log hasn't seen, plus the
  // newest 8 so recent view counts stay exact (the Videos tab rounds them, e.g. "113K").
  let lookups = 0;
  for (const [index, v] of out.entries()) {
    const saved = known.get(v.id);
    if (saved?.published) v.published = saved.published;
    if (saved?.published && index >= 8) continue;
    if (lookups++ >= 16) continue;
    try {
      const d = await watchDetails(v.id);
      v.published = d.published || v.published;
      if (Number.isFinite(d.views)) {
        v.views = d.views;
        v.viewsExact = true;
      }
    } catch {
      v.published ??= null;
    }
  }
  return out;
}

// ---------- classification (SOUL.md System B tables) ----------

const FORMATS = [
  ["Beta or release candidate", /\bbeta\b|\bRC\b|release candidate/i],
  ["Unboxing or review", /unboxing|first look|water test|hands[- ]on|review/i],
  ["Battery", /battery/i],
  ["Fix or troubleshooting", /\bfix|bugs?\b|problem|not working|issue/i],
  ["Tips & tricks", /hidden|tips|tricks|enable|settings?\b|first things/i],
  ["Update news", /update|released|coming|leaked|expect|should you|ios \d|apple is|didn.t tell/i],
];

const DEVICES = [
  ["AirPods", /airpods/i],
  ["HomeView", /homeview/i],
  ["iPhone Duo", /iphone duo/i],
  ["Mac", /macbook|\bmac\b|macos/i],
  ["iPad", /ipad/i],
  ["Apple Watch", /watch/i],
  ["Apple TV", /apple tv|tvos/i],
  ["Apple", /apple \(red\)|gift/i],
];

const OUT_OF_LANE = /apple id|apple account|icloud|passkey|subscription|whatsapp|instagram|netflix|youtube|chatgpt|claude|gemini/i;

const HOOKS = [
  ["Do this now", /immediately|do this|try this/i],
  ["Should you update?", /should you|before you update|watch this before/i],
  ["Number list", /\btop \d|\d+ (major|hidden|new|things)/i],
  ["Hidden or secret", /hidden|didn.t tell|secret/i],
  ["Released / coming", /released|coming|leaked|expect/i],
  ["Enable a mode", /enable|mode/i],
  ["Hype reaction", /crazy|massive|beast|actually|did not expect|is back|here you go|not done/i],
];

export function classify(title) {
  const format = FORMATS.find(([, re]) => re.test(title))?.[0] || "Other";
  const device = DEVICES.find(([, re]) => re.test(title))?.[0] || "iPhone";
  const os = title.match(/\b(iOS|iPadOS|watchOS|macOS|tvOS)\s?(\d+(?:\.\d+)*)/i);
  const hooks = HOOKS.filter(([, re]) => re.test(title)).map(([h]) => h);
  let lane = "Eligible";
  if (OUT_OF_LANE.test(title)) lane = "Out of lane";
  else if (format === "Beta or release candidate" || format === "Unboxing or review" || /leaked|gift/i.test(title)) lane = "Log only";
  const series = /beta \d|\bRC\b/i.test(title) && os ? `${os[1]} ${os[2]} beta run` : null;
  return { format, device, os: os ? `${os[1]} ${os[2]}` : null, hooks, lane, series };
}

// ---------- log + report ----------

async function readLog(col) {
  const docs = await col.find({}, { projection: { _id: 0 } }).sort({ published: -1 }).limit(120).toArray();
  return docs;
}

/**
 * The uploads to show: live from YouTube (cached for 30 minutes), logged to MongoDB,
 * or the saved log when YouTube can't be reached. Never invents a title, date or view count.
 */
export async function getUploads() {
  const now = Date.now();
  const cached = globalThis._systemBUploads;
  if (cached && now - cached.at < CACHE_MS) return cached.value;

  const database = await db();
  const col = database.collection("idevicehelp_uploads");
  if (!globalThis._systemBIndex) {
    await col.createIndex({ videoId: 1 }, { unique: true });
    globalThis._systemBIndex = true;
  }
  const log = await readLog(col);
  const known = new Map(log.map((d) => [d.videoId, d]));

  let live = null;
  let source = null;
  const notes = [];
  try {
    live = await fromRss();
    source = "RSS feed";
  } catch (e) {
    notes.push(`RSS feed failed (${e.message}).`);
    try {
      live = await fromVideosTab(known);
      source = "Channel Videos tab";
    } catch (e2) {
      notes.push(`Videos tab failed (${e2.message}).`);
    }
  }

  if (live?.length) {
    const at = new Date();
    const ops = live
      .filter((v) => v.id && v.title)
      .map((v) => ({
        updateOne: {
          filter: { videoId: v.id },
          update: {
            $setOnInsert: { videoId: v.id, firstSeenAt: at, ...classify(v.title) },
            $set: {
              title: v.title,
              url: `https://www.youtube.com/watch?v=${v.id}`,
              ...(v.published ? { published: new Date(v.published) } : {}),
              ...(Number.isFinite(v.views) ? { views: v.views, viewsExact: v.viewsExact, viewsAt: at } : {}),
            },
            ...(Number.isFinite(v.views) ? { $push: { snapshots: { $each: [{ at, views: v.views }], $slice: -48 } } } : {}),
          },
          upsert: true,
        },
      }));
    if (ops.length) await col.bulkWrite(ops);
  } else {
    notes.push("Showing the saved log instead.");
  }

  const docs = (await readLog(col)).map(({ snapshots, ...d }) => ({
    ...d,
    ...classify(d.title),
    published: d.published ? new Date(d.published).toISOString() : null,
    viewsAt: d.viewsAt ? new Date(d.viewsAt).toISOString() : null,
    firstSeenAt: d.firstSeenAt ? new Date(d.firstSeenAt).toISOString() : null,
  }));
  const value = { uploads: docs, source: live?.length ? source : "Saved log", checkedAt: new Date().toISOString(), notes };
  if (live?.length) globalThis._systemBUploads = { at: now, value };
  return value;
}

/** The newest saved opportunity report (written by each research run). */
export async function getLatestReport() {
  const database = await db();
  const doc = await database.collection("systemb_reports").find({}, { projection: { _id: 0 } }).sort({ runAt: -1 }).limit(1).next();
  if (!doc) return null;
  return JSON.parse(JSON.stringify(doc));
}
