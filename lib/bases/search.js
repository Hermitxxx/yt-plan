// Search for the folder column: folders, items, apps and researched topic titles
// of one device tab. Case- and accent-insensitive, matches word starts and
// parts of words, and forgives small typos ("instgram", "whatsap").

/** Lowercase, strip accents, turn punctuation into spaces. */
export const normalize = (s) =>
  String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9+#]+/g, " ")
    .trim();

/** Edit distance, stopping early once it passes max. */
function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (cur[j] < best) best = cur[j];
    }
    if (best > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

const typoBudget = (len) => (len >= 8 ? 2 : len >= 4 ? 1 : 0);

/**
 * How well one query word matches the words of a text: 3 for a word start,
 * 2 for inside a word, 1 for a near miss (typo), 0 for none.
 */
function wordScore(token, words, text) {
  if (words.some((w) => w.startsWith(token))) return 3;
  if (text.includes(token)) return 2;
  const max = typoBudget(token.length);
  if (!max) return 0;
  // compare with the word, and with its first token.length letters for words still being typed
  return words.some((w) => distance(token, w, max) <= max || distance(token, w.slice(0, token.length), max) <= max)
    ? 1
    : 0;
}

/** Score a text against the query words, or 0 when any word is missing. */
export function scoreText(tokens, text) {
  const norm = normalize(text);
  const words = norm.split(" ");
  let total = 0;
  for (const t of tokens) {
    const s = wordScore(t, words, norm);
    if (!s) return 0;
    total += s;
  }
  // whole phrase at the start of the name ranks first
  const phrase = tokens.join(" ");
  if (norm.startsWith(phrase)) total += 4;
  else if (norm.includes(phrase)) total += 2;
  return total;
}

/** Every searchable entry of a device tab. Built once per tab. */
export function buildIndex(folders) {
  const out = [];
  folders.forEach((F, f) => {
    out.push({ kind: "folder", f, i: -1, a: -1, name: F.f, path: "" });
    F.items.forEach((x, i) => {
      out.push({ kind: "item", f, i, a: -1, name: x.n, path: F.f });
      const lists = [[x, -1]];
      (x.apps || []).forEach((p, a) => {
        out.push({ kind: "app", f, i, a, name: p.n, path: `${F.f} › ${x.n}` });
        lists.push([p, a]);
      });
      lists.forEach(([src, a]) =>
        (src.p || []).forEach(([, list]) =>
          list.forEach((q) => {
            const t = typeof q === "string" ? q : q.t;
            const where = a >= 0 ? `${x.n} › ${src.n}` : x.n;
            out.push({ kind: "topic", f, i, a, name: t, path: `${F.f} › ${where}` });
          })
        )
      );
    });
  });
  return out;
}

/**
 * Search the index. Returns { places, topics }: matching folders, items and
 * apps first, then topic titles, each best match first.
 */
export function search(index, query, { maxPlaces = 30, maxTopics = 40 } = {}) {
  const tokens = normalize(query).split(" ").filter(Boolean);
  if (!tokens.length) return { places: [], topics: [], tokens };
  const places = [];
  const topics = [];
  const kindBonus = { folder: 2, item: 1, app: 0, topic: 0 };
  for (const e of index) {
    const s = scoreText(tokens, e.name);
    if (!s) continue;
    (e.kind === "topic" ? topics : places).push({ ...e, score: s + kindBonus[e.kind] });
  }
  const order = (a, b) => b.score - a.score || a.name.length - b.name.length;
  places.sort(order);
  topics.sort(order);
  return {
    places: places.slice(0, maxPlaces),
    topics: topics.slice(0, maxTopics),
    topicTotal: topics.length,
    tokens,
  };
}

/**
 * Split a name into [text, isMatch] parts for highlighting. Only exact
 * (non-typo) matches are marked.
 */
export function highlightParts(name, tokens) {
  const lower = name.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  // NFD can change length for accented letters; fall back to no marks then
  if (lower.length !== name.length) return [[name, false]];
  const marks = new Array(name.length).fill(false);
  tokens.forEach((t) => {
    let at = lower.indexOf(t);
    while (at >= 0) {
      for (let k = at; k < at + t.length; k++) marks[k] = true;
      at = lower.indexOf(t, at + t.length);
    }
  });
  const parts = [];
  for (let k = 0; k < name.length; k++) {
    const last = parts[parts.length - 1];
    if (last && last[1] === marks[k]) last[0] += name[k];
    else parts.push([name[k], marks[k]]);
  }
  return parts;
}
