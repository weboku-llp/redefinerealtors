"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, Mail, MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "919335167888";
const EMAIL = "info@redefinerealtors.com";

const INTERESTS = [
  "Buy a property",
  "Sell a property",
  "Rent or lease",
  "Investment",
  "Commercial space",
  "Something else",
] as const;

type Sent = "whatsapp" | "email" | null;

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState<Sent>(null);

  function readForm() {
    const form = formRef.current;
    if (!form || !form.reportValidity()) return null;

    const data = new FormData(form);
    return {
      name: String(data.get("name") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      email: String(data.get("email") || "").trim(),
      interest: String(data.get("interest") || ""),
      message: String(data.get("message") || "").trim(),
    };
  }

  function lines(v: NonNullable<ReturnType<typeof readForm>>) {
    return [
      `Name: ${v.name}`,
      `Phone: ${v.phone}`,
      `Email: ${v.email || "Not provided"}`,
      `Interested in: ${v.interest}`,
      "",
      v.message || "No additional message.",
    ];
  }

  function sendWhatsApp(event: React.FormEvent) {
    event.preventDefault();
    const v = readForm();
    if (!v) return;

    const text = [
      "Hello Redefine Realtors, I have an enquiry from your website.",
      "",
      ...lines(v),
      "",
      "Source: Website contact page",
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSent("whatsapp");
  }

  function sendEmail() {
    const v = readForm();
    if (!v) return;

    const subject = `Property enquiry: ${v.interest}`;
    const body = lines(v).join("\n");

    setSent("email");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form ref={formRef} className="ct-form" onSubmit={sendWhatsApp} noValidate={false}>
      <div className="ct-form__head">
        <span>Send us a message</span>
        <h2>Tell us what you&apos;re looking for</h2>
        <p>We usually reply the same day. Choose how you&apos;d like to send it.</p>
      </div>

      <div className="ct-row">
        <label className="ct-field">
          <span>Full name</span>
          <input name="name" type="text" placeholder="Your full name" autoComplete="name" required />
        </label>
        <label className="ct-field">
          <span>Phone</span>
          <input
            name="phone"
            type="tel"
            placeholder="+91 XXXXX XXXXX"
            autoComplete="tel"
            inputMode="tel"
            pattern="[+]?[0-9\s()\-]{8,18}"
            title="Enter a valid phone number"
            required
          />
        </label>
      </div>

      <div className="ct-row">
        <label className="ct-field">
          <span>
            Email <em>optional</em>
          </span>
          <input name="email" type="email" placeholder="you@example.com" autoComplete="email" />
        </label>
        <label className="ct-field">
          <span>I&apos;m interested in</span>
          <select name="interest" defaultValue="" required>
            <option value="" disabled>
              Select an option
            </option>
            {INTERESTS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="ct-field">
        <span>Message</span>
        <textarea
          name="message"
          rows={5}
          placeholder="Tell us your preferred location, budget or any questions..."
          required
        />
      </label>

      <div className="ct-actions">
        <button type="submit" className="ct-btn ct-btn--wa">
          <MessageCircle size={18} strokeWidth={1.9} aria-hidden="true" />
          Send on WhatsApp
          <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
        </button>
        <button type="button" className="ct-btn ct-btn--mail" onClick={sendEmail}>
          <Mail size={18} strokeWidth={1.9} aria-hidden="true" />
          Send by email
        </button>
      </div>

      {sent && (
        <p className="ct-note ct-note--ok" role="status">
          <CheckCircle2 size={16} aria-hidden="true" />
          {sent === "whatsapp"
            ? "WhatsApp has opened with your message ready. Just press send."
            : "Your email app has opened with your message ready. Just press send."}
        </p>
      )}

      <p className="ct-note">
        Your details are used only to respond to your enquiry.
      </p>
    </form>
  );
}
