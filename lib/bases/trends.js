// Trending lives inside each folder: the trend cards kept in the data under the
// old channel-level "Trending" device are split topic by topic, and each topic
// shows in a "Trending" list at the top of the folder it is about
// (iPhone > Battery and Charging > Trending). Pure helpers, no React.
//
// Status keys do not move: each placed topic keeps "Trending/<card>#<title>"
// as its key (o.k), so every saved Done / Dropped status stays where it was,
// and a topic shown on two devices shares one status.

export const TREND_SOURCE = "Trending";
export const TREND_LIST = "Trending";

const asTopic = (q) => (typeof q === "string" ? { t: q, u: [] } : q);
export const trendKey = (card, title) => `${TREND_SOURCE}/${card}#${title}`;

/** Devices a card's device text names, by the channel's trendMatch rules; the first device when none match. */
function guessDevices(config, deviceNames, card) {
  // the device line says where it belongs ("AirPods too quiet after iOS 27" is an AirPods card)
  const text = card.dev || card.n;
  const hits = (config.trendMatch || []).filter(([rx, d]) => rx.test(text) && deviceNames.includes(d)).map(([, d]) => d);
  return hits.length ? [...new Set(hits)] : deviceNames.slice(0, 1);
}

/**
 * Where a card goes: a list of [device, keep(title) => bool].
 * config.trendPlaces[card] is either a list of devices (the whole card on each,
 * or [device, RegExp] for only the topics whose title matches), or
 * { device: RegExp | "*" }, which sends each topic to the first device whose
 * rule matches its title ("*" takes the rest).
 */
export function placementsOf(config, deviceNames, card) {
  const rule = config.trendPlaces?.[card.n];
  if (rule && !Array.isArray(rule)) {
    const entries = Object.entries(rule).filter(([d]) => deviceNames.includes(d));
    const home = (title) => entries.find(([, rx]) => rx === "*" || rx.test(title))?.[0];
    return entries.map(([d]) => [d, (title) => home(title) === d]);
  }
  const places = (rule || guessDevices(config, deviceNames, card))
    .map((x) => (Array.isArray(x) ? x : [x, null]))
    .filter(([d]) => deviceNames.includes(d));
  if (!places.length) return deviceNames.slice(0, 1).map((d) => [d, () => true]);
  return places.map(([d, rx]) => [d, (title) => !rx || rx.test(title)]);
}

/**
 * The folder a topic belongs to on a device, by config.trendFolders rules
 * ([RegExp | "*", folder]; per device, or "*" for every device): the first rule
 * matching the topic's title, else the first matching its card's name, else the
 * "*" rule, else the device's first folder. A folder name may be the start of
 * the real one ("Software updates" finds "Software updates (One UI)").
 */
export function folderOf(config, device, title, cardName = "") {
  const names = device.folders.map((F) => F.f);
  const real = (f) => names.find((n) => n === f) || names.find((n) => n.startsWith(f));
  const rules = (config.trendFolders?.[device.d] || config.trendFolders?.["*"] || []).filter(([, f]) => real(f));
  for (const text of [title, cardName]) {
    const hit = rules.find(([rx]) => rx !== "*" && rx.test(text));
    if (hit) return real(hit[1]);
  }
  const rest = rules.find(([rx]) => rx === "*");
  return rest ? real(rest[1]) : names[0];
}

/**
 * The channel data with the "Trending" device folded into its folders: each
 * folder with trending topics gets a "Trending" list first, its topics grouped
 * by the trend they came from, and the Trending device itself is gone.
 * Each device with any trending topic also gets a "Trending" folder first that
 * gathers them in one place: "All trending" (grouped by folder), then one list
 * per folder. These are the same topics with the same keys, so statuses stay in step.
 * Cards that only point to an existing list (link) need no copy.
 * Links ([device, folder, item]) are shifted to match.
 */
export function placeTrends(all, config) {
  const src = all.findIndex((d) => d.d === TREND_SOURCE);
  if (src < 0) return all;
  const cards = all[src].folders.flatMap((F) => F.items);
  const kept = all.filter((_, k) => k !== src);
  const devices = kept.filter((d) => !config.trendTabs.includes(d.d));
  const deviceNames = devices.map((d) => d.d);

  // device -> folder -> card -> topics
  const lists = new Map(devices.map((d) => [d.d, new Map()]));
  const meta = new Map();
  for (const card of cards) {
    if (card.link) continue;
    for (const [d, keep] of placementsOf(config, deviceNames, card)) {
      const device = devices.find((x) => x.d === d);
      for (const [, list] of card.p || []) {
        for (const q of list) {
          const o = asTopic(q);
          if (!keep(o.t)) continue;
          const f = folderOf(config, device, o.t, card.n);
          const byCard = lists.get(d).get(f) || new Map();
          lists.get(d).set(f, byCard);
          if (!byCard.has(card.n)) byCard.set(card.n, []);
          byCard.get(card.n).push({ ...o, k: trendKey(card.n, o.t) });
          const m = meta.get(`${d}|${f}`) || { heat: 0, today: false };
          m.heat = Math.max(m.heat, card.heat || 0);
          m.today ||= Boolean(card.today);
          meta.set(`${d}|${f}`, m);
        }
      }
    }
  }

  const trendItem = (d, F) => {
    const byCard = lists.get(d)?.get(F.f);
    if (!byCard) return null;
    const m = meta.get(`${d}|${F.f}`);
    return {
      n: TREND_LIST,
      ic: "trend",
      trend: true,
      heat: m.heat,
      today: m.today,
      c: 0,
      ex: [],
      p: [...byCard.entries()],
    };
  };

  /** The device's own Trending folder: all its trending topics, then one list per folder. */
  const rollUp = (device) => {
    if (!devices.includes(device)) return null;
    const perFolder = device.folders.map((F) => [F, trendItem(device.d, F)]).filter(([, t]) => t);
    if (!perFolder.length) return null;
    const allTopics = perFolder.map(([F, t]) => [F.f, t.p.flatMap(([, l]) => l)]);
    return {
      f: TREND_LIST,
      ph: 1,
      trendFolder: true,
      items: [
        {
          n: "All trending",
          ic: "trend",
          trend: true,
          heat: Math.max(...perFolder.map(([, t]) => t.heat)),
          today: perFolder.some(([, t]) => t.today),
          c: 0,
          ex: [],
          p: allTopics,
        },
        ...perFolder.map(([F, t]) => ({ ...t, n: F.f })),
      ],
    };
  };
  const hasRollUp = new Set(kept.filter((d) => rollUp(d)));

  const shiftLink = (link) => {
    if (!link) return link;
    const [d, f, i] = link;
    const target = all[d];
    if (!target || d === src) return link;
    const F = target.folders[f];
    return [kept.indexOf(target), f + (hasRollUp.has(target) ? 1 : 0), i + (F && trendItem(target.d, F) ? 1 : 0)];
  };

  return kept.map((device) => {
    const folders = device.folders.map((F) => {
      const items = F.items.map((x) => (x.link ? { ...x, link: shiftLink(x.link) } : x));
      const t = devices.includes(device) ? trendItem(device.d, F) : null;
      return { ...F, items: t ? [t, ...items] : items };
    });
    const top = rollUp(device);
    return { ...device, folders: top ? [top, ...folders] : folders };
  });
}

/**
 * Where an old "?tab=Trending&item=<card>&topic=<title>" link points now:
 * { d, f, i } of the Trending list holding that topic (or any topic of the card).
 */
export function trendTarget(all, card, topic) {
  const want = card && topic ? trendKey(card, topic) : null;
  let fallback = null;
  for (const [d, device] of all.entries()) {
    for (const [f, F] of device.folders.entries()) {
      if (F.trendFolder) continue; // point at the topic's own folder
      const i = F.items.findIndex((x) => x.trend);
      if (i < 0) continue;
      const groups = F.items[i].p;
      if (want && groups.some(([, l]) => l.some((o) => o.k === want))) return { d, f, i };
      if (!fallback && (!card || groups.some(([g]) => g === card))) fallback = { d, f, i };
    }
  }
  return fallback;
}
