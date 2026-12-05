import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/site-header";
import BookPropertyVisitForm from "@/components/book-property-visit-form";

export const metadata: Metadata = {
  title: "Properties Archive | Redefine Realtors",
  description:
    "Explore residential and commercial properties from Redefine Realtors, including The Elite, Purvanchal Royal Atlantis, Eldeco, Omaxe and Sahu Pearl.",
};

const properties = [
  {
    title: "The Elite by Rohit Group",
    subtitle: "Gomti Nagar Extension, Lucknow",
    description: "Premium 3 & 4 BHK residences — spacious, low-density tower near Shaheed Path.",
    tag: "Residential · New Launch",
    price: "₹2.85 Cr onwards",
    image: "/images/properties/the-elite.jpg",
    href: "/property/the-elite-by-rohit-group-in-gomti-nagar-extension-lucknow/",
    alt: "The Elite by Rohit Group residential development",
    featured: true,
  },
  {
    title: "Purvanchal Royal Atlantis",
    subtitle: "CG City, Gomti Nagar Extension",
    description: "Spacious 5 BHK residences in a landmark development.",
    tag: "Residential · Premium",
    price: "On request",
    image: "/images/properties/purvanchal-royal-atlantis.jpg",
    href: "/property/purvanchal-royal-atlantis-phase-1-lucknow/",
    alt: "Purvanchal Royal Atlantis Phase 1 development",
    featured: false,
  },
  {
    title: "Eldeco Echoes of Eden",
    subtitle: "Sector 22D, Yamuna Expressway",
    description: "Premium 3 BHK residences with central greens and clubhouse.",
    tag: "Residential",
    price: "₹10,999/sq.ft.",
    image: "/images/properties/eldeco-yamuna.jpg",
    href: "/property/eldeco/",
    alt: "Eldeco Echoes of Eden residential development",
    featured: false,
  },
  {
    title: "Omaxe Centre Point",
    subtitle: "Vibhuti Khand, Gomti Nagar",
    description: "Retail, food court, hospitality and office spaces.",
    tag: "Commercial",
    price: "₹18,500 – ₹40,000/sq.ft.",
    image: "/images/properties/omaxe.jpg",
    href: "/property/omaxe/",
    alt: "Omaxe Centre Point commercial tower",
    featured: false,
  },
  {
    title: "Sahu City Pearl",
    subtitle: "Main Sultanpur Road, Lucknow",
    description: "Thoughtfully planned 2 & 3 BHK apartments in Sahu City Phase 2.",
    tag: "Residential · Ready",
    price: "₹63 L onwards",
    image: "/images/properties/sahu-pearl.webp",
    href: "/property/sahu-pearl/",
    alt: "Sahu City Pearl residential development",
    featured: false,
  },
];

export default function PropertiesPage() {
  const [featured, ...rest] = properties;

  return (
    <>
      <SiteHeader />

      <main className="prop-list">
        {/* ---- PAGE HEADER ---- */}
        <div className="prop-list__header">
          <div className="prop-list__header-inner">
            <p className="prop-list__eyebrow">Curated portfolio</p>
            <h1>Our Properties</h1>
            <p className="prop-list__sub">
              A focused selection of residential and commercial opportunities
              across Lucknow &amp; Noida — presented with clarity for buyers
              who want to compare before they visit.
            </p>
          </div>
        </div>

        {/* ---- BODY: cards + sidebar ---- */}
        <div className="prop-list__body">
          <div className="prop-list__cards">
            {/* Featured card */}
            <article className="prop-card prop-card--featured">
              <Link href={featured.href} className="prop-card__img-wrap" aria-label={featured.title}>
                <Image
                  src={featured.image}
                  alt={featured.alt}
                  fill
                  sizes="(max-width:768px) 100vw, 65vw"
                  priority
                  className="prop-card__img"
                />
                <div className="prop-card__overlay" />
                <span className="prop-card__tag">{featured.tag}</span>
              </Link>
              <div className="prop-card__info">
                <div className="prop-card__location">
                  <MapPin size={13} strokeWidth={2} aria-hidden="true" />
                  {featured.subtitle}
                </div>
                <h2 className="prop-card__title">
                  <Link href={featured.href}>{featured.title}</Link>
                </h2>
                <p className="prop-card__desc">{featured.description}</p>
                <div className="prop-card__footer">
                  <span className="prop-card__price">{featured.price}</span>
                  <Link href={featured.href} className="prop-card__cta">
                    View Details
                    <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>

            {/* Grid cards */}
            <div className="prop-card-grid">
              {rest.map((p, i) => (
                <article className="prop-card prop-card--grid" key={p.href}>
                  <Link href={p.href} className="prop-card__img-wrap" aria-label={p.title}>
                    <Image
                      src={p.image}
                      alt={p.alt}
                      fill
                      sizes="(max-width:600px) 100vw, (max-width:1100px) 50vw, 400px"
                      priority={i < 2}
                      className="prop-card__img"
                    />
                    <div className="prop-card__overlay" />
                    <span className="prop-card__tag">{p.tag}</span>
                  </Link>
                  <div className="prop-card__info">
                    <div className="prop-card__location">
                      <MapPin size={12} strokeWidth={2} aria-hidden="true" />
                      {p.subtitle}
                    </div>
                    <h2 className="prop-card__title">
                      <Link href={p.href}>{p.title}</Link>
                    </h2>
                    <p className="prop-card__desc">{p.description}</p>
                    <div className="prop-card__footer">
                      <span className="prop-card__price">{p.price}</span>
                      <Link href={p.href} className="prop-card__cta">
                        View
                        <ArrowUpRight size={13} strokeWidth={2.2} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Sidebar with booking form */}
          <aside className="prop-list__sidebar" aria-labelledby="booking-title">
            <BookPropertyVisitForm />
          </aside>
        </div>
      </main>

      <footer className="inner-footer">
        <div className="container inner-footer-row">
          <Link className="brand" href="/">
            <span className="brand-copy">
              <strong>REDEFINE</strong>
              <span>R E A L T O R S</span>
            </span>
          </Link>
          <div className="inner-footer-links">
            <Link href="/about-us/">About Us</Link>
            <Link href="/properties/">Properties</Link>
            <Link href="/blogs/">Blogs</Link>
            <Link href="/contact/">Contact Us</Link>
          </div>
          <a href="tel:+919335167888">+91 93351 67888</a>
        </div>
        <div className="container inner-footer-bottom">
          © 2026 Redefine Realtors. All rights reserved.
        </div>
      </footer>
    </>
  );
}
