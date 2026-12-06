"use client";

import type { FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import "./book-property-visit-form.css";

const WHATSAPP_NUMBER = "919335167888";

export default function BookPropertyVisitForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const email = String(form.get("email") || "").trim();
    const property = String(form.get("property") || "General property visit");

    const message = [
      "Hello Redefine Realtors, I would like to book a property visit.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email || "Not provided"}`,
      `Property of interest: ${property}`,
      "",
      "Please contact me to confirm a suitable visit time.",
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="bvf" onSubmit={handleSubmit} aria-labelledby="booking-title">
      <div className="bvf__head">
        <span>Personalised property assistance</span>
        <h2 id="booking-title">Book a property visit</h2>
        <p>Share your details and our team will arrange your visit.</p>
      </div>

      <label className="bvf__field" htmlFor="visit-name">
        <span>Name</span>
        <input id="visit-name" name="name" type="text" placeholder="Your full name" autoComplete="name" required />
      </label>

      <div className="bvf__row">
        <label className="bvf__field" htmlFor="visit-phone">
          <span>Phone</span>
          <input id="visit-phone" name="phone" type="tel" placeholder="+91 XXXXX XXXXX" autoComplete="tel" inputMode="tel" pattern="[+]?[0-9\s()\-]{8,18}" title="Enter a valid phone number" required />
        </label>

        <label className="bvf__field" htmlFor="visit-email">
          <span>Email <em>optional</em></span>
          <input id="visit-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
        </label>
      </div>

      <label className="bvf__field" htmlFor="visit-property">
        <span>Interested in</span>
        <select id="visit-property" name="property" defaultValue="" required>
          <option value="" disabled>Select a property</option>
          <option>The Elite by Rohit Group</option>
          <option>Purvanchal Royal Atlantis Phase 1</option>
          <option>Eldeco Echoes of Eden</option>
          <option>Omaxe Centre Point</option>
          <option>Sahu City Pearl</option>
          <option>Not sure yet — help me choose</option>
        </select>
      </label>

      <button className="bvf__submit" type="submit">
        <span>Request a visit</span>
        <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
      </button>

      <p className="bvf__note">
        Your request opens in WhatsApp so you can send it directly to our team.
      </p>
    </form>
  );
}
