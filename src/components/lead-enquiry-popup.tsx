"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Building2,
  MapPin,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import "./lead-enquiry-popup.css";

const REQUIREMENTS = [
  "Buy a property",
  "Sell a property",
  "Rent or lease",
  "Investment",
  "Commercial",
  "Consultation",
] as const;

export default function LeadEnquiryPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const key = "redefine-lead-popup-seen";

    if (sessionStorage.getItem(key) === "yes") return;

    const timer = window.setTimeout(() => {
      setOpen(true);
      sessionStorage.setItem(key, "yes");
    }, 2200);

    return () => window.clearTimeout(timer);
  }, []);

  // Lock page scroll and allow Escape to close while the popup is open
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function closePopup() {
    setOpen(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const requirement = String(form.get("requirement") || "");
    const message = String(form.get("message") || "").trim();

    const enquiry = [
      "Hello Redefine Realtors, I would like to enquire about a property.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email || "Not provided"}`,
      `Requirement: ${requirement}`,
      `Message: ${message || "Not provided"}`,
      "Source: Website Lead Enquiry Popup",
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/919335167888?text=${encodeURIComponent(enquiry)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    closePopup();
  }

  if (!open) return null;

  return (
    <div
      className="lp"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closePopup();
      }}
    >
      <section
        className="lp__sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lp-title"
      >
        <button
          className="lp__close"
          type="button"
          onClick={closePopup}
          aria-label="Close enquiry form"
        >
          <X size={18} strokeWidth={1.8} aria-hidden="true" />
        </button>

        <aside className="lp__aside">
          <div className="lp__aside-shade" />
          <div className="lp__aside-copy">
            <span className="lp__brand">Redefine Realtors</span>
            <h2>Every great journey begins with the right address.</h2>

            <ul className="lp__points">
              <li>
                <ShieldCheck size={16} strokeWidth={1.8} aria-hidden="true" />
                <span>RERA registered &middot; UPRERAAGT14935</span>
              </li>
              <li>
                <Building2 size={16} strokeWidth={1.8} aria-hidden="true" />
                <span>20+ years in corporate and real estate</span>
              </li>
              <li>
                <MapPin size={16} strokeWidth={1.8} aria-hidden="true" />
                <span>Lucknow &amp; Noida</span>
              </li>
            </ul>

            <a className="lp__call" href="tel:+919335167888">
              <Phone size={14} strokeWidth={1.9} aria-hidden="true" />
              +91 93351 67888
            </a>
          </div>
        </aside>

        <div className="lp__main">
          <header className="lp__head">
            <span className="lp__eyebrow">Let&apos;s begin a conversation</span>
            <h2 id="lp-title">
              Find your <em>perfect place.</em>
            </h2>
            <p>
              Tell us what you&apos;re looking for and our property experts
              will get back to you.
            </p>
          </header>

          <form className="lp__form" onSubmit={handleSubmit}>
            <label className="lp__field">
              <span className="lp__label">Full name</span>
              <input
                name="name"
                type="text"
                placeholder="Your full name"
                autoComplete="name"
                required
              />
            </label>

            <div className="lp__row">
              <label className="lp__field">
                <span className="lp__label">Phone number</span>
                <input
                  name="phone"
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  autoComplete="tel"
                  inputMode="tel"
                  pattern="[+]?[0-9\s\-]{10,15}"
                  title="Enter a valid phone number"
                  required
                />
              </label>

              <label className="lp__field">
                <span className="lp__label">
                  Email <em>optional</em>
                </span>
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </label>
            </div>

            <fieldset className="lp__field lp__chips">
              <legend className="lp__label">I&apos;m looking to</legend>
              <div className="lp__chip-list">
                {REQUIREMENTS.map((item, index) => (
                  <label className="lp__chip" key={item}>
                    <input
                      type="radio"
                      name="requirement"
                      value={item}
                      required={index === 0}
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="lp__field">
              <span className="lp__label">
                Message <em>optional</em>
              </span>
              <textarea
                name="message"
                rows={2}
                placeholder="Preferred location, budget or property..."
              />
            </label>

            <div className="lp__actions">
              <button className="lp__submit" type="submit">
                <span>Send Enquiry</span>
                <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
              </button>
              <p className="lp__privacy">
                Your details are only used to respond to your enquiry. It
                continues securely through WhatsApp.
              </p>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
