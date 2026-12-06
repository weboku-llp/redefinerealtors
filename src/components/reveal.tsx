"use client";

import { useEffect, useRef, type ReactNode } from "react";
import "./reveal.css";

/**
 * Fades its direct children up one after another the first time the block
 * scrolls into view. Content is fully visible until the client mounts, so the
 * page still works without JavaScript and never flashes hidden above the fold.
 */
export default function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const inView = el.getBoundingClientRect().top < window.innerHeight * 0.92;
    if (reduce || inView || !("IntersectionObserver" in window)) return;

    el.classList.add("pl-rv--hide");

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          el.classList.add("pl-rv--in");
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`pl-rv ${className}`.trim()}>
      {children}
    </div>
  );
}
