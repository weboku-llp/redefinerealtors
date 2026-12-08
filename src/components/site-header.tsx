"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  ChevronDown,
  ChevronLeft,
  Home,
  Landmark,
  LineChart,
  Mail,
  Newspaper,
  Phone,
  type LucideIcon,
  Wallet,
} from "lucide-react";

type MegaKey = "services" | "properties" | null;

const serviceLinks: {
  label: string;
  href: string;
  text: string;
  icon: LucideIcon;
}[] = [
  {
    label: "Residential consultancy",
    href: "/services/residential-consultancy/",
    text: "Homes based on budget, lifestyle and preferred locations",
    icon: Home,
  },
  {
    label: "Commercial consultancy",
    href: "/services/commercial-consultancy/",
    text: "Options suited to business needs and investment goals",
    icon: Building2,
  },
  {
    label: "Buy & sell assistance",
    href: "/services/buy-sell-assistance/",
    text: "Focused buying and selling support with clear coordination",
    icon: Wallet,
  },
  {
    label: "Investment & leasing",
    href: "/services/investment-leasing/",
    text: "Investment consulting plus leasing and rental guidance",
    icon: LineChart,
  },
];

const propertyLinks = [
  {
    title: "The Elite by Rohit Group",
    location: "Gomti Nagar Extension, Lucknow",
    meta: "3 & 4 BHK",
    image: "/images/properties/the-elite.jpg",
    href: "/property/the-elite-by-rohit-group-in-gomti-nagar-extension-lucknow/",
  },
  {
    title: "Purvanchal Royal Atlantis",
    location: "CG City, Lucknow",
    meta: "5 BHK Luxury",
    image: "/images/properties/purvanchal-royal-atlantis.jpg",
    href: "/property/purvanchal-royal-atlantis-phase-1-lucknow/",
  },
  {
    title: "Eldeco Echoes of Eden",
    location: "Yamuna Expressway",
    meta: "Premium 3 BHK",
    image: "/images/properties/eldeco-yamuna.jpg",
    href: "/property/eldeco/",
  },
  {
    title: "Omaxe Centre Point",
    location: "Gomti Nagar, Lucknow",
    meta: "Commercial",
    image: "/images/properties/omaxe.jpg",
    href: "/property/omaxe/",
  },
];

function navItemClass(isCurrent: boolean) {
  return ["rr-header__nav-item", isCurrent ? "is-current" : ""]
    .filter(Boolean)
    .join(" ");
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<MegaKey>(null);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const servicesMenuId = useId();
  const propertiesMenuId = useId();

  const path = pathname.endsWith("/") && pathname !== "/" ? pathname : `${pathname}/`;
  const isHome = pathname === "/";
  const isAbout = path.startsWith("/about-us/");
  const isServices = path.startsWith("/services/");
  const isBlogs = path.startsWith("/blogs/");
  const isContact = path.startsWith("/contact/");
  const isProperties =
    path.startsWith("/properties/") || path.startsWith("/property/");

  const clearHideTimer = useCallback(() => {
    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  }, []);

  const revealHeader = useCallback(() => {
    setActive(true);
    clearHideTimer();
    if (open || mega) return;
    hideTimer.current = setTimeout(() => setActive(false), 1200);
  }, [clearHideTimer, open, mega]);

  const openMega = (key: MegaKey) => {
    setMega(key);
  };

  const toggleMega = (key: Exclude<MegaKey, null>) => {
    setMega((current) => (current === key ? null : key));
  };

  const maybeOpenMegaOnHover = (key: Exclude<MegaKey, null>) => {
    if (window.matchMedia("(min-width: 901px)").matches) {
      setMega(key);
    }
  };

  const closeMegaOnDesktop = () => {
    if (window.matchMedia("(min-width: 901px)").matches) {
      setMega(null);
    }
  };

  useEffect(() => {
    let ticking = false;
    // Hysteresis: enter and leave at different points so tiny scroll noise
    // near the threshold cannot flicker the scrolled styles.
    const ENTER_Y = 24;
    const LEAVE_Y = 8;

    const updateScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled((was) => {
          if (!was && y > ENTER_Y) return true;
          if (was && y < LEAVE_Y) return false;
          return was;
        });
        ticking = false;
      });
    };

    const activityEvents = [
      "pointermove",
      "pointerdown",
      "scroll",
      "touchstart",
      "keydown",
      "wheel",
    ] as const;

    updateScroll();
    activityEvents.forEach((event) => {
      window.addEventListener(event, revealHeader, { passive: true });
    });
    window.addEventListener("scroll", updateScroll, { passive: true });

    return () => {
      activityEvents.forEach((event) => {
        window.removeEventListener(event, revealHeader);
      });
      window.removeEventListener("scroll", updateScroll);
      clearHideTimer();
    };
  }, [revealHeader, clearHideTimer]);

  useEffect(() => {
    setMega(null);
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open || mega) {
      setActive(true);
      clearHideTimer();
    }
  }, [open, mega, clearHideTimer]);

  useEffect(() => {
    // Tapping/clicking anywhere except the menu itself closes everything
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const insideMenu = target?.closest(
        ".rr-header__nav, .rr-header__mega, .rr-header__burger"
      );
      if (!insideMenu) {
        setMega(null);
        setOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMega(null);
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const closeMenus = () => {
    setOpen(false);
    setMega(null);
  };

  const headerClass = [
    "rr-header",
    scrolled ? "is-scrolled" : "",
    active || open || mega ? "is-interactive" : "",
    mega === "services" ? "is-services-open" : "",
    mega === "properties" ? "is-properties-open" : "",
    open ? "is-menu-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header
      ref={headerRef}
      className={headerClass}
      onMouseEnter={() => {
        clearHideTimer();
        setActive(true);
      }}
      onMouseLeave={() => {
        closeMegaOnDesktop();
        if (!open) revealHeader();
      }}
    >
      <div className="rr-header__top">
        <div className="rr-header__top-inner">
          <span>RERA Registered · UPRERAAGT14935</span>
          <div className="rr-header__top-contact">
            <a className="rr-header__top-link" href="tel:+919335167888">
              +91 93351 67888
            </a>
            <span aria-hidden="true">|</span>
            <a className="rr-header__top-link" href="mailto:info@redefinerealtors.com">
              info@redefinerealtors.com
            </a>
          </div>
        </div>
      </div>

      <div className="rr-header__bar">
        <Link className="rr-header__brand" href="/" aria-label="Redefine Realtors home">
          <span className="rr-header__brand-logos">
            <Image
              className="rr-header__brand-logo rr-header__brand-logo--default"
              src="/images/branding/redefine-wordmark.png"
              alt="Redefine Realtors"
              width={300}
              height={128}
              priority
            />
            <Image
              className="rr-header__brand-logo rr-header__brand-logo--scrolled"
              src="/images/branding/redefine-logo-white.svg"
              alt=""
              width={116}
              height={128}
              aria-hidden="true"
              priority
            />
          </span>
        </Link>

        <button
          className="rr-header__burger"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="rr-primary-nav"
          onClick={() => {
            setOpen((value) => !value);
            setMega(null);
          }}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="rr-primary-nav"
          className="rr-header__nav"
          aria-label="Main navigation"
        >
          <div className="rr-header__nav-cluster">
            <Link
              className={navItemClass(isHome)}
              href="/"
              aria-current={isHome ? "page" : undefined}
              onClick={closeMenus}
              onMouseEnter={closeMegaOnDesktop}
            >
              <span className="rr-header__nav-icon">
                <Home size={14} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span>Home</span>
            </Link>
            <Link
              className={navItemClass(isAbout)}
              href="/about-us/"
              aria-current={isAbout ? "page" : undefined}
              onClick={closeMenus}
              onMouseEnter={closeMegaOnDesktop}
            >
              <span className="rr-header__nav-icon">
                <Landmark size={14} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span>About</span>
            </Link>

            <div
              className={`rr-header__mega-wrap ${navItemClass(isServices)}`}
              onMouseEnter={() => maybeOpenMegaOnHover("services")}
            >
              <Link
                className="rr-header__mega-link"
                href="/services/"
                aria-current={isServices ? "page" : undefined}
                onClick={closeMenus}
              >
                <span className="rr-header__nav-icon">
                  <BriefcaseBusiness size={14} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span>Services</span>
              </Link>
              <button
                type="button"
                className="rr-header__mega-btn rr-header__mega-btn--chevron"
                aria-label="Open services menu"
                aria-expanded={mega === "services"}
                aria-controls={servicesMenuId}
                onClick={() => toggleMega("services")}
              >
                <ChevronDown
                  className="rr-header__chevron"
                  size={13}
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </button>
            </div>

            <button
              type="button"
              className={`rr-header__mega-btn ${navItemClass(isProperties)}`}
              aria-expanded={mega === "properties"}
              aria-controls={propertiesMenuId}
              aria-current={isProperties ? "page" : undefined}
              onClick={() => toggleMega("properties")}
              onMouseEnter={() => maybeOpenMegaOnHover("properties")}
            >
              <span className="rr-header__nav-icon">
                <Building2 size={14} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span>Properties</span>
              <ChevronDown
                className="rr-header__chevron"
                size={13}
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </button>

            <Link
              className={navItemClass(isBlogs)}
              href="/blogs/"
              aria-current={isBlogs ? "page" : undefined}
              onClick={closeMenus}
              onMouseEnter={closeMegaOnDesktop}
            >
              <span className="rr-header__nav-icon">
                <Newspaper size={14} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span>Blogs</span>
            </Link>
            <Link
              className={navItemClass(isContact)}
              href="/contact/"
              aria-current={isContact ? "page" : undefined}
              onClick={closeMenus}
              onMouseEnter={closeMegaOnDesktop}
            >
              <span className="rr-header__nav-icon">
                <Mail size={14} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span>Contact</span>
            </Link>
          </div>

          <Link
            className="rr-header__cta"
            href="/contact/"
            onClick={closeMenus}
            onMouseEnter={closeMegaOnDesktop}
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            <span className="rr-header__cta-phone">
              <Phone size={15} strokeWidth={2.2} aria-hidden="true" />
              +91 93351 67888
            </span>
          </Link>
        </nav>
      </div>

      <div
        id={servicesMenuId}
        className={`rr-header__mega${mega === "services" ? " is-open" : ""}`}
        aria-hidden={mega !== "services"}
        onMouseEnter={() => openMega("services")}
        onMouseLeave={closeMegaOnDesktop}
      >
        <div className="rr-header__mega-clip">
          <div className="rr-header__mega-inner">
            <div className="rr-header__mega-copy">
              <button
                type="button"
                className="rr-header__mega-back"
                onClick={() => setMega(null)}
                tabIndex={mega === "services" ? 0 : -1}
              >
                <ChevronLeft size={14} strokeWidth={2.2} aria-hidden="true" />
                Menu
              </button>
              <p>Services</p>
              <h2>Clear guidance for every property path</h2>
              <Link
                href="/services/"
                onClick={closeMenus}
                tabIndex={mega === "services" ? 0 : -1}
              >
                View all services <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <ul className="rr-header__mega-list">
              {serviceLinks.map((item, index) => {
                const Icon = item.icon;
                return (
                  <li key={item.label} style={{ ["--mega-i" as string]: index }}>
                    <Link
                      href={item.href}
                      onClick={closeMenus}
                      tabIndex={mega === "services" ? 0 : -1}
                    >
                      <span className="rr-header__mega-list-icon" aria-hidden="true">
                        <Icon size={18} strokeWidth={1.7} />
                      </span>
                      <strong>{item.label}</strong>
                      <span>{item.text}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <div
        id={propertiesMenuId}
        className={`rr-header__mega rr-header__mega--properties${
          mega === "properties" ? " is-open" : ""
        }`}
        aria-hidden={mega !== "properties"}
        onMouseEnter={() => openMega("properties")}
        onMouseLeave={closeMegaOnDesktop}
      >
        <div className="rr-header__mega-clip">
          <div className="rr-header__mega-inner">
            <div className="rr-header__mega-copy">
              <button
                type="button"
                className="rr-header__mega-back"
                onClick={() => setMega(null)}
                tabIndex={mega === "properties" ? 0 : -1}
              >
                <ChevronLeft size={14} strokeWidth={2.2} aria-hidden="true" />
                Menu
              </button>
              <p>Properties</p>
              <h2>Curated homes and commercial spaces</h2>
              <Link
                className="rr-header__mega-cta"
                href="/properties/"
                onClick={closeMenus}
                tabIndex={mega === "properties" ? 0 : -1}
              >
                View all properties <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <ul className="rr-header__property-grid">
              {propertyLinks.map((item, index) => (
                <li key={item.href} style={{ ["--mega-i" as string]: index }}>
                  <Link
                    href={item.href}
                    onClick={closeMenus}
                    tabIndex={mega === "properties" ? 0 : -1}
                  >
                    <span
                      className="rr-header__property-media"
                      style={{ backgroundImage: `url("${item.image}")` }}
                      aria-hidden="true"
                    />
                    <span className="rr-header__property-meta">{item.meta}</span>
                    <strong>{item.title}</strong>
                    <span>{item.location}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
