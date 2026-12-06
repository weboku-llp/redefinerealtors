"use client";

import { useEffect, useState } from "react";
import { List } from "lucide-react";

export type TocItem = { id: string; text: string };

/** "In this article" list that highlights the section currently being read. */
export default function ArticleToc({
  items,
  className = "",
}: {
  items: TocItem[];
  className?: string;
}) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0 || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-110px 0px -65% 0px", threshold: 0 }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav className={`bl-toc ${className}`.trim()} aria-label="In this article">
      <p className="bl-toc__title">
        <List size={14} strokeWidth={2} aria-hidden="true" />
        In this article
      </p>
      <ol>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={active === item.id ? "is-active" : undefined}
              onClick={(event) => {
                const el = document.getElementById(item.id);
                if (!el) return;
                event.preventDefault();
                el.scrollIntoView({ behavior: "smooth", block: "start" });
                history.replaceState(null, "", `#${item.id}`);
                setActive(item.id);
              }}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
