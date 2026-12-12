"use client";

import { useEffect, useRef, useState } from "react";
import { Kitten, type KittenPose } from "./Kitten";

const RUN_SPEED = 2.2; // px per ms of scrolling that counts as running
const STOP_AFTER = 180; // ms without scrolling before the kitten stops
const SLEEP_AFTER = 4000; // ms without scrolling before it falls asleep

/**
 * A kitten that walks along the bottom edge of the header as the page scrolls:
 * left edge at the top of the page, right edge at the bottom. It runs when you
 * scroll fast, turns around when you scroll up, sits down when you stop (looking
 * back if it's at the end), and falls asleep if you stop for a while.
 */
export function ScrollCat() {
  const ref = useRef<HTMLDivElement>(null);
  const [pose, setPose] = useState<KittenPose>("stand");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let stopTimer: ReturnType<typeof setTimeout> | undefined;
    let sleepTimer: ReturnType<typeof setTimeout> | undefined;

    const progressOf = (y: number) => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    };

    // When the scrolling stops it sits down, then falls asleep a while later.
    // At the end of the page it also turns to look back the way it came.
    const rest = () => {
      if (progressOf(window.scrollY) > 0.995) el.dataset.dir = "left";
      setPose("sit");
      sleepTimer = setTimeout(() => setPose("sleep"), SLEEP_AFTER);
    };

    const update = () => {
      const y = window.scrollY;
      const now = performance.now();
      el.style.setProperty("--progress", progressOf(y).toFixed(4));
      el.dataset.visible = String(y > 24);

      if (y !== lastY) {
        const speed = Math.abs(y - lastY) / Math.max(1, now - lastT);
        el.dataset.dir = y < lastY ? "left" : "right";
        setPose(speed > RUN_SPEED ? "run" : "walk");
        clearTimeout(stopTimer);
        clearTimeout(sleepTimer);
        stopTimer = setTimeout(rest, STOP_AFTER);
      }
      lastY = y;
      lastT = now;
    };

    update();
    rest();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      clearTimeout(stopTimer);
      clearTimeout(sleepTimer);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="scroll-cat" data-visible="false" data-dir="right" data-pose={pose}>
      <div className="scroll-cat-body">
        <div className="scroll-cat-flip">
          <Kitten pose={pose} />
        </div>
        {pose === "sleep" && <span className="kitten-zzz">z</span>}
      </div>
    </div>
  );
}
