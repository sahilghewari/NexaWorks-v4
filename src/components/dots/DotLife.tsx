"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Walkers, type Walker } from "./Dot";

/** Who walks where on the inner pages, one crew per section in turn. */
const CREWS: Walker[][] = [
  [
    { who: "watcher", from: 6, to: 30, size: 76, every: 30, delay: 4 },
    { who: "renewal", from: 64, to: 88, size: 68, every: 34, delay: 16 },
  ],
  [
    { who: "champion", from: 58, to: 90, size: 76, every: 36, delay: 9 },
  ],
  [
    { who: "health", from: 8, to: 38, size: 72, every: 32, delay: 2 },
    { who: "promise", from: 70, to: 90, size: 72, every: 26, delay: 12 },
  ],
  [{ who: "champion", from: 10, to: 44, size: 74, every: 34, delay: 7 }],
];

/** Reading pages stay calm: no dots between their sections, only on the footer. */
const QUIET = ["/privacy", "/terms", "/trial-terms", "/refund-policy", "/cancellation-policy", "/security"];
const FLOOR = 72;

/** Keeps the dots alive: eyes follow the cursor, a tap makes one jump, and off-screen ones rest. */
export default function DotLife() {
  const pathname = usePathname();
  const [floors, setFloors] = useState<HTMLElement[]>([]);

  // Inner pages: every section with enough room under its content gets a crew.
  useEffect(() => {
    if (pathname === "/" || QUIET.includes(pathname)) return;
    const made: HTMLElement[] = [];
    const id = window.setTimeout(() => {
      const sections = document.querySelectorAll<HTMLElement>("#main-content section");
      for (const s of sections) {
        if (made.length === 6) break;
        if (s === sections[sections.length - 1]) break; // the footer's own crew stands on this edge
        const css = getComputedStyle(s);
        if (parseFloat(css.paddingBottom) < FLOOR || s.offsetWidth < window.innerWidth * 0.9 || s.parentElement?.closest("section")) continue;
        if (css.position === "static") s.style.position = "relative";
        const host = document.createElement("div");
        host.className = "dw-host";
        s.append(host);
        made.push(host);
      }
      setFloors(made);
    }, 400);
    return () => {
      window.clearTimeout(id);
      setFloors([]);
      made.forEach((m) => m.remove());
    };
  }, [pathname]);

  useEffect(() => {
    const awake = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          e.target.toggleAttribute("data-off", !e.isIntersecting);
          if (e.isIntersecting) awake.add(e.target);
          else awake.delete(e.target);
        }
      },
      { rootMargin: "120px" },
    );
    document.querySelectorAll("[data-dots]").forEach((g) => io.observe(g));

    let raf = 0;
    let x = 0;
    let y = 0;
    const look = () => {
      raf = 0;
      const dots = [...awake].flatMap((g) => [...g.querySelectorAll<SVGElement>(".dot")]);
      const at = dots.map((d) => d.getBoundingClientRect());
      dots.forEach((d, i) => {
        const dx = x - (at[i].left + at[i].width / 2);
        const dy = y - (at[i].top + at[i].height / 2);
        const far = Math.hypot(dx, dy) || 1;
        const pull = Math.min(1, far / 160) * 9;
        d.style.setProperty("--lx", ((dx / far) * pull).toFixed(1));
        d.style.setProperty("--ly", ((dy / far) * pull).toFixed(1));
      });
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(look);
    };
    const onDown = (e: PointerEvent) => {
      const dot = (e.target as Element | null)?.closest?.("[data-dots] .dot");
      if (!dot) return;
      dot.classList.add("is-jump");
      window.setTimeout(() => dot.classList.remove("is-jump"), 720);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname, floors]);

  return floors.map((f, i) => createPortal(<Walkers crew={CREWS[i % CREWS.length]} />, f, String(i)));
}
