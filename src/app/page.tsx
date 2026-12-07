import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import HomeHero from "@/components/home-hero";
import HomeEnquiryForm from "@/components/home-enquiry-form";
import HomeConcierge from "@/components/home-concierge";

export const metadata: Metadata = {
  title: {
    absolute: "Best Real Estate Consultant in Lucknow | Redefine Realtors",
  },
  description:
    "Redefine Realtors offers real estate consultancy in Lucknow for buying, selling, leasing, property investment, and RERA-related guidance.",
  openGraph: {
    title: "Best Real Estate Consultant in Lucknow | Redefine Realtors",
    description:
      "Redefine Realtors offers real estate consultancy in Lucknow for buying, selling, leasing, property investment, and RERA-related guidance.",
    url: "https://redefinerealtors.com/",
  },
};

const services = [
  {
    number: "01",
    title: "Residential Property Consultancy",
    text: "Explore homes based on your budget, lifestyle, family needs and preferred locations across Lucknow.",
    action: "Explore homes",
    href: "/services/residential-consultancy/",
    image: "/images/properties/the-elite-hero.jpg",
    alt: "Premium residential tower exterior",
  },
  {
    number: "02",
    title: "Commercial Property Consultancy",
    text: "Identify commercial options suited to business needs, location priorities and investment objectives.",
    action: "Discuss commercial",
    href: "/services/commercial-consultancy/",
    image: "/images/gallery/property-6.jpg",
    alt: "Commercial real estate facade",
  },
  {
    number: "03",
    title: "Property Buying Assistance",
    text: "Understand requirements, shortlist relevant opportunities and navigate buying with professional assistance.",
    action: "Start buying",
    href: "/services/buy-sell-assistance/",
    image: "/images/gallery/property-3.jpg",
    alt: "Modern city living spaces",
  },
  {
    number: "04",
    title: "Property Selling Assistance",
    text: "Explore selling opportunities, connect with potential buyers and manage the process with clear coordination.",
    action: "Start selling",
    href: "/services/buy-sell-assistance/",
    image: "/images/gallery/property-1.jpg",
    alt: "Residential property exterior",
  },
  {
    number: "05",
    title: "Real Estate Investment Consulting",
    text: "Evaluate investment opportunities against your preferences, goals and budget with thoughtful guidance.",
    action: "Talk investment",
    href: "/services/investment-leasing/",
    image: "/images/gallery/property-5.jpg",
    alt: "Urban property skyline",
  },
  {
    number: "06",
    title: "Property Leasing & Rental Consultancy",
    text: "Find suitable lease or rental options by location, budget and purpose for owners and tenants.",
    action: "Discuss leasing",
    href: "/services/investment-leasing/",
    image: "/images/gallery/property-8.jpg",
    alt: "Apartment interiors and living spaces",
  },
];

const featuredProperties = [
  {
    title: "The Elite by Rohit Group",
    location: "Gomti Nagar Extension, Lucknow",
    meta: "3 & 4 BHK Residences",
    image: "/images/properties/the-elite.jpg",
    href: "/property/the-elite-by-rohit-group-in-gomti-nagar-extension-lucknow/",
  },
  {
    title: "Purvanchal Royal Atlantis",
    location: "CG City, Lucknow",
    meta: "5 BHK Ultra Luxury",
    image: "/images/properties/purvanchal-royal-atlantis.jpg",
    href: "/property/purvanchal-royal-atlantis-phase-1-lucknow/",
  },
  {
    title: "Eldeco Echoes of Eden",
    location: "Yamuna Expressway",
    meta: "Premium 3 BHK Homes",
    image: "/images/properties/eldeco-yamuna.jpg",
    href: "/property/eldeco/",
  },
];

const whyPoints = [
  {
    number: "01",
    title: "RERA registered & compliant",
    text: "UP RERA registered agent UPRERAAGT14935 — verify details at up-rera.in.",
    meta: "UPRERAAGT14935",
  },
  {
    number: "02",
    title: "GST registered business",
    text: "Fully compliant consultancy with transparent business practices.",
    meta: "GSTIN 09AJUPG9618D2ZR",
  },
  {
    number: "03",
    title: "Deep regional expertise",
    text: "Focused market understanding across Lucknow, Noida and Eastern Uttar Pradesh.",
    meta: "Lucknow · Noida · Eastern UP",
  },
  {
    number: "04",
    title: "Client-centric approach",
    text: "Personalized guidance for first-time buyers through to seasoned investors.",
    meta: "Personalised guidance",
  },
  {
    number: "05",
    title: "Curated property portfolio",
    text: "Relevant opportunities typically between ₹40 lakh and ₹2.5 crore — not endless listings.",
    meta: "₹40L – ₹2.5Cr",
  },
  {
    number: "06",
    title: "20+ years in corporate and real estate",
    text: "Practical judgement built across banking, telecom and real estate — on requirements, market considerations and informed decisions.",
    meta: "Seasoned advisory",
  },
];

const approachSteps = [
  {
    number: "01",
    title: "Understand Your Requirements",
    text: "We begin with your property goals, budget, preferred location and purpose of purchase, sale or investment.",
  },
  {
    number: "02",
    title: "Explore Suitable Opportunities",
    text: "Based on your needs, we help you explore relevant residential, commercial or investment options.",
  },
  {
    number: "03",
    title: "Evaluate Available Options",
    text: "We encourage careful evaluation of property details, suitability and relevant documentation.",
  },
  {
    number: "04",
    title: "Get Professional Guidance",
    text: "Our team assists and coordinates so you understand the next steps in your property journey.",
  },
  {
    number: "05",
    title: "Make an Informed Decision",
    text: "Move forward with a clearer understanding of your requirements and the opportunity you are considering.",
  },
];

const faqs = [
  {
    question: "What does a real estate consultant in Lucknow do?",
    answer:
      "A real estate consultant helps clients explore property opportunities and navigate real estate decisions. This may include buying, selling, leasing, investment consulting and property-related guidance.",
  },
  {
    question: "How can Redefine Realtors help me buy property in Lucknow?",
    answer:
      "We begin by understanding your budget, location preferences and property requirements. Based on your needs, we help you explore suitable opportunities and navigate the buying process with professional guidance.",
  },
  {
    question: "What is the property budget range handled by Redefine Realtors?",
    answer:
      "We primarily focus on property opportunities ranging from ₹40 lakh to ₹2.5 crore. This allows us to help clients explore options that are more relevant to their budget and requirements.",
  },
  {
    question: "Is Redefine Realtors a UP RERA registered agent?",
    answer:
      "Yes. Redefine Realtors is a UP RERA registered real estate agent. Registration Number: UPRERAAGT14935. Details can be verified through the official UP RERA website.",
  },
  {
    question: "Does Redefine Realtors provide property consultancy services in Lucknow?",
    answer:
      "Yes. We provide consultancy for residential and commercial property requirements, buying and selling assistance, leasing and real estate investment consulting.",
  },
  {
    question: "Does Redefine Realtors assist with commercial property?",
    answer:
      "Yes. We assist clients exploring commercial real estate opportunities based on their business requirements, property preferences and investment objectives.",
  },
  {
    question: "Does Redefine Realtors offer RERA consultancy services in Lucknow?",
    answer:
      "We provide guidance related to applicable RERA processes, documentation and compliance requirements. The scope of assistance depends on the specific project or matter.",
  },
  {
    question: "Which locations does Redefine Realtors serve?",
    answer:
      "Our market focus includes Lucknow, Noida and Eastern Uttar Pradesh. We help clients explore property opportunities according to their requirements and preferences.",
  },
];

const articles = [
  {
    date: "17 SEP 2026",
    title: "Are Omaxe Flats in Lucknow a Smart Choice for Home Buyers?",
    text: "What to consider when comparing location, layout, amenities and long-term suitability.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85",
    href: "/blogs/",
  },
  {
    date: "17 SEP 2026",
    title: "Is Sahu City Pearl Lucknow the Right Home for Your Family?",
    text: "Explore the questions that can help you evaluate a residential project for your family.",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=85",
    href: "/blogs/",
  },
  {
    date: "11 SEP 2026",
    title: "How to Choose the Best Real Estate Agents in Lucknow",
    text: "A practical approach to finding professional guidance for your next property decision.",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=85",
    href: "/blogs/",
  },
];

const galleryImages = Array.from({ length: 11 }, (_, index) => ({
  src: `/images/gallery/property-${index + 1}.jpg`,
  alt: `Redefine Realtors property gallery image ${index + 1}`,
}));

const galleryTrackImages = [
  ...galleryImages,
  ...galleryImages,
  ...galleryImages,
];
const partnerLogos = [
  { src: "/images/partners/deserve.png", alt: "Deserve" },
  { src: "/images/partners/kohinoor.png", alt: "Kohinoor" },
  { src: "/images/partners/pearl.png", alt: "Pearl" },
  { src: "/images/partners/omaxe.png", alt: "Omaxe" },
  { src: "/images/partners/jashn-elevate.png", alt: "Jashn Elevate" },
];

const partnerTrackLogos = [...partnerLogos, ...partnerLogos];
function Arrow() {
  return (
    <span aria-hidden="true" className="arrow-icon">
      ↗
    </span>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        <HomeHero />

        <div
          className="property-ticker"
          aria-label="Property services"
          data-reveal="clip-x"
        >
          <div className="property-ticker-track">
            <div className="property-ticker-group">
              <span>YOUR PROPERTY GOALS · OUR PROFESSIONAL GUIDANCE</span><i>✳</i>
              <span>LUCKNOW · NOIDA · EASTERN UP</span><i>✳</i>
              <span>₹40 LAKH – ₹2.5 CRORE</span><i>✳</i>
              <span>UP RERA · UPRERAAGT14935</span><i>✳</i>
            </div>
            <div className="property-ticker-group" aria-hidden="true">
              <span>YOUR PROPERTY GOALS · OUR PROFESSIONAL GUIDANCE</span><i>✳</i>
              <span>LUCKNOW · NOIDA · EASTERN UP</span><i>✳</i>
              <span>₹40 LAKH – ₹2.5 CRORE</span><i>✳</i>
              <span>UP RERA · UPRERAAGT14935</span><i>✳</i>
            </div>
          </div>
        </div>

        <section
          className="home-services"
          id="services"
          aria-labelledby="home-services-heading"
        >
          <div
            className="container home-services__intro"
            data-reveal="fade-up"
          >
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line"></span>
                OUR SERVICES
              </div>
              <h2 id="home-services-heading">
                Comprehensive property consultancy
                <em> in Lucknow.</em>
              </h2>
            </div>
            <p>
              Every property decision comes with different goals and
              requirements. We help clients explore suitable opportunities and
              navigate real estate decisions with greater clarity.
            </p>
          </div>

          <div
            className="container home-services__grid home-services__grid--six"
            data-reveal="stagger-scale"
          >
            {services.map((service) => (
              <a
                className="home-service-panel"
                href={service.href}
                key={service.number}
                aria-label={service.title}
              >
                <span
                  className="home-service-panel__media"
                  style={{ backgroundImage: `url("${service.image}")` }}
                  role="img"
                  aria-label={service.alt}
                />
                <span className="home-service-panel__shade" aria-hidden="true" />
                <span className="home-service-panel__content">
                  <span className="home-service-panel__number">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <span className="home-service-panel__action">
                    {service.action} <Arrow />
                  </span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="home-featured" aria-labelledby="home-featured-heading">
          <div
            className="container home-featured__head"
            data-reveal="fade-left"
          >
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line"></span>
                CURATED PORTFOLIO
              </div>
              <h2 id="home-featured-heading">
                Featured <em>properties</em>
              </h2>
            </div>
            <a className="text-link" href="/properties/">
              View all properties <Arrow />
            </a>
          </div>

          <div
            className="container home-featured__grid"
            data-reveal="stagger-up"
          >
            {featuredProperties.map((property) => (
              <a
                className="home-featured__item"
                href={property.href}
                key={property.href}
              >
                <span
                  className="home-featured__media"
                  style={{ backgroundImage: `url("${property.image}")` }}
                  aria-hidden="true"
                />
                <span className="home-featured__meta">{property.meta}</span>
                <h3>{property.title}</h3>
                <p>{property.location}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="home-about" aria-labelledby="home-about-heading">
          <div className="container home-about__shell">
            <div className="home-about__intro" data-reveal="fade-up">
              <div className="eyebrow">
                <span className="eyebrow-line"></span>
                ABOUT US
              </div>
              <h2 id="home-about-heading">
                Your trusted real estate consultancy
                <em> in Lucknow</em>
              </h2>
              <p>
                Buying, selling or investing in property is an important
                financial decision. Redefine Realtors helps you understand
                options, evaluate opportunities and move forward with
                confidence across Lucknow, Noida and Eastern Uttar Pradesh.
              </p>
            </div>

            <div className="home-about__media" data-reveal="clip-up">
              <div
                className="home-about__photo"
                style={{ backgroundImage: "url('/images/gallery/property-4.jpg')" }}
                role="img"
                aria-label="Premium residential architecture"
              />
              <div className="home-about__card">
                <strong>20+</strong>
                <span>Years of experience in corporate (banking &amp; telecom) and real estate</span>
              </div>
            </div>

            <div className="home-about__body" data-reveal="fade-left">
              <p>
                We assist individuals, families, property owners and investors
                with residential and commercial requirements. Our defined
                budget range of ₹40 lakh to ₹2.5 crore keeps recommendations
                relevant — clear information, practical guidance and an
                approach shaped around your goals.
              </p>

              <div className="home-about__points">
                <article>
                  <span>01</span>
                  <h3>Buy &amp; sell assistance</h3>
                  <p>Residential and commercial guidance with a focused process.</p>
                </article>
                <article>
                  <span>02</span>
                  <h3>Investment consulting</h3>
                  <p>Evaluate opportunities within ₹40 lakh to ₹2.5 crore.</p>
                </article>
                <article>
                  <span>03</span>
                  <h3>Leasing guidance</h3>
                  <p>Support for owners and tenants seeking suitable options.</p>
                </article>
              </div>

              <a className="home-about__cta" href="/about-us/">
                Discover Our Approach <Arrow />
              </a>
            </div>
          </div>
        </section>

        <section className="home-why" aria-labelledby="home-why-heading">
          <div className="container home-why__shell">
            <header className="home-why__header" data-reveal="fade-up">
              <div className="eyebrow">
                <span className="eyebrow-line"></span>
                WHY CHOOSE US
              </div>
              <h2 id="home-why-heading">
                What sets Redefine Realtors
                <em> apart</em>
              </h2>
              <p>
                Practical credentials, local focus and a curated approach —
                without noise or overselling.
              </p>
            </header>

            <div className="home-why__board" data-reveal="stagger-up">
              {whyPoints.map((item) => (
                <article className="home-why__item" key={item.number}>
                  <span className="home-why__index">{item.number}</span>
                  <div className="home-why__copy">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <span>{item.meta}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="home-rera section-pad" aria-labelledby="home-rera-heading">
          <div className="container home-rera__frame">
            <div className="home-rera__copy" data-reveal="fade-left">
              <div className="eyebrow eyebrow-light">
                <span className="eyebrow-line"></span>
                RERA CONSULTANCY
              </div>
              <h2 id="home-rera-heading">
                Trusted RERA consultancy
                <em> in Lucknow</em>
              </h2>
              <p>
                As a trusted RERA consultant in Lucknow, Redefine Realtors
                simplifies compliance for developers and agents — helping you
                understand regulatory processes, documentation and next steps
                with greater clarity.
              </p>
              <p>
                Requirements may vary depending on the project, transaction and
                individual circumstances. Our team helps you navigate applicable
                UP RERA procedures with practical guidance.
              </p>
              <a className="home-rera__cta" href="/contact/?intent=rera">
                Get RERA Consultancy Guidance <Arrow />
              </a>
            </div>
            <aside className="home-rera__aside" data-reveal="fade-right" data-reveal-delay="140">
              <strong>UPRERAAGT14935</strong>
              <span>UP RERA registration</span>
              <p>
                Verify details on{" "}
                <a href="https://up-rera.in" target="_blank" rel="noreferrer">
                  up-rera.in
                </a>
              </p>
              <strong>09AJUPG9618D2ZR</strong>
              <span>GSTIN</span>
            </aside>
          </div>
        </section>

        <section className="home-approach section-pad" aria-labelledby="home-approach-heading">
          <div className="container">
            <div
              className="section-heading centered-heading"
              data-reveal="fade-up"
            >
              <div className="eyebrow">
                <span className="eyebrow-line"></span>
                OUR APPROACH
                <span className="eyebrow-line"></span>
              </div>
              <h2 id="home-approach-heading">
                A simple &amp; professional approach to
                <em> your property journey</em>
              </h2>
              <p>
                The right property decision begins with understanding your
                needs — then exploring, evaluating and deciding with clarity.
              </p>
            </div>

            <ol className="home-approach__steps" data-reveal="stagger-left">
              {approachSteps.map((step) => (
                <li key={step.number}>
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="home-trust section-pad" aria-labelledby="home-trust-heading">
          <div className="container home-trust__frame">
            <div data-reveal="tilt-in">
              <div className="eyebrow">
                <span className="eyebrow-line"></span>
                TRUST &amp; RELATIONSHIPS
              </div>
              <h2 id="home-trust-heading">
                Real estate guidance built around
                <em> your requirements</em>
              </h2>
            </div>
            <div className="home-trust__copy" data-reveal="fade-up" data-reveal-delay="120">
              <p>
                Every client has a different reason for entering the real
                estate market — a first home, a sale, commercial space or
                long-term investment.
              </p>
              <p>
                At Redefine Realtors, understanding requirements, communicating
                clearly and providing relevant guidance are essential to a
                successful consultancy relationship. We aim to make property
                decisions easier to navigate so you can approach the process
                with greater confidence.
              </p>
              <p>
                Our focus is on lasting relationships through professional
                guidance, clear communication and a better understanding of each
                client&apos;s property goals.
              </p>
            </div>
          </div>
        </section>

        <section className="home-faq section-pad" aria-labelledby="home-faq-heading">
          <div className="container home-faq__frame">
            <div className="home-faq__intro" data-reveal="fade-left">
              <div className="eyebrow">
                <span className="eyebrow-line"></span>
                FAQs
              </div>
              <h2 id="home-faq-heading">
                About real estate consultancy
                <em> in Lucknow</em>
              </h2>
            </div>
            <div className="home-faq__list" data-reveal="stagger-up">
              {faqs.map((item) => (
                <details key={item.question} className="home-faq__item">
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="gallery-section" aria-labelledby="gallery-heading">
          <div className="gallery-heading" data-reveal="zoom-in">
            <span className="gallery-eyebrow">A CLOSER LOOK</span>
            <h2 id="gallery-heading">Photo <em>Gallery</em></h2>
            <p>A glimpse into spaces, homes and possibilities.</p>
          </div>

          <div
            className="gallery-marquee"
            aria-label="Property photo gallery"
            data-reveal="clip-x"
            data-reveal-delay="80"
          >
            <div className="gallery-row">
              <div className="gallery-track gallery-track--forward">
                {galleryTrackImages.map((image, index) => (
                  <img
                    key={`gallery-top-${index}`}
                    src={image.src}
                    alt={image.alt}
                    width="400"
                    height="225"
                    loading="lazy"
                    draggable={false}
                  />
                ))}
              </div>
              <div className="gallery-track gallery-track--forward" aria-hidden="true">
                {galleryTrackImages.map((image, index) => (
                  <img
                    key={`gallery-top-copy-${index}`}
                    src={image.src}
                    alt=""
                    width="400"
                    height="225"
                    loading="lazy"
                    draggable={false}
                  />
                ))}
              </div>
            </div>

            <div className="gallery-row">
              <div className="gallery-track gallery-track--reverse">
                {galleryTrackImages.map((image, index) => (
                  <img
                    key={`gallery-bottom-${index}`}
                    src={galleryImages[galleryImages.length - 1 - (index % galleryImages.length)].src}
                    alt={image.alt}
                    width="400"
                    height="225"
                    loading="lazy"
                    draggable={false}
                  />
                ))}
              </div>
              <div className="gallery-track gallery-track--reverse" aria-hidden="true">
                {galleryTrackImages.map((image, index) => (
                  <img
                    key={`gallery-bottom-copy-${index}`}
                    src={galleryImages[galleryImages.length - 1 - (index % galleryImages.length)].src}
                    alt=""
                    width="400"
                    height="225"
                    loading="lazy"
                    draggable={false}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="partners-section" aria-labelledby="partners-heading">
          <div className="partners-heading" data-reveal="fade-up">
            <h2 id="partners-heading">Meet Our Partners</h2>
          </div>

          <div className="partners-marquee" aria-label="Our real estate partners">
            <div className="partners-track">
              {partnerTrackLogos.map((logo, index) => (
                <div className="partner-logo" key={`partner-${index}`}>
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    width="160"
                    height="80"
                    loading="lazy"
                    draggable={false}
                  />
                </div>
              ))}
            </div>

            <div className="partners-track" aria-hidden="true">
              {partnerTrackLogos.map((logo, index) => (
                <div className="partner-logo" key={`partner-copy-${index}`}>
                  <img
                    src={logo.src}
                    alt=""
                    width="160"
                    height="80"
                    loading="lazy"
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="home-enquiry-section" aria-labelledby="home-enquiry-heading">
          <div className="home-enquiry-panel container" data-reveal="blur-in">
            <div className="home-enquiry-heading">
              <h2 id="home-enquiry-heading">Let&apos;s Find Your Dream Property Together</h2>
              <p>
                Ready to take the next step in your property journey? We&apos;re here to help!
                Whether you&apos;re looking to buy, sell, or lease a property in Lucknow or Noida,
                our team at Redefine Realtors is just a call or click away.
              </p>
            </div>

            <div className="home-enquiry-content">
              <div className="home-enquiry-details">
                <a className="home-enquiry-detail" href="tel:+919335167888">
                  <span className="home-enquiry-icon" aria-hidden="true">☎</span>
                  <span>
                    <strong>+91 9335167888</strong>
                    <small>Free support</small>
                  </span>
                </a>

                <a className="home-enquiry-detail" href="mailto:info@redefinerealtors.com">
                  <span className="home-enquiry-icon" aria-hidden="true">✉</span>
                  <span>
                    <strong>info@redefinerealtors.com</strong>
                    <small>Help Email support</small>
                  </span>
                </a>
              </div>

              <HomeEnquiryForm />
            </div>
          </div>
        </section>


        <section className="home-dream" aria-labelledby="home-dream-heading">
          <div
            className="home-dream__media"
            style={{ backgroundImage: "url('/images/gallery/property-9.jpg')" }}
            aria-hidden="true"
          />
          <div className="home-dream__shade" aria-hidden="true" />
          <div className="container home-dream__frame">
            <div className="home-dream__copy" data-reveal="fade-up">
              <p className="home-dream__eyebrow">
                <span className="home-dream__eyebrow-line" aria-hidden="true" />
                Final step
              </p>
              <h2 id="home-dream-heading">
                Looking for the right
                <em> property opportunity?</em>
              </h2>
              <p className="home-dream__text">
                Whether you plan to buy a home, sell property, explore
                commercial real estate or invest, Redefine Realtors helps you
                understand your options — with focused budgeting and regional
                market understanding.
              </p>
              <div className="home-dream__actions">
                <a className="home-dream__cta" href="/contact/">
                  Contact Redefine Realtors <Arrow />
                </a>
                <a className="home-dream__ghost" href="/contact/">
                  Speak With a Property Consultant
                </a>
              </div>
            </div>

            <aside
              className="home-dream__aside"
              aria-label="Service highlights"
              data-reveal="fade-right"
              data-reveal-delay="160"
            >
              <div>
                <strong>20+</strong>
                <span>Years in corporate &amp; real estate</span>
                <p>Lucknow, Noida &amp; Eastern UP</p>
              </div>
              <div>
                <strong>₹40L–₹2.5Cr</strong>
                <span>Focused property budget</span>
                <p>Relevant options only</p>
              </div>
            </aside>
          </div>
        </section>


        <section className="blog-section section-pad">
          <div className="container">
            <div
              className="section-heading section-heading-row"
              data-reveal="fade-left"
            >
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line"></span> INSIGHTS &amp; ADVICE
                </div>

                <h2>
                  Ideas for your
                  <br />
                  <em>property journey.</em>
                </h2>
              </div>

              <a className="text-link blog-all-link" href="/blogs/">
                Explore all articles <Arrow />
              </a>
            </div>

            <div className="blog-grid" data-reveal="stagger-scale">
              {articles.map((article) => (
                <article className="blog-card" key={article.title}>
                  <a
                    className="blog-image-link"
                    href={article.href}
                    aria-label={article.title}
                  >
                    <div
                      className="blog-image"
                      role="img"
                      aria-label="Residential property"
                      style={{
                        backgroundImage: `url("${article.image}")`,
                      }}
                    ></div>

                    <span className="blog-image-arrow">
                      <Arrow />
                    </span>
                  </a>

                  <div className="blog-card-body">
                    <span className="blog-date">
                      {article.date} <span>·</span> PROPERTY INSIGHTS
                    </span>

                    <h3>
                      <a href={article.href}>{article.title}</a>
                    </h3>

                    <p>{article.text}</p>

                    <a className="text-link" href={article.href}>
                      Read Article <Arrow />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <HomeConcierge />
    </>
  );
}
