import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { HumanAnalytics } from "@/components/HumanAnalytics";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/site-data";
import { BUSINESS_PHONE, PRICING, SITE } from "@/src/config/site";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default:
      "Web Design for Contractors & Home Services | Evamore Technologies",
    template: "%s | Evamore Technologies",
  },
  description:
    "Fast, mobile-first contractor websites with transparent pricing ($0 down + $175/month or from $950 one-time), tap-to-call dispatch, and instant quote capture across the US & Canada.",
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: "Evamore Technologies | Web Design for Contractors & Home Services",
    description:
      "Fast, mobile-first websites, tap-to-call dispatch, and transparent pricing ($0 down + $175/month or from $950) for roofers and local service contractors.",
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
  const professionalServiceSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE.url}/#professional-service`,
    name: SITE.name,
    legalName: SITE.name,
    url: SITE.url,
    email: SITE.email,
    serviceType: SITE.serviceType,
    description: SITE_CONFIG.oneLiner,
    priceRange: `${PRICING.monthlyPlan.monthlyDisplay} or ${PRICING.oneTimeBuild.startingDisplay}`,
    currenciesAccepted: "USD",
    logo: {
      "@type": "ImageObject",
      url: `${SITE.url}/evamore-logo-mark.png`,
      width: 1024,
      height: 1024,
    },
    image: `${SITE.url}/evamore-logo-banner.png`,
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
      "@id": `${SITE.url}/about#kenny`,
      name: SITE.founder,
      jobTitle: SITE.founderRole,
      image: `${SITE.url}/evamore-founder-portrait.webp`,
      url: `${SITE.url}/about`,
    },
    knowsAbout: [
      "Web Design & Development for Contractors & Home Services",
      "Mobile-First Contractor Websites",
      "Roofing & Storm Restoration Lead Generation",
      "Google Business Profile Alignment & Local SEO",
      "Next.js & React Full-Stack Web Engineering",
    ],
  };

  if (BUSINESS_PHONE) {
    professionalServiceSchema.telephone = BUSINESS_PHONE;
  }

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      name: SITE.name,
      alternateName: ["Evamore", "evamoretechnologies.com"],
      url: SITE.url,
      description: SITE_CONFIG.oneLiner,
      publisher: {
        "@id": `${SITE.url}/#professional-service`,
      },
    },
    professionalServiceSchema,
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Evamore Technologies Site Navigation",
      itemListElement: [
        {
          "@type": "SiteNavigationElement",
          position: 1,
          name: "Home",
          url: `${SITE.url}/`,
        },
        {
          "@type": "SiteNavigationElement",
          position: 2,
          name: "Services",
          url: `${SITE.url}/services`,
        },
        {
          "@type": "SiteNavigationElement",
          position: 3,
          name: "Work",
          url: `${SITE.url}/work`,
        },
        {
          "@type": "SiteNavigationElement",
          position: 4,
          name: "Pricing",
          url: `${SITE.url}/pricing`,
        },
        {
          "@type": "SiteNavigationElement",
          position: 5,
          name: "About",
          url: `${SITE.url}/about`,
        },
        {
          "@type": "SiteNavigationElement",
          position: 6,
          name: "Blog",
          url: `${SITE.url}/blog`,
        },
        {
          "@type": "SiteNavigationElement",
          position: 7,
          name: "Contact",
          url: `${SITE.url}/contact`,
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
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 overflow-x-clip">{children}</main>
          <Footer />
        </ThemeProvider>
        <HumanAnalytics />
      </body>
    </html>
  );
}
