"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const HOLD_MS = 1100;
// If a clicked link never results in a route change, drop the overlay.
const NAV_GUARD_MS = 4000;

const normalize = (path: string) => path.replace(/\/+$/, "") || "/";

function setLocked(on: boolean) {
  document.documentElement.classList.toggle("rr-preloader-active", on);
  document.body.classList.toggle("rr-preloader-active", on);
}

export default function CinematicPreloader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [entering, setEntering] = useState(false);

  const holdTimers = useRef<number[]>([]);
  const guardTimer = useRef(0);
  const shown = useRef(false);

  const clearHold = () => {
    holdTimers.current.forEach((t) => window.clearTimeout(t));
    holdTimers.current = [];
  };

  const hide = () => {
    shown.current = false;
    setVisible(false);
    setExiting(false);
    setEntering(false);
    setLocked(false);
  };

  // Route changed (or first load): cover the page before it paints, then hold
  // and fade out. useLayoutEffect avoids a one-frame flash of the new page.
  useLayoutEffect(() => {
    window.clearTimeout(guardTimer.current);
    clearHold();

    if (!shown.current) {
      shown.current = true;
      setEntering(false);
      setVisible(true);
    }
    setExiting(false);
    setLocked(true);

    holdTimers.current = [
      window.setTimeout(() => setExiting(true), HOLD_MS - 280),
      window.setTimeout(hide, HOLD_MS),
    ];

    return () => {
      clearHold();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Cover the old page the moment an internal link is clicked, so the switch
  // to the next page is a fade instead of a jump.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      // next/link calls preventDefault for client navigations, so don't
      // bail on defaultPrevented; the guard timer covers links that go nowhere.
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as Element | null)?.closest?.("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (normalize(url.pathname) === normalize(window.location.pathname)) return;

      clearHold();
      window.clearTimeout(guardTimer.current);
      shown.current = true;
      setExiting(false);
      setEntering(true);
      setVisible(true);
      setLocked(true);
      guardTimer.current = window.setTimeout(hide, NAV_GUARD_MS);
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      window.clearTimeout(guardTimer.current);
      setLocked(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`rr-preloader rr-preloader--brand${entering ? " is-entering" : ""}${exiting ? " is-exiting" : ""}`}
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
