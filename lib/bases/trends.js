// Trending lives inside each device: the trend cards kept in the data under the
// old channel-level "Trending" device are shown in a "Trending" folder at the top
// of every device instead. Pure helpers, no React.
//
// Status keys do not move: a placed card keeps "Trending/<card>#<title>" as its
// key (item.sk), so every saved Done / Dropped status stays where it was, and a
// card shown on two devices shares one status.

export const TREND_SOURCE = "Trending";
export const TREND_FOLDER = "Trending";

const topicTitle = (q) => (typeof q === "string" ? q : q.t);

/** Devices a card's device text names, by the channel's trendMatch rules; the first device when none match. */
function guessDevices(config, deviceNames, card) {
  // the device line says where it belongs ("AirPods too quiet after iOS 27" is an AirPods card)
  const text = card.dev || card.n;
  const hits = (config.trendMatch || []).filter(([rx, d]) => rx.test(text) && deviceNames.includes(d)).map(([, d]) => d);
  return hits.length ? [...new Set(hits)] : deviceNames.slice(0, 1);
}

/**
 * Where a card goes: a list of [device, keep(title) => bool].
 * config.trendPlaces[card] is either a list of devices (the whole card on each)
 * or { device: RegExp | "*" }, which sends each topic to the first device whose
 * rule matches its title ("*" takes the rest).
 */
export function placementsOf(config, deviceNames, card) {
  const rule = config.trendPlaces?.[card.n];
  if (rule && !Array.isArray(rule)) {
    const entries = Object.entries(rule).filter(([d]) => deviceNames.includes(d));
    const home = (title) => entries.find(([, rx]) => rx === "*" || rx.test(title))?.[0];
    return entries.map(([d]) => [d, (title) => home(title) === d]);
  }
  const devices = (rule || guessDevices(config, deviceNames, card)).filter((d) => deviceNames.includes(d));
  return (devices.length ? devices : deviceNames.slice(0, 1)).map((d) => [d, () => true]);
}

/** A copy of the card for one device, with only the topics that device keeps. */
function cardFor(card, keep) {
  const p = (card.p || []).map(([g, list]) => [g, list.filter((q) => keep(topicTitle(q)))]).filter(([, list]) => list.length);
  if (card.p?.some(([, list]) => list.length) && !p.length) return null;
  return { ...card, sk: TREND_SOURCE, p };
}

/**
 * The channel data with the "Trending" device folded into its devices: each
 * device gets a Trending folder first (empty when nothing trends there), and the
 * Trending device itself is gone. Links ([device, folder, item]) are shifted to match.
 */
export function placeTrends(all, config) {
  const src = all.findIndex((d) => d.d === TREND_SOURCE);
  if (src < 0) return all;
  const cards = all[src].folders.flatMap((f) => f.items);
  const devices = all.filter((_, k) => k !== src && !config.trendTabs.includes(all[k].d));
  const deviceNames = devices.map((d) => d.d);
  const newIndex = (d) => all.filter((_, k) => k !== src).indexOf(all[d]);
  const shiftLink = (link) => {
    if (!link) return link;
    const [d, f, i] = link;
    const target = all[d];
    if (!target || d === src) return link;
    const shifted = devices.includes(target) ? f + 1 : f;
    return [newIndex(d), shifted, i];
  };

  const byDevice = Object.fromEntries(deviceNames.map((d) => [d, []]));
  for (const card of cards) {
    for (const [d, keep] of placementsOf(config, deviceNames, card)) {
      const copy = cardFor(card, keep);
      if (copy) byDevice[d].push({ ...copy, link: shiftLink(copy.link) });
    }
  }

  return all
    .filter((_, k) => k !== src)
    .map((device) => {
      const folders = device.folders.map((F) => ({
        ...F,
        items: F.items.map((x) => (x.link ? { ...x, link: shiftLink(x.link) } : x)),
      }));
      if (!devices.includes(device)) return { ...device, folders };
      return { ...device, folders: [{ f: TREND_FOLDER, ph: 1, trend: true, items: byDevice[device.d] }, ...folders] };
    });
}

/**
 * Which device to open for an old "?tab=Trending" link: the device whose Trending
 * folder holds the card (and the topic, when named), or the first with any trend.
 */
export function trendDeviceIndex(all, item, topic) {
  const holds = (d, needTopic) =>
    d.folders[0]?.trend &&
    d.folders[0].items.some(
      (x) => (!item || x.n === item) && (!needTopic || (x.p || []).some(([, l]) => l.some((q) => topicTitle(q) === topic)))
    );
  let k = topic ? all.findIndex((d) => holds(d, true)) : -1;
  if (k < 0) k = all.findIndex((d) => holds(d, false));
  return k;
}
