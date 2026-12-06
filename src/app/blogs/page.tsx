import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, Clock, Phone } from "lucide-react";
import SiteHeader from "@/components/site-header";
import { blogPosts } from "@/data/blogs";
import "./blogs.css";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Explore the latest real estate updates, property insights and home-buying guides from Redefine Realtors.",
};

export default function BlogsPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <SiteHeader />

      <main className="bl">
        {/* Hero */}
        <div className="bl-hero">
          <div className="bl-wrap">
            <p className="bl-eyebrow">Redefine Realtors &middot; Journal</p>
            <h1>Insights for smarter property decisions</h1>
            <p className="bl-hero__lead">
              Practical guides, project reviews and buying advice from our
              consultants across Lucknow and Noida.
            </p>
          </div>
        </div>

        <div className="bl-wrap bl-body">
          {/* Featured */}
          <Link href={`/blogs/${featured.slug}/`} className="bl-feature">
            <span className="bl-feature__media" style={{ position: "relative" }}>
              <Image
                src={featured.image}
                alt={featured.alt}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 60vw"
                className="bl-img"
              />
            </span>
            <span className="bl-feature__body">
              <span className="bl-tag">{featured.category}</span>
              <h2>{featured.title}</h2>
              <p>{featured.excerpt}</p>
              <span className="bl-meta">
                <span>
                  <CalendarDays size={13} aria-hidden="true" /> {featured.date}
                </span>
                <span>
                  <Clock size={13} aria-hidden="true" /> {featured.readTime}
                </span>
              </span>
              <span className="bl-more">
                Read article <ArrowRight size={15} aria-hidden="true" />
              </span>
            </span>
          </Link>

          {/* Latest */}
          <div className="bl-sechead">
            <h2>Latest articles</h2>
            <span>{blogPosts.length} posts</span>
          </div>

          <div className="bl-grid">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blogs/${post.slug}/`}
                className="bl-card"
              >
                <span className="bl-card__media" style={{ position: "relative" }}>
                  <Image
                    src={post.image}
                    alt={post.alt}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    className="bl-img"
                  />
                  <span className="bl-card__arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </span>
                <span className="bl-card__body">
                  <span className="bl-tag">{post.category}</span>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <span className="bl-meta">
                    <span>
                      <CalendarDays size={13} aria-hidden="true" /> {post.date}
                    </span>
                    <span>
                      <Clock size={13} aria-hidden="true" /> {post.readTime}
                    </span>
                  </span>
                </span>
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="bl-cta">
            <div>
              <p className="bl-eyebrow">Need personal guidance?</p>
              <h2>Talk to a Redefine consultant</h2>
              <p>
                Tell us what you are looking for and we will suggest options,
                share current availability and arrange site visits.
              </p>
            </div>
            <div className="bl-cta__actions">
              <Link href="/contact/" className="bl-btn bl-btn--gold">
                Contact us <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <a href="tel:+919335167888" className="bl-btn bl-btn--ghost">
                <Phone size={15} aria-hidden="true" /> +91 93351 67888
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
