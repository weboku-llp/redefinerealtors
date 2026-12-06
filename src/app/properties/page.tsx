import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone, ShieldCheck, FileText, CalendarCheck } from "lucide-react";
import SiteHeader from "@/components/site-header";
import PropertyExplorer from "@/components/property-explorer";
import BookPropertyVisitForm from "@/components/book-property-visit-form";
import { listings } from "@/data/listings";
import "./properties.css";

export const metadata: Metadata = {
  title: "Properties Archive | Redefine Realtors",
  description:
    "Explore residential and commercial properties from Redefine Realtors, including The Elite, Purvanchal Royal Atlantis, Eldeco, Omaxe and Sahu Pearl.",
};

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

        {/* ---- VISIT / CONTACT ---- */}
        <div className="pl-visit">
          <div className="pl-visit__inner">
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
          </div>
        </div>
      </main>
    </>
  );
}
