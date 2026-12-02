import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/site-data";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.evamoretechnologies.com"),
  title: {
    default: "High-Converting Websites for US & Canadian Contractors | Evamore Technologies",
    template: "%s | Evamore Technologies",
  },
  description:
    "Fast, mobile-first websites, tap-to-call dispatch, and instant ZIP-code quote flows for roofers and local service contractors across the US & Canada. Get a free working site preview.",
  openGraph: {
    type: "website",
    url: "https://www.evamoretechnologies.com",
    siteName: "Evamore Technologies",
    title: "Evamore Technologies — High-Converting Websites for US & Canadian Contractors",
    description:
      "Fast, mobile-first websites, tap-to-call dispatch, and instant ZIP-code quote flows for roofers and local service contractors across the US & Canada. Get a free working site preview.",
    images: [
      {
        url: "/evamore-logo-banner.png",
        width: 1200,
        height: 630,
        alt: "Evamore Technologies",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://www.evamoretechnologies.com/#website",
      name: "Evamore Technologies",
      alternateName: [
        "Evamore",
        "Evamore Tech",
        "evamoretechnologies.com",
        "www.evamoretechnologies.com",
      ],
      url: "https://www.evamoretechnologies.com",
      description: SITE_CONFIG.oneLiner,
      publisher: {
        "@id": "https://www.evamoretechnologies.com/#organization",
      },
      hasPart: [
        {
          "@type": "WebPage",
          name: "About Evamore Technologies — Founder Kenny Latimore & Process",
          url: "https://www.evamoretechnologies.com/about",
        },
        {
          "@type": "WebPage",
          name: "Services — Mobile-First Contractor Websites & ZIP-Code Quote Estimators",
          url: "https://www.evamoretechnologies.com/services",
        },
        {
          "@type": "WebPage",
          name: "Recent Work, Case Studies & Live Roofing Preview",
          url: "https://www.evamoretechnologies.com/work",
        },
        {
          "@type": "WebPage",
          name: "Contractor Website & Quote System Pricing (USD)",
          url: "https://www.evamoretechnologies.com/pricing",
        },
        {
          "@type": "WebPage",
          name: "Local Contractor Web & Lead-Gen Guides",
          url: "https://www.evamoretechnologies.com/blog",
        },
        {
          "@type": "WebPage",
          name: "Contact & Free Working Site Preview Request",
          url: "https://www.evamoretechnologies.com/contact",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": ["Organization", "ProfessionalService"],
      "@id": "https://www.evamoretechnologies.com/#organization",
      name: SITE_CONFIG.name,
      legalName: "Evamore Technologies",
      disambiguatingDescription:
        "Evamore Technologies (spelled E-V-A-M-O-R-E, domain evamoretechnologies.com) is a North American web & lead-generation studio founded by Kenny Latimore, building fast, mobile-first Next.js websites and instant ZIP-code quote flows for roofers and local service contractors across the US & Canada. Distinct from Evermore Technologies.",
      url: "https://www.evamoretechnologies.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.evamoretechnologies.com/evamore-logo-mark.png",
        width: 1024,
        height: 1024,
      },
      image: "https://www.evamoretechnologies.com/evamore-logo-banner.png",
      description: SITE_CONFIG.oneLiner,
      email: SITE_CONFIG.email,
      priceRange: "$1,500 - $2,500 USD",
      currenciesAccepted: "USD",
      areaServed: [
        {
          "@type": "Country",
          name: "United States",
        },
        {
          "@type": "Country",
          name: "Canada",
        },
      ],
      founder: {
        "@type": "Person",
        "@id": "https://www.evamoretechnologies.com/about#kenny",
        name: SITE_CONFIG.founder,
        jobTitle: "Founder & Lead Full-Stack Developer",
        image:
          "https://www.evamoretechnologies.com/evamore-founder-portrait.webp",
        url: "https://www.evamoretechnologies.com/about",
      },
      knowsAbout: [
        "Mobile-First Contractor Websites",
        "Roofing & Storm Restoration Lead Generation",
        "Instant ZIP-Code Quote Estimators",
        "High-Intent Local Search & Lead Capture",
        "Next.js & React Full-Stack Web Engineering",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Evamore Technologies Site Navigation",
      itemListElement: [
        {
          "@type": "SiteNavigationElement",
          position: 1,
          name: "Home",
          url: "https://www.evamoretechnologies.com/",
        },
        {
          "@type": "SiteNavigationElement",
          position: 2,
          name: "About",
          url: "https://www.evamoretechnologies.com/about",
        },
        {
          "@type": "SiteNavigationElement",
          position: 3,
          name: "Services",
          url: "https://www.evamoretechnologies.com/services",
        },
        {
          "@type": "SiteNavigationElement",
          position: 4,
          name: "Work & Case Studies",
          url: "https://www.evamoretechnologies.com/work",
        },
        {
          "@type": "SiteNavigationElement",
          position: 5,
          name: "Pricing",
          url: "https://www.evamoretechnologies.com/pricing",
        },
        {
          "@type": "SiteNavigationElement",
          position: 6,
          name: "Blog & Local Guides",
          url: "https://www.evamoretechnologies.com/blog",
        },
        {
          "@type": "SiteNavigationElement",
          position: 7,
          name: "Contact & Free Mockup",
          url: "https://www.evamoretechnologies.com/contact",
        },
      ],
    },
  ];

  return (
    <html
      lang="en"
      data-theme="light"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
