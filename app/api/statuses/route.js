import { CHANNELS } from "@/lib/channels";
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

function baseTopicKey(key) {
  return key.replace(/@[^@]+$/, "");
}

/**
 * READ: Fetch saved topic statuses and custom topics for a channel (or all channels).
 */
export async function GET(request) {
  try {
    const channel = request.nextUrl.searchParams.get("channel");
    if (channel && !validateChannel(channel)) {
      return jsonError("Invalid channel slug.");
    }

    const [col, topicsCol] = await Promise.all([getStatusCollection(), getTopicsCollection()]);
    const statusFilter = channel ? { channel } : {};
    const customFilter = channel ? { channel, isCustom: true } : { isCustom: true };

    const [docs, topics] = await Promise.all([
      col
        .find(statusFilter, { projection: { _id: 0, channel: 1, key: 1, status: 1, updatedAt: 1, doneAt: 1 } })
        .toArray(),
      topicsCol
        .find(customFilter, {
          projection: { _id: 0, channel: 1, key: 1, device: 1, folder: 1, item: 1, app: 1, title: 1, m: 1 },
        })
        .toArray(),
    ]);

    const statuses = {};
    // when each Done topic was marked done (only saved from Dec 2026 on)
    const doneAt = {};
    for (const doc of docs) {
      if (channel) {
        statuses[doc.key] = doc.status;
        if (doc.doneAt) doneAt[doc.key] = doc.doneAt;
      } else {
        if (!statuses[doc.channel]) statuses[doc.channel] = {};
        statuses[doc.channel][doc.key] = doc.status;
        if (doc.doneAt) (doneAt[doc.channel] ||= {})[doc.key] = doc.doneAt;
      }
    }

    return Response.json(
      { statuses, doneAt, topics, count: docs.length },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("GET /api/statuses error:", err);
    return jsonError(err.message || "Failed to load statuses.", 500);
  }
}

/** Save a status; a Done status also records when it was done, any other clears that. */
function statusUpdate(channel, key, status, now) {
  return status === "Done"
    ? { $set: { channel, key, status, updatedAt: now, doneAt: now } }
    : { $set: { channel, key, status, updatedAt: now }, $unset: { doneAt: "" } };
}

async function upsertStatus({ channel, key, status }) {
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
  const topicKey = baseTopicKey(key);

  if (DEFAULT_STATUSES.has(status)) {
    await Promise.all([
      col.deleteOne({ channel, key }),
      topicsCol.updateOne({ channel, key: topicKey }, { $set: { status, updatedAt: now } }),
    ]);
    return Response.json({ ok: true, channel, key, status, deleted: true });
  }

  await Promise.all([
    col.updateOne({ channel, key }, statusUpdate(channel, key, status, now), { upsert: true }),
    topicsCol.updateOne({ channel, key: topicKey }, { $set: { status, updatedAt: now } }),
  ]);

  return Response.json({ ok: true, channel, key, status, updatedAt: now });
}

/**
 * CREATE: Create or set a topic status.
 */
export async function POST(request) {
  try {
    const body = await request.json();
    return await upsertStatus(body || {});
  } catch (err) {
    console.error("POST /api/statuses error:", err);
    return jsonError(err.message || "Failed to save status.", 500);
  }
}

/**
 * UPDATE: Update a topic status (supports single { channel, key, status } or bulk { channel, statuses }).
 */
export async function PATCH(request) {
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

      for (const [key, status] of Object.entries(statuses)) {
        if (typeof key !== "string" || !key.trim() || !VALID_STATUSES.has(status)) continue;
        if (DEFAULT_STATUSES.has(status)) {
          ops.push({ deleteOne: { filter: { channel, key } } });
        } else {
          ops.push({
            updateOne: {
              filter: { channel, key },
              update: statusUpdate(channel, key, status, now),
              upsert: true,
            },
          });
        }
        topicOps.push({
          updateOne: {
            filter: { channel, key: baseTopicKey(key) },
            update: { $set: { status, updatedAt: now } },
          },
        });
      }

      if (ops.length > 0) await col.bulkWrite(ops);
      if (topicOps.length > 0) await topicsCol.bulkWrite(topicOps);
      return Response.json({ ok: true, channel, updated: ops.length });
    }

    return await upsertStatus(body || {});
  } catch (err) {
    console.error("PATCH /api/statuses error:", err);
    return jsonError(err.message || "Failed to update status.", 500);
  }
}

/**
 * DELETE: Reset a topic status (or all statuses for a channel when all=true).
 */
export async function DELETE(request) {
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

    const [res] = await Promise.all([
      col.deleteOne({ channel, key }),
      topicsCol.updateOne(
        { channel, key: baseTopicKey(key) },
        { $set: { status: "Pending", updatedAt: now } }
      ),
    ]);
    return Response.json({ ok: true, channel, key, deletedCount: res.deletedCount });
  } catch (err) {
    console.error("DELETE /api/statuses error:", err);
    return jsonError(err.message || "Failed to delete status.", 500);
  }
}
