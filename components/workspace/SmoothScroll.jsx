"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Lenis smooth scrolling for the whole page. Off for people who ask for reduced motion.
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.12 });
    return () => lenis.destroy();
  }, []);
  return null;
}
