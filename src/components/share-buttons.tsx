"use client";

import { useState } from "react";
import { Check, Link2, MessageCircle } from "lucide-react";

export default function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const shareOnWhatsApp = () => {
    const text = `${title}\n${window.location.href}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Copy this link", window.location.href);
    }
  };

  return (
    <div className="bl-share">
      <span className="bl-share__label">Share this article</span>
      <div className="bl-share__actions">
        <button type="button" onClick={shareOnWhatsApp}>
          <MessageCircle size={15} strokeWidth={1.9} aria-hidden="true" />
          WhatsApp
        </button>
        <button type="button" onClick={copyLink} aria-live="polite">
          {copied ? (
            <Check size={15} strokeWidth={2.2} aria-hidden="true" />
          ) : (
            <Link2 size={15} strokeWidth={1.9} aria-hidden="true" />
          )}
          {copied ? "Link copied" : "Copy link"}
        </button>
      </div>
    </div>
  );
}
