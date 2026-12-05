"use client";

import { useEffect, useState, type FormEvent } from "react";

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
      `Email: ${email}`,
      `Phone: ${phone}`,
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
      className="rr-lead-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closePopup();
      }}
    >
      <section
        className="rr-lead-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="rr-lead-title"
      >
        <button
          className="rr-lead-close"
          type="button"
          onClick={closePopup}
          aria-label="Close enquiry form"
        >
          ×
        </button>

        <div className="rr-lead-visual">
          <div className="rr-lead-visual-shade" />
          <div className="rr-lead-visual-copy">
            <span className="rr-lead-kicker">REDEFINE REALTORS</span>
            <span className="rr-lead-visual-rule" />
            <h2>Every great journey begins with the right address.</h2>
            <p>
              Thoughtful guidance. Exceptional properties.
              A more considered way to find your place.
            </p>
            <span className="rr-lead-location">LUCKNOW · NOIDA</span>
          </div>
        </div>

        <div className="rr-lead-content">
          <div className="rr-lead-heading">
            <span className="rr-lead-eyebrow">LET'S BEGIN A CONVERSATION</span>
            <h2 id="rr-lead-title">
              Find your <em>perfect place.</em>
            </h2>
            <p>
              Tell us a little about what you're looking for.
              Our property experts are here to help.
            </p>
          </div>

          <form className="rr-lead-form" onSubmit={handleSubmit}>
            <label>
              FULL NAME
              <input
                name="name"
                type="text"
                placeholder="Your full name"
                autoComplete="name"
                required
              />
            </label>

            <div className="rr-lead-form-row">
              <label>
                WORK EMAIL
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </label>

              <label>
                PHONE NUMBER
                <input
                  name="phone"
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  autoComplete="tel"
                  inputMode="tel"
                  pattern="[+]?[0-9\s-]{10,15}"
                  title="Enter a valid phone number"
                  required
                />
              </label>
            </div>

            <label>
              WHAT ARE YOU LOOKING FOR?
              <select name="requirement" defaultValue="" required>
                <option value="" disabled>Select your requirement</option>
                <option value="Buy a property">Buy a property</option>
                <option value="Sell a property">Sell a property</option>
                <option value="Rent or lease">Rent or lease</option>
                <option value="Investment opportunity">Investment opportunity</option>
                <option value="Commercial property">Commercial property</option>
                <option value="Property consultation">Property consultation</option>
              </select>
            </label>

            <label>
              YOUR MESSAGE <span className="rr-lead-optional">OPTIONAL</span>
              <textarea
                name="message"
                rows={3}
                placeholder="Tell us about your preferred location, budget or property..."
              />
            </label>

            <button className="rr-lead-submit" type="submit">
              <span>Send Enquiry</span>
              <span aria-hidden="true">↗</span>
            </button>

            <p className="rr-lead-privacy">
              Your details will be used to respond to your property enquiry.
              Submission continues securely through WhatsApp.
            </p>
          </form>

          <div className="rr-lead-bottom">
            <span>PERSONAL GUIDANCE. BETTER DECISIONS.</span>
            <a href="tel:+919335167888">+91 93351 67888</a>
          </div>
        </div>
      </section>
    </div>
  );
}
