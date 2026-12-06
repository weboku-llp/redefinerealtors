import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock,
  Phone,
} from "lucide-react";
import SiteHeader from "@/components/site-header";
import { blogPosts, getBlogBySlug } from "@/data/blogs";
import "../blogs.css";

type PageProps = { params: Promise<{ slug: string }> };

export const instant = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <SiteHeader />

      <main className="bl bl-post">
        {/* Hero */}
        <div className="bl-phero" style={{ position: "relative" }}>
          <Image
            src={post.image}
            alt={post.alt}
            fill
            priority
            quality={85}
            sizes="100vw"
            className="bl-img bl-phero__img"
          />
          <div className="bl-phero__veil" />
          <div className="bl-wrap bl-phero__content">
            <Link href="/blogs/" className="bl-back">
              <ArrowLeft size={14} aria-hidden="true" /> All articles
            </Link>
            <span className="bl-tag bl-tag--light">{post.category}</span>
            <h1>{post.title}</h1>
            <span className="bl-meta bl-meta--light">
              <span>
                <CalendarDays size={13} aria-hidden="true" /> {post.date}
              </span>
              <span>
                <Clock size={13} aria-hidden="true" /> {post.readTime}
              </span>
              <span>By Redefine Realtors</span>
            </span>
          </div>
        </div>

        {/* Article + sidebar */}
        <div className="bl-wrap bl-layout">
          <article className="bl-article">
            {post.body.map((block, i) => {
              if (block.type === "h2") return <h2 key={i}>{block.text}</h2>;
              if (block.type === "ul")
                return (
                  <ul key={i}>
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              if (block.type === "quote")
                return <blockquote key={i}>{block.text}</blockquote>;
              return <p key={i}>{block.text}</p>;
            })}

            <p className="bl-disclaimer">
              This article is for general information only and is not financial,
              legal or investment advice. Property details, prices and approvals
              change; verify the latest information with the developer and on
              the UP RERA portal before making any decision.
            </p>
          </article>

          <aside className="bl-side">
            <div className="bl-side__card">
              <p className="bl-eyebrow">Free consultation</p>
              <h3>Questions about this topic?</h3>
              <p>
                Our consultants can answer them and help you shortlist the
                right property.
              </p>
              <Link href="/contact/" className="bl-btn bl-btn--gold">
                Contact us <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <a href="tel:+919335167888" className="bl-btn bl-btn--ghost-dark">
                <Phone size={15} aria-hidden="true" /> +91 93351 67888
              </a>
              {post.cta && (
                <Link href={post.cta.href} className="bl-side__link">
                  {post.cta.label} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              )}
            </div>
          </aside>
        </div>

        {/* Related */}
        <div className="bl-related">
          <div className="bl-wrap">
            <div className="bl-sechead">
              <h2>Keep reading</h2>
              <Link href="/blogs/">View all</Link>
            </div>
            <div className="bl-grid">
              {related.map((p) => (
                <Link key={p.slug} href={`/blogs/${p.slug}/`} className="bl-card">
                  <span className="bl-card__media" style={{ position: "relative" }}>
                    <Image
                      src={p.image}
                      alt={p.alt}
                      fill
                      sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                      className="bl-img"
                    />
                  </span>
                  <span className="bl-card__body">
                    <span className="bl-tag">{p.category}</span>
                    <h3>{p.title}</h3>
                    <span className="bl-meta">
                      <span>
                        <CalendarDays size={13} aria-hidden="true" /> {p.date}
                      </span>
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
