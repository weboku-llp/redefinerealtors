"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  AlignLeft,
  ArrowUpRight,
  BadgeCheck,
  Camera,
  Clapperboard,
  FileText,
  HelpCircle,
  Images,
  LayoutGrid,
  Map,
  Phone,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { PropertyData } from "@/data/property-data";
import TheEliteMedia from "@/components/the-elite-media";
import TheEliteVideo from "@/components/the-elite-video";

const ELITE_SLUG = "the-elite-by-rohit-group-in-gomti-nagar-extension-lucknow";

type Tab = {
  id: string;
  label: string;
  icon: React.ElementType;
};

function buildTabs(slug: string): Tab[] {
  const base: Tab[] = [
    { id: "overview",   label: "Overview",       icon: AlignLeft  },
    { id: "highlights", label: "Highlights",     icon: LayoutGrid },
    { id: "specs",      label: "Specifications", icon: Map        },
    { id: "images",     label: "View Property",  icon: Images     },
    { id: "details",    label: "Full Details",   icon: FileText   },
  ];
  if (slug === ELITE_SLUG) {
    base.push({ id: "floorplan", label: "Floor Plan & Video", icon: Map });
  }
  base.push(
    { id: "faq",     label: "FAQ",     icon: HelpCircle },
    { id: "contact", label: "Contact", icon: Phone      }
  );
  return base;
}

/* ---- Gallery image map ---- */
type GalleryImage = { src: string; caption?: string };

const GALLERY: Record<string, GalleryImage[]> = {
  "the-elite-by-rohit-group-in-gomti-nagar-extension-lucknow": [
    { src: "/images/properties/the-elite-hero.jpg", caption: "The Elite — exterior" },
    { src: "/images/properties/the-elite.jpg",      caption: "The Elite — development view" },
    { src: "/images/properties/the-elite/lower-ground-floor.jpg", caption: "Lower Ground Floor Plan" },
    { src: "/images/properties/the-elite/second-floor.jpg",       caption: "Second Floor Plan" },
    { src: "/images/properties/the-elite/third-floor.jpg",        caption: "Third Floor Plan" },
    { src: "/images/gallery/property-9.jpg",  caption: "Premium residences" },
    { src: "/images/gallery/property-10.jpg", caption: "Modern interiors" },
    { src: "/images/gallery/property-7.jpg",  caption: "Development view" },
  ],
  "purvanchal-royal-atlantis-phase-1-lucknow": [
    { src: "/images/properties/purvanchal/photo-01.jpeg", caption: "Purvanchal Royal Atlantis" },
    { src: "/images/properties/purvanchal/photo-02.jpeg", caption: "Project view" },
    { src: "/images/properties/purvanchal/photo-03.jpeg", caption: "Amenity area" },
    { src: "/images/properties/purvanchal/photo-04.jpeg", caption: "Swimming pool" },
    { src: "/images/properties/purvanchal/photo-05.jpeg", caption: "Recreation zone" },
    { src: "/images/properties/purvanchal/photo-06.jpeg", caption: "Landscaping" },
    { src: "/images/properties/purvanchal/photo-07.jpeg", caption: "Tower exterior" },
    { src: "/images/properties/purvanchal/photo-08.jpeg", caption: "Entrance area" },
    { src: "/images/properties/purvanchal/photo-09.jpeg", caption: "Residential floors" },
    { src: "/images/properties/purvanchal/photo-10.jpeg", caption: "Overview" },
  ],
  eldeco: [
    { src: "/images/properties/eldeco/hero.jpg",             caption: "Eldeco Echoes of Eden" },
    { src: "/images/properties/eldeco-yamuna.jpg",           caption: "Development exterior" },
    { src: "/images/properties/eldeco-hero.jpg",             caption: "Tower view" },
    { src: "/images/properties/eldeco/master-plan.jpg",      caption: "Master plan" },
    { src: "/images/properties/eldeco-master-plan.jpg",      caption: "Site master plan" },
    { src: "/images/properties/eldeco/floor-plan-banner.jpg",caption: "Floor plan overview" },
    { src: "/images/properties/eldeco/floor-plan-1.jpg",     caption: "3 BHK + 2T floor plan" },
    { src: "/images/properties/eldeco/floor-plan-2.jpg",     caption: "3 BHK + 3T floor plan" },
    { src: "/images/properties/eldeco/floor-plan-3.jpg",     caption: "Floor plan — type 3" },
    { src: "/images/properties/eldeco/editorial-visual.png", caption: "Editorial visual" },
  ],
  omaxe: [
    { src: "/images/properties/omaxe/hero.jpg",               caption: "Omaxe Centre Point" },
    { src: "/images/properties/omaxe.jpg",                    caption: "Commercial tower" },
    { src: "/images/properties/omaxe/lower-ground-floor.jpg", caption: "Lower Ground Floor Plan" },
    { src: "/images/properties/omaxe/second-floor-plan.jpg",  caption: "Second Floor Plan" },
    { src: "/images/properties/omaxe/third-floor-plan.jpg",   caption: "Third Floor Plan" },
    { src: "/images/gallery/property-5.jpg",                  caption: "Commercial spaces" },
    { src: "/images/gallery/property-6.jpg",                  caption: "Retail area" },
  ],
  "sahu-pearl": [
    { src: "/images/sahu-pearl/sahu-hero.webp",        caption: "Sahu City Pearl" },
    { src: "/images/properties/sahu-pearl.webp",       caption: "Project overview" },
    { src: "/images/sahu-pearl/interior-1.webp",       caption: "Interior — living room" },
    { src: "/images/sahu-pearl/interior-2.webp",       caption: "Interior — bedroom" },
    { src: "/images/sahu-pearl/interior-3.webp",       caption: "Interior — kitchen" },
    { src: "/images/sahu-pearl/frame.jpg",             caption: "Building view" },
    { src: "/images/sahu-pearl/floor-plan.webp",       caption: "Floor plan" },
    { src: "/images/sahu-pearl/master-plan.webp",      caption: "Master plan" },
    { src: "/images/sahu-pearl/brochure-page-12.webp", caption: "Amenities overview" },
    { src: "/images/sahu-pearl/family.webp",           caption: "Community living" },
  ],
};

/* ---- Property specs data ---- */
type SpecConfig = { name: string; area: string; carpet?: string; balcony?: string; bsp?: string; note?: string };
type SpecData = {
  eyebrow: string;
  title: string;
  description: string;
  facts: { label: string; value: string }[];
  configurations?: SpecConfig[];
  pricing?: { floor: string; rate: string }[];
  pricingNote?: string;
  features?: string[];
};

const SPECS: Record<string, SpecData> = {
  "the-elite-by-rohit-group-in-gomti-nagar-extension-lucknow": {
    eyebrow: "RESIDENCE AT A GLANCE",
    title: "Premium 3 BHK & 4 BHK tower residences",
    description: "Key dimensions and amenity highlights from The Elite project documentation.",
    facts: [
      { label: "Tower", value: "Single premium tower, 100 residences" },
      { label: "3 BHK carpet", value: "1,692.90 sq. ft." },
      { label: "4 BHK carpet", value: "2,282.70 sq. ft." },
      { label: "RERA", value: "UPRERAPRJ831567/12/2025" },
    ],
    configurations: [
      { name: "3 BHK + Store + Servant", area: "2,915 sq. ft. super", carpet: "1,692.90 sq. ft.", balcony: "616.13 sq. ft.", bsp: "₹2,85,67,000" },
      { name: "4 BHK + Store + Servant", area: "3,652 sq. ft. super", carpet: "2,282.70 sq. ft.", balcony: "739.27 sq. ft.", bsp: "₹3,57,89,600" },
    ],
    features: ["Outdoor & indoor gymnasium", "Swimming pool", "Jogging track", "Badminton & basketball courts", "Landscaped leisure spaces"],
  },
  "purvanchal-royal-atlantis-phase-1-lucknow": {
    eyebrow: "RESIDENCE AT A GLANCE",
    title: "Spacious 5 BHK residences",
    description: "Key spatial specifications and lifestyle features from the Purvanchal Royal Atlantis project.",
    facts: [
      { label: "Configuration", value: "5 BHK" },
      { label: "Carpet area", value: "2,995 sq. ft." },
      { label: "Balcony area", value: "663 sq. ft." },
      { label: "Super area", value: "4,825 sq. ft." },
    ],
    features: ["Three-level basement parking", "Club & recreational facilities", "Swimming pool & sports", "Wellness amenities", "EV charging", "Fibre-to-home connectivity"],
  },
  eldeco: {
    eyebrow: "RESIDENCE AT A GLANCE",
    title: "Thoughtfully planned 3 BHK configurations",
    description: "Reference configuration areas for Eldeco Echoes of Eden on the Yamuna Expressway.",
    facts: [
      { label: "Location", value: "Sector 22D, Yamuna Expressway" },
      { label: "Central greens", value: "~3 acres" },
      { label: "Lifts per tower", value: "5 high-speed" },
      { label: "Pool", value: "Half-Olympic swimming pool" },
    ],
    configurations: [
      { name: "3 BHK + 2T", area: "1,550 sq. ft.", note: "Reference configuration area" },
      { name: "3 BHK + 3T", area: "1,850 sq. ft.", note: "Reference configuration area" },
    ],
    features: ["Three-side-open corner residences", "Central landscaped greens", "Clubhouse", "Half-Olympic pool"],
  },
  omaxe: {
    eyebrow: "COMMERCIAL OVERVIEW",
    title: "Floor-wise basic sale price — Omaxe Centre Point",
    description: "Indicative BSP per sq. ft. These are dated source figures, not a current quotation. Confirm pricing with the promoter.",
    facts: [
      { label: "Property type", value: "Commercial" },
      { label: "Location", value: "Vibhuti Khand, Gomti Nagar" },
      { label: "Mix", value: "Retail, offices, hospitality" },
      { label: "Formats", value: "Shops, kiosks, office spaces" },
    ],
    pricing: [
      { floor: "Lower Ground", rate: "₹32,000" },
      { floor: "Ground", rate: "₹40,000" },
      { floor: "First", rate: "₹28,000" },
      { floor: "Second", rate: "₹24,000" },
      { floor: "Third", rate: "₹20,000" },
      { floor: "Fifth–Fourteenth", rate: "₹18,500" },
    ],
    pricingNote: "BSP per sq. ft. from supplied pricing. Taxes and additional charges may apply. Not a live quotation.",
    features: ["Retail spaces & kiosks", "Food court & restaurants", "Hotel suites", "Office spaces"],
  },
  "sahu-pearl": {
    eyebrow: "RESIDENCE AT A GLANCE",
    title: "2 & 3 BHK configurations — Sahu City Pearl",
    description: "Reference areas and prices from the Sahu City Pearl price list effective 15 September 2026.",
    facts: [
      { label: "Location", value: "Main Sultanpur Road, Lucknow" },
      { label: "Phase", value: "Sahu City Phase 2" },
      { label: "RERA", value: "UPRERAPRJ391104/02/2024" },
      { label: "Configurations", value: "2 BHK, 3 BHK + 2T, 3 BHK + 3T" },
    ],
    configurations: [
      { name: "2 BHK", area: "1,175 sq. ft.", carpet: "660.37 sq. ft.", balcony: "98.16 sq. ft.", bsp: "₹66,12,500" },
      { name: "3 BHK + 2T", area: "1,489 sq. ft.", carpet: "867.04 sq. ft.", balcony: "108.72 sq. ft.", bsp: "₹83,39,500" },
      { name: "3 BHK + 3T + Store", area: "1,638 sq. ft.", carpet: "980.49 sq. ft.", balcony: "105.81 sq. ft.", bsp: "₹91,59,000" },
    ],
    pricingNote: "BSP from supplied price list effective 15 September 2026. Confirm latest price, additional charges and availability with the promoter.",
    features: ["Swimming pool & kids pool", "Clubhouse & gymnasium", "Badminton court", "Jogging & cycle tracks", "Senior citizen area"],
  },
};

/* ---- Property video map ---- */
const VIDEOS: Record<string, { src: string; poster?: string; caption: string }[]> = {
  "purvanchal-royal-atlantis-phase-1-lucknow": [
    {
      src: "/images/properties/purvanchal/purvanchal-tour.mp4",
      poster: "/images/properties/purvanchal/photo-01.jpeg",
      caption: "Purvanchal Royal Atlantis — Project Tour",
    },
  ],
};

/* ---- Panel sub-components ---- */

function OverviewPanel({ property }: { property: PropertyData }) {
  return (
    <div className="pt-panel">
      <h2 className="pt-panel__title">{property.fullTitle}</h2>
      <p className="pt-panel__lead">{property.description}</p>

      <dl className="pt-facts">
        <div>
          <dt>Location</dt>
          <dd>{property.location}</dd>
        </div>
        {property.rera && (
          <div>
            <dt>RERA Registration</dt>
            <dd>
              <BadgeCheck
                size={13}
                strokeWidth={2.4}
                aria-hidden="true"
                className="pt-rera-icon"
              />
              {property.rera}
            </dd>
          </div>
        )}
        {property.highlights.slice(0, 4).map((h, i) => (
          <div key={i}>
            <dt>Key Detail {i + 1}</dt>
            <dd>{h}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function HighlightsPanel({ property }: { property: PropertyData }) {
  return (
    <div className="pt-panel">
      <h2 className="pt-panel__title">Project Highlights</h2>
      <p className="pt-panel__sub">
        Key specifications and features from the project documentation.
      </p>
      <ul className="pt-highlights">
        {property.highlights.map((item, i) => (
          <li key={i} className="pt-highlight">
            <span className="pt-highlight__num">{String(i + 1).padStart(2, "0")}</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DetailsPanel({ property }: { property: PropertyData }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="pt-panel">
      <h2 className="pt-panel__title">Detailed Information</h2>
      <p className="pt-panel__sub">
        Full project documentation — click any section to expand.
      </p>
      <div className="pt-accordions">
        {property.sections.map((section, idx) => (
          <div
            key={section.title}
            className={`pt-acc${open === idx ? " is-open" : ""}`}
          >
            <button
              type="button"
              className="pt-acc__head"
              onClick={() => setOpen(open === idx ? null : idx)}
              aria-expanded={open === idx}
            >
              <span className="pt-acc__num">{String(idx + 1).padStart(2, "0")}</span>
              <span className="pt-acc__label">{section.title}</span>
              <span className="pt-acc__arrow" aria-hidden="true">›</span>
            </button>
            {open === idx && (
              <div className="pt-acc__body">
                {section.paragraphs.map((p, pi) => (
                  <p key={pi}>{p}</p>
                ))}
                {section.bullets && (
                  <ul className="pt-bullet">
                    {section.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                )}
                {section.table && (
                  <div className="pt-table-wrap">
                    <table className="pt-table">
                      <thead>
                        <tr>{section.table.headers.map((h) => <th key={h}>{h}</th>)}</tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, ri) => (
                          <tr key={ri}>{row.map((cell, ci) => <td key={ci}>{cell}</td>)}</tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {section.subsections?.map((sub) => (
                  <div key={sub.title} className="pt-subsec">
                    <h3>{sub.title}</h3>
                    {sub.paragraphs.map((p, pi) => <p key={pi}>{p}</p>)}
                    {sub.bullets && (
                      <ul className="pt-bullet">
                        {sub.bullets.map((b) => <li key={b}>{b}</li>)}
                      </ul>
                    )}
                    {sub.table && (
                      <div className="pt-table-wrap">
                        <table className="pt-table">
                          <thead>
                            <tr>{sub.table.headers.map((h) => <th key={h}>{h}</th>)}</tr>
                          </thead>
                          <tbody>
                            {sub.table.rows.map((row, ri) => (
                              <tr key={ri}>{row.map((cell, ci) => <td key={ci}>{cell}</td>)}</tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ImagesPanel({ property }: { property: PropertyData }) {
  const images   = GALLERY[property.slug] ?? [];
  const videos   = VIDEOS[property.slug]  ?? [];
  const total    = images.length;

  const [modalOpen,  setModalOpen]  = useState(false);
  const [modalIdx,   setModalIdx]   = useState(0);
  const [showVideo,  setShowVideo]  = useState(false);

  const openModal = (i: number) => { setModalIdx(i); setModalOpen(true); };
  const closeModal = () => setModalOpen(false);
  const modalPrev  = () => setModalIdx((i) => (i - 1 + total) % total);
  const modalNext  = () => setModalIdx((i) => (i + 1) % total);

  const hasContent = total > 0 || videos.length > 0;
  if (!hasContent) {
    return (
      <div className="pt-panel">
        <h2 className="pt-panel__title">View Property</h2>
        <p className="pt-panel__sub">Gallery coming soon. Contact us for the latest brochure and media.</p>
      </div>
    );
  }

  // Grid slots: featured (index 0) + up to 4 more
  const featured  = images[0];
  const gridRest  = images.slice(1, 5);

  return (
    <div className="pt-vp">
      {/* ── HEADER ── */}
      <div className="pt-vp__head">
        <h2 className="pt-vp__title">View Property</h2>
        {videos.length > 0 && (
          <div className="pt-gtoggle-group">
            <button type="button" className={`pt-gtoggle${!showVideo ? " is-active" : ""}`} onClick={() => setShowVideo(false)}>
              <Camera size={14} strokeWidth={1.8} aria-hidden="true" />
              Photos
            </button>
            <button type="button" className={`pt-gtoggle${showVideo ? " is-active" : ""}`} onClick={() => setShowVideo(true)}>
              <Clapperboard size={14} strokeWidth={1.8} aria-hidden="true" />
              Video
            </button>
          </div>
        )}
      </div>

      {/* ── VIDEO TAB ── */}
      {showVideo && (
        <div className="pt-video-section">
          {videos.map((v, i) => (
            <div key={i} className="pt-video-wrap">
              <video controls poster={v.poster} className="pt-video" preload="metadata">
                <source src={v.src} type="video/mp4" />
              </video>
              <p className="pt-video__caption">{v.caption}</p>
            </div>
          ))}
        </div>
      )}

      {/* ── PHOTO GRID TAB ── */}
      {!showVideo && total > 0 && (
        <div className="pt-vp__grid">
          {/* Featured (left, tall) */}
          {featured && (
            <button
              type="button"
              className="pt-vp__feat"
              style={{ position: "relative" }}
              onClick={() => openModal(0)}
              aria-label={featured.caption ?? "Featured photo"}
            >
              <Image
                src={featured.src}
                alt={featured.caption ?? ""}
                fill
                sizes="(max-width:768px) 100vw, 55vw"
                className="pt-vp__img"
                priority
              />
              <span className="pt-vp__zoom" aria-hidden="true">
                <ArrowUpRight size={16} strokeWidth={2} />
              </span>
            </button>
          )}

          {/* Right side: 2x2 grid */}
          <div className="pt-vp__side">
            {gridRest.map((img, i) => {
              const isLast = i === gridRest.length - 1 && total > 5;
              return (
                <button
                  key={img.src}
                  type="button"
                  className="pt-vp__thumb"
                  style={{ position: "relative" }}
                  onClick={() => openModal(i + 1)}
                  aria-label={img.caption ?? `Photo ${i + 2}`}
                >
                  <Image
                    src={img.src}
                    alt={img.caption ?? ""}
                    fill
                    sizes="(max-width:768px) 50vw, 25vw"
                    className="pt-vp__img"
                  />
                  {isLast && (
                    <span className="pt-vp__more">
                      +{total - 5} more
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* View all button */}
          <button
            type="button"
            className="pt-vp__view-all"
            onClick={() => openModal(0)}
          >
            <Images size={15} strokeWidth={2} aria-hidden="true" />
            View all {total} photos
          </button>
        </div>
      )}

      {/* ── FULLSCREEN MODAL CAROUSEL ── */}
      {modalOpen && (
        <div
          className="pt-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Property photo viewer"
        >
          {/* Close */}
          <button className="pt-modal__close" onClick={closeModal} aria-label="Close">
            <X size={20} strokeWidth={1.8} />
          </button>

          {/* Counter */}
          <div className="pt-modal__counter">
            {modalIdx + 1} / {total}
          </div>

          {/* Main image */}
          <div className="pt-modal__stage" onClick={(e) => e.stopPropagation()}>
            <button className="pt-modal__prev" onClick={modalPrev} aria-label="Previous">
              <ChevronLeft size={26} strokeWidth={1.6} />
            </button>

            <div className="pt-modal__img-wrap" style={{ position: "relative" }}>
              <Image
                key={`modal-${modalIdx}`}
                src={images[modalIdx].src}
                alt={images[modalIdx].caption ?? ""}
                fill
                sizes="100vw"
                className="pt-modal__img"
                quality={90}
                priority
              />
            </div>

            <button className="pt-modal__next" onClick={modalNext} aria-label="Next">
              <ChevronRight size={26} strokeWidth={1.6} />
            </button>
          </div>

          {/* Caption */}
          {images[modalIdx].caption && (
            <p className="pt-modal__caption">{images[modalIdx].caption}</p>
          )}

          {/* Thumbnail filmstrip */}
          <div className="pt-modal__strip">
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                className={`pt-modal__dot${i === modalIdx ? " is-active" : ""}`}
                style={{ position: "relative" }}
                onClick={() => setModalIdx(i)}
                aria-label={img.caption ?? `Photo ${i + 1}`}
              >
                <Image src={img.src} alt="" fill sizes="88px" className="pt-modal__dot-img" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SpecsPanel({ property }: { property: PropertyData }) {
  const spec = SPECS[property.slug];
  if (!spec) {
    return (
      <div className="pt-panel">
        <h2 className="pt-panel__title">Specifications</h2>
        <p className="pt-panel__sub">Detailed specifications are available on request. Please contact us for the latest information.</p>
      </div>
    );
  }
  return (
    <div className="pt-panel">
      <span className="pt-specs__eyebrow">{spec.eyebrow}</span>
      <h2 className="pt-panel__title">{spec.title}</h2>
      <p className="pt-panel__sub">{spec.description}</p>

      {/* Key facts grid */}
      <dl className="pt-facts">
        {spec.facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>

      {/* Configuration cards */}
      {spec.configurations && (
        <div className="pt-configs">
          <h3 className="pt-specs__sub-h">Configuration Comparison</h3>
          <div className="pt-config-grid">
            {spec.configurations.map((c) => (
              <div key={c.name} className="pt-config-card">
                <span className="pt-config-card__name">{c.name}</span>
                <strong className="pt-config-card__area">{c.area}</strong>
                {c.carpet && <p>Carpet: <strong>{c.carpet}</strong></p>}
                {c.balcony && <p>Balcony: <strong>{c.balcony}</strong></p>}
                {c.bsp && <p className="pt-config-card__price">BSP: <strong>{c.bsp}</strong></p>}
                {c.note && <p className="pt-config-card__note">{c.note}</p>}
              </div>
            ))}
          </div>
          {spec.pricingNote && <p className="pt-pricing-note">{spec.pricingNote}</p>}
        </div>
      )}

      {/* Pricing table */}
      {spec.pricing && (
        <div className="pt-configs">
          <h3 className="pt-specs__sub-h">Floor-wise Basic Sale Price</h3>
          <div className="pt-table-wrap">
            <table className="pt-table">
              <thead><tr><th>Floor</th><th>BSP / sq. ft.</th></tr></thead>
              <tbody>
                {spec.pricing.map((r) => (
                  <tr key={r.floor}><td>{r.floor}</td><td>{r.rate}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          {spec.pricingNote && <p className="pt-pricing-note">{spec.pricingNote}</p>}
        </div>
      )}

      {/* Features */}
      {spec.features && (
        <div className="pt-configs">
          <h3 className="pt-specs__sub-h">Key Features &amp; Amenities</h3>
          <ul className="pt-highlights">
            {spec.features.map((f, i) => (
              <li key={i} className="pt-highlight">
                <span className="pt-highlight__num">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function FloorPlanPanel() {
  return (
    <div className="pt-panel">
      <h2 className="pt-panel__title">Floor Plan &amp; Gallery</h2>
      <p className="pt-panel__sub">Browse available floor plans and media.</p>
      <TheEliteMedia />
      <TheEliteVideo />
    </div>
  );
}

function FaqPanel({ property }: { property: PropertyData }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="pt-panel">
      <h2 className="pt-panel__title">Frequently Asked Questions</h2>
      <p className="pt-panel__sub">
        Common questions about {property.title}.
      </p>
      <div className="pt-accordions">
        {property.faqs.map((faq, idx) => (
          <div
            key={idx}
            className={`pt-acc${open === idx ? " is-open" : ""}`}
          >
            <button
              type="button"
              className="pt-acc__head"
              onClick={() => setOpen(open === idx ? null : idx)}
              aria-expanded={open === idx}
            >
              <span className="pt-acc__label">{faq.question}</span>
              <span className="pt-acc__arrow" aria-hidden="true">›</span>
            </button>
            {open === idx && faq.answer && (
              <div className="pt-acc__body">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
      <p className="pt-disclaimer">{property.disclaimer}</p>
    </div>
  );
}

function ContactPanel({ property }: { property: PropertyData }) {
  return (
    <div className="pt-panel pt-panel--contact">
      <span className="pt-contact__eyebrow">Get in Touch</span>
      <h2 className="pt-panel__title">Interested in {property.title}?</h2>
      <p className="pt-panel__lead">
        Connect with Redefine Realtors for current availability, pricing,
        floor plans and site-visit coordination.
      </p>

      <div className="pt-contact__actions">
        <Link href="/contact/" className="pt-contact__primary">
          Enquire About This Property
          <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
        </Link>
        <a href="tel:+919335167888" className="pt-contact__secondary">
          <Phone size={15} strokeWidth={2} aria-hidden="true" />
          +91 93351 67888
        </a>
      </div>

      <div className="pt-contact__meta">
        <span>📍 {property.location}</span>
        {property.rera && <span>✓ RERA: {property.rera}</span>}
      </div>
    </div>
  );
}

/* ---- Main exported tabs component ---- */

export default function PropertyTabs({
  property,
}: {
  property: PropertyData;
}) {
  const tabs = buildTabs(property.slug);
  const [activeTab, setActiveTab] = useState("overview");

  function renderPanel() {
    switch (activeTab) {
      case "overview":   return <OverviewPanel property={property} />;
      case "highlights": return <HighlightsPanel property={property} />;
      case "images":     return <ImagesPanel property={property} />;
      case "specs":      return <SpecsPanel property={property} />;
      case "details":    return <DetailsPanel property={property} />;
      case "floorplan":  return <FloorPlanPanel />;
      case "faq":        return <FaqPanel property={property} />;
      case "contact":    return <ContactPanel property={property} />;
      default:           return null;
    }
  }

  return (
    <div className="pt">
      {/* Left: floating tab buttons */}
      <nav className="pt__nav" aria-label="Property sections">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`pt__btn${activeTab === tab.id ? " is-active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
            aria-current={activeTab === tab.id ? "true" : undefined}
          >
            <span className="pt__btn-icon" aria-hidden="true">
              <tab.icon size={18} strokeWidth={1.8} />
            </span>
            <span className="pt__btn-label">{tab.label}</span>
            <span className="pt__btn-arrow" aria-hidden="true">›</span>
          </button>
        ))}

        {/* Quick enquire in nav */}
        <Link href="/contact/" className="pt__nav-enquire">
          Enquire Now
          <ArrowUpRight size={13} strokeWidth={2.2} aria-hidden="true" />
        </Link>
      </nav>

      {/* Right: content panel */}
      <div className="pt__content" key={activeTab}>
        {renderPanel()}
      </div>
    </div>
  );
}
