"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, MapPin, Store } from "lucide-react";
import type { Listing, ListingKind } from "@/data/listings";

type Filter = "all" | ListingKind;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All properties" },
  { id: "residential", label: "Residential" },
  { id: "commercial", label: "Commercial" },
];

export default function PropertyExplorer({ listings }: { listings: Listing[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  // First paint waits for the hero intro; later filter changes animate at once
  const [interacted, setInteracted] = useState(false);

  const counts = useMemo(
    () => ({
      all: listings.length,
      residential: listings.filter((l) => l.kind === "residential").length,
      commercial: listings.filter((l) => l.kind === "commercial").length,
    }),
    [listings]
  );

  const visible = useMemo(
    () => (filter === "all" ? listings : listings.filter((l) => l.kind === filter)),
    [filter, listings]
  );

  return (
    <div className="pl-explorer">
      <div className="pl-filters" role="tablist" aria-label="Filter properties">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={filter === item.id}
            className={`pl-filter${filter === item.id ? " is-active" : ""}`}
            onClick={() => {
              setInteracted(true);
              setFilter(item.id);
            }}
          >
            {item.label}
            <span className="pl-filter__count">{counts[item.id]}</span>
          </button>
        ))}
      </div>

      <div
        key={filter}
        className={`pl-grid${interacted ? " is-switched" : ""}`}
      >
        {visible.map((p, index) => {
          const isFeature = filter === "all" && index === 0;
          const Icon = p.kind === "commercial" ? Store : Building2;

          return (
            <article
              key={p.href}
              className={`pl-card${isFeature ? " pl-card--feature" : ""}`}
              style={{ "--i": index } as CSSProperties}
            >
              <div className="pl-card__media">
                <Image
                  src={p.image}
                  alt={p.alt}
                  fill
                  sizes={
                    isFeature
                      ? "(max-width: 760px) 100vw, 66vw"
                      : "(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  }
                  priority={index < 2}
                  className="pl-card__img"
                />
                <span className="pl-card__shade" aria-hidden="true" />
                <span className="pl-card__status">
                  <Icon size={13} strokeWidth={2} aria-hidden="true" />
                  {p.status}
                </span>
              </div>

              <div className="pl-card__body">
                <p className="pl-card__location">
                  <MapPin size={13} strokeWidth={2} aria-hidden="true" />
                  {p.location}
                </p>

                <h2 className="pl-card__title">
                  <Link href={p.href} className="pl-card__link">
                    {p.title}
                  </Link>
                </h2>

                <p className="pl-card__desc">{p.description}</p>

                <ul className="pl-card__specs">
                  {p.specs.map((spec) => (
                    <li key={spec}>{spec}</li>
                  ))}
                </ul>

                <div className="pl-card__foot">
                  <div className="pl-card__price">
                    <span>Price</span>
                    <strong>{p.price}</strong>
                  </div>
                  <span className="pl-card__go" aria-hidden="true">
                    <ArrowUpRight size={18} strokeWidth={2} />
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
