import "./eldeco-replica.css";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./omaxe-page.css";
import FloatingContact from "@/components/floating-contact";
import LeadEnquiryPopup from "@/components/lead-enquiry-popup";
import CinematicPreloader from "@/components/cinematic-preloader";
import ScrollReveal from "@/components/scroll-reveal";
import ScrollToTop from "@/components/scroll-to-top";
import SiteFooter from "@/components/site-footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://redefinerealtors.com"),
  title: {
    default: "Redefine Realtors | Property in Lucknow & Noida",
    template: "%s | Redefine Realtors",
  },
  description:
    "Explore residential and commercial properties in Lucknow and Noida with Redefine Realtors. Get guidance for buying, selling and leasing property.",
  applicationName: "Redefine Realtors",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
      {
        url: "/images/branding/icon-192.png",
        type: "image/png",
        sizes: "192x192",
      },
      {
        url: "/images/branding/icon-512.png",
        type: "image/png",
        sizes: "512x512",
      },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Redefine Realtors | Find Your Dream Property",
    description:
      "Personalised property guidance for Lucknow and Noida.",
    url: "https://redefinerealtors.com/",
    siteName: "Redefine Realtors",
    type: "website",
    images: [
      {
        url: "/images/branding/icon-512.png",
        width: 512,
        height: 512,
        alt: "Redefine Realtors",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <ScrollToTop />
        <CinematicPreloader />
        <ScrollReveal />
        {children}
        <SiteFooter />
        <FloatingContact />
        <LeadEnquiryPopup />
      </body>
    </html>
  );
}





