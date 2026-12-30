"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Keeps the dots alive: eyes follow the cursor, a tap makes one jump, and off-screen ones rest. */
export default function DotLife() {
  const pathname = usePathname();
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
  }, [pathname]);

  return null;
}
