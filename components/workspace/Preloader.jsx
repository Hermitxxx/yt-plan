"use client";

import { useEffect, useState } from "react";
import { VStack } from "@astryxdesign/core/VStack";
import { Icon } from "@astryxdesign/core/Icon";
import { Text } from "@astryxdesign/core/Text";
import { PlayCircleIcon } from "@heroicons/react/24/outline";

const SEEN_KEY = "yt-plan-preloaded";
const MIN_MS = 700; // long enough to read, short enough not to annoy
const MAX_MS = 2500; // never hangs, even if the page is slow to finish loading
const FADE_MS = 450;

/**
 * A quiet first-load screen: the YT Plan mark and a thin orange line, then a fade.
 * It is in the server HTML so nothing flashes before it, and it shows once per
 * browser session, not on every page change.
 */
export default function Preloader() {
  const [state, setState] = useState("on"); // on → leaving → gone

  useEffect(() => {
    if (sessionStorage.getItem(SEEN_KEY)) {
      setState("gone");
      return;
    }
    const start = performance.now();
    let done = false;
    const leave = () => {
      if (done) return;
      done = true;
      const wait = Math.max(0, MIN_MS - (performance.now() - start));
      setTimeout(() => {
        setState("leaving");
        sessionStorage.setItem(SEEN_KEY, "1");
        setTimeout(() => setState("gone"), FADE_MS);
      }, wait);
    };
    if (document.readyState === "complete") leave();
    else window.addEventListener("load", leave, { once: true });
    const cap = setTimeout(leave, MAX_MS);
    return () => {
      clearTimeout(cap);
      window.removeEventListener("load", leave);
    };
  }, []);

  if (state === "gone") return null;

  return (
    <VStack hAlign="center" vAlign="center" gap={4} data-preloader={state} aria-hidden="true">
      <Icon icon={PlayCircleIcon} size="lg" color="accent" />
      <Text weight="semibold" data-preloader-name="">
        YT Plan
      </Text>
      <VStack data-preloader-track="">
        <VStack data-preloader-bar="" />
      </VStack>
    </VStack>
  );
}
