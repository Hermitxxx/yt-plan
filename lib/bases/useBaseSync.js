"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const DEFAULT_STATUSES = new Set(["Pending", "To do"]);
const PULL_EVERY_MS = 15000;

function readLocal(storageKey) {
  try {
    return JSON.parse(localStorage.getItem(storageKey) || "{}");
  } catch {
    return {};
  }
}

function writeLocal(storageKey, data) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Topic statuses for one channel: starts from this browser's copy, then keeps
 * in step with MongoDB through /api/statuses (pull every 15 s while the tab is
 * visible and on focus, save on every change).
 *
 * Returns { statuses, setStatus, customTopics, badge } where badge is
 * connecting | synced | saving | offline | failed.
 */
export function useBaseSync({ channel, storageKey }) {
  const [statuses, setStatuses] = useState({});
  const [customTopics, setCustomTopics] = useState([]);
  const [badge, setBadge] = useState("connecting");
  const inFlight = useRef(0);
  const topicsVersion = useRef("");
  const current = useRef(statuses);
  current.current = statuses;

  const pull = useCallback(async () => {
    if (inFlight.current > 0) return;
    try {
      const res = await fetch(
        `/api/statuses?channel=${encodeURIComponent(channel)}&topicsVersion=${encodeURIComponent(topicsVersion.current)}`,
        { cache: "no-store" }
      );
      if (!res.ok) {
        setBadge("offline");
        return;
      }
      const data = await res.json();
      const remote = data && typeof data.statuses === "object" && data.statuses ? data.statuses : {};
      // custom topics come only when they changed since the version this page already has
      if (Array.isArray(data?.topics)) {
        topicsVersion.current = data.topicsVersion || "";
        setCustomTopics(data.topics);
      }
      if (JSON.stringify(remote) !== JSON.stringify(current.current)) {
        setStatuses(remote);
        writeLocal(storageKey, remote);
      }
      setBadge("synced");
    } catch {
      setBadge("offline");
    }
  }, [channel, storageKey]);

  useEffect(() => {
    setStatuses(readLocal(storageKey));
    pull();
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") pull();
    }, PULL_EVERY_MS);
    window.addEventListener("focus", pull);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", pull);
    };
  }, [pull, storageKey]);

  const setStatus = useCallback(
    async (key, status) => {
      if (!key) return;
      const isDefault = DEFAULT_STATUSES.has(status);
      const next = { ...current.current };
      if (isDefault) delete next[key];
      else next[key] = status;
      current.current = next;
      setStatuses(next);
      writeLocal(storageKey, next);

      inFlight.current++;
      setBadge("saving");
      try {
        const res = await fetch("/api/statuses", {
          method: isDefault ? "DELETE" : "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(isDefault ? { channel, key } : { channel, key, status }),
        });
        setBadge(res.ok ? "synced" : "failed");
      } catch {
        setBadge("failed");
      } finally {
        inFlight.current = Math.max(0, inFlight.current - 1);
      }
    },
    [channel, storageKey]
  );

  return { statuses, setStatus, customTopics, badge };
}
