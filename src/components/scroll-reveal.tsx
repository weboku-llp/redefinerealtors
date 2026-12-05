"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import "./scroll-reveal.css";

const SELECTOR = "[data-reveal]";

const LOAD_VARIANTS = ["fade-up", "clip-up", "zoom-in"] as const;
const SCROLL_VARIANTS = [
  "fade-up",
  "fade-left",
  "fade-right",
  "zoom-in",
  "blur-in",
  "tilt-in",
] as const;

const STAGGER_SELECTORS = [
  ".about-page__reason-board",
  ".about-page__promise-grid",
  ".about-page__mission-panels",
  ".about-page__service-list",
  ".home-why__board",
  ".home-services__grid",
  ".home-approach__steps",
  ".home-faq__list",
  ".blog-grid",
  ".rb-grid",
  ".properties-archive__grid",
  ".properties-page__grid",
  ".svc-cards",
  ".svc-highlights__grid",
  ".svc-related__grid",
];

function pickVariant(index: number, forHero: boolean) {
  if (forHero) return LOAD_VARIANTS[index % LOAD_VARIANTS.length];
  return SCROLL_VARIANTS[index % SCROLL_VARIANTS.length];
}

function ensureAutoReveals() {
  const sections = Array.from(
    document.querySelectorAll<HTMLElement>(
      "main section, main .rb-pageHeader, main .property-detail__hero"
    )
  );

  sections.forEach((section, index) => {
    if (section.hasAttribute("data-reveal")) return;
    if (section.hasAttribute("data-reveal-skip")) return;
    if (section.classList.contains("home-hero")) return;
    if (section.classList.contains("hh")) return;
    // Skip sections inside containers that manage their own styling / animations
    if (section.closest(".pd")) return;
    if (section.closest(".pd2")) return;
    if (section.closest(".prop-list")) return;
    if (section.closest(".purvanchal-page")) return;
    if (section.closest(".omaxe-page")) return;
    if (section.closest(".eldeco-replica")) return;
    if (section.closest(".svc-page")) return;
    if (section.querySelector(SELECTOR)) return;

    const isHero = index === 0;
    section.setAttribute("data-reveal", pickVariant(index, isHero));
    if (isHero) section.setAttribute("data-reveal-delay", "80");
  });

  STAGGER_SELECTORS.forEach((selector, index) => {
    document.querySelectorAll<HTMLElement>(selector).forEach((node) => {
      if (node.hasAttribute("data-reveal")) return;
      if (node.children.length < 2) return;
      node.setAttribute(
        "data-reveal",
        index % 2 === 0 ? "stagger-up" : "stagger-scale"
      );
    });
  });
}

function revealInViewNow(nodes: HTMLElement[], observer: IntersectionObserver) {
  nodes.forEach((node) => {
    if (node.classList.contains("is-inview")) return;
    const rect = node.getBoundingClientRect();
    const visible = rect.top < window.innerHeight * 0.92 && rect.bottom > 48;
    if (!visible) return;
    const delay = Number(node.dataset.revealDelay || 0);
    window.setTimeout(() => node.classList.add("is-inview"), delay);
    observer.unobserve(node);
  });
}

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    let viewRaf = 0;
    let latePass = 0;

    // Defer past the hydration frame so SSR and client HTML stay in sync
    const initRaf = requestAnimationFrame(() => {
      ensureAutoReveals();

      const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      const nodes = Array.from(
        document.querySelectorAll<HTMLElement>(SELECTOR)
      ).filter((node) => !node.classList.contains("is-inview"));

      if (!nodes.length) return;

      if (motionQuery.matches) {
        nodes.forEach((node) => node.classList.add("is-inview"));
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const target = entry.target as HTMLElement;
            const delay = Number(target.dataset.revealDelay || 0);
            window.setTimeout(() => target.classList.add("is-inview"), delay);
            observer?.unobserve(target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );

      nodes.forEach((node) => observer!.observe(node));

      viewRaf = requestAnimationFrame(() => revealInViewNow(nodes, observer!));

      latePass = window.setTimeout(() => {
        ensureAutoReveals();
        const lateNodes = Array.from(
          document.querySelectorAll<HTMLElement>(SELECTOR)
        ).filter((node) => !node.classList.contains("is-inview"));
        lateNodes.forEach((node) => observer!.observe(node));
        revealInViewNow(lateNodes, observer!);
      }, 400);
    });

    return () => {
      cancelAnimationFrame(initRaf);
      cancelAnimationFrame(viewRaf);
      window.clearTimeout(latePass);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
