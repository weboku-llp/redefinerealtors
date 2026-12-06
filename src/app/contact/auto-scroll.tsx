"use client";

import { useEffect } from "react";

/**
 * After the page has loaded and the intro animation has played, glide down to
 * the "Get in touch" section. It is skipped when the visitor has already
 * scrolled, followed a #hash link, or prefers reduced motion, and it stops
 * as soon as they touch, scroll or press a key.
 */
export default function AutoScroll({
  targetId,
  delay = 1900,
  offset = 84,
}: {
  targetId: string;
  delay?: number;
  offset?: number;
}) {
  useEffect(() => {
    if (window.location.hash) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    const cancel = () => {
      cancelled = true;
    };
    const events = ["wheel", "touchstart", "keydown", "mousedown"] as const;
    events.forEach((e) => window.addEventListener(e, cancel, { passive: true }));

    const timer = window.setTimeout(() => {
      if (cancelled || window.scrollY > 40) return;
      const el = document.getElementById(targetId);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }, delay);

    return () => {
      window.clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, cancel));
    };
  }, [targetId, delay, offset]);

  return null;
}
