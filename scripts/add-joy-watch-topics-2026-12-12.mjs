// Adds Apple Watch topics to JOy Studio+ (12 Dec 2026 web research) to MongoDB.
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
  // Apple Watch: watchOS 27 trends, everyday fixes and tips (web research, 12 Dec 2026)
  ["Apple Watch", "Battery and Charging", "Battery drain", null, "Apple Watch battery not lasting a full day: 8 settings to change", "evergreen"],
  ["Apple Watch", "Battery and Charging", "Battery drain", null, "New Apple Watch Series 12 battery draining fast in the first week, what's normal", "Series 12 launch, Sep"],
  ["Apple Watch", "Battery and Charging", "Battery drain", null, "Use Low Power Mode on Apple Watch and what it turns off", "evergreen"],
  ["Apple Watch", "Battery and Charging", "Not charging", null, "Apple Watch not charging or stuck on the charging icon", "evergreen"],
  ["Apple Watch", "Battery and Charging", "Not charging", null, "Apple Watch shows a red lightning bolt, what it means and what to do", "evergreen"],
  ["Apple Watch", "Battery and Charging", "Battery health", null, "Check Apple Watch battery health and when it needs replacing", "evergreen"],
  ["Apple Watch", "Battery and Charging", "Battery health", null, "Optimized Charge Limit on Apple Watch: should you turn it on?", "tip"],
  ["Apple Watch", "Pairing and setup", "Pair and unpair", null, "Move your Apple Watch to a new iPhone without losing your health data", "holiday upgrades"],
  ["Apple Watch", "Pairing and setup", "Pair and unpair", null, "Apple Watch stuck on the Apple logo while pairing", "evergreen"],
  ["Apple Watch", "Notifications", "Notifications not working", null, "Apple Watch not vibrating for notifications", "evergreen"],
  ["Apple Watch", "Notifications", "Notifications not working", null, "Stop getting the same alert on both your iPhone and Apple Watch", "tip"],
  ["Apple Watch", "Notifications", "Calls and messages on Watch", null, "Apple Watch not ringing for incoming calls", "evergreen"],
  ["Apple Watch", "Notifications", "Calls and messages on Watch", null, "Answer calls on Apple Watch when your iPhone is in another room", "tip"],
  ["Apple Watch", "Health and Fitness", "Heart rate and ECG", null, "Take an ECG on Apple Watch and understand the result", "evergreen"],
  ["Apple Watch", "Health and Fitness", "Heart rate and ECG", null, "Set up high and low heart rate alerts on Apple Watch", "evergreen"],
  ["Apple Watch", "Health and Fitness", "Heart rate and ECG", null, "Skin redness under your Apple Watch: what causes it and what to do", "Series 12 and Ultra 4 reports, Sep to Oct"],
  ["Apple Watch", "Health and Fitness", "Sleep and blood pressure", null, "Apple Watch not tracking sleep, how to fix it", "evergreen"],
  ["Apple Watch", "Health and Fitness", "Sleep and blood pressure", null, "Sleep Score on Apple Watch explained, and how to raise it", "tip"],
  ["Apple Watch", "Health and Fitness", "Sleep and blood pressure", null, "Turn on high blood pressure notifications on Apple Watch", "US available"],
  ["Apple Watch", "Health and Fitness", "Activity rings", null, "Change your Move goal or pause your rings on Apple Watch", "tip"],
  ["Apple Watch", "Workouts", "Workout tracking", null, "Apple Watch counting steps or workouts wrong, how to fix it", "evergreen"],
  ["Apple Watch", "Workouts", "Workout tracking", null, "Use Workout Buddy on Apple Watch (watchOS 27)", "watchOS 27 feature"],
  ["Apple Watch", "Workouts", "GPS and route", null, "Apple Watch GPS distance wrong on runs and walks, how to fix it", "evergreen"],
  ["Apple Watch", "Display and Watch faces", "Watch faces", null, "Best Apple Watch faces to try on watchOS 27", "tip"],
  ["Apple Watch", "Display and Watch faces", "Watch faces", null, "Use the new Siri Modular watch face (watchOS 27.3)", "watchOS 27.3, Dec"],
  ["Apple Watch", "Display and Watch faces", "Always On and brightness", null, "Apple Watch Always On shows the wrong time after the clocks change", "reported DST bug, Oct to Nov"],
  ["Apple Watch", "Display and Watch faces", "Always On and brightness", null, "Apple Watch screen not waking when you raise your wrist", "evergreen"],
  ["Apple Watch", "Connectivity", "Wi-Fi and cellular", null, "Apple Watch cellular not working or showing No Service", "evergreen"],
  ["Apple Watch", "Connectivity", "Wi-Fi and cellular", null, "Apple Watch won't connect to Wi-Fi, how to fix it", "evergreen"],
  ["Apple Watch", "Connectivity", "Bluetooth and iPhone link", null, "Apple Watch keeps disconnecting from iPhone (red iPhone icon)", "evergreen"],
  ["Apple Watch", "Connectivity", "Bluetooth and iPhone link", null, "Connect AirPods straight to your Apple Watch for phone-free workouts", "tip"],
  ["Apple Watch", "Updates (watchOS)", "Update stuck or failed", null, "Apple Watch not showing the watchOS 27 update: which models can't get it", "Series 6 to 8, Ultra 1, SE 2 dropped"],
  ["Apple Watch", "Updates (watchOS)", "watchOS 27 features", null, "Open the new app grid with a double press of the Digital Crown (watchOS 27)", "watchOS 27 change"],
  ["Apple Watch", "Updates (watchOS)", "watchOS 27 features", null, "Where did Walkie-Talkie go? What changed in watchOS 27", "removed in watchOS 27"],
  ["Apple Watch", "Updates (watchOS)", "watchOS 27 features", null, "Find My is one app on Apple Watch now: find people, devices and AirTags (watchOS 27)", "watchOS 27 change"],
  ["Apple Watch", "Passcode and Security", "Passcode and unlock", null, "Forgot your Apple Watch passcode? Reset it", "evergreen"],
  ["Apple Watch", "Passcode and Security", "Passcode and unlock", null, "Unlock your iPhone or Mac with your Apple Watch", "tip"],
  ["Apple Watch", "Performance", "Lag and restarts", null, "Apple Watch slow or laggy after an update, quick fixes", "evergreen"],
  ["Apple Watch", "Performance", "Reset Apple Watch", null, "Force restart an Apple Watch that's frozen", "evergreen"],
  ["Apple Watch", "Performance", "Reset Apple Watch", null, "Reset Apple Watch to factory settings without your iPhone", "evergreen"],
  ["Apple Watch", "Hidden tricks", "Hidden settings", null, "10 Apple Watch tricks most owners never use", "tip"],
  ["Apple Watch", "Hidden tricks", "Hidden settings", null, "Use Double Tap and wrist flick on Apple Watch", "tip"],
  ["Apple Watch", "Hidden tricks", "Hidden settings", null, "Find your iPhone with your Apple Watch (ping it with a flash)", "tip"],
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
          source: "apple watch research 2026-12-12",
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
