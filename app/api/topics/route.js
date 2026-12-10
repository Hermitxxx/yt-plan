import { CHANNELS } from "@/lib/channels";
import { withSession } from "@/lib/session";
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

function jsonError(message, status = 400) {
  return Response.json({ error: message }, { status });
}

function buildTopicKey({ device, item, app, title }) {
  return `${device}/${item}${app ? ">" + app : ""}#${title}`;
}

/**
 * READ: Fetch topics from MongoDB (optionally filtered by channel, status, or customOnly).
 */
async function handleGET(request, _context, session) {
  try {
    const channel = request.nextUrl.searchParams.get("channel");
    const status = request.nextUrl.searchParams.get("status");
    const customOnly = request.nextUrl.searchParams.get("customOnly") === "true";

    if (channel && !VALID_CHANNELS.has(channel)) {
      return jsonError("Invalid channel slug.");
    }
    if (status && !VALID_STATUSES.has(status)) {
      return jsonError("Invalid status value.");
    }

    const col = await getTopicsCollection();
    const filter = {};
    if (channel) filter.channel = channel;
    if (status) filter.status = status;
    if (customOnly) filter.isCustom = true;

    const topics = await col.find(filter, { projection: { _id: 0 } }).toArray();
    return Response.json(
      { topics, count: topics.length },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("GET /api/topics error:", err);
    return jsonError(err.message || "Failed to load topics.", 500);
  }
}

/**
 * CREATE: Add or upsert one or more topics in MongoDB.
 */
async function handlePOST(request, _context, session) {
  try {
    const body = await request.json();
    const list = Array.isArray(body?.topics) ? body.topics : [body];
    if (list.length === 0) {
      return jsonError("No topics provided.");
    }

    const col = await getTopicsCollection();
    const now = new Date();
    const ops = [];

    for (const raw of list) {
      const {
        channel,
        device,
        folder,
        item,
        app = null,
        group = null,
        title,
        status = "Pending",
        m = null,
        v = "",
        uploadedVideos = [],
        isCustom = true,
      } = raw || {};
      if (!VALID_CHANNELS.has(channel)) return jsonError("Invalid channel slug.");
      if (!device || !folder || !item || !title) {
        return jsonError("device, folder, item, and title are required.");
      }
      if (!VALID_STATUSES.has(status)) {
        return jsonError("Invalid status value.");
      }

      const key = buildTopicKey({ device, item, app, title });
      ops.push({
        updateOne: {
          filter: { channel, key },
          update: {
            $set: {
              channel,
              key,
              device,
              folder,
              item,
              app: app || null,
              group: group || null,
              title,
              status,
              m: Array.isArray(m) ? m : null,
              v: typeof v === "string" ? v : "",
              uploadedVideos: Array.isArray(uploadedVideos) ? uploadedVideos : [],
              isCustom: Boolean(isCustom),
              updatedAt: now,
            },
          },
          upsert: true,
        },
      });
    }

    await col.bulkWrite(ops);
    return Response.json({ ok: true, upserted: ops.length }, { status: 201 });
  } catch (err) {
    console.error("POST /api/topics error:", err);
    return jsonError(err.message || "Failed to save topic.", 500);
  }
}

/**
 * UPDATE: Update a topic's title, status, or model tags.
 */
async function handlePATCH(request, _context, session) {
  try {
    const body = await request.json();
    const { channel, key, title, status, m } = body || {};
    if (!VALID_CHANNELS.has(channel)) return jsonError("Invalid channel slug.");
    if (!key) return jsonError("Topic key is required.");
    if (status !== undefined && !VALID_STATUSES.has(status)) {
      return jsonError("Invalid status value.");
    }

    const col = await getTopicsCollection();
    const existing = await col.findOne({ channel, key });
    if (!existing) return jsonError("Topic not found.", 404);

    const nextTitle = typeof title === "string" && title.trim() ? title.trim() : existing.title;
    const nextKey = buildTopicKey({
      device: existing.device,
      item: existing.item,
      app: existing.app,
      title: nextTitle,
    });
    const nextStatus = status !== undefined ? status : existing.status || "Pending";

    await col.updateOne(
      { channel, key },
      {
        $set: {
          key: nextKey,
          title: nextTitle,
          status: nextStatus,
          m: m !== undefined ? (Array.isArray(m) ? m : null) : existing.m,
          updatedAt: new Date(),
        },
      }
    );

    if (status !== undefined) {
      const statusCol = await getStatusCollection();
      if (nextStatus === "Pending" || nextStatus === "To do") {
        await statusCol.deleteOne({ channel, key: nextKey });
      } else {
        await statusCol.updateOne(
          { channel, key: nextKey },
          { $set: { channel, key: nextKey, status: nextStatus, updatedAt: new Date() } },
          { upsert: true }
        );
      }
    }

    return Response.json({ ok: true, channel, key: nextKey, title: nextTitle, status: nextStatus });
  } catch (err) {
    console.error("PATCH /api/topics error:", err);
    return jsonError(err.message || "Failed to update topic.", 500);
  }
}

/**
 * DELETE: Remove a topic from MongoDB by { channel, key }.
 */
async function handleDELETE(request, _context, session) {
  try {
    let channel = request.nextUrl.searchParams.get("channel");
    let key = request.nextUrl.searchParams.get("key");
    if (!channel) {
      try {
        const body = await request.json();
        channel = body?.channel;
        key = body?.key;
      } catch {
        // Ignore empty body
      }
    }

    if (!VALID_CHANNELS.has(channel)) return jsonError("Invalid channel slug.");
    if (!key) return jsonError("Topic key is required.");

    const [topicsCol, statusCol] = await Promise.all([
      getTopicsCollection(),
      getStatusCollection(),
    ]);
    const [res] = await Promise.all([
      topicsCol.deleteOne({ channel, key }),
      statusCol.deleteOne({ channel, key }),
    ]);

    return Response.json({ ok: true, channel, key, deletedCount: res.deletedCount });
  } catch (err) {
    console.error("DELETE /api/topics error:", err);
    return jsonError(err.message || "Failed to delete topic.", 500);
  }
}

// Every method needs a signed-in team member.
export const GET = withSession(handleGET);
export const POST = withSession(handlePOST);
export const PATCH = withSession(handlePATCH);
export const DELETE = withSession(handleDELETE);
