"use client";

import { useState } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Headset,
  MessageCircle,
  Minus,
  Send,
  Sparkles,
  X,
} from "lucide-react";

type Stage = "welcome" | "service" | "requirement" | "details" | "success";

const services = [
  { label: "Buy a property", icon: Building2 },
  { label: "Sell a property", icon: ArrowRight },
  { label: "Lease a property", icon: Building2 },
  { label: "Property documentation", icon: Check },
  { label: "Pricing & consultation", icon: Sparkles },
];

const requirements: Record<string, string[]> = {
  "Buy a property": [
    "Residential property",
    "Commercial property",
    "Plot or land",
    "Investment opportunity",
    "Property visit",
  ],
  "Sell a property": [
    "Property valuation",
    "List my property",
    "Find a potential buyer",
    "Speak with an expert",
  ],
  "Lease a property": [
    "Find a property to rent",
    "List my property for lease",
    "Commercial leasing",
    "Speak with an expert",
  ],
  "Property documentation": [
    "RERA information",
    "Legal documentation",
    "Property verification",
    "Documentation consultation",
  ],
  "Pricing & consultation": [
    "Pricing information",
    "Free consultation",
    "Compare properties",
    "Speak with an expert",
  ],
};

export default function HomeConcierge() {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState<Stage>("welcome");
  const [service, setService] = useState("");
  const [requirement, setRequirement] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);

  const reset = () => {
    setStage("welcome");
    setService("");
    setRequirement("");
    setName("");
    setPhone("");
    setEmail("");
    setConsent(false);
  };

  const chooseService = (value: string) => {
    setService(value);
    setStage("requirement");
  };

  const chooseRequirement = (value: string) => {
    setRequirement(value);
    setStage("details");
  };

  const submitEnquiry = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = [
      "Hello Redefine Realtors! I submitted an enquiry through the website concierge.",
      "",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Email: ${email.trim() || "Not provided"}`,
      `Service: ${service}`,
      `Requirement: ${requirement}`,
      "Source: Homepage Concierge",
      "Consent: Accepted",
    ].join("\n");

    const url = `https://wa.me/919335167888?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setStage("success");
  };

  const validPhone = /^[+]?[0-9\s-]{10,15}$/.test(phone.trim());

  return (
    <div className="home-concierge">
      {!open && (
        <div className="home-concierge__invite">
          <span className="home-concierge__invite-dot" />
          <span>Looking for your perfect property?</span>
        </div>
      )}

      <button
        type="button"
        className={`home-concierge__launcher ${open ? "is-open" : ""}`}
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close concierge" : "Open property concierge"}
        aria-expanded={open}
      >
        {open ? (
          <X size={25} />
        ) : (
          <span className="concierge-character" aria-hidden="true">
            <span className="concierge-character__eyes">
              <i />
              <i />
            </span>
            <span className="concierge-character__smile" />
            <span className="concierge-character__hand">👋</span>
            <span className="concierge-character__hello">Hi!</span>
          </span>
        )}
        {!open && <span className="home-concierge__launcher-pulse" />}
      </button>

      {open && (
        <section className="home-concierge__panel" aria-label="Redefine property concierge">
          <header className="home-concierge__header">
            <div className="home-concierge__identity">
              <div className="home-concierge__avatar">
                <Headset size={22} />
                <span />
              </div>
              <div>
                <strong>REDEFINE CONCIERGE</strong>
                <span><i /> Here to guide your property journey</span>
              </div>
            </div>
            <div className="home-concierge__header-actions">
              <button type="button" onClick={reset} aria-label="Restart conversation" title="Restart">
                <Sparkles size={16} />
              </button>
              <button type="button" onClick={() => setOpen(false)} aria-label="Minimize concierge">
                <Minus size={18} />
              </button>
            </div>
          </header>

          <div className="home-concierge__body">
            <div className="home-concierge__date">YOUR PERSONAL PROPERTY ASSISTANT</div>

            {stage === "welcome" && (
              <>
                <div className="home-concierge__message">
                  <span className="home-concierge__message-label">REDEFINE TEAM</span>
                  <h3>Welcome to a better way of finding property.</h3>
                  <p>Whether you are buying, selling or leasing, we're here to make your next move simpler.</p>
                  <p>How may we assist you today?</p>
                </div>
                <div className="home-concierge__options">
                  {services.map(({ label, icon: Icon }) => (
                    <button key={label} type="button" onClick={() => chooseService(label)}>
                      <Icon size={17} />
                      <span>{label}</span>
                      <ChevronRight size={16} />
                    </button>
                  ))}
                </div>
              </>
            )}

            {stage === "requirement" && (
              <>
                <div className="home-concierge__selected">
                  <Check size={14} /> {service}
                </div>
                <div className="home-concierge__message">
                  <span className="home-concierge__message-label">LET'S MAKE IT PERSONAL</span>
                  <h3>What exactly are you looking for?</h3>
                  <p>Select the option that best describes your requirement.</p>
                </div>
                <div className="home-concierge__options">
                  {(requirements[service] || []).map((item) => (
                    <button key={item} type="button" onClick={() => chooseRequirement(item)}>
                      <span>{item}</span>
                      <ChevronRight size={16} />
                    </button>
                  ))}
                </div>
                <button className="home-concierge__back" type="button" onClick={() => setStage("welcome")}>
                  <ChevronLeft size={15} /> Change category
                </button>
              </>
            )}

            {stage === "details" && (
              <>
                <div className="home-concierge__selected">
                  <Check size={14} /> {service} <span>·</span> {requirement}
                </div>
                <div className="home-concierge__message">
                  <span className="home-concierge__message-label">YOUR NEXT STEP</span>
                  <h3>Let's connect you with the right expert.</h3>
                  <p>Share your details. Our team can follow up about your selected requirement.</p>
                </div>
                <form className="home-concierge__form" onSubmit={submitEnquiry}>
                  <label>
                    Your name
                    <input value={name} onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name" autoComplete="name" required />
                  </label>
                  <label>
                    Mobile number
                    <input value={phone} onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX" type="tel" autoComplete="tel"
                      inputMode="tel" required />
                  </label>
                  <label>
                    Email <span className="home-concierge__optional">OPTIONAL</span>
                    <input value={email} onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email address" type="email" autoComplete="email" />
                  </label>
                  <label className="home-concierge__consent">
                    <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
                    <span>I agree to be contacted by Redefine Realtors regarding this enquiry.</span>
                  </label>
                  <button className="home-concierge__submit" type="submit"
                    disabled={!name.trim() || !validPhone || !consent}>
                    Send my enquiry <Send size={16} />
                  </button>
                </form>
                <button className="home-concierge__back" type="button" onClick={() => setStage("requirement")}>
                  <ChevronLeft size={15} /> Back to options
                </button>
              </>
            )}

            {stage === "success" && (
              <div className="home-concierge__success">
                <div><Check size={28} /></div>
                <span>THANK YOU</span>
                <h3>Your next chapter starts here.</h3>
                <p>Thank you, {name}. Your enquiry is ready in WhatsApp. Please send the pre-filled message to connect with our team.</p>
                <button type="button" onClick={reset}>Start a new conversation <ArrowRight size={16} /></button>
              </div>
            )}
          </div>

          <footer className="home-concierge__footer">
            <span>PERSONAL GUIDANCE. BETTER DECISIONS.</span>
            <span>POWERED BY REDEFINE REALTORS</span>
          </footer>
        </section>
      )}
    </div>
  );
}

