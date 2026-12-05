import Link from "next/link";
import SiteHeader from "@/components/site-header";

type InnerPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
};

export default function InnerPage({
  eyebrow,
  title,
  description,
  children,
}: InnerPageProps) {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="inner-hero">
          <div className="container inner-hero-content">
            <div className="eyebrow eyebrow-light">
              <span className="eyebrow-line" />
              {eyebrow}
            </div>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
        </section>
        <section className="inner-content section-pad">
          <div className="container">{children}</div>
        </section>
        <section className="inner-contact">
          <div className="container inner-contact-row">
            <div>
              <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
              <h2>Let&apos;s find the right property for you.</h2>
            </div>
            <Link className="button button-dark" href="/contact/">
              Talk to our team <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
