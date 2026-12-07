import { CHANNELS } from "@/lib/channels";
import { getStatusCollection } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

const VALID_CHANNELS = new Set(CHANNELS.map((c) => c.slug));
const VALID_STATUSES = new Set([
  "Pending",
  "In progress",
  "Done",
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

/**
 * READ: Fetch saved topic statuses for a channel (or all channels).
 */
export async function GET(request) {
  try {
    const channel = request.nextUrl.searchParams.get("channel");
    if (channel && !validateChannel(channel)) {
      return jsonError("Invalid channel slug.");
    }

    const col = await getStatusCollection();
    const filter = channel ? { channel } : {};
    const docs = await col
      .find(filter, { projection: { _id: 0, channel: 1, key: 1, status: 1, updatedAt: 1 } })
      .toArray();

    const statuses = {};
    for (const doc of docs) {
      if (channel) {
        statuses[doc.key] = doc.status;
      } else {
        if (!statuses[doc.channel]) statuses[doc.channel] = {};
        statuses[doc.channel][doc.key] = doc.status;
      }
    }

    return Response.json(
      { statuses, count: docs.length },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("GET /api/statuses error:", err);
    return jsonError(err.message || "Failed to load statuses.", 500);
  }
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

  const col = await getStatusCollection();
  if (DEFAULT_STATUSES.has(status)) {
    await col.deleteOne({ channel, key });
    return Response.json({ ok: true, channel, key, status, deleted: true });
  }

  const now = new Date();
  await col.updateOne(
    { channel, key },
    { $set: { channel, key, status, updatedAt: now } },
    { upsert: true }
  );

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
      const col = await getStatusCollection();
      const ops = [];
      const now = new Date();

      for (const [key, status] of Object.entries(statuses)) {
        if (typeof key !== "string" || !key.trim() || !VALID_STATUSES.has(status)) continue;
        if (DEFAULT_STATUSES.has(status)) {
          ops.push({ deleteOne: { filter: { channel, key } } });
        } else {
          ops.push({
            updateOne: {
              filter: { channel, key },
              update: { $set: { channel, key, status, updatedAt: now } },
              upsert: true,
            },
          });
        }
      }

      if (ops.length > 0) {
        await col.bulkWrite(ops);
      }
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

    const col = await getStatusCollection();
    if (all && !key) {
      const res = await col.deleteMany({ channel });
      return Response.json({ ok: true, channel, deletedCount: res.deletedCount });
    }

    if (typeof key !== "string" || !key.trim()) {
      return jsonError("Topic key is required.");
    }

    const res = await col.deleteOne({ channel, key });
    return Response.json({ ok: true, channel, key, deletedCount: res.deletedCount });
  } catch (err) {
    console.error("DELETE /api/statuses error:", err);
    return jsonError(err.message || "Failed to delete status.", 500);
  }
}
