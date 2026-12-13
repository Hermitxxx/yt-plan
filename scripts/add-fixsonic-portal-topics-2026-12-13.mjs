// Adds PS Portal everyday fixes and tips (13 Dec 2026 research run) to MongoDB
// under FixSonic > Portal > PlayStation Portal. The 10 hot Portal topics live in
// the static Trending card in data/bases/fixsonic.js and count for the duplicate check.
// Insert-only ($setOnInsert); titles close to an existing one are skipped.
// Usage: node scripts/add-fixsonic-portal-topics-2026-12-13.mjs [--dry]
import { readFileSync } from "node:fs";
import { MongoClient } from "mongodb";
import base from "../data/bases/fixsonic.js";

const DRY = process.argv.includes("--dry");
const CH = "fixsonic";
const env = Object.fromEntries(
  readFileSync(new URL("../.env.local", import.meta.url), "utf8")
    .split(/\r?\n/)
    .filter((l) => l.includes("=") && !l.startsWith("#"))
    .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).replace(/^"|"$/g, "")])
);

const D = "Portal", F = "PlayStation Portal";
// [item, title, note]
const NEW = [
  ["Won't connect to the PS5 (Remote Play)", "PS Portal keeps disconnecting from the PS5 mid-game", "search: ps portal keeps disconnecting"],
  ["Won't connect to the PS5 (Remote Play)", "Turn on your PS5 from the Portal: Rest Mode settings to change", "how to use ps portal while ps5 in rest mode"],
  ["Won't connect to the PS5 (Remote Play)", "Play on PS Portal while someone else uses the TV", "tip"],
  ["Lag, stutter and Wi-Fi", "PS Portal not connecting to home Wi-Fi", "search: ps portal not connecting to wifi"],
  ["Lag, stutter and Wi-Fi", "PS Portal picture blurry or pixelated? Fix the stream quality", "evergreen"],
  ["Lag, stutter and Wi-Fi", "PS Portal lags only away from home: check your home upload speed", "evergreen"],
  ["Cloud streaming problems", "Which games can you cloud stream on PS Portal (and how to find them)", "search: playstation portal cloud streaming games"],
  ["Cloud streaming problems", "PS Portal cloud streaming stuck loading or not working", "search: cloud streaming not working"],
  ["Won't turn on, battery and charging", "Make PS Portal battery last longer: 5 settings to change", "search: playstation portal battery life"],
  ["Won't turn on, battery and charging", "PS Portal frozen screen: force restart it the right way", "PlayStation support: hold power"],
  ["Screen and controls", "PS Portal touch screen not responding", "search: ps portal screen not working"],
  ["Screen and controls", "PS Portal stick drift: test and fix it", "search: playstation portal stick drift fix"],
  ["Screen and controls", "Put a screen protector on PS Portal without bubbles", "search: how to install ps portal screen protector"],
  ["Screen and controls", "Save PS Portal battery by lowering vibration and trigger strength", "tip, saves battery"],
  ["Screen and controls", "Change PS Portal brightness and sleep timer", "tip"],
  ["System updates", "How to update PS Portal (and what to do if the update fails)", "search: how to update ps portal"],
  ["System updates", "Factory reset PS Portal when it keeps acting up", "Settings > System > System Software > Reset Options"],
  ["Audio and PULSE earbuds", "Connect headphones to PS Portal: wired jack or PULSE (no Bluetooth)", "search: playstation portal bluetooth headphones"],
  ["Audio and PULSE earbuds", "PS Portal no sound or sound from one side only", "evergreen"],
];

const norm = (s) =>
  s.toLowerCase().replace(/playstation portal|ps portal|portal/g, "portal").replace(/[^a-z0-9.\s]/g, " ").split(/\s+/)
    .filter((w) => w && !["the", "a", "an", "on", "to", "and", "or", "how", "it", "fix", "your", "you", "is", "of", "for", "in", "with", "what", "why", "portal", "ps"].includes(w));
const jaccard = (a, b) => {
  const A = new Set(a), B = new Set(b);
  const inter = [...A].filter((x) => B.has(x)).length;
  return inter / (A.size + B.size - inter || 1);
};

const items = new Set();
const existing = [];
const walk = (p) => (p || []).forEach((g) => g[1].forEach((q) => existing.push(typeof q === "string" ? q : q.t)));
for (const d of base)
  for (const f of d.folders || [])
    for (const i of f.items || []) {
      if (d.d === D && f.f === F) items.add(i.n);
      walk(i.p);
      for (const a of i.apps || []) walk(a.p);
    }

const client = new MongoClient(env.MONGODB_URI);
await client.connect();
const col = client.db(env.MONGODB_DB || "yt-plan").collection("topics");
existing.push(...(await col.find({ channel: CH }, { projection: { title: 1 } }).toArray()).map((t) => t.title));
const existingNorm = existing.map((t) => [t, norm(t)]);

const now = new Date();
const ops = [], skipped = [];
for (const [item, title, v] of NEW) {
  if (!items.has(item)) { skipped.push(`${title}  (no such item: ${item})`); continue; }
  const close = existingNorm.find(([, e]) => jaccard(norm(title), e) >= 0.6);
  if (close) { skipped.push(`${title}  (close to: ${close[0]})`); continue; }
  const key = `${D}/${item}#${title}`;
  ops.push({ updateOne: { filter: { channel: CH, key }, upsert: true, update: { $setOnInsert: {
    channel: CH, key, device: D, folder: F, item, app: null, group: null, title, status: "Pending",
    m: null, v, uploadedVideos: [], isCustom: true, source: "research 2026-12-13", createdAt: now, updatedAt: now,
  } } } });
}
console.log(`${ops.length} to add, ${skipped.length} skipped`);
skipped.forEach((s) => console.log("  skip:", s));
if (!DRY && ops.length) {
  const res = await col.bulkWrite(ops);
  console.log(`inserted ${res.upsertedCount}, already there ${ops.length - res.upsertedCount}`);
}
await client.close();
