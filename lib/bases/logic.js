// Pure helpers for the channel base pages. They take the topic data and the
// saved statuses and return what the components show. No React in here.

export const STATUSES = ["Pending", "In progress", "Done", "Dropped"];
export const RANK_LABELS = { S: "High search", O: "Some search", W: "Low search" };
const RANK_ORDER = { S: 0, O: 1, W: 2 };

/** True for device tabs that show the card overview (Trending, and Updates on Joy Studio Plus). */
export const isTrendTab = (config, deviceName) => config.trendTabs.includes(deviceName);

/** The item itself, or one of its apps when appIndex >= 0. */
export const target = (item, appIndex) => (appIndex >= 0 ? item.apps[appIndex] : item);

/**
 * Status key prefix, e.g. "iPhone/Apple Account>iCloud". A trend card placed in a
 * device's Trending folder keeps its old "Trending/..." key (item.sk), so saved statuses stay put.
 */
export const baseKey = (deviceName, item, appIndex) =>
  `${item.sk || deviceName}/${item.n}${appIndex >= 0 ? ">" + item.apps[appIndex].n : ""}`;

/**
 * Topic groups for an item or app: its own list, or the folder's general
 * problem list when the channel has one (Tech Analytics 360).
 */
export function topicGroups(config, folder, item, appIndex) {
  const x = target(item, appIndex);
  if (x.p) return x.p;
  if (!config.genericProblems) return [];
  const name = x.n.replace(/ \(postponed\)$/, "");
  const list = folder.prob || config.genericProblems;
  return [[null, list.map((s) => s.replace(/\{n\}/g, name))]];
}

/** The selected model filter (Joy Studio Plus), or null for "All". */
export function currentModel(config, deviceName, modelId) {
  const models = config.models?.[deviceName];
  if (!models || !modelId || modelId === "All") return null;
  const entry = models.list.find((m) => m[0] === modelId);
  return entry ? { id: entry[0], label: entry[1], rx: new RegExp(entry[2], "i"), word: models.word } : null;
}

/**
 * Flatten topic groups into rows. With a model selected, topics tagged for
 * other models are hidden, the title names the model, uploaded titles are
 * filtered to that model. The status key is the same in every model view, so a
 * topic marked Done with a model picked stays Done under "All" (and the other
 * way round) and shows once in Made Today.
 */
export function rowsOf(groups, base, model = null) {
  const out = [];
  groups.forEach(([group, list]) =>
    list.forEach((q) => {
      const o = typeof q === "string" ? { t: q, u: [] } : q;
      if (model && o.m && !o.m.includes(model.id)) return;
      let title = o.t;
      let uploaded = o.u || [];
      if (model) {
        if (!o.m) title = title.replace(model.word, model.label);
        uploaded = uploaded.filter((x) => model.rx.test(x));
      }
      out.push({
        group,
        o,
        title,
        uploaded,
        up: uploaded.length > 0,
        key: base + "#" + o.t,
      });
    })
  );
  return out;
}

const isDone = (row, st) => row.up || st[row.key] === "Done";
/** A topic the team decided not to make. An uploaded video always counts as done. */
const isDropped = (row, st) => !row.up && st[row.key] === "Dropped";
/** Done or dropped: no longer to make. */
const isClosed = (row, st) => isDone(row, st) || isDropped(row, st);

/** Rows of an item or app, with the effective status of each. */
export function itemRows(ctx, folder, item, appIndex) {
  const { config, deviceName, st } = ctx;
  // trend cards name their models themselves: no model filter in a Trending folder
  const model = folder.trend ? null : ctx.model;
  const groups = topicGroups(config, folder, item, appIndex);
  const rows = rowsOf(groups, baseKey(deviceName, item, appIndex), model).map((r) => ({
    ...r,
    status: r.up ? "Done" : st[r.key] || "Pending",
  }));
  if (config.rankedSearch) {
    const groupIndex = {};
    groups.forEach(([g], k) => (groupIndex[g] = k));
    rows.forEach((r, k) => (r.order = k));
    rows.sort(
      (a, b) =>
        groupIndex[a.group] - groupIndex[b.group] ||
        (RANK_ORDER[a.o.r] ?? 1) - (RANK_ORDER[b.o.r] ?? 1) ||
        a.order - b.order
    );
  }
  return rows;
}

/** Topics still to make for one item or app, or "–" when it has no list yet. */
export function leftOne(ctx, folder, item, appIndex) {
  if (!target(item, appIndex).p) return "–";
  const { config, deviceName, st } = ctx;
  const model = folder.trend ? null : ctx.model;
  const rows = rowsOf(topicGroups(config, folder, item, appIndex), baseKey(deviceName, item, appIndex), model);
  return rows.filter((r) => !isClosed(r, st)).length;
}

/** Rows of an item that lives on another device tab (FixSonic links). Apps first, then the item. */
export function linkedRows(all, link) {
  const [d, lf, li] = link;
  const deviceName = all[d].d;
  const L = all[d].folders[lf].items[li];
  const rows = [];
  (L.apps || []).forEach((ap) => rows.push(...rowsOf(ap.p || [], `${deviceName}/${L.n}>${ap.n}`)));
  rows.push(...rowsOf(L.p || [], `${deviceName}/${L.n}`));
  return rows;
}

/** Topics still to make for an item and all its apps (shown in the sidebar). */
export function leftAll(ctx, folder, item) {
  if (item.link) return linkedRows(ctx.all, item.link).filter((r) => !isClosed(r, ctx.st)).length;
  let n = 0;
  let any = false;
  [-1, ...(item.apps || []).map((_, a) => a)].forEach((a) => {
    const v = leftOne(ctx, folder, item, a);
    if (v !== "–") {
      n += v;
      any = true;
    }
  });
  return any ? n : "–";
}

/** [done, total] topics for an item and all its apps (folder cards). */
export function madeCount(ctx, folder, item) {
  const { config, deviceName, st } = ctx;
  const model = folder.trend ? null : ctx.model;
  let n = 0;
  let t = 0;
  [-1, ...(item.apps || []).map((_, a) => a)].forEach((a) => {
    rowsOf(topicGroups(config, folder, item, a), baseKey(deviceName, item, a), model).forEach((r) => {
      t++;
      if (isDone(r, st)) n++;
    });
  });
  return [n, t];
}

/** Rows for a trending card: linked items show their hot topics first. */
export function trendRows(all, deviceName, item) {
  if (item.link) {
    const rows = linkedRows(all, item.link);
    const hot = rows.filter((r) => r.o.hot).sort((a, b) => +b.o.hot - +a.o.hot);
    return hot.concat(rows.filter((r) => !r.o.hot));
  }
  return rowsOf(item.p || [], `${item.sk || deviceName}/${item.n}`);
}

export const isRowClosed = isClosed;

/** Which app to open first: some channels open the first app when the item has no own list. */
export const firstApp = (config, item) => (config.autoFirstApp && item.apps && !item.p ? 0 : -1);

/**
 * Add topics created through the API (isCustom) into a copy of the data,
 * the same way the old sync.js did.
 */
export function mergeCustomTopics(all, topics) {
  if (!Array.isArray(topics) || topics.length === 0) return all;
  const copy = structuredClone(all);
  for (const tp of topics) {
    const dev = copy.find((d) => d.d === tp.device);
    const folder = dev?.folders?.find((f) => f.f === tp.folder);
    const item = folder?.items?.find((i) => i.n === tp.item);
    if (!item) continue;
    const t = tp.app ? (item.apps || []).find((a) => a.n === tp.app) : item;
    if (!t) continue;
    if (!t.p) t.p = [[null, []]];
    const list = t.p[0][1];
    if (!list.some((q) => (typeof q === "string" ? q : q.t) === tp.title)) {
      const entry = { t: tp.title, u: [] };
      if (Array.isArray(tp.m) && tp.m.length) entry.m = tp.m;
      list.push(entry);
    }
  }
  return copy;
}
