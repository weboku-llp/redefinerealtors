import Image from "next/image";
import Link from "next/link";
import "./site-footer.css";

const exploreLinks = [
  { href: "/", label: "Home" },
  { href: "/about-us/", label: "About Us" },
  { href: "/properties/", label: "Properties" },
  { href: "/blogs/", label: "Blog & Insights" },
  { href: "/contact/", label: "Contact" },
];

const serviceLinks = [
  { href: "/properties/", label: "Residential consultancy" },
  { href: "/contact/?intent=commercial", label: "Commercial consultancy" },
  { href: "/contact/?intent=sell", label: "Buying & selling" },
  { href: "/contact/?intent=invest", label: "Investment consulting" },
  { href: "/contact/?intent=lease", label: "Leasing & rental" },
  { href: "/contact/?intent=rera", label: "RERA consultancy" },
];

export default function SiteFooter() {
  return (
    <footer className="rr-footer">
      <div className="rr-footer__glow" aria-hidden="true" />

      <div className="container rr-footer__main">
        <div className="rr-footer__brand">
          <Link className="rr-footer__logo" href="/" aria-label="Redefine Realtors home">
            <Image
              src="/images/branding/redefine-logo-white.svg"
              alt="Redefine Realtors"
              width={128}
              height={144}
              className="rr-footer__logo-img"
            />
          </Link>

          <p className="rr-footer__tagline">
            Professional real estate consultancy in Lucknow for buying, selling,
            leasing, investment and RERA-related guidance.
          </p>

          <div className="rr-footer__badges">
            <span>RERA · UPRERAAGT14935</span>
            <span>GSTIN · 09AJUPG9618D2ZR</span>
          </div>

          <Link className="rr-footer__cta" href="/contact/">
            Talk to our consultant
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <nav className="rr-footer__col" aria-label="Explore">
          <h3>Explore</h3>
          {exploreLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <nav className="rr-footer__col" aria-label="Our services">
          <h3>Our Services</h3>
          {serviceLinks.map((link) => (
            <Link key={link.href + link.label} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="rr-footer__col rr-footer__contact">
          <h3>Get in touch</h3>
          <a href="tel:+919335167888">+91 93351 67888</a>
          <a href="mailto:info@redefinerealtors.com">info@redefinerealtors.com</a>
          <p>
            D-6/860, Sector 6, Gomti Nagar Extension,
            <br />
            Lucknow, Uttar Pradesh 226010
          </p>
          <a
            className="rr-footer__whatsapp"
            href="https://wa.me/919335167888"
            target="_blank"
            rel="noreferrer"
          >
            Chat on WhatsApp
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className="rr-footer__bottom">
        <div className="container rr-footer__bottom-inner">
          <span>© 2026 Redefine Realtors. All rights reserved.</span>
          <span>Lucknow · Noida · Eastern Uttar Pradesh</span>
        </div>
      </div>
    </footer>
  );
}
