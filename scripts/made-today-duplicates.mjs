// Finds topics that are saved as Done under more than one key (the plain key and
// a model key like "...#Title@18"), which show twice in Made Today.
// Dry run by default. Pass --fix to delete the extra copies, keeping the oldest
// Done (the first time it was really made).
//   node --env-file=.env.local scripts/made-today-duplicates.mjs [--fix]
import { MongoClient } from "mongodb";

const fix = process.argv.includes("--fix");
const client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
const col = client.db(process.env.MONGODB_DB || "yt-plan").collection("topic_statuses");

const docs = await col.find({ status: "Done" }, { projection: { channel: 1, key: 1, doneAt: 1 } }).toArray();
const groups = new Map();
for (const d of docs) {
  const id = `${d.channel}|${d.key.replace(/@[^@\s]+$/, "")}`;
  (groups.get(id) || groups.set(id, []).get(id)).push(d);
}

let extra = 0;
for (const [id, list] of groups) {
  if (list.length < 2) continue;
  list.sort((a, b) => new Date(a.doneAt || 0) - new Date(b.doneAt || 0));
  console.log(`\n${id}`);
  list.forEach((d, i) => console.log(`  ${i ? "extra" : "keep "}  ${d.key.slice(d.key.indexOf("#") + 1)}  ${d.doneAt ? new Date(d.doneAt).toISOString() : "no time"}`));
  const drop = list.slice(1);
  extra += drop.length;
  if (fix) await col.deleteMany({ _id: { $in: drop.map((d) => d._id) } });
}
console.log(`\n${docs.length} Done statuses, ${extra} extra ${fix ? "deleted" : "found (dry run, nothing changed)"}.`);
await client.close();
