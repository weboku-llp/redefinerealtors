"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const HOLD_MS = 1100;

export default function CinematicPreloader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    setVisible(true);
    setExiting(false);

    document.documentElement.classList.add("rr-preloader-active");
    document.body.classList.add("rr-preloader-active");

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, HOLD_MS - 280);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
      setExiting(false);
      document.documentElement.classList.remove("rr-preloader-active");
      document.body.classList.remove("rr-preloader-active");
    }, HOLD_MS);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
      document.documentElement.classList.remove("rr-preloader-active");
      document.body.classList.remove("rr-preloader-active");
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <div
      className={`rr-preloader rr-preloader--brand${exiting ? " is-exiting" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Redefine Realtors"
    >
      <div className="rr-preloader__veil" aria-hidden="true" />
      <div className="rr-preloader__frame" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="rr-preloader__content">
        <div className="rr-preloader__mark" aria-hidden="true">
          <img
            src="/images/branding/redefine-logo.svg"
            alt=""
            width={92}
            height={104}
          />
        </div>

        <p className="rr-preloader__eyebrow">Lucknow · Noida</p>
        <h1 className="rr-preloader__title">
          <span>REDEFINE</span>
          <span>REALTORS</span>
        </h1>
        <p className="rr-preloader__tagline">
          Finding place with clarity and care.
        </p>

        <div className="rr-preloader__progress" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}
