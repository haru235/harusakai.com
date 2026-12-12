"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * A small cat that walks along the bottom edge of the header as the page
 * scrolls: left edge at the top of the page, right edge at the bottom. It turns
 * around when you scroll back up and bobs while it's moving.
 */
export function ScrollCat() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let lastY = window.scrollY;
    let stopTimer: ReturnType<typeof setTimeout> | undefined;

    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      el.style.setProperty("--progress", progress.toFixed(4));
      el.dataset.visible = String(y > 24);
      if (y !== lastY) {
        el.dataset.dir = y < lastY ? "left" : "right";
        el.dataset.walking = "true";
        clearTimeout(stopTimer);
        stopTimer = setTimeout(() => (el.dataset.walking = "false"), 180);
      }
      lastY = y;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      clearTimeout(stopTimer);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="scroll-cat" data-visible="false" data-dir="right">
      <div className="scroll-cat-body">
        <Image src="/images/cat.png" alt="" width={21} height={15} className="scroll-cat-img" />
      </div>
    </div>
  );
}
