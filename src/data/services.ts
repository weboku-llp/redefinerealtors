export type ServiceStep = {
  step: string;
  title: string;
  text: string;
};

export type ServiceHighlight = {
  icon: string;
  title: string;
  text: string;
};

export type ServiceItem = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  description: string;
  steps: ServiceStep[];
  highlights: ServiceHighlight[];
  faq: { q: string; a: string }[];
  action: string;
  image: string;
  alt: string;
  intent: string;
};

export const services: ServiceItem[] = [
  {
    slug: "residential-consultancy",
    number: "01",
    title: "Residential Property Consultancy",
    shortTitle: "Residential",
    tagline: "Find the right home — not just any home.",
    summary:
      "Homes based on your budget, lifestyle and preferred locations across Lucknow and Noida.",
    description:
      "Every household has different priorities. We start by understanding yours — budget, location, size, school proximity, amenity needs — and then match you with projects worth your time, not every listing in the city.",
    steps: [
      {
        step: "01",
        title: "Brief & Budget",
        text: "We map your must-haves, nice-to-haves and hard limits before looking at a single project.",
      },
      {
        step: "02",
        title: "Shortlist",
        text: "We identify 3–6 relevant options across the market, filtered for location, price and specification.",
      },
      {
        step: "03",
        title: "Site Visits",
        text: "We accompany you on visits, flag what to look for, and handle follow-up with builders.",
      },
      {
        step: "04",
        title: "Decision Support",
        text: "We compare costs, payment plans and documentation so you decide with full clarity.",
      },
    ],
    highlights: [
      {
        icon: "home",
        title: "Budget-led shortlists",
        text: "We only show you properties within your financial comfort — no upselling.",
      },
      {
        icon: "map-pin",
        title: "Lucknow & Noida expertise",
        text: "Deep local knowledge of sectors, builders and upcoming corridors.",
      },
      {
        icon: "eye-off",
        title: "No overselling",
        text: "We compare projects objectively — pros, cons and hidden costs included.",
      },
      {
        icon: "file-text",
        title: "Documentation support",
        text: "Guidance through agreement review, loan coordination and registration steps.",
      },
    ],
    faq: [
      {
        q: "Do I need to pay a fee to use your residential consultancy?",
        a: "Our consultancy fee structure is transparent. For most buyer enquiries in Lucknow and Noida, our fee is paid by the developer — there is no cost to you as a buyer.",
      },
      {
        q: "How many options will you show me?",
        a: "Typically 3–6 options closely matched to your brief. We focus on quality shortlists, not exhaustive lists that waste your time.",
      },
      {
        q: "Can you help with home loans?",
        a: "Yes, we can coordinate with banks and NBFCs during your process. We do not charge separately for this coordination.",
      },
    ],
    action: "Find my home",
    image: "/images/properties/the-elite-hero.jpg",
    alt: "Premium residential tower exterior at dusk",
    intent: "buy",
  },
  {
    slug: "commercial-consultancy",
    number: "02",
    title: "Commercial Property Consultancy",
    shortTitle: "Commercial",
    tagline: "Space that works as hard as your business.",
    summary:
      "Retail, office and mixed-use options matched to your business needs and investment objectives.",
    description:
      "Commercial decisions are driven by footfall, visibility, accessibility and long-term lease structures. We help you evaluate the right options in Lucknow and Noida with practical context — not just price per sq ft.",
    steps: [
      {
        step: "01",
        title: "Business Brief",
        text: "We understand your business type, customer footfall needs, budget and preferred zones.",
      },
      {
        step: "02",
        title: "Location Analysis",
        text: "We evaluate options by micro-location, visibility, accessibility and commercial viability.",
      },
      {
        step: "03",
        title: "Comparative Review",
        text: "Side-by-side comparison of shortlisted spaces — lease terms, fit-out condition, builder reputation.",
      },
      {
        step: "04",
        title: "Negotiation & Close",
        text: "We handle price negotiation and ensure documentation aligns with your business interests.",
      },
    ],
    highlights: [
      {
        icon: "building-2",
        title: "Retail, office & mixed-use",
        text: "Full spectrum of commercial spaces across Gomti Nagar, Noida and key corridors.",
      },
      {
        icon: "trending-up",
        title: "Investment angle",
        text: "We factor in rental yield, occupancy trends and appreciation potential.",
      },
      {
        icon: "search",
        title: "Location suitability",
        text: "Footfall, visibility and connectivity assessed before you spend time on a visit.",
      },
      {
        icon: "shield-check",
        title: "RERA-verified projects",
        text: "We only recommend projects with clean RERA status and transparent builder history.",
      },
    ],
    faq: [
      {
        q: "Which commercial zones do you cover?",
        a: "We focus primarily on Gomti Nagar Extension, Lucknow CBD corridors and key commercial nodes in Noida and Greater Noida.",
      },
      {
        q: "Can you help me find office space for rent?",
        a: "Yes — we assist with both lease and purchase of commercial spaces, including office, retail and showroom requirements.",
      },
      {
        q: "What is a typical commercial project range you deal in?",
        a: "We work across ₹40 lakhs to ₹2.5 crore for commercial purchases, and leasing from ₹30,000/month upwards depending on location and size.",
      },
    ],
    action: "Discuss commercial",
    image: "/images/gallery/property-6.jpg",
    alt: "Modern commercial building facade",
    intent: "commercial",
  },
  {
    slug: "buy-sell-assistance",
    number: "03",
    title: "Buy & Sell Assistance",
    shortTitle: "Buy & Sell",
    tagline: "Seamless coordination from first conversation to close.",
    summary:
      "End-to-end buying and selling support with clear coordination, negotiation and documentation guidance.",
    description:
      "Buying or selling a property involves dozens of moving parts. We stay with you through requirement definition, serious shortlisting, negotiation, documentation and final handover — so nothing falls through the gaps.",
    steps: [
      {
        step: "01",
        title: "Define the Brief",
        text: "For buyers, we map requirements. For sellers, we assess the property and market positioning.",
      },
      {
        step: "02",
        title: "Connect & Shortlist",
        text: "We connect buyers with sellers, shortlist relevant options and arrange visits or viewings.",
      },
      {
        step: "03",
        title: "Negotiate",
        text: "We negotiate on your behalf — price, terms, payment schedule and inclusions.",
      },
      {
        step: "04",
        title: "Documentation & Close",
        text: "We coordinate agreement, token, registration and all closing documentation clearly.",
      },
    ],
    highlights: [
      {
        icon: "clipboard-list",
        title: "Requirement mapping",
        text: "We document your brief before shortlisting — so every option is relevant.",
      },
      {
        icon: "handshake",
        title: "Negotiation support",
        text: "We negotiate price, payment terms and inclusions on your behalf.",
      },
      {
        icon: "file-check-2",
        title: "Documentation guidance",
        text: "Agreement, token, stamp duty and registration — we walk you through it.",
      },
      {
        icon: "clock",
        title: "Clear timelines",
        text: "No surprises. We set clear expectations and follow through on them.",
      },
    ],
    faq: [
      {
        q: "I want to sell my property — what do I need to provide?",
        a: "Basic ownership documents, property details and your pricing expectation. We assess the market rate and position it accordingly.",
      },
      {
        q: "How long does a typical transaction take?",
        a: "It varies by property type. Resale deals typically close in 30–60 days. New developer projects depend on builder timelines.",
      },
      {
        q: "Do you help with home loan coordination?",
        a: "Yes — we connect you with lending institutions and assist with the documentation required for loan approval.",
      },
    ],
    action: "Start the process",
    image: "/images/gallery/property-3.jpg",
    alt: "Modern residential complex with landscaping",
    intent: "sell",
  },
  {
    slug: "investment-leasing",
    number: "04",
    title: "Investment & Leasing Consultancy",
    shortTitle: "Investment & Leasing",
    tagline: "Invest with clarity. Lease with confidence.",
    summary:
      "Goal-led investment comparison and lease/rental matching for owners and tenants.",
    description:
      "Whether you are building a property portfolio or finding the right lease for a home or workspace, we keep our recommendations selective and grounded in real data — not commission-led enthusiasm.",
    steps: [
      {
        step: "01",
        title: "Define Your Goals",
        text: "Capital appreciation, rental yield or end-use? We shape recommendations around your actual objective.",
      },
      {
        step: "02",
        title: "Market Comparison",
        text: "We compare projects or locations by yield potential, builder credibility and growth corridor outlook.",
      },
      {
        step: "03",
        title: "Shortlist & Visit",
        text: "We shortlist 3–5 options, brief you on each one and accompany you on site visits.",
      },
      {
        step: "04",
        title: "Lease or Close",
        text: "We coordinate lease agreements or investment documentation and stay available post-close.",
      },
    ],
    highlights: [
      {
        icon: "line-chart",
        title: "Yield-focused analysis",
        text: "We compare rental yield, appreciation corridor and exit liquidity before recommending.",
      },
      {
        icon: "key",
        title: "Lease matching",
        text: "Owners and tenants matched on location, budget and tenancy terms — residential and commercial.",
      },
      {
        icon: "piggy-bank",
        title: "Portfolio range",
        text: "Focused on ₹40L–₹2.5Cr — a range where we have deep market knowledge and active inventory.",
      },
      {
        icon: "users",
        title: "Owner & tenant support",
        text: "We represent your interests — whether you are leasing out, renting in or investing.",
      },
    ],
    faq: [
      {
        q: "What rental yield can I expect in Lucknow?",
        a: "Residential rental yields in Lucknow typically range from 2.5% to 4% per annum depending on location and property type. We provide project-specific estimates.",
      },
      {
        q: "Can you help me lease out my property?",
        a: "Yes — we market the property, screen tenants and coordinate agreement documentation for owners.",
      },
      {
        q: "Which investment corridors do you recommend?",
        a: "Current strong corridors include Gomti Nagar Extension (Lucknow), Noida Sector 150 and the Yamuna Expressway zone — all with RERA-registered projects.",
      },
    ],
    action: "Talk investment",
    image: "/images/gallery/property-5.jpg",
    alt: "Luxury apartment complex with amenities",
    intent: "invest",
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
