export type ListingKind = "residential" | "commercial";

export type Listing = {
  title: string;
  location: string;
  description: string;
  kind: ListingKind;
  /** Short status label shown on the image, e.g. "New launch" */
  status: string;
  /** Quick facts shown as chips on the card */
  specs: string[];
  price: string;
  image: string;
  alt: string;
  href: string;
};

export const listings: Listing[] = [
  {
    title: "The Elite by Rohit Group",
    location: "Gomti Nagar Extension, Lucknow",
    description:
      "Premium 3 & 4 BHK residences in a spacious, low-density tower near Shaheed Path.",
    kind: "residential",
    status: "New launch",
    specs: ["3 & 4 BHK", "Low-density tower"],
    price: "₹2.85 Cr onwards",
    image: "/images/properties/the-elite.jpg",
    alt: "The Elite by Rohit Group residential development",
    href: "/property/the-elite-by-rohit-group-in-gomti-nagar-extension-lucknow/",
  },
  {
    title: "Purvanchal Royal Atlantis",
    location: "CG City, Gomti Nagar Extension",
    description: "Spacious 5 BHK residences in a landmark development.",
    kind: "residential",
    status: "Premium",
    specs: ["5 BHK", "Luxury living"],
    price: "On request",
    image: "/images/properties/purvanchal-royal-atlantis.jpg",
    alt: "Purvanchal Royal Atlantis Phase 1 development",
    href: "/property/purvanchal-royal-atlantis-phase-1-lucknow/",
  },
  {
    title: "Eldeco Echoes of Eden",
    location: "Sector 22D, Yamuna Expressway",
    description:
      "Premium 3 BHK residences with central greens and a clubhouse.",
    kind: "residential",
    status: "Residential",
    specs: ["3 BHK", "Clubhouse"],
    price: "₹10,999 / sq.ft.",
    image: "/images/properties/eldeco-yamuna.jpg",
    alt: "Eldeco Echoes of Eden residential development",
    href: "/property/eldeco/",
  },
  {
    title: "Omaxe Centre Point",
    location: "Vibhuti Khand, Gomti Nagar",
    description: "Retail, food court, hospitality and office spaces.",
    kind: "commercial",
    status: "Commercial",
    specs: ["Retail & office", "Hospitality"],
    price: "₹18,500 – ₹40,000 / sq.ft.",
    image: "/images/properties/omaxe.jpg",
    alt: "Omaxe Centre Point commercial tower",
    href: "/property/omaxe/",
  },
  {
    title: "Sahu City Pearl",
    location: "Main Sultanpur Road, Lucknow",
    description:
      "Thoughtfully planned 2 & 3 BHK apartments in Sahu City Phase 2.",
    kind: "residential",
    status: "Ready to move",
    specs: ["2 & 3 BHK", "Sahu City Ph. 2"],
    price: "₹63 L onwards",
    image: "/images/properties/sahu-pearl.webp",
    alt: "Sahu City Pearl residential development",
    href: "/property/sahu-pearl/",
  },
];
