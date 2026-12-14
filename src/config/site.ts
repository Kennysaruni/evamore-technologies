/**
 * Optional business phone number for clickable `tel:` links in the header,
 * hero, contact page, and footer. Leave empty `""` until a US number is active.
 */
export const BUSINESS_PHONE = "";

/**
 * Normalizes a phone string into a valid `tel:` href target.
 */
export function formatTelHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, "");
  return cleaned.startsWith("+")
    ? `+${cleaned.slice(1).replace(/\+/g, "")}`
    : cleaned.replace(/\+/g, "");
}

export const SITE = {
  name: "Evamore Technologies",
  url: "https://evamoretechnologies.com",
  founder: "Kenny Saruni",
  founderShort: "Kenny",
  founderRole: "Founder & Lead Developer",
  email: "kenny@evamoretechnologies.com",
  phone: BUSINESS_PHONE,
  bookingUrl: "https://calendar.app.google/EJ7qkMBJ6T8XGxJB6",
  hours: "Mon-Fri, 9:00 AM - 5:00 PM EST",
  serviceType: "Web Design & Development for Contractors & Home Services",
  serviceArea: "US & Canada",
} as const;

export const PRICING = {
  monthlyPlan: {
    optionLabel: "Option A",
    title: "Zero-Down Monthly Plan",
    upfrontDisplay: "$0 down",
    monthlyAmount: 175,
    monthlyDisplay: "$175/month",
    minimumTerm: "12-month minimum",
    summary:
      "Get a custom contractor website live without a big upfront invoice. Built to rank locally and capture calls while we handle hosting and every update.",
    deliverables: [
      "Custom mobile-first design & build engineered for sub-1.5s cellular load speed",
      "Click-to-call dispatch buttons & 24/7 fast quote capture wired to your phone",
      "Google Business Profile alignment & local service-area SEO structure",
      "Managed cloud hosting, HTTPS security, and automated uptime monitoring",
      "Unlimited text/photo edits and direct ongoing support from Kenny",
    ],
    ctaLabel: "Choose Zero-Down Plan",
    planQueryValue: "Zero-Down Monthly Plan ($0 down + $175/month)",
  },
  oneTimeBuild: {
    optionLabel: "Option B",
    title: "One-Time Build",
    startingAmount: 950,
    startingDisplay: "From $950",
    carePlanAmount: 150,
    carePlanDisplay: "$150/month",
    carePlanNote: "Optional $150/month care & hosting plan",
    summary:
      "Own your custom website outright with a straightforward flat-rate build. Pay once, keep 100% ownership, and add monthly care only if you want it.",
    deliverables: [
      "Fast mobile-first contractor site loading under 1.5s on cellular data",
      "Click-to-call dispatch & instant quote capture built to win local jobs",
      "Google Business Profile alignment & LocalBusiness structured SEO data",
      "100% ownership of your code, written copy, and domain with zero lock-in",
      "Optional $150/month care & hosting plan (cancel anytime, zero obligation)",
    ],
    ctaLabel: "Request One-Time Quote",
    planQueryValue: "One-Time Build (From $950)",
  },
  carePlan: {
    amount: 150,
    display: "$150/month",
    period: "month-to-month, cancel anytime",
  },
} as const;

export const PUBLIC_IMAGES = {
  founderPortrait: {
    src: "/evamore-founder-portrait.webp",
    width: 640,
    height: 640,
    alt: "Kenny Saruni, Founder of Evamore Technologies, at his office desk",
  },
  glamourPortal: {
    src: "/glamour%20portal.png",
    width: 1917,
    height: 906,
    alt: "Glamour Homecare HIPAA-compliant staff portal built by Evamore Technologies",
  },
  wealthCode: {
    src: "/Wealth%20code%20collective.png",
    width: 1906,
    height: 907,
    alt: "The Wealth Code Collective financial advisory website built by Evamore Technologies",
  },
  macklemoreFashions: {
    src: "/macklemore%20fashions.png",
    width: 1917,
    height: 908,
    alt: "Macklemore Fashion Boutique luxury e-commerce storefront built by Evamore Technologies",
  },
  neurosenseAfrica: {
    src: "/neurosense%20africa.png",
    width: 1896,
    height: 908,
    alt: "NeuroSense Africa adaptive learning and developmental screening platform built by Evamore Technologies",
  },
  macklemoreSolutions: {
    src: "/macklemore%20solutions.png",
    width: 1896,
    height: 907,
    alt: "Macklemore Solutions AI and automation business website built by Evamore Technologies",
  },
} as const;
