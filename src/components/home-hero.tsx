"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import "./home-hero.css";

type Slide =
  | { type: "video"; src: string; poster: string; label: string }
  | { type?: "image"; src: string; label: string };

const slides: Slide[] = [
  {
    type: "video",
    // Direct CDN MP4 — /download/video/ only returns HTML, so the poster was showing
    src: "https://videos.pexels.com/video-files/2254244/2254244-hd_1920_1080_24fps.mp4",
    poster:
      "https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=1920",
    label: "Residential",
  },
  { src: "/images/hero/property-10.jpg", label: "Investment" },
  { src: "/images/hero/property-2.jpg", label: "Commercial" },
];

const DURATION = 6000;

export default function HomeHero() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number>(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const startTimer = () => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    setProgress(0);
    const start = performance.now();

    const tick = (now: number) => {
      setProgress(Math.min(((now - start) / DURATION) * 100, 100));
      if (now - start < DURATION) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    intervalRef.current = setInterval(() => {
      cancelAnimationFrame(rafRef.current);
      setActive((c) => (c + 1) % slides.length);
    }, DURATION);

    return () => {
      cancelAnimationFrame(rafRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  };

  useEffect(() => {
    const cleanup = startTimer();
    return cleanup;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  // Keep the hero video playing whenever slide 0 is active
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (active === 0) {
      video.currentTime = 0;
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [active]);

  const goTo = (i: number) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    cancelAnimationFrame(rafRef.current);
    setActive(i);
  };

  return (
    <section className="hh" aria-label="Redefine Realtors hero">
      {/* Background */}
      <div className="hh__bg" aria-hidden="true">
        {slides.map((s, i) => (
          <div
            key={s.src}
            className={`hh__slide${i === active ? " is-active" : ""}`}
            style={{ position: "absolute", inset: 0 }}
          >
            {s.type === "video" ? (
              <video
                ref={videoRef}
                className="hh__video"
                src={s.src}
                poster={s.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
              />
            ) : (
              <Image
                src={s.src}
                alt=""
                fill
                sizes="100vw"
                priority={i === 0}
                className="hh__img"
              />
            )}
          </div>
        ))}
        <div className="hh__veil" />
      </div>

      {/* Main content */}
      <div className="hh__body">
        {/* Badge */}
        <div className="hh__badge">
          <BadgeCheck size={12} strokeWidth={2.5} aria-hidden="true" />
          RERA Certified &middot; UPRERAAGT14935
        </div>

        {/* Heading */}
        <h1 className="hh__h1">
          Best Real Estate Consultant
          <br />
          <span>in Lucknow</span>
        </h1>

        {/* Sub */}
        <p className="hh__sub">
          Helping homebuyers, sellers &amp; investors find the right property —
          with 20+ years of experience in corporate (banking &amp; telecom) and
          real estate across Lucknow &amp;&nbsp;Noida.
        </p>

        {/* Tagline */}
        <p className="hh__tagline">
          Your Property Goals.{" "}
          <em>Our Professional Guidance.</em>
        </p>

        {/* CTAs */}
        <div className="hh__actions">
          <Link className="hh__cta-primary" href="/properties/">
            Explore Properties
            <ArrowUpRight size={15} strokeWidth={2.4} aria-hidden="true" />
          </Link>
          <Link className="hh__cta-ghost" href="/contact/">
            Talk to Our Consultant
          </Link>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="hh__bar">
        {/* Stats */}
        <ul className="hh__stats">
          <li><strong>20+</strong><span>Years experience</span></li>
          <li><strong>₹40L–₹2.5Cr</strong><span>Portfolio range</span></li>
          <li><strong>RERA</strong><span>Registered</span></li>
          <li><strong>Lucknow · Noida</strong><span>Primary markets</span></li>
        </ul>

        {/* Controls */}
        <div className="hh__controls">
          <div className="hh__dots" role="tablist" aria-label="Slides">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Slide ${i + 1}: ${s.label}`}
                className={`hh__dot${i === active ? " is-active" : ""}`}
                onClick={() => goTo(i)}
              >
                {i === active && (
                  <span
                    className="hh__dot-fill"
                    style={{ width: `${progress}%` }}
                    aria-hidden="true"
                  />
                )}
              </button>
            ))}
          </div>

          <span className="hh__count" aria-live="polite">
            {String(active + 1).padStart(2, "0")}&thinsp;/&thinsp;
            {String(slides.length).padStart(2, "0")}
            &ensp;{slides[active].label}
          </span>

          <div className="hh__arrows">
            <button
              type="button"
              className="hh__arrow"
              onClick={() => goTo((active - 1 + slides.length) % slides.length)}
              aria-label="Previous"
            >
              <ChevronLeft size={17} strokeWidth={1.8} />
            </button>
            <button
              type="button"
              className="hh__arrow"
              onClick={() => goTo((active + 1) % slides.length)}
              aria-label="Next"
            >
              <ChevronRight size={17} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
