import type { Metadata } from "next";
import Link from "next/link";
import {
  BadgeCheck,
  Building2,
  FileCheck2,
  MapPinned,
  Users,
} from "lucide-react";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "About Us | Redefine Realtors",
  description:
    "Learn about Redefine Realtors, our mission, services and commitment to real estate clients in Lucknow and Noida.",
};

const reasons = [
  {
    number: "01",
    title: "RERA Registered & Compliant",
    Icon: BadgeCheck,
    text: (
      <>
        Your trust is our foundation. As a{" "}
        <strong>RERA registered agent (UPRERAAGT14935)</strong>, we follow the
        standards of professionalism and accountability set by UP RERA (
        <a href="https://www.up-rera.in/" target="_blank" rel="noreferrer">
          www.up-rera.in
        </a>
        ).
      </>
    ),
  },
  {
    number: "02",
    title: "GST Registered Business",
    Icon: FileCheck2,
    text: (
      <>
        We operate as a fully compliant entity
        (GSTIN: 09AJUPG9618D2ZR), so every engagement stays clear, official and
        professionally documented.
      </>
    ),
  },
  {
    number: "03",
    title: "Deep Regional Expertise",
    Icon: MapPinned,
    text: (
      <>
        Our focus is <strong>Lucknow, Noida and key regions across Eastern
        Uttar Pradesh</strong> — local market knowledge that helps you compare
        value, location and long-term suitability.
      </>
    ),
  },
  {
    number: "04",
    title: "Client-Centric Approach",
    Icon: Users,
    text: (
      <>
        From first-time buyers to seasoned investors, we listen first. Our work
        is built around personalised guidance, negotiation support and
        end-to-end clarity.
      </>
    ),
  },
  {
    number: "05",
    title: "Curated Property Portfolio",
    Icon: Building2,
    text: (
      <>
        We work with a selective range of quality properties, typically between{" "}
        <strong>₹40 lakhs to ₹2.5 Crore</strong>, chosen for substance rather
        than volume.
      </>
    ),
  },
];

const services = [
  {
    title: "Residential Real Estate",
    text: "Apartments, villas and plots matched to lifestyle, budget and location priorities.",
    href: "/properties/",
  },
  {
    title: "Commercial Real Estate",
    text: "Retail, office and mixed-use opportunities for business growth and investment.",
    href: "/properties/",
  },
  {
    title: "Property Leasing",
    text: "Support for landlords and tenants across residential and commercial leasing.",
    href: "/contact/",
  },
  {
    title: "Investment Consulting",
    text: "Clear comparison of projects, costs and considerations before you commit.",
    href: "/contact/",
  },
];

const promises = [
  ["Transparency", "No hidden charges, no false promises"],
  ["Expertise", "Deep market knowledge and practical guidance"],
  ["Quality", "Carefully vetted properties that fit your brief"],
  ["Support", "Assistance from first enquiry to possession"],
];

const projects = [
  {
    name: "The Elite by Rohit Group",
    href: "/property/the-elite-by-rohit-group-in-gomti-nagar-extension-lucknow/",
  },
  {
    name: "Purvanchal Royal Atlantis Phase 1",
    href: "/property/purvanchal-royal-atlantis-phase-1-lucknow/",
  },
  {
    name: "Eldeco Yamuna Expressway",
    href: "/property/eldeco/",
  },
  {
    name: "Omaxe Lucknow",
    href: "/property/omaxe/",
  },
  {
    name: "Sahu Pearl",
    href: "/property/sahu-pearl/",
  },
];

export default function AboutUsPage() {
  return (
    <>
      <SiteHeader />

      <main className="about-page">
        <section
          className="about-page__hero"
          aria-labelledby="about-hero-heading"
          data-reveal="fade-up"
          data-reveal-delay="80"
        >
          <div className="about-page__hero-shell">
            <div className="about-page__hero-copy-block">
              <p className="about-page__eyebrow about-page__eyebrow--dark">
                Redefine Realtors
              </p>
              <h1 id="about-hero-heading">About Redefine Realtors</h1>
              <p className="about-page__hero-lead">
                We don&apos;t just find properties.
                <em> We find possibilities.</em>
              </p>
              <p className="about-page__hero-copy">
                A RERA-registered advisory for buyers, sellers and investors
                across Lucknow and Noida — guided by clarity, local expertise
                and careful recommendation.
              </p>
              <div className="about-page__hero-actions">
                <Link
                  href="/properties/"
                  className="about-page__btn about-page__btn--solid"
                >
                  View properties
                </Link>
                <Link
                  href="/contact/"
                  className="about-page__btn about-page__btn--outline"
                >
                  Talk to us
                </Link>
              </div>
              <ul className="about-page__hero-meta">
                <li>
                  <strong>UPRERAAGT14935</strong>
                  <span>UP RERA registered</span>
                </li>
                <li>
                  <strong>30+</strong>
                  <span>Years combined experience</span>
                </li>
                <li>
                  <strong>₹40L–₹2.5Cr</strong>
                  <span>Focused portfolio range</span>
                </li>
              </ul>
            </div>

            <div className="about-page__hero-visual">
              <div
                className="about-page__hero-photo"
                style={{
                  backgroundImage: "url('/images/gallery/property-4.jpg')",
                }}
                role="img"
                aria-label="Premium residence lifestyle associated with Redefine Realtors"
              />
              <div className="about-page__hero-note">
                <span>Lucknow · Noida</span>
                <strong>Trusted real estate consultancy</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="about-page__mission">
          <div className="about-page__shell about-page__mission-grid">
            <div className="about-page__mission-copy" data-reveal="fade-up">
              <p className="about-page__eyebrow about-page__eyebrow--dark">
                Mission &amp; Vision
              </p>
              <h2>
                Built for confident
                <em> property decisions.</em>
              </h2>
              <p>
                Buying, selling or leasing a home is more than a transaction —
                it is a pivotal life decision. As a RERA registered real estate
                agent in Lucknow and Noida, we make that journey transparent,
                seamless and personal.
              </p>
              <p>
                Founded on integrity and careful guidance, Redefine Realtors
                has grown into a trusted advisor across the dynamic markets of
                Lucknow and Noida.
              </p>
            </div>

            <div className="about-page__mission-panels" data-reveal="stagger-up">
              <article>
                <span>Mission</span>
                <p>
                  To redefine the real estate experience with personalised,
                  transparent and professional support that helps clients decide
                  with confidence.
                </p>
              </article>
              <article>
                <span>Vision</span>
                <p>
                  To be among the most trusted real estate agencies in Uttar
                  Pradesh — known for client care, market expertise and lasting
                  relationships.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="about-page__reasons">
          <div className="about-page__shell">
            <div className="about-page__section-head" data-reveal="fade-up">
              <p className="about-page__eyebrow about-page__eyebrow--dark">
                Why choose us
              </p>
              <h2>What sets Redefine Realtors apart</h2>
              <p>
                Practical credentials, local focus and a curated approach —
                without noise or overselling.
              </p>
            </div>

            <div className="about-page__reason-board" data-reveal="stagger-scale">
              {reasons.map((item, index) => {
                const Icon = item.Icon;
                return (
                  <article
                    key={item.title}
                    className={
                      index === 0
                        ? "about-page__reason-card about-page__reason-card--lead"
                        : "about-page__reason-card"
                    }
                  >
                    <div className="about-page__reason-top">
                      <span className="about-page__reason-num">
                        {item.number}
                      </span>
                      <span className="about-page__reason-icon" aria-hidden="true">
                        <Icon strokeWidth={1.5} />
                      </span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="about-page__services">
          <div className="about-page__shell about-page__services-grid">
            <div className="about-page__services-intro" data-reveal="fade-left">
              <p className="about-page__eyebrow">Our services</p>
              <h2>Guidance across every property path</h2>
              <p>
                Whether you are buying your first home, leasing a workspace or
                evaluating an investment, we stay with you through the
                comparison, documentation and next steps.
              </p>
              <Link href="/contact/" className="about-page__text-link">
                Start a conversation <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <div className="about-page__service-list" data-reveal="stagger-up">
              {services.map((service, index) => (
                <Link
                  key={service.title}
                  href={service.href}
                  className="about-page__service-item"
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                  </div>
                  <em aria-hidden="true">→</em>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="about-page__promise">
          <div className="about-page__shell">
            <div
              className="about-page__section-head about-page__section-head--light"
              data-reveal="fade-up"
            >
              <p className="about-page__eyebrow">Our promise</p>
              <h2>What you can expect from us</h2>
            </div>
            <div className="about-page__promise-grid" data-reveal="stagger-up">
              {promises.map(([title, text]) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-page__connect">
          <div
            className="about-page__connect-media"
            style={{
              backgroundImage: "url('/images/gallery/property-4.jpg')",
            }}
            aria-hidden="true"
          />
          <div className="about-page__connect-shade" aria-hidden="true" />
          <div className="about-page__shell about-page__connect-inner">
            <div data-reveal="fade-left">
              <p className="about-page__eyebrow">Connect with us</p>
              <h2>Ready to begin your property journey?</h2>
              <p>
                Reach Redefine Realtors for project guidance, site visits and
                clear next steps across Lucknow and Noida.
              </p>
            </div>

            <div className="about-page__connect-details" data-reveal="fade-right" data-reveal-delay="120">
              <a href="tel:+919335167888">
                <span>Phone / WhatsApp</span>
                <strong>+91 93351 67888</strong>
              </a>
              <a href="mailto:info@redefinerealtors.com">
                <span>Email</span>
                <strong>info@redefinerealtors.com</strong>
              </a>
              <div>
                <span>Office</span>
                <strong>
                  D-6/860, Sector 6, Gomti Nagar Extension, Beside HDFC Bank,
                  Lucknow, Uttar Pradesh 226010
                </strong>
              </div>
              <Link href="/contact/" className="about-page__btn about-page__btn--light">
                Contact us
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="about-page__footer">
        <div className="about-page__shell about-page__footer-grid">
          <Link href="/" className="about-page__footer-brand">
            <img
              src="/images/branding/redefine-logo.svg"
              alt="Redefine Realtors"
            />
            <span>REDEFINE REALTORS</span>
          </Link>

          <div>
            <h2>Projects</h2>
            <ul>
              {projects.map((project) => (
                <li key={project.name}>
                  <Link href={project.href}>{project.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2>Quick Links</h2>
            <ul>
              <li>
                <Link href="/about-us/">About Us</Link>
              </li>
              <li>
                <Link href="/blogs/">Blogs</Link>
              </li>
              <li>
                <Link href="/contact/">Contact Us</Link>
              </li>
              <li>
                <a href="https://redefinerealtors.com/privacy-policy/">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="https://redefinerealtors.com/terms-conditions/">
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="about-page__shell about-page__footer-bottom">
          <span>© 2026 Redefine Realtors. All rights reserved.</span>
        </div>
      </footer>
    </>
  );
}
