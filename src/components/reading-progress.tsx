"use client";

import { useEffect, useRef } from "react";

/** Thin gold bar at the top of the screen showing how far down the article you are. */
export default function ReadingProgress({ targetSelector = ".bl-article" }: { targetSelector?: string }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const target = document.querySelector(targetSelector);
      const bar = barRef.current;
      if (!target || !bar) return;

      const rect = target.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.5;
      const done = Math.min(Math.max(-rect.top + window.innerHeight * 0.25, 0), total);
      const ratio = total > 0 ? done / total : 0;
      bar.style.transform = `scaleX(${Math.min(Math.max(ratio, 0), 1)})`;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [targetSelector]);

  return (
    <div className="bl-progress" aria-hidden="true">
      <div ref={barRef} className="bl-progress__bar" />
    </div>
  );
}
