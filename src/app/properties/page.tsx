import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarCheck,
  FileText,
  KeyRound,
  ListChecks,
  MapPinned,
  MessageSquareText,
  Phone,
  Plus,
  ShieldCheck,
} from "lucide-react";
import SiteHeader from "@/components/site-header";
import PropertyExplorer from "@/components/property-explorer";
import Reveal from "@/components/reveal";
import BookPropertyVisitForm from "@/components/book-property-visit-form";
import { listings } from "@/data/listings";
import "./properties.css";

export const metadata: Metadata = {
  title: "Properties Archive | Redefine Realtors",
  description:
    "Explore residential and commercial properties from Redefine Realtors, including The Elite, Purvanchal Royal Atlantis, Eldeco, Omaxe and Sahu Pearl.",
};

const STEPS = [
  {
    icon: MessageSquareText,
    title: "Share your requirement",
    text: "Tell us your budget, preferred location and whether you are buying to live or to invest.",
  },
  {
    icon: ListChecks,
    title: "Get a focused shortlist",
    text: "We narrow the options to the few projects that genuinely match, with a clear side-by-side comparison.",
  },
  {
    icon: MapPinned,
    title: "Visit the sites",
    text: "We arrange and accompany your visits so you can see the location, the plans and the progress first-hand.",
  },
  {
    icon: KeyRound,
    title: "Book with confidence",
    text: "We help with cost sheets, RERA checks and paperwork until your booking is complete.",
  },
];

const FAQS = [
  {
    q: "Are these projects RERA registered?",
    a: "We advise on RERA-registered projects and help you verify each project's registration on the UP RERA portal before you book. Redefine Realtors is itself registered as a real estate agent under UPRERAAGT14935.",
  },
  {
    q: "What does the price on each card include?",
    a: "Prices are indicative starting prices or per sq.ft. rates. The final amount depends on the unit, floor, location charges, maintenance deposits and applicable taxes. We share a dated cost sheet so you can see the full figure before deciding.",
  },
  {
    q: "How do I book a site visit?",
    a: "Use the booking form on this page or call +91 93351 67888. Pick the property you are interested in, and our team will confirm a suitable time with you on WhatsApp or by phone.",
  },
  {
    q: "Can you help if I am not sure which property to choose?",
    a: "Yes. Choose \"Not sure yet\" in the form and tell us your budget and purpose. We will recommend a short list across Lucknow and Noida and explain the differences between them.",
  },
  {
    q: "Do you help with documentation?",
    a: "Yes. We support you with cost sheets, reviewing the agreement for sale, RERA verification and the paperwork involved in booking, and we can advise on being ready with your funding.",
  },
];

const SUPPORT = [
  {
    icon: CalendarCheck,
    title: "Guided site visits",
    text: "We plan and accompany your visit to every shortlisted project.",
  },
  {
    icon: FileText,
    title: "Cost sheets & payment plans",
    text: "Clear, dated pricing so you can compare before you decide.",
  },
  {
    icon: ShieldCheck,
    title: "RERA & documentation",
    text: "Help verifying registrations, agreements and paperwork.",
  },
];

export default function PropertiesPage() {
  return (
    <>
      <SiteHeader />

      <main className="pl">
        {/* ---- HERO ---- */}
        <div className="pl-hero">
          <Image
            src="/images/properties/purvanchal/banner.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="pl-hero__bg"
          />
          <div className="pl-hero__shade" aria-hidden="true" />

          <div className="pl-hero__inner">
            <nav className="pl-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Properties</span>
            </nav>

            <p className="pl-eyebrow">Curated portfolio</p>
            <h1>
              Homes &amp; spaces, <em>chosen with care.</em>
            </h1>
            <p className="pl-hero__sub">
              A focused selection of residential and commercial opportunities
              across Lucknow &amp; Noida, presented with clarity for buyers who
              want to compare before they visit.
            </p>

            <ul className="pl-stats">
              <li>
                <strong>{listings.length}</strong>
                <span>Curated projects</span>
              </li>
              <li>
                <strong>Lucknow &middot; Noida</strong>
                <span>Primary markets</span>
              </li>
              <li>
                <strong>UPRERAAGT14935</strong>
                <span>RERA registered</span>
              </li>
            </ul>
          </div>
        </div>

        {/* ---- LISTINGS ---- */}
        <div className="pl-body">
          <PropertyExplorer listings={listings} />
        </div>

        {/* ---- COMPARE AT A GLANCE ---- */}
        <div className="pl-band pl-band--white">
          <Reveal className="pl-band__inner">
            <div className="pl-heading">
              <p className="pl-eyebrow pl-eyebrow--dark">Compare at a glance</p>
              <h2>
                Every project, <em>side by side.</em>
              </h2>
              <p>
                A quick view of location, type, configuration and price to help
                you shortlist before you visit.
              </p>
            </div>

            <div className="pl-table-wrap">
              <table className="pl-table">
                <thead>
                  <tr>
                    <th scope="col">Project</th>
                    <th scope="col">Location</th>
                    <th scope="col">Type</th>
                    <th scope="col">Configuration</th>
                    <th scope="col">Price</th>
                    <th scope="col">
                      <span className="pl-sr">Details</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {listings.map((p) => (
                    <tr key={p.href}>
                      <th scope="row">{p.title}</th>
                      <td>{p.location}</td>
                      <td>
                        <span className={`pl-kind pl-kind--${p.kind}`}>
                          {p.kind === "commercial" ? "Commercial" : "Residential"}
                        </span>
                      </td>
                      <td>{p.specs[0]}</td>
                      <td className="pl-table__price">{p.price}</td>
                      <td>
                        <Link
                          href={p.href}
                          className="pl-table__link"
                          aria-label={`View ${p.title}`}
                        >
                          View
                          <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>

        {/* ---- HOW WE HELP ---- */}
        <div className="pl-band">
          <Reveal className="pl-band__inner">
            <div className="pl-heading">
              <p className="pl-eyebrow pl-eyebrow--dark">How we help</p>
              <h2>
                From first enquiry to <em>keys in hand.</em>
              </h2>
              <p>
                A clear, guided path so buying a property feels straightforward
                rather than overwhelming.
              </p>
            </div>

            <ol className="pl-steps">
              {STEPS.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="pl-step">
                  <span className="pl-step__num">0{i + 1}</span>
                  <span className="pl-step__icon">
                    <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        {/* ---- FAQ ---- */}
        <div className="pl-band pl-band--white">
          <Reveal className="pl-band__inner pl-faq">
            <div className="pl-heading pl-faq__intro">
              <p className="pl-eyebrow pl-eyebrow--dark">Good to know</p>
              <h2>
                Questions buyers <em>often ask.</em>
              </h2>
              <p>
                Can&apos;t find what you need? Call us on{" "}
                <a href="tel:+919335167888">+91 93351 67888</a> and we&apos;ll
                help.
              </p>
            </div>

            <div className="pl-faq__list">
              {FAQS.map((item) => (
                <details className="pl-faq__item" key={item.q}>
                  <summary>
                    <span>{item.q}</span>
                    <Plus size={18} strokeWidth={1.8} aria-hidden="true" />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>

        {/* ---- VISIT / CONTACT ---- */}
        <div className="pl-visit">
          <Reveal className="pl-visit__inner">
            <div className="pl-visit__copy">
              <p className="pl-eyebrow">Not sure where to begin?</p>
              <h2>
                Let us shortlist the right property <em>for you.</em>
              </h2>
              <p className="pl-visit__lead">
                Tell us your budget, location and purpose. We&apos;ll recommend
                projects that fit and take care of the rest.
              </p>

              <ul className="pl-support">
                {SUPPORT.map(({ icon: Icon, title, text }) => (
                  <li key={title}>
                    <span className="pl-support__icon">
                      <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <div>
                      <strong>{title}</strong>
                      <p>{text}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <a className="pl-visit__call" href="tel:+919335167888">
                <Phone size={16} strokeWidth={1.9} aria-hidden="true" />
                Call +91 93351 67888
              </a>
            </div>

            <BookPropertyVisitForm />
          </Reveal>
        </div>
      </main>
    </>
  );
}
