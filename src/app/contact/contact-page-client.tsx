import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarCheck,
  ListChecks,
  Mail,
  MapPin,
  MapPinned,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
} from "lucide-react";
import SiteHeader from "@/components/site-header";
import Reveal from "@/components/reveal";
import ContactForm from "./contact-form";
import AutoScroll from "./auto-scroll";
import "./contact.css";

const ADDRESS = "D-6/860, Sector 6, Gomti Nagar Extension, Lucknow, Uttar Pradesh 226010";
const MAP_QUERY = encodeURIComponent(ADDRESS);

const CHANNELS = [
  {
    icon: Phone,
    label: "Call us",
    value: "+91 93351 67888",
    hint: "Speak to a consultant",
    href: "tel:+919335167888",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with our team",
    hint: "Quick replies, share photos and plans",
    href: "https://wa.me/919335167888?text=Hello%20Redefine%20Realtors%2C%20I%20would%20like%20to%20enquire%20about%20a%20property.",
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@redefinerealtors.com",
    hint: "For detailed enquiries",
    href: "mailto:info@redefinerealtors.com",
  },
];

const STEPS = [
  {
    icon: MessageCircle,
    title: "You reach out",
    text: "Share your requirement by call, WhatsApp, email or the form above.",
  },
  {
    icon: ListChecks,
    title: "We shortlist",
    text: "A consultant reviews your budget and location and suggests the right projects.",
  },
  {
    icon: MapPinned,
    title: "We arrange visits",
    text: "We plan and accompany your site visits and answer every question.",
  },
];

export default function ContactPageClient() {
  return (
    <>
      <SiteHeader />

      <main className="ct">
        {/* ---- HERO ---- */}
        <div className="ct-hero">
          <Image
            src="/images/hero/property-2.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="ct-hero__bg"
          />
          <div className="ct-hero__veil" aria-hidden="true" />

          <div className="ct-hero__inner">
            <nav className="ct-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Contact</span>
            </nav>

            <p className="ct-eyebrow">We&apos;re here to help</p>
            <h1>
              Let&apos;s find your <em>dream property</em> together.
            </h1>
            <p className="ct-hero__sub">
              Whether you&apos;re buying, selling or leasing in Lucknow or
              Noida, our team is just a call or message away.
            </p>

            <div className="ct-hero__badges">
              <span>
                <ShieldCheck size={15} strokeWidth={1.9} aria-hidden="true" />
                RERA registered &middot; UPRERAAGT14935
              </span>
              <span>
                <CalendarCheck size={15} strokeWidth={1.9} aria-hidden="true" />
                20+ years in corporate and real estate
              </span>
            </div>
          </div>
        </div>

        {/* ---- CHANNELS + FORM ---- */}
        <div className="ct-band" id="ct-start">
          <AutoScroll targetId="ct-start" />
          <Reveal className="ct-grid">
            <div className="ct-side">
              <div className="ct-heading">
                <p className="ct-eyebrow ct-eyebrow--dark">Get in touch</p>
                <h2>
                  Talk to a <em>real person.</em>
                </h2>
                <p>
                  Pick whichever way suits you. Every enquiry is answered by a
                  Redefine consultant, not a bot.
                </p>
              </div>

              <ul className="ct-channels">
                {CHANNELS.map(({ icon: Icon, label, value, hint, href, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="ct-channel"
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      <span className="ct-channel__icon">
                        <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <span className="ct-channel__text">
                        <small>{label}</small>
                        <strong>{value}</strong>
                        <span>{hint}</span>
                      </span>
                      <ArrowUpRight
                        className="ct-channel__go"
                        size={18}
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="ct-office">
                <span className="ct-channel__icon">
                  <MapPin size={20} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div>
                  <small>Visit our office</small>
                  <address>{ADDRESS}</address>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Navigation size={14} strokeWidth={2} aria-hidden="true" />
                    Get directions
                  </a>
                </div>
              </div>
            </div>

            <ContactForm />
          </Reveal>
        </div>

        {/* ---- MAP ---- */}
        <div className="ct-map">
          <iframe
            title="Redefine Realtors office location"
            src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="ct-map__card">
            <p className="ct-eyebrow ct-eyebrow--dark">Our office</p>
            <h3>Redefine Realtors</h3>
            <address>{ADDRESS}</address>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ct-btn ct-btn--dark"
            >
              Open in Google Maps
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* ---- WHAT HAPPENS NEXT ---- */}
        <div className="ct-band ct-band--white">
          <Reveal className="ct-next">
            <div className="ct-heading ct-heading--center">
              <p className="ct-eyebrow ct-eyebrow--dark">What happens next</p>
              <h2>
                Simple, clear and <em>unhurried.</em>
              </h2>
            </div>

            <ol className="ct-steps">
              {STEPS.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="ct-step">
                  <span className="ct-step__num">0{i + 1}</span>
                  <span className="ct-step__icon">
                    <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        {/* ---- CLOSING CTA ---- */}
        <div className="ct-cta">
          <Reveal className="ct-cta__inner">
            <p className="ct-eyebrow">Your next chapter starts here</p>
            <h2>
              Looking for a <em>dream home?</em>
            </h2>
            <p>
              Explore our carefully selected residential and commercial
              properties across Lucknow and Noida.
            </p>
            <Link href="/properties/" className="ct-btn ct-btn--gold">
              Explore properties
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </main>
    </>
  );
}
