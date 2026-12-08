"use client";

import { useEffect, useState } from "react";

export default function FloatingContact() {
  const [visitOpen, setVisitOpen] = useState(false);

  useEffect(() => {
    if (!visitOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setVisitOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [visitOpen]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const email = String(form.get("email") || "").trim();

    const message = [
      "Hello Redefine Realtors, I would like to book a property visit.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email || "Not provided"}`,
    ].join("\n");

    window.open(
      `https://wa.me/919335167888?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );

    setVisitOpen(false);
    event.currentTarget.reset();
  }

  return (
    <>
      <aside className="floating-contact" aria-label="Quick contact options">
        <a
          className="floating-contact__button"
          href="tel:+919335167888"
          title="Call Redefine Realtors"
          aria-label="Call Redefine Realtors"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 3h4l2 5-3 2a16 16 0 0 0 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z" />
          </svg>
        </a>

        <a
          className="floating-contact__button floating-contact__button--wa"
          href="https://wa.me/919335167888"
          target="_blank"
          rel="noopener noreferrer"
          title="WhatsApp Redefine Realtors"
          aria-label="WhatsApp Redefine Realtors"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>

        <button
          className="floating-contact__button"
          type="button"
          title="Enquire Now"
          aria-label="Book a property visit"
          onClick={() => setVisitOpen(true)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
            <path d="M14 3v5h5M9 13h6M9 17h6" />
          </svg>
        </button>
      </aside>

      <button
        type="button"
        className="floating-contact-label"
        onClick={() => setVisitOpen(true)}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M16 2v8.4a2 2 0 0 1-2 2H11.9V16l-4.2-3.6H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2Z" />
        </svg>
        Contact Us
      </button>

      {visitOpen && (
        <div
          className="property-visit-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setVisitOpen(false);
          }}
        >
          <section
            className="property-visit-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="property-visit-title"
          >
            <button
              type="button"
              className="property-visit-close"
              onClick={() => setVisitOpen(false)}
              aria-label="Close property visit form"
            >
              ×
            </button>

            <h2 id="property-visit-title">Book a Property Visit</h2>

            <form onSubmit={handleSubmit}>
              <label htmlFor="visit-name">Name</label>
              <input
                id="visit-name"
                name="name"
                type="text"
                placeholder="Name"
                autoComplete="name"
                required
              />

              <label htmlFor="visit-phone">Phone</label>
              <input
                id="visit-phone"
                name="phone"
                type="tel"
                placeholder="Phone"
                autoComplete="tel"
                required
              />

              <label htmlFor="visit-email">Email (optional)</label>
              <input
                id="visit-email"
                name="email"
                type="email"
                placeholder="Email"
                autoComplete="email"
              />

              <button className="property-visit-submit" type="submit">
                Submit
              </button>
            </form>
          </section>
        </div>
      )}
    </>
  );
}