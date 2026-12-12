// Adds new JOy Studio+ topics (12 Dec 2026 research run) to MongoDB.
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
  // iOS 27.3 (release expected week of 14 Dec)
  ["Updates", "Live and coming", "iOS 27.3 (coming)", null, "iOS 27.3 not showing in Software Update, why and what to do", "release expected wk of 14 Dec"],
  ["iPhone", "Battery and Charging", "Battery drain", "After iOS updates", "iPhone battery draining after the iOS 27.3 update (first 48 hours vs a real problem)", "Respond on release day"],
  ["iPhone", "Display", "StandBy", null, "Set up the new StandBy clock faces on any iPhone (iOS 27.3)", "9to5Mac 27.3 features"],
  ["iPhone", "Display", "StandBy", null, "StandBy not turning on when charging, how to fix it", "evergreen"],
  ["Trending", "Trending now", "Siri AI on iOS 27", null, "Siri AI usage limits in iOS 27.3: what still works and when you hit the cap", "27.3 adds limits"],
  ["iPhone", "Settings and Features", "Control Center", null, "Switch between VPNs from Control Center (iOS 27.3)", "27.3 feature"],
  ["iPhone", "Settings and Features", "Control Center", null, "Control Center freezing or not opening on iOS 27, quick fixes", "Apple acknowledged freeze"],
  ["iPhone", "Settings and Features", "Control Center", null, "Customize Control Center in iOS 27: add, remove and resize controls", "tip"],
  ["iPhone", "Hidden tricks", "Hidden settings", null, "Turn on Adaptive Dark Mode in Safari for every website (iOS 27.3)", "27.3 feature"],
  ["iPhone", "Display", "iPhone Duo inner screen", null, "Turn off Reachability on the iPhone Duo outer screen (iOS 27.3)", "27.3 feature", ["Duo"]],
  ["iPhone", "Display", "iPhone Duo inner screen", null, "Make iPhone Duo lock when you fold it closed (iOS 27.3)", "27.3 feature", ["Duo"]],
  // iPhone everyday
  ["iPhone", "Performance", "Lag and freezing", null, "Make your iPhone feel faster on iOS 27: what Game Mode and Low Power Mode really do", "Improve: iDeviceHelp 'beast mode' 74K"],
  ["iPhone", "Settings and Features", "Action Button", null, "Best things to set the Action Button to (and how to change it)", "evergreen"],
  ["iPhone", "Settings and Features", "Action Button", null, "Action Button not working or doing nothing, how to fix it", "evergreen"],
  ["iPhone", "Display", "Always On Display", null, "Turn off Always On Display to save battery on iPhone", "evergreen"],
  ["iPhone", "Display", "Lock Screen and wallpaper", null, "Lock Screen wallpaper blurry or keeps changing on iOS 27", "evergreen"],
  ["iPhone", "Storage", "Photos and videos storage", null, "iPhone storage full of photos: free up space without losing memories", "evergreen"],
  ["iPhone", "Storage", "Offload and delete apps", null, "Offload apps you don't use to free iPhone storage (and get them back)", "evergreen"],
  ["iPhone", "Connectivity", "Satellite", null, "Text with no signal using Messages via satellite on iPhone (US)", "holiday travel"],
  ["iPhone", "Camera", "Flashlight and flash", null, "iPhone flashlight not working or greyed out, how to fix it", "evergreen"],
  ["iPhone", "Camera", "Front camera and selfies", null, "iPhone selfies look flipped? Turn on Mirror Front Camera", "evergreen"],
  ["iPhone", "AirTag (hardware)", "AirTag battery", null, "Replace the AirTag battery (and why a new battery isn't working)", "evergreen"],
  ["iPhone", "AirTag (hardware)", "AirTag sound and pairing", null, "AirTag not making a sound or not showing in Find My", "holiday luggage"],
  // AirPods
  ["AirPods", "Sound and noise control", "Sound problems", null, "AirPods too quiet after iOS 27? Check these 4 volume limits in order", "Improve: iDeviceHelp 113K"],
  ["AirPods", "Sound and noise control", "Sound problems", null, "One AirPod quieter than the other, fix the balance", "evergreen"],
  ["AirPods", "Sound and noise control", "Noise cancellation and Transparency", null, "Use the new volume slider for Noise Control and Adaptive Audio (iOS 27)", "iOS 27 feature"],
  ["AirPods", "Hidden tricks", "Hidden settings", null, "Set a custom EQ for AirPods Pro 3, Pro 2 and AirPods 4 (iOS 27)", "iOS 27 feature"],
  ["AirPods", "Connection and pairing", "Won't connect", null, "AirPods connected but no sound on iPhone", "evergreen"],
  ["AirPods", "Connection and pairing", "Won't connect", null, "AirPods keep disconnecting from iPhone on iOS 27", "evergreen"],
  ["AirPods", "Connection and pairing", "Switching between devices", null, "Stop AirPods from switching to your Mac or iPad by themselves", "evergreen"],
  ["AirPods", "Battery and case", "Case not charging", null, "AirPods case not charging or the light won't come on", "evergreen"],
  ["AirPods", "Battery and case", "Battery drain", null, "One AirPod dies faster than the other, why and what helps", "evergreen"],
  ["AirPods", "Microphone and calls", "Mic not working", null, "AirPods mic not working on calls, people can't hear you", "evergreen"],
  // iPad
  ["iPad", "Updates (iPadOS)", "iPadOS 27 features", null, "Use vertical tabs in Safari on iPad (iPadOS 27.3)", "27.3 feature"],
  ["iPad", "Battery and Charging", "Battery drain", null, "iPad battery draining fast overnight, how to fix it", "evergreen"],
  ["iPad", "Apple Pencil", "Pairing and charging", null, "Apple Pencil not connecting or charging, how to fix it", "evergreen"],
  ["iPad", "Storage", "Storage full", null, "iPad storage full: what to delete first", "evergreen"],
  // Apple Watch
  ["Apple Watch", "Notifications", "Notifications not working", null, "Apple Watch not getting notifications from iPhone", "evergreen"],
  ["Apple Watch", "Health and Fitness", "Sleep and blood pressure", null, "Check your morning Readiness score on Apple Watch (iOS 27.3)", "Series 12 and Ultra 4"],
  ["Apple Watch", "Health and Fitness", "Heart rate and ECG", null, "Apple Watch heart rate not reading or showing dashes", "evergreen"],
  ["Apple Watch", "Display and Watch faces", "Watch faces", null, "Apple Watch face keeps changing by itself, how to stop it", "evergreen"],
  // Mac
  ["Mac", "Storage", "Storage full", null, "Mac storage full: find what's using space and clear it", "evergreen"],
  ["Mac", "Battery and Charging (MacBook)", "Battery drain", null, "MacBook battery draining while the lid is closed", "evergreen"],
  ["Mac", "Display and external monitors", "External display", null, "Mac not detecting an external monitor, fixes in order", "evergreen"],
  ["Mac", "Updates (macOS)", "Update stuck or failed", null, "macOS update stuck on \"About a minute remaining\"", "evergreen"],
  // HomeView / HomePod / Apple TV
  ["HomePod", "Home hub and Intercom", "Home hub", null, "Update Apple HomeView to 27.3 from your iPhone", "HomeView 27.3, 10 Dec"],
  ["HomePod", "Home hub and Intercom", "Home hub", null, "Use Soundscapes on Apple HomeView (rain, ocean, fireplace)", "HomeView 27.3, 10 Dec"],
  ["HomePod", "Home hub and Intercom", "Home hub", null, "Hide apps from the Apple HomeView Home Screen", "HomeView 27.3, 10 Dec"],
  ["Apple TV", "Siri Remote", "Remote not working", null, "Apple TV Siri Remote not working or not pairing", "evergreen"],
  ["Apple TV", "Picture and sound", "Picture", null, "Apple TV picture looks dark or washed out: turn on Match Content", "evergreen"],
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
          source: "research 2026-12-12",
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
