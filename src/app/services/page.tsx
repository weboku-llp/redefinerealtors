import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Handshake,
  Home,
  LineChart,
  Phone,
} from "lucide-react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Residential and commercial property consultancy, buy & sell assistance, investment and leasing guidance from Redefine Realtors in Lucknow and Noida.",
};

const serviceIcons = [Home, Building2, Handshake, LineChart];

const trust = [
  { label: "RERA Registered", value: "UPRERAAGT14935" },
  { label: "GST Compliant", value: "09AJUPG9618D2ZR" },
  { label: "Experience", value: "30+ Years Combined" },
  { label: "Portfolio Range", value: "₹40L – ₹2.5 Cr" },
];

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />

      <main className="svc-page">
        {/* ── HERO ─────────────────────────────────────── */}
        <section className="svc-hero" data-reveal="fade-up" data-reveal-delay="80">
          <div className="svc-shell svc-hero__inner">
            <div className="svc-hero__copy">
              <p className="svc-eyebrow">Our services</p>
              <h1>
                Clear guidance for every
                <em> property path</em>
              </h1>
              <p className="svc-hero__lead">
                Whether you are buying your first home, leasing a workspace or
                building an investment portfolio — our consultancy is shaped
                around your brief, not ours.
              </p>
              <div className="svc-hero__actions">
                <Link href="/contact/" className="svc-btn svc-btn--solid">
                  Talk to our team
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <Link href="/properties/" className="svc-btn svc-btn--line">
                  View properties
                </Link>
              </div>
            </div>

            <div className="svc-hero__visual">
              <div
                className="svc-hero__photo"
                style={{ backgroundImage: "url('/images/properties/the-elite-hero.jpg')" }}
                role="img"
                aria-label="Premium real estate in Lucknow"
              />
              <div className="svc-hero__badge">
                <BadgeCheck size={18} aria-hidden="true" />
                <span>RERA Registered · UPRERAAGT14935</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── TRUST STRIP ──────────────────────────────── */}
        <div className="svc-trust" data-reveal="clip-x">
          <div className="svc-shell svc-trust__inner">
            {trust.map((item) => (
              <div key={item.label} className="svc-trust__item">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── SERVICE CARDS ─────────────────────────────── */}
        <section className="svc-list" aria-labelledby="svc-list-heading">
          <div className="svc-shell">
            <div className="svc-list__head" data-reveal="fade-up">
              <p className="svc-eyebrow">What we do</p>
              <h2 id="svc-list-heading">
                Four ways we can
                <em> help you</em>
              </h2>
            </div>

            <div className="svc-cards" data-reveal="stagger-up">
              {services.map((service, i) => {
                const Icon = serviceIcons[i] ?? Home;
                return (
                  <article key={service.slug} className="svc-card">
                    <div
                      className="svc-card__photo"
                      style={{ backgroundImage: `url("${service.image}")` }}
                      aria-hidden="true"
                    />
                    <div className="svc-card__shade" aria-hidden="true" />
                    <div className="svc-card__body">
                      <div className="svc-card__top">
                        <span className="svc-card__icon" aria-hidden="true">
                          <Icon size={22} strokeWidth={1.5} />
                        </span>
                        <span className="svc-card__num">{service.number}</span>
                      </div>
                      <h3>{service.title}</h3>
                      <p className="svc-card__tag">{service.tagline}</p>
                      <p className="svc-card__summary">{service.summary}</p>
                      <Link
                        href={`/services/${service.slug}/`}
                        className="svc-card__cta"
                        aria-label={`Learn about ${service.title}`}
                      >
                        <span>Learn more</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── HOW WE WORK ──────────────────────────────── */}
        <section className="svc-how">
          <div className="svc-shell">
            <div className="svc-how__head" data-reveal="fade-up">
              <p className="svc-eyebrow">Our approach</p>
              <h2>What working with us looks like</h2>
              <p>
                Every engagement follows a simple sequence — no surprises,
                no pressure, no wasted site visits.
              </p>
            </div>
            <ol className="svc-how__steps" data-reveal="stagger-left">
              {[
                {
                  n: "01",
                  t: "You share your brief",
                  d: "Budget, location preference, timeline and purpose. 15 minutes is enough to start.",
                },
                {
                  n: "02",
                  t: "We build a shortlist",
                  d: "3–6 options matched to your brief. No exhaustive listings, only relevant ones.",
                },
                {
                  n: "03",
                  t: "Site visits & comparison",
                  d: "We accompany you, brief you on each option and flag what to watch out for.",
                },
                {
                  n: "04",
                  t: "Decision & close",
                  d: "We negotiate on your behalf and coordinate all documentation through to completion.",
                },
              ].map((step) => (
                <li key={step.n}>
                  <span className="svc-how__num">{step.n}</span>
                  <div>
                    <strong>{step.t}</strong>
                    <p>{step.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── CTA BANNER ───────────────────────────────── */}
        <section className="svc-cta" data-reveal="tilt-in">
          <div className="svc-shell svc-cta__inner">
            <div className="svc-cta__copy">
              <p className="svc-eyebrow svc-eyebrow--light">Next step</p>
              <h2>Tell us what you are looking for</h2>
              <p>
                Share your requirement and we will respond with a focused
                shortlist — no cold calls, no pressure.
              </p>
            </div>
            <div className="svc-cta__actions">
              <Link href="/contact/" className="svc-btn svc-btn--gold">
                Start a conversation
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <a href="tel:+919335167888" className="svc-btn svc-btn--ghost-light">
                <Phone size={15} aria-hidden="true" />
                +91 93351 67888
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
