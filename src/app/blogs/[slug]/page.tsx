import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock,
  Phone,
  Quote,
} from "lucide-react";
import SiteHeader from "@/components/site-header";
import ReadingProgress from "@/components/reading-progress";
import ArticleToc, { type TocItem } from "@/components/article-toc";
import ShareButtons from "@/components/share-buttons";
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

  const index = blogPosts.findIndex((p) => p.slug === post.slug);
  const prev = blogPosts[(index - 1 + blogPosts.length) % blogPosts.length];
  const next = blogPosts[(index + 1) % blogPosts.length];
  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const toc: TocItem[] = post.body.flatMap((block, i) =>
    block.type === "h2" ? [{ id: `section-${i}`, text: block.text }] : []
  );

  return (
    <>
      <SiteHeader />
      <ReadingProgress />

      <main className="bl bl-post">
        {/* ---- Article header ---- */}
        <header className="bl-ph">
          <div className="bl-wrap bl-ph__inner">
            <nav className="bl-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <ChevronRight size={12} aria-hidden="true" />
              <Link href="/blogs/">Blogs</Link>
              <ChevronRight size={12} aria-hidden="true" />
              <span aria-current="page">{post.category}</span>
            </nav>

            <span className="bl-tag bl-tag--light">{post.category}</span>
            <h1>{post.title}</h1>
            <p className="bl-ph__dek">{post.excerpt}</p>

            <div className="bl-byline">
              <span className="bl-byline__avatar">
                <Image
                  src="/images/blogs/redefine-logo-white.svg"
                  alt=""
                  width={26}
                  height={26}
                  unoptimized
                />
              </span>
              <span className="bl-byline__who">
                <strong>Redefine Realtors</strong>
                <span>Editorial team</span>
              </span>
              <span className="bl-byline__sep" aria-hidden="true" />
              <span className="bl-byline__meta">
                <span>
                  <CalendarDays size={14} aria-hidden="true" /> {post.date}
                </span>
                <span>
                  <Clock size={14} aria-hidden="true" /> {post.readTime}
                </span>
              </span>
            </div>
          </div>
        </header>

        {/* ---- Article + sidebar ---- */}
        <div className="bl-wrap bl-layout">
          <div className="bl-main">
            <figure className="bl-cover">
              <Image
                src={post.image}
                alt={post.alt}
                width={768}
                height={431}
                priority
                sizes="(max-width: 1000px) 100vw, 760px"
                className="bl-cover__img"
              />
            </figure>

            <ArticleToc items={toc} className="bl-toc--inline" />

            <article className="bl-article">
              {post.body.map((block, i) => {
                if (block.type === "h2")
                  return (
                    <h2 key={i} id={`section-${i}`}>
                      {block.text}
                    </h2>
                  );
                if (block.type === "ul")
                  return (
                    <ul key={i} className="bl-checks">
                      {block.items.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={20} strokeWidth={1.7} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  );
                if (block.type === "quote")
                  return (
                    <blockquote key={i}>
                      <Quote size={26} strokeWidth={1.5} aria-hidden="true" />
                      <p>{block.text}</p>
                    </blockquote>
                  );
                return (
                  <p key={i} className={i === 0 ? "bl-lead" : undefined}>
                    {block.text}
                  </p>
                );
              })}

              <p className="bl-disclaimer">
                This article is for general information only and is not
                financial, legal or investment advice. Property details, prices
                and approvals change; verify the latest information with the
                developer and on the UP RERA portal before making any decision.
              </p>
            </article>

            <ShareButtons title={post.title} />

            <div className="bl-author">
              <span className="bl-author__avatar">
                <Image
                  src="/images/blogs/redefine-logo-white.svg"
                  alt=""
                  width={34}
                  height={34}
                  unoptimized
                />
              </span>
              <div>
                <p className="bl-author__name">Written by the Redefine Realtors team</p>
                <p className="bl-author__bio">
                  Real estate consultants with 30+ years of combined experience
                  across Lucknow and Noida, helping buyers, sellers and
                  investors make clearer property decisions.
                </p>
              </div>
            </div>
          </div>

          <aside className="bl-side">
            <ArticleToc items={toc} className="bl-toc--side" />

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

        {/* ---- Previous / next ---- */}
        <div className="bl-wrap">
          <nav className="bl-pn" aria-label="More articles">
            <Link href={`/blogs/${prev.slug}/`} className="bl-pn__item">
              <span className="bl-pn__dir">
                <ArrowLeft size={14} aria-hidden="true" /> Previous article
              </span>
              <strong>{prev.title}</strong>
            </Link>
            <Link href={`/blogs/${next.slug}/`} className="bl-pn__item bl-pn__item--next">
              <span className="bl-pn__dir">
                Next article <ArrowRight size={14} aria-hidden="true" />
              </span>
              <strong>{next.title}</strong>
            </Link>
          </nav>
        </div>

        {/* ---- Related ---- */}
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
                  <div className="bl-card__body">
                    <span className="bl-tag">{p.category}</span>
                    <h3>{p.title}</h3>
                    <span className="bl-meta">
                      <span>
                        <CalendarDays size={13} aria-hidden="true" /> {p.date}
                      </span>
                      <span>
                        <Clock size={13} aria-hidden="true" /> {p.readTime}
                      </span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
