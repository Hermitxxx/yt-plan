(() => {
  window.createBaseSync = function createBaseSync({
    channel,
    storageKey,
    getSt,
    setSt,
    getAll,
    render,
  }) {
    let inFlight = 0;
    let badge = null;

    function ensureBadge() {
      if (badge) return badge;
      const header = document.querySelector("header");
      if (!header) return null;
      badge = document.createElement("span");
      badge.className = "devtag";
      badge.style.marginLeft = "0";
      badge.style.fontSize = "12px";
      badge.style.opacity = "0.9";
      badge.textContent = "DB: Connecting...";
      const search = header.querySelector("input");
      if (search) header.insertBefore(badge, search);
      else header.appendChild(badge);
      return badge;
    }

    function setBadge(text) {
      const el = ensureBadge();
      if (el) el.textContent = text;
    }

    function cacheLocal(data) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(data));
      } catch {
        // Ignore storage quota errors
      }
    }

    function mergeCustomTopics(topics) {
      const ALL = typeof getAll === "function" ? getAll() : null;
      if (!Array.isArray(ALL) || !Array.isArray(topics) || topics.length === 0) return false;

      let changed = false;
      for (const tp of topics) {
        const dev = ALL.find((d) => d.d === tp.device);
        if (!dev) continue;
        const folder = (dev.folders || []).find((f) => f.f === tp.folder);
        if (!folder) continue;
        const item = (folder.items || []).find((i) => i.n === tp.item);
        if (!item) continue;

        const target = tp.app
          ? (item.apps || []).find((a) => a.n === tp.app)
          : item;
        if (!target) continue;

        if (!target.p) target.p = [[null, []]];
        const list = target.p[0][1];
        const exists = list.some((q) => (typeof q === "string" ? q : q.t) === tp.title);
        if (!exists) {
          const entry = { t: tp.title, u: [] };
          if (Array.isArray(tp.m) && tp.m.length) entry.m = tp.m;
          list.push(entry);
          changed = true;
        }
      }
      return changed;
    }

    async function pull() {
      if (inFlight > 0) return;
      try {
        const res = await fetch(`/api/statuses?channel=${encodeURIComponent(channel)}`, {
          cache: "no-store",
        });
        if (!res.ok) {
          setBadge("DB: Offline (local)");
          return;
        }
        const data = await res.json();
        const remote = data && typeof data.statuses === "object" && data.statuses ? data.statuses : {};
        const current = getSt() || {};
        const topicsAdded = mergeCustomTopics(data?.topics);
        if (topicsAdded || JSON.stringify(remote) !== JSON.stringify(current)) {
          setSt(remote);
          cacheLocal(remote);
          render();
        }
        setBadge("DB: Synced");
      } catch {
        setBadge("DB: Offline (local)");
      }
    }

    async function save(key, status) {
      if (!key) return;
      inFlight++;
      setBadge("DB: Saving...");
      try {
        const isDefault = status === "Pending" || status === "To do";
        const res = await fetch("/api/statuses", {
          method: isDefault ? "DELETE" : "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(isDefault ? { channel, key } : { channel, key, status }),
        });
        if (!res.ok) {
          setBadge("DB: Save failed");
          return;
        }
        setBadge("DB: Synced");
      } catch {
        setBadge("DB: Save failed");
      } finally {
        inFlight = Math.max(0, inFlight - 1);
      }
    }

    pull();
    setInterval(() => {
      if (document.visibilityState === "visible") pull();
    }, 15000);
    window.addEventListener("focus", pull);

    return { save, pull };
  };
})();
