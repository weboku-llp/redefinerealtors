import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  ChevronRight,
  ClipboardList,
  Clock,
  Eye,
  FileCheck2,
  FileText,
  Handshake,
  Home,
  Key,
  LineChart,
  MapPin,
  Phone,
  PiggyBank,
  Search,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { getServiceBySlug, services } from "@/data/services";
import { properties } from "@/data/property-data";

type PageProps = { params: Promise<{ slug: string }> };

export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.summary,
    openGraph: {
      title: service.title,
      description: service.summary,
      images: [service.image],
    },
  };
}

/* Map icon string → Lucide component */
const ICON_MAP: Record<string, LucideIcon> = {
  home: Home,
  "map-pin": MapPin,
  "eye-off": Eye,
  "file-text": FileText,
  "building-2": Building2,
  "trending-up": TrendingUp,
  search: Search,
  "shield-check": ShieldCheck,
  "clipboard-list": ClipboardList,
  handshake: Handshake,
  "file-check-2": FileCheck2,
  clock: Clock,
  "line-chart": LineChart,
  key: Key,
  "piggy-bank": PiggyBank,
  users: Users,
};

const slugServiceIcon: Record<string, LucideIcon> = {
  "residential-consultancy": Home,
  "commercial-consultancy": Building2,
  "buy-sell-assistance": Handshake,
  "investment-leasing": LineChart,
};

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const ServiceIcon = slugServiceIcon[slug] ?? Home;
  const related = services.filter((s) => s.slug !== slug).slice(0, 3);

  /* Pick 2 featured properties for the teaser */
  const featuredProps = properties.slice(0, 2);

  return (
    <>
      <SiteHeader />

      <main className="svc-page svc-page--detail">

        {/* ── BREADCRUMB ───────────────────────────────── */}
        <nav className="svc-breadcrumb" aria-label="Breadcrumb">
          <div className="svc-shell">
            <Link href="/">Home</Link>
            <ChevronRight size={12} aria-hidden="true" />
            <Link href="/services/">Services</Link>
            <ChevronRight size={12} aria-hidden="true" />
            <span aria-current="page">{service.shortTitle}</span>
          </div>
        </nav>

        {/* ── HERO ─────────────────────────────────────── */}
        <section
          className="svc-detail-hero"
          data-reveal="fade-up"
          data-reveal-delay="80"
          aria-labelledby="svc-detail-h1"
        >
          <div className="svc-shell svc-detail-hero__grid">
            <div className="svc-detail-hero__copy">
              <div className="svc-detail-hero__icon-wrap" aria-hidden="true">
                <ServiceIcon size={28} strokeWidth={1.4} />
              </div>
              <p className="svc-eyebrow">{service.number} / Services</p>
              <h1 id="svc-detail-h1">{service.title}</h1>
              <p className="svc-detail-hero__tagline">{service.tagline}</p>
              <p className="svc-detail-hero__desc">{service.description}</p>

              <div className="svc-detail-hero__actions">
                <Link
                  href={`/contact/?intent=${service.intent}`}
                  className="svc-btn svc-btn--solid"
                >
                  {service.action}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <a href="tel:+919335167888" className="svc-btn svc-btn--line">
                  <Phone size={14} aria-hidden="true" />
                  Call us now
                </a>
              </div>

              <div className="svc-detail-hero__meta">
                <span>
                  <BadgeCheck size={14} aria-hidden="true" />
                  RERA Registered
                </span>
                <span>No hidden charges</span>
                <span>Free first consultation</span>
              </div>
            </div>

            <div className="svc-detail-hero__visual">
              <div
                className="svc-detail-hero__photo"
                style={{ backgroundImage: `url("${service.image}")` }}
                role="img"
                aria-label={service.alt}
              />
              <div className="svc-detail-hero__photo-note">
                <strong>{service.shortTitle}</strong>
                <span>Lucknow · Noida</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── PROCESS STEPS ────────────────────────────── */}
        <section className="svc-steps">
          <div className="svc-shell">
            <div className="svc-section-head" data-reveal="fade-up">
              <p className="svc-eyebrow">How it works</p>
              <h2>Our step-by-step process</h2>
              <p>A clear sequence so you always know where you stand.</p>
            </div>
            <ol className="svc-steps__list" data-reveal="stagger-up">
              {service.steps.map((step) => (
                <li key={step.step} className="svc-steps__item">
                  <span className="svc-steps__num">{step.step}</span>
                  <div className="svc-steps__content">
                    <strong>{step.title}</strong>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── HIGHLIGHTS ───────────────────────────────── */}
        <section className="svc-highlights">
          <div className="svc-shell">
            <div className="svc-section-head" data-reveal="fade-up">
              <p className="svc-eyebrow">What you get</p>
              <h2>How we support this path</h2>
            </div>
            <div className="svc-highlights__grid" data-reveal="stagger-scale">
              {service.highlights.map((h) => {
                const HIcon = ICON_MAP[h.icon] ?? ShieldCheck;
                return (
                  <div key={h.title} className="svc-highlight-card">
                    <span className="svc-highlight-card__icon" aria-hidden="true">
                      <HIcon size={20} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <strong>{h.title}</strong>
                    <p>{h.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── FEATURED PROPERTIES ──────────────────────── */}
        <section className="svc-props">
          <div className="svc-shell">
            <div className="svc-section-head" data-reveal="fade-up">
              <p className="svc-eyebrow">Relevant properties</p>
              <h2>Recent projects on our portfolio</h2>
            </div>
            <div className="svc-props__grid" data-reveal="stagger-up">
              {featuredProps.map((prop) => {
                const propHref = `/property/${prop.slug}/`;
                return (
                  <Link
                    key={prop.slug}
                    href={propHref}
                    className="svc-prop-card"
                    aria-label={`View ${prop.fullTitle}`}
                  >
                    <div
                      className="svc-prop-card__photo"
                      style={{ backgroundImage: `url("${prop.image}")` }}
                      aria-hidden="true"
                    />
                    <div className="svc-prop-card__body">
                      <span className="svc-prop-card__location">
                        <MapPin size={12} aria-hidden="true" />
                        {prop.location}
                      </span>
                      <strong>{prop.title}</strong>
                      <span className="svc-prop-card__meta">{prop.highlights?.[0] ?? ""}</span>
                    </div>
                    <span className="svc-prop-card__arrow" aria-hidden="true">
                      <ArrowUpRight size={16} />
                    </span>
                  </Link>
                );
              })}
            </div>
            <div className="svc-props__foot">
              <Link href="/properties/" className="svc-text-link">
                View all properties <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────── */}
        <section className="svc-faq">
          <div className="svc-shell svc-faq__inner">
            <div className="svc-section-head" data-reveal="fade-up">
              <p className="svc-eyebrow">Common questions</p>
              <h2>Frequently asked about {service.shortTitle.toLowerCase()}</h2>
            </div>
            <div className="svc-faq__list" data-reveal="stagger-up">
              {service.faq.map((item) => (
                <details key={item.q} className="svc-faq__item">
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA BANNER ───────────────────────────────── */}
        <section className="svc-cta" data-reveal="tilt-in">
          <div className="svc-shell svc-cta__inner">
            <div className="svc-cta__copy">
              <p className="svc-eyebrow svc-eyebrow--light">Ready to begin?</p>
              <h2>{service.action} with Redefine Realtors</h2>
              <p>
                Share your requirement and we will put together a focused
                shortlist — no cold calls, no pressure.
              </p>
            </div>
            <div className="svc-cta__actions">
              <Link
                href={`/contact/?intent=${service.intent}`}
                className="svc-btn svc-btn--gold"
              >
                {service.action}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <a href="tel:+919335167888" className="svc-btn svc-btn--ghost-light">
                <Phone size={15} aria-hidden="true" />
                +91 93351 67888
              </a>
            </div>
          </div>
        </section>

        {/* ── RELATED SERVICES ─────────────────────────── */}
        <section className="svc-related">
          <div className="svc-shell">
            <div className="svc-section-head" data-reveal="fade-up">
              <p className="svc-eyebrow">Explore more</p>
              <h2>Related services</h2>
            </div>
            <div className="svc-related__grid" data-reveal="stagger-scale">
              {related.map((item) => {
                const relatedIconMap: Record<string, LucideIcon> = {
                  "residential-consultancy": Home,
                  "commercial-consultancy": Building2,
                  "buy-sell-assistance": Handshake,
                  "investment-leasing": LineChart,
                };
                const RIcon = relatedIconMap[item.slug] ?? Home;
                return (
                  <article key={item.slug} className="svc-related-card">
                    <span className="svc-related-card__icon" aria-hidden="true">
                      <RIcon size={22} strokeWidth={1.5} />
                    </span>
                    <span className="svc-related-card__num">{item.number}</span>
                    <h3>
                      <Link href={`/services/${item.slug}/`}>{item.shortTitle}</Link>
                    </h3>
                    <p>{item.summary}</p>
                    <Link
                      href={`/services/${item.slug}/`}
                      className="svc-text-link"
                    >
                      View service <ArrowUpRight size={13} aria-hidden="true" />
                    </Link>
                  </article>
                );
              })}
            </div>

            <div className="svc-related__back">
              <Link href="/services/" className="svc-back-link">
                <ArrowLeft size={14} aria-hidden="true" />
                All services
              </Link>
            </div>
          </div>
        </section>

      </main>

      <SiteFooter />
    </>
  );
}

