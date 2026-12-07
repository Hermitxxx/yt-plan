(() => {
  window.createBaseSync = function createBaseSync({
    channel,
    storageKey,
    getSt,
    setSt,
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
        if (JSON.stringify(remote) !== JSON.stringify(current)) {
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
