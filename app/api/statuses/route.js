import { CHANNELS } from "@/lib/channels";
import { withSession, actorOf } from "@/lib/session";
import { getStatusCollection, getTopicsCollection } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

const VALID_CHANNELS = new Set(CHANNELS.map((c) => c.slug));
const VALID_STATUSES = new Set([
  "Pending",
  "In progress",
  "Done",
  "Dropped",
  "To do",
  "Idea",
  "Researched",
  "Script",
  "Made",
]);
const DEFAULT_STATUSES = new Set(["Pending", "To do"]);

function jsonError(message, status = 400) {
  return Response.json({ error: message }, { status });
}

function validateChannel(channel) {
  return typeof channel === "string" && VALID_CHANNELS.has(channel);
}

// Statuses used to be saved per model ("...#Title@18"). A topic now has one
// status in every model view, saved under the plain key.
function baseTopicKey(key) {
  return key.replace(/@[^@\s]+$/, "");
}

const escapeRx = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** The plain key and any old per-model copies of it. */
const allCopies = (channel, key) => ({
  channel,
  key: { $regex: `^${escapeRx(key)}(@[^@\\s]+)?$` },
});

// When old copies disagree, the furthest-along status wins.
const RANK = { Done: 4, Made: 4, Dropped: 3, "In progress": 2, Script: 2 };
const rankOf = (s) => RANK[s] || 1;

/** One status per topic: folds old "@model" copies into the plain key, keeping the first Done time. */
function foldCopies(docs) {
  const byKey = new Map();
  for (const doc of docs) {
    const id = `${doc.channel}|${baseTopicKey(doc.key)}`;
    const have = byKey.get(id);
    const doc2 = { ...doc, key: baseTopicKey(doc.key) };
    if (!have) {
      byKey.set(id, doc2);
      continue;
    }
    const better = rankOf(doc2.status) > rankOf(have.status) ? doc2 : have;
    const times = [have, doc2].filter((d) => d.status === better.status && d.doneAt);
    const first = times.sort((a, b) => new Date(a.doneAt) - new Date(b.doneAt))[0];
    byKey.set(id, first ? { ...better, doneAt: first.doneAt, doneBy: first.doneBy } : better);
  }
  return [...byKey.values()];
}

/**
 * READ: Fetch saved topic statuses and custom topics for a channel (or all channels).
 */
async function handleGET(request, _context, session) {
  try {
    const channel = request.nextUrl.searchParams.get("channel");
    if (channel && !validateChannel(channel)) {
      return jsonError("Invalid channel slug.");
    }

    // ?topics=0 skips the custom topics (pages that only need statuses);
    // ?topicsVersion=<v> sends them only when they changed since that version.
    const wantTopics = request.nextUrl.searchParams.get("topics") !== "0";
    const knownVersion = request.nextUrl.searchParams.get("topicsVersion");

    const [col, topicsCol] = await Promise.all([getStatusCollection(), getTopicsCollection()]);
    const statusFilter = channel ? { channel } : {};
    const customFilter = channel ? { channel, isCustom: true } : { isCustom: true };

    // a cheap version of the custom topics (count + newest change), read from the index
    let topicsVersion = null;
    if (wantTopics) {
      const [count, newest] = await Promise.all([
        topicsCol.countDocuments(customFilter),
        topicsCol.find(customFilter, { projection: { _id: 0, updatedAt: 1 } }).sort({ updatedAt: -1 }).limit(1).next(),
      ]);
      topicsVersion = `${count}-${newest?.updatedAt ? new Date(newest.updatedAt).getTime() : 0}`;
    }
    const sendTopics = wantTopics && topicsVersion !== knownVersion;

    const [docs, topics] = await Promise.all([
      col
        .find(statusFilter, { projection: { _id: 0, channel: 1, key: 1, status: 1, doneAt: 1, "doneBy.name": 1 } })
        .toArray(),
      sendTopics
        ? topicsCol
            .find(customFilter, {
              projection: { _id: 0, channel: 1, key: 1, device: 1, folder: 1, item: 1, app: 1, title: 1, m: 1 },
            })
            .toArray()
        : null,
    ]);

    const statuses = {};
    // when each Done topic was marked done (only saved from Dec 2026 on)
    const doneAt = {};
    // and who marked it (when known)
    const doneBy = {};
    for (const doc of foldCopies(docs)) {
      if (channel) {
        statuses[doc.key] = doc.status;
        if (doc.doneAt) doneAt[doc.key] = doc.doneAt;
        if (doc.doneBy?.name) doneBy[doc.key] = doc.doneBy.name;
      } else {
        if (!statuses[doc.channel]) statuses[doc.channel] = {};
        statuses[doc.channel][doc.key] = doc.status;
        if (doc.doneAt) (doneAt[doc.channel] ||= {})[doc.key] = doc.doneAt;
        if (doc.doneBy?.name) (doneBy[doc.channel] ||= {})[doc.key] = doc.doneBy.name;
      }
    }

    return Response.json(
      { statuses, doneAt, doneBy, ...(topics ? { topics } : {}), topicsVersion, count: docs.length },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("GET /api/statuses error:", err);
    return jsonError(err.message || "Failed to load statuses.", 500);
  }
}

/** Save a status; a Done status also records when it was done, any other clears that. */
function statusUpdate(channel, key, status, now, by) {
  return status === "Done"
    ? { $set: { channel, key, status, updatedAt: now, updatedBy: by, doneAt: now, doneBy: by } }
    : { $set: { channel, key, status, updatedAt: now, updatedBy: by }, $unset: { doneAt: "", doneBy: "" } };
}

async function upsertStatus({ channel, key, status }, by) {
  if (!validateChannel(channel)) {
    return jsonError("Invalid channel slug.");
  }
  if (typeof key !== "string" || !key.trim()) {
    return jsonError("Topic key is required.");
  }
  if (typeof status !== "string" || !VALID_STATUSES.has(status)) {
    return jsonError("Invalid status value.");
  }

  const [col, topicsCol] = await Promise.all([getStatusCollection(), getTopicsCollection()]);
  const now = new Date();
  key = baseTopicKey(key);

  if (DEFAULT_STATUSES.has(status)) {
    await Promise.all([
      col.deleteMany(allCopies(channel, key)),
      topicsCol.updateOne({ channel, key }, { $set: { status, updatedAt: now } }),
    ]);
    return Response.json({ ok: true, channel, key, status, deleted: true });
  }

  // keep the first Done time when an old model copy was already Done
  let update = statusUpdate(channel, key, status, now, by);
  if (status === "Done") {
    const old = await col
      .find({ ...allCopies(channel, key), status: "Done", doneAt: { $exists: true } })
      .sort({ doneAt: 1 })
      .limit(1)
      .next();
    if (old) update = { $set: { ...update.$set, doneAt: old.doneAt, doneBy: old.doneBy ?? by } };
  }
  await col.deleteMany({ channel, key: { $regex: `^${escapeRx(key)}@[^@\\s]+$` } });
  await Promise.all([
    col.updateOne({ channel, key }, update, { upsert: true }),
    topicsCol.updateOne({ channel, key }, { $set: { status, updatedAt: now } }),
  ]);

  return Response.json({ ok: true, channel, key, status, updatedAt: now });
}

/**
 * CREATE: Create or set a topic status.
 */
async function handlePOST(request, _context, session) {
  try {
    const body = await request.json();
    return await upsertStatus(body || {}, actorOf(session));
  } catch (err) {
    console.error("POST /api/statuses error:", err);
    return jsonError(err.message || "Failed to save status.", 500);
  }
}

/**
 * UPDATE: Update a topic status (supports single { channel, key, status } or bulk { channel, statuses }).
 */
async function handlePATCH(request, _context, session) {
  try {
    const body = await request.json();
    if (body && body.statuses && typeof body.statuses === "object") {
      const { channel, statuses } = body;
      if (!validateChannel(channel)) {
        return jsonError("Invalid channel slug.");
      }
      const [col, topicsCol] = await Promise.all([getStatusCollection(), getTopicsCollection()]);
      const ops = [];
      const topicOps = [];
      const now = new Date();

      for (const [rawKey, status] of Object.entries(statuses)) {
        if (typeof rawKey !== "string" || !rawKey.trim() || !VALID_STATUSES.has(status)) continue;
        const key = baseTopicKey(rawKey);
        if (DEFAULT_STATUSES.has(status)) {
          ops.push({ deleteMany: { filter: allCopies(channel, key) } });
        } else {
          ops.push({ deleteMany: { filter: { channel, key: { $regex: `^${escapeRx(key)}@[^@\\s]+$` } } } });
          ops.push({
            updateOne: {
              filter: { channel, key },
              update: statusUpdate(channel, key, status, now, actorOf(session)),
              upsert: true,
            },
          });
        }
        topicOps.push({
          updateOne: {
            filter: { channel, key },
            update: { $set: { status, updatedAt: now } },
          },
        });
      }

      if (ops.length > 0) await col.bulkWrite(ops);
      if (topicOps.length > 0) await topicsCol.bulkWrite(topicOps);
      return Response.json({ ok: true, channel, updated: ops.length });
    }

    return await upsertStatus(body || {}, actorOf(session));
  } catch (err) {
    console.error("PATCH /api/statuses error:", err);
    return jsonError(err.message || "Failed to update status.", 500);
  }
}

/**
 * DELETE: Reset a topic status (or all statuses for a channel when all=true).
 */
async function handleDELETE(request, _context, session) {
  try {
    let channel = request.nextUrl.searchParams.get("channel");
    let key = request.nextUrl.searchParams.get("key");
    const all = request.nextUrl.searchParams.get("all") === "true";

    if (!channel) {
      try {
        const body = await request.json();
        channel = body?.channel;
        key = body?.key;
      } catch {
        // Ignore empty body
      }
    }

    if (!validateChannel(channel)) {
      return jsonError("Invalid channel slug.");
    }

    const [col, topicsCol] = await Promise.all([getStatusCollection(), getTopicsCollection()]);
    const now = new Date();

    if (all && !key) {
      const [res] = await Promise.all([
        col.deleteMany({ channel }),
        topicsCol.updateMany(
          { channel, "uploadedVideos.0": { $exists: false } },
          { $set: { status: "Pending", updatedAt: now } }
        ),
      ]);
      return Response.json({ ok: true, channel, deletedCount: res.deletedCount });
    }

    if (typeof key !== "string" || !key.trim()) {
      return jsonError("Topic key is required.");
    }

    key = baseTopicKey(key);
    const [res] = await Promise.all([
      col.deleteMany(allCopies(channel, key)),
      topicsCol.updateOne(
        { channel, key },
        { $set: { status: "Pending", updatedAt: now } }
      ),
    ]);
    return Response.json({ ok: true, channel, key, deletedCount: res.deletedCount });
  } catch (err) {
    console.error("DELETE /api/statuses error:", err);
    return jsonError(err.message || "Failed to delete status.", 500);
  }
}

// Every method needs a signed-in team member.
export const GET = withSession(handleGET);
export const POST = withSession(handlePOST);
export const PATCH = withSession(handlePATCH);
export const DELETE = withSession(handleDELETE);
