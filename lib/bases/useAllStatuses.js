"use client";

import { useEffect, useState } from "react";

const PULL_EVERY_MS = 15000;

/**
 * Saved statuses of every channel ({ [channel]: { [key]: status } }) and when
 * each Done topic was marked done ({ [channel]: { [key]: ISO time } }), refreshed every 15 s.
 */
export function useAllStatuses() {
  const [statuses, setStatuses] = useState({});
  const [doneAt, setDoneAt] = useState({});
  const [doneBy, setDoneBy] = useState({});
  const [sync, setSync] = useState("connecting");

  useEffect(() => {
    let alive = true;
    const pull = async () => {
      try {
        const res = await fetch("/api/statuses?topics=0", { cache: "no-store" });
        if (!res.ok) throw new Error(String(res.status));
        const data = await res.json();
        if (alive) {
          setStatuses(data?.statuses || {});
          setDoneAt(data?.doneAt || {});
          setDoneBy(data?.doneBy || {});
          setSync("synced");
        }
      } catch {
        if (alive) setSync("offline");
      }
    };
    pull();
    const timer = setInterval(() => document.visibilityState === "visible" && pull(), PULL_EVERY_MS);
    window.addEventListener("focus", pull);
    return () => {
      alive = false;
      clearInterval(timer);
      window.removeEventListener("focus", pull);
    };
  }, []);

  return { statuses, doneAt, doneBy, sync };
}
