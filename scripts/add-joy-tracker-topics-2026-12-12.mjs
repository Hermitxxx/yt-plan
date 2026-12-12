// Adds the iDeviceHelp tracker (System B) topics of 12 Dec 2026 to the matching JOy Studio+ lists to MongoDB.
// Insert-only: existing topics are never changed or removed ($setOnInsert),
// and any title that is close to an existing one is skipped.
// Usage: node scripts/add-joy-topics-2026-12-12.mjs [--dry]
import { readFileSync } from "node:fs";
import { MongoClient } from "mongodb";
import base from "../data/bases/joy-studio-plus.js";

const DRY = process.argv.includes("--dry");
const env = Object.fromEntries(
  readFileSync(new URL("../.env.local", import.meta.url), "utf8")
    .split(/\r?\n/)
    .filter((l) => l.includes("=") && !l.startsWith("#"))
    .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).replace(/^"|"$/g, "")])
);

// [device, folder, item, app|null, title, note, models?]
const NEW = [
  // From the iDeviceHelp tracker report (System B), placed in the matching JOy Studio+ lists
  ["iPhone", "Updates (iOS)", "iOS 27 new features", null, "iOS 27.3 is out: the 5 changes you'll actually notice on your iPhone", "Tracker: Respond, 72 h"],
  ["iPhone", "Updates (iOS)", "iOS 27 new features", null, "Siri AI now works inside Calendar, Mail, Maps, Messages and Photos (iOS 27.3)", "Tracker: iOS 27.3 run"],
  ["iPhone", "Updates (iOS)", "iOS 27 new features", null, "7 iOS 27 settings to change right after you update", "Tracker: Improve on 'Hidden iPhone Settings' (7 Oct)"],
  ["iPhone", "Updates (iOS)", "iOS 27 new features", null, "Low Power Mode got better in iOS 27: what changed and when to use it", "Tracker: Improve on 'beast mode' (2 Dec)"],
  ["iPhone", "Updates (iOS)", "iOS 27 new features", null, "New StandBy, Health and Calendar in iOS 27.3: a 3-minute tour", "Tracker: Respond, 72 h"],
  ["iPhone", "Updates (iOS)", "Update stuck or failed", null, "iOS 27.3 update stuck on 'Preparing' or 'Verifying': fixes in the right order", "Tracker: Respond on release day"],
  ["iPhone", "Display", "iPhone Duo inner screen", null, "Use vertical Safari tabs on the iPhone Duo inner screen (iOS 27.3)", "Tracker: iOS 27.3 run", ["Duo"]],
  ["iPhone", "Hidden tricks", "Tips for new iPhone owners", null, "Before you open your new iPhone: 3 things to do on the old one so everything moves over", "Tracker: Fill the gap, before 25 Dec"],
  ["AirPods", "Controls and gestures", "Controls", null, "AirPods settings redesigned in iOS 27: where everything moved", "Tracker: Improve on 'MAX Volume on AirPods' (4 Dec)"],
  ["AirPods", "Firmware updates", "Update AirPods firmware", null, "Update AirPods for iOS 27.3 and check your firmware version", "Tracker: iOS 27.3 run"],
  ["HomePod", "Home hub and Intercom", "Home hub", null, "Apple HomeView 27.3: 3 new things worth turning on", "Tracker: Respond (10 Dec)"],
];

// ---------- duplicate check ----------
const norm = (s) =>
  s
    .toLowerCase()
    .replace(/iphone 18 pro max|iphone 18 pro|iphone/g, "iphone")
    .replace(/[^a-z0-9.\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !["the", "a", "an", "on", "to", "and", "or", "how", "it", "fix", "your", "you", "is", "of", "for", "in", "with", "what", "why"].includes(w));
const jaccard = (a, b) => {
  const A = new Set(a), B = new Set(b);
  const inter = [...A].filter((x) => B.has(x)).length;
  return inter / (A.size + B.size - inter || 1);
};

const paths = new Set();
const existing = [];
for (const d of base)
  for (const f of d.folders || [])
    for (const i of f.items || []) {
      paths.add(`${d.d}|${f.f}|${i.n}|`);
      const add = (p) => (p || []).forEach((g) => g[1].forEach((q) => existing.push(typeof q === "string" ? q : q.t)));
      add(i.p);
      for (const a of i.apps || []) {
        paths.add(`${d.d}|${f.f}|${i.n}|${a.n}`);
        add(a.p);
      }
    }

const client = new MongoClient(env.MONGODB_URI);
await client.connect();
const col = client.db(env.MONGODB_DB || "yt-plan").collection("topics");
const inDb = await col.find({ channel: "joy-studio-plus" }, { projection: { title: 1 } }).toArray();
existing.push(...inDb.map((t) => t.title));
const existingNorm = existing.map((t) => [t, norm(t)]);

const now = new Date();
const ops = [];
const skipped = [];
for (const [device, folder, item, app, title, v, m] of NEW) {
  if (!paths.has(`${device}|${folder}|${item}|${app || ""}`)) {
    skipped.push(`${title}  (no such place: ${device} > ${folder} > ${item}${app ? " > " + app : ""})`);
    continue;
  }
  const n = norm(title);
  const close = existingNorm.find(([, e]) => jaccard(n, e) >= 0.6);
  if (close) {
    skipped.push(`${title}  (close to: ${close[0]})`);
    continue;
  }
  const key = `${device}/${item}${app ? ">" + app : ""}#${title}`;
  ops.push({
    updateOne: {
      filter: { channel: "joy-studio-plus", key },
      update: {
        $setOnInsert: {
          channel: "joy-studio-plus",
          key,
          device,
          folder,
          item,
          app: app || null,
          group: null,
          title,
          status: "Pending",
          m: m || null,
          v: v || "",
          uploadedVideos: [],
          isCustom: true,
          source: "idevicehelp tracker 2026-12-12",
          createdAt: now,
          updatedAt: now,
        },
      },
      upsert: true,
    },
  });
}

console.log(`${ops.length} to add, ${skipped.length} skipped`);
skipped.forEach((s) => console.log("  skip:", s));
if (!DRY && ops.length) {
  const res = await col.bulkWrite(ops);
  console.log(`inserted ${res.upsertedCount}, already there ${ops.length - res.upsertedCount}`);
}
await client.close();
