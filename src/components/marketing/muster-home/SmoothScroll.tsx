"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Smooth, eased wheel scrolling for the homepage (the gliding feel on sites like steep.app).
 * Trackpad and mouse wheel input is eased; touch stays native. Off for reduced motion.
 * In-page links (#how, #agents) still work through Lenis' anchor handling.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, anchors: true, autoRaf: true });
    return () => lenis.destroy();
  }, []);
  return null;
}
